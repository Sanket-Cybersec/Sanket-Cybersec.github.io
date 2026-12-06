import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const canvas = document.querySelector("#brain-canvas");
const stage = document.querySelector("#brain-stage");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = matchMedia("(max-width: 620px)").matches;

let renderer, scene, camera, cloud, material, raf = 0, inView = true;
let pointer = new THREE.Vector2(0, 0);
let targetPointer = new THREE.Vector2(0, 0);
let scrollValue = 0;
let lastFrame = 0;

const vertexShader = `
uniform float uTime;
uniform float uScroll;
uniform float uPointerX;
uniform float uPointerY;
attribute float aSeed;
attribute float aSize;
varying float vAlpha;
varying float vDepth;
void main() {
  vec3 p = position;
  float t = uTime;
  float seed = aSeed;
  // Fine travelling ripples over the surface: particles flow rather than orbit as a rigid ball.
  float waveA = sin(p.x * 13.0 + p.y * 7.0 + t * 1.25 + seed * 6.2831);
  float waveB = cos(p.z * 15.0 - p.y * 9.0 - t * 0.92 + seed * 4.1);
  float waveC = sin(p.x * 21.0 + p.z * 12.0 + t * 0.55);
  vec3 normal = normalize(p);
  p += normal * (waveA * 0.018 + waveB * 0.012 + waveC * 0.006);
  // Tangential drift makes individual points travel across the organic surface.
  p.x += cos(t * 0.8 + seed * 6.2831 + p.y * 8.0) * 0.012;
  p.y += sin(t * 0.72 + seed * 5.0 + p.x * 7.0) * 0.010;
  p.z += sin(t * 0.9 + seed * 9.0 + p.y * 5.0) * 0.012;
  // Scroll gently pulls the sculpture apart into a field of particles.
  vec3 outward = normalize(p + vec3(0.0001));
  p += outward * uScroll * (0.18 + seed * 0.22);
  float pulse = 0.82 + 0.18 * sin(t * 1.8 + seed * 18.0);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * pulse * (260.0 / max(1.0, -mv.z));
  gl_PointSize = clamp(gl_PointSize, 1.0, 4.4);
  vAlpha = 0.48 + 0.48 * pulse;
  vDepth = clamp((p.z + 1.2) / 2.4, 0.0, 1.0);
}`;
const fragmentShader = `
varying float vAlpha;
varying float vDepth;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  float core = smoothstep(0.5, 0.02, d);
  float halo = exp(-d * 13.0) * 0.32;
  vec3 deep = vec3(0.12, 0.72, 0.12);
  vec3 bright = vec3(0.68, 1.0, 0.24);
  vec3 color = mix(deep, bright, clamp(vDepth * 0.65 + core * 0.45, 0.0, 1.0));
  gl_FragColor = vec4(color, (core * 0.88 + halo) * vAlpha);
}`;

function brainSurface(u, v, side) {
  // Two softly separated hemispheres with irregular folds and organic lobes.
  const lat = Math.PI * (v - 0.5);
  const theta = u * Math.PI * 2;
  const ring = Math.cos(lat);
  const longitudinal = Math.cos(theta);
  const transverse = Math.sin(theta);
  const folds =
    1.0
    + 0.055 * Math.sin(theta * 8.0 + lat * 5.0)
    + 0.035 * Math.cos(theta * 13.0 - lat * 8.0)
    + 0.025 * Math.sin(lat * 19.0 + theta * 3.0);
  let x = longitudinal * ring * 1.12 * folds;
  let y = Math.sin(lat) * 0.82 * folds;
  let z = transverse * ring * 0.73 * folds;
  // Slight cleft between hemispheres, strongest along the top and front.
  x += Math.sign(x || side) * (0.055 + 0.025 * Math.sin(lat * 4.0));
  // Flatten the underside and add frontal/occipital asymmetry for a brain-like silhouette.
  z += 0.055 * Math.sin(theta * 2.0) * ring;
  y += 0.035 * Math.sin(theta * 5.0) * ring;
  return [x, y, z];
}

function makeBrainPoints(count) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.acos(2 * Math.random() - 1) / Math.PI;
    const side = Math.random() < 0.5 ? -1 : 1;
    const p = brainSurface(u, v, side);
    // Scatter a small fraction just off the surface for the lively particle aura.
    const shell = Math.random() < 0.12 ? 1 + Math.random() * 0.11 : 0.985 + Math.random() * 0.035;
    positions[i * 3] = p[0] * shell;
    positions[i * 3 + 1] = p[1] * shell;
    positions[i * 3 + 2] = p[2] * shell;
    seeds[i] = Math.random();
    sizes[i] = 1.0 + Math.random() * 2.0;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  return geometry;
}

function init() {
  if (!canvas || !stage || !window.WebGLRenderingContext) return;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.35));
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    renderer.setClearColor(0x000000, 0);
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(38, stage.clientWidth / stage.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 5.0);
    const count = mobile ? 9500 : 18500;
    const geometry = makeBrainPoints(count);
    material = new THREE.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 }, uScroll: { value: 0 },
        uPointerX: { value: 0 }, uPointerY: { value: 0 }
      }
    });
    cloud = new THREE.Points(geometry, material);
    cloud.frustumCulled = false;
    scene.add(cloud);
    resize();
    if (!reduced) start(); else render(0);
  } catch (err) {
    console.warn("3D particle scene could not initialize:", err);
    stage.classList.add("scene-fallback");
  }
}
function resize() {
  if (!renderer || !camera) return;
  const width = Math.max(1, stage.clientWidth);
  const height = Math.max(1, stage.clientHeight);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.position.z = width < 620 ? 5.7 : 5.0;
  camera.updateProjectionMatrix();
}
function render(time) {
  if (!renderer || !scene || !camera) return;
  material.uniforms.uTime.value = time * 0.001;
  material.uniforms.uScroll.value = scrollValue;
  pointer.lerp(targetPointer, 0.045);
  material.uniforms.uPointerX.value = pointer.x;
  material.uniforms.uPointerY.value = pointer.y;
  cloud.rotation.y = time * 0.00010 + pointer.x * 0.18;
  cloud.rotation.x = Math.sin(time * 0.00016) * 0.10 + pointer.y * 0.10;
  cloud.rotation.z = Math.sin(time * 0.00009) * 0.035;
  renderer.render(scene, camera);
}
function loop(now) {
  raf = 0;
  if (!inView || document.hidden || reduced) return;
  if (now - lastFrame > 32) { render(now); lastFrame = now; }
  raf = requestAnimationFrame(loop);
}
function start() { if (!raf && inView && !document.hidden && !reduced && renderer) raf = requestAnimationFrame(loop); }
function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

const visibility = new IntersectionObserver(entries => {
  inView = entries[0].isIntersecting;
  inView ? start() : stop();
}, { threshold: 0.02 });
if (stage) visibility.observe(stage);
document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
window.addEventListener("resize", resize, { passive: true });
stage?.addEventListener("pointermove", e => {
  const r = stage.getBoundingClientRect();
  targetPointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
  targetPointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
}, { passive: true });
stage?.addEventListener("pointerleave", () => targetPointer.set(0, 0));
window.addEventListener("scroll", () => {
  const rect = stage.getBoundingClientRect();
  const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.25 - rect.top) / (rect.height * 0.8)));
  scrollValue = progress * 0.8;
}, { passive: true });

init();

// Scroll reveals, kept separate from the WebGL particle animation.
const reveal = document.querySelectorAll(".label,.two-col,.facts,.interlude-copy,.card,.research-head,.research-panel,.recognition-row,.edu-list,.contact>*");
reveal.forEach(el => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
reveal.forEach(el => revealObserver.observe(el));

const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");
}));

const honours = [
  ["01","NASA","LETTER OF RECOGNITION","NASA security research"],
  ["02","LG Electronics","LETTER OF APPRECIATION","Product Security Response Team"],
  ["03","Philips","HALL OF HONORS","Responsible disclosure"],
  ["04","Ministry of Education","LETTER OF APPRECIATION","Security research"],
  ["05","Leiden University","LETTER OF APPRECIATION","Security research"],
  ["06","Qwilr","SECURITY HALL OF FAME","Responsible disclosure"],
  ["07","KIT","LETTER OF ACKNOWLEDGEMENT","Security research"],
  ["08","Nokia","HALL OF FAME","Security research"]
];
const list = document.querySelector("#recognition-list");
if (list) list.innerHTML = honours.map(([n,name,kind,desc]) =>
  `<div class="recognition-row"><span class="num">${n}</span><h3>${name}</h3><span class="kind">${kind} / ${desc.toUpperCase()}</span><span class="arrow">✳</span></div>`
).join("");
document.querySelector("#year").textContent = new Date().getFullYear();
