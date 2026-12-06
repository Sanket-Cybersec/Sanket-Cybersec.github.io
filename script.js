import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

/*
  High-density organic particle sculpture.
  The complete particle count is intentionally kept at 100,000 as requested.
  All particles are GPU-rendered as GL_POINTS and animated in custom shaders.
*/
const PARTICLE_COUNT = 100000;
const canvas = document.querySelector("#particle-canvas");
const world = document.querySelector(".particle-world");
const isMobile = matchMedia("(max-width: 620px)").matches;
const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

let renderer, scene, camera, particleMesh, uniforms;
let raf = 0, visible = true, last = 0;
const pointer = new THREE.Vector2();
const pointerTarget = new THREE.Vector2();
let scrollProgress = 0;

const vertexShader = `
uniform float uTime;
uniform float uScroll;
uniform float uPointerX;
uniform float uPointerY;
attribute vec3 aHead;
attribute vec3 aScatter;
attribute float aSeed;
attribute float aSize;
varying float vAlpha;
varying float vGlow;
varying float vDepth;
float hash(float n){return fract(sin(n)*43758.5453123);}
float noise(vec3 x){
  vec3 p=floor(x),f=fract(x); f=f*f*(3.0-2.0*f);
  float n=p.x+p.y*57.0+p.z*113.0;
  return mix(mix(mix(hash(n),hash(n+1.0),f.x),mix(hash(n+57.0),hash(n+58.0),f.x),f.y),
             mix(mix(hash(n+113.0),hash(n+114.0),f.x),mix(hash(n+170.0),hash(n+171.0),f.x),f.y),f.z);
}
void main(){
  float t=uTime;
  vec3 p=position;
  vec3 head=aHead;
  vec3 scatter=aScatter;
  // Multi-scale turbulent field moves the points around the organic surface.
  float n1=noise(p*3.1+vec3(t*.28,t*.18,-t*.22));
  float n2=noise(p*7.2-vec3(t*.36,t*.24,t*.19));
  float n3=noise(p*13.0+vec3(-t*.5,t*.32,t*.27));
  vec3 normal=normalize(p+vec3(.00001));
  float ripple=sin(p.x*12.0+p.y*8.0-t*1.35+aSeed*6.283)*.026;
  float flow=(n1-.5)*.055+(n2-.5)*.027+(n3-.5)*.012;
  p += normal*(ripple+flow);
  // Surface drift: tiny tangential motion gives the cloud a living, fluid feel.
  p.x += sin(t*.75+aSeed*22.0+p.y*8.0)*.018;
  p.y += cos(t*.66+aSeed*17.0+p.z*7.0)*.016;
  p.z += sin(t*.82+aSeed*19.0+p.x*6.0)*.018;

  // Scroll sequence: organic sculpture -> full particle dispersion -> face/head formation.
  float explode=smoothstep(.16,.38,uScroll)*(1.0-smoothstep(.40,.54,uScroll));
  float headMix=smoothstep(.47,.68,uScroll);
  float returnMix=smoothstep(.82,.98,uScroll);
  vec3 formed=mix(p,head,headMix);
  formed=mix(formed,p,returnMix*.28);
  vec3 dispersed=scatter*(.9+noise(scatter*2.0+vec3(t*.12))*0.18);
  formed=mix(formed,dispersed,explode);
  formed += normal * (sin(t*1.4+aSeed*13.0)*.012);
  // Mouse moves the entire sculpture with a subtle perspective pull.
  formed.x += uPointerX*.12;
  formed.y += uPointerY*.09;

  vec4 mv=modelViewMatrix*vec4(formed,1.0);
  gl_Position=projectionMatrix*mv;
  float depth=clamp((formed.z+2.0)/4.0,0.0,1.0);
  float pulse=.76+.24*sin(t*2.1+aSeed*30.0);
  gl_PointSize=clamp(aSize*pulse*(310.0/max(1.0,-mv.z)),1.0,5.8);
  vAlpha=(.32+.68*pulse)*(.55+depth*.45);
  vGlow=clamp(n1*.55+n2*.3+n3*.2,0.0,1.0);
  vDepth=depth;
}`;
const fragmentShader = `
varying float vAlpha;
varying float vGlow;
varying float vDepth;
void main(){
  vec2 q=gl_PointCoord-.5;
  float d=length(q);
  if(d>.5) discard;
  float core=smoothstep(.5,.06,d);
  float halo=exp(-d*11.0)*.38;
  vec3 darkGreen=vec3(.015,.25,.045);
  vec3 vividGreen=vec3(.18,1.0,.055);
  vec3 lime=vec3(.72,1.0,.22);
  vec3 color=mix(darkGreen,vividGreen,clamp(vDepth*.38+vGlow*.55,0.0,1.0));
  color=mix(color,lime,core*.28);
  gl_FragColor=vec4(color,(core*.92+halo)*vAlpha);
}`;

function organicPoint(i){
  // Surface samples from overlapping ellipsoids form an asymmetrical, folded organic mass.
  const u=Math.random()*Math.PI*2;
  const z=2*Math.random()-1;
  const r=Math.sqrt(1-z*z);
  let x=Math.cos(u)*r, y=z, zz=Math.sin(u)*r;
  const lobe=Math.random();
  let sx=1.02, sy=.74, sz=.72, ox=0, oy=0, oz=0;
  if(lobe<.34){sx=.62;sy=.65;sz=.65;ox=-.58;oy=.05;oz=.02;}
  else if(lobe<.68){sx=.66;sy=.72;sz=.68;ox=.48;oy=.08;oz=.0;}
  else if(lobe<.84){sx=.72;sy=.35;sz=.56;ox=0;oy=-.35;oz=.02;}
  else {sx=.48;sy=.45;sz=.7;ox=0;oy=.35;oz=-.18;}
  let fold=1+.075*Math.sin(u*9+z*8)+.045*Math.cos(u*17-z*11)+.025*Math.sin(z*25+u*4);
  let px=ox+x*sx*fold, py=oy+y*sy*fold, pz=oz+zz*sz*fold;
  // Dense filament-like tails and folds are layered through the cloud's surface.
  const strand=Math.random();
  if(strand<.17){px+=Math.sin(u*5+z*9)*.12;py+=Math.cos(u*7)*.08;pz+=Math.sin(u*11)*.1;}
  return [px,py,pz];
}
function headPoint(){
  // Approximate front-facing human head and neck silhouette, for the face-recognition scene.
  const u=Math.random()*Math.PI*2;
  const v=Math.random();
  const lat=(v-.5)*Math.PI;
  const ring=Math.cos(lat);
  const skullX=Math.cos(u)*.48*ring;
  const skullY=.35+Math.sin(lat)*.72;
  const skullZ=Math.sin(u)*.42*ring;
  // Narrow lower jaw and chin; neck/shoulder points included for a complete silhouette.
  let x=skullX, y=skullY, z=skullZ;
  if(y<.05){const taper=.62+Math.max(0,y+.25)*.55;x*=taper;}
  if(y<-.48){x*=1.65;z*=1.4;}
  // Add a subtle nose/front plane on a small portion of the face-facing surface.
  if(z>.32 && y>-.25 && y<.45 && Math.abs(x)<.16) z+=.075;
  return [x,y,z];
}
function makeGeometry(){
  const pos=new Float32Array(PARTICLE_COUNT*3);
  const head=new Float32Array(PARTICLE_COUNT*3);
  const scatter=new Float32Array(PARTICLE_COUNT*3);
  const seed=new Float32Array(PARTICLE_COUNT);
  const size=new Float32Array(PARTICLE_COUNT);
  for(let i=0;i<PARTICLE_COUNT;i++){
    const p=organicPoint(i), h=headPoint();
    pos.set(p,i*3); head.set(h,i*3);
    const a=Math.random()*Math.PI*2, zz=2*Math.random()-1, rr=Math.sqrt(1-zz*zz);
    const radius=1.5+Math.random()*2.8;
    scatter.set([Math.cos(a)*rr*radius,zz*radius*.7,Math.sin(a)*rr*radius],i*3);
    seed[i]=Math.random();
    size[i]=1.0+Math.random()*2.1;
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.BufferAttribute(pos,3));
  g.setAttribute("aHead",new THREE.BufferAttribute(head,3));
  g.setAttribute("aScatter",new THREE.BufferAttribute(scatter,3));
  g.setAttribute("aSeed",new THREE.BufferAttribute(seed,1));
  g.setAttribute("aSize",new THREE.BufferAttribute(size,1));
  return g;
}
function init(){
  if(!canvas)return;
  try{
    renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    renderer.setSize(innerWidth,innerHeight,false);
    renderer.setClearColor(0x000000,0);
    scene=new THREE.Scene();
    camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,100);
    camera.position.set(0,0,4.8);
    uniforms={uTime:{value:0},uScroll:{value:0},uPointerX:{value:0},uPointerY:{value:0}};
    const mat=new THREE.ShaderMaterial({vertexShader,fragmentShader,uniforms,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
    particleMesh=new THREE.Points(makeGeometry(),mat);
    particleMesh.frustumCulled=false;
    scene.add(particleMesh);
    resize();
    if(!prefersReduced)start();else draw(0);
  }catch(e){console.error("WebGL particle scene failed:",e);canvas.classList.add("fallback");}
}
function resize(){
  if(!renderer||!camera)return;
  renderer.setSize(innerWidth,innerHeight,false);
  camera.aspect=innerWidth/innerHeight;
  camera.position.z=innerWidth<620?5.7:4.8;
  camera.updateProjectionMatrix();
}
function smoothstep(a,b,x){const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q);}
function draw(now){
  if(!renderer)return;
  uniforms.uTime.value=now*.001;
  uniforms.uScroll.value=scrollProgress;
  pointer.lerp(pointerTarget,.035);
  uniforms.uPointerX.value=pointer.x;
  uniforms.uPointerY.value=pointer.y;
  const t=now*.0001;
  particleMesh.position.x=(innerWidth>620?0.78:0.0)*(1.0-smoothstep(0.18,0.52,scrollProgress));
  particleMesh.rotation.y=t+pointer.x*.12;
  particleMesh.rotation.x=Math.sin(t*.8)*.12+pointer.y*.08;
  particleMesh.rotation.z=Math.sin(t*.55)*.035;
  renderer.render(scene,camera);
}
function loop(now){
  raf=0;
  if(!visible||document.hidden||prefersReduced)return;
  draw(now);
  raf=requestAnimationFrame(loop);
}
function start(){if(!raf&&visible&&!document.hidden&&!prefersReduced&&renderer)raf=requestAnimationFrame(loop);}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;visible?start():stop();},{threshold:0});
io.observe(world);
document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
window.addEventListener("resize",resize,{passive:true});
window.addEventListener("pointermove",e=>{
  pointerTarget.x=(e.clientX/innerWidth-.5)*2;
  pointerTarget.y=(.5-e.clientY/innerHeight)*2;
},{passive:true});
window.addEventListener("scroll",()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  scrollProgress=max>0?scrollY/max:0;
},{passive:true});
init();

// Scroll reveal.
const revealEls=document.querySelectorAll(".section-top,.about-layout,.about-bottom,.transition-copy,.capability-list article,.research-content,.recognition-heading,.recognition-row,.education-layout,.contact>*");
revealEls.forEach(el=>el.classList.add("reveal"));
const revealIO=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealIO.unobserve(e.target);}}),{threshold:.12});
revealEls.forEach(el=>revealIO.observe(el));

// Mobile menu.
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector("#navigation");
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");}));

const awards=[
 ["01","NASA","LETTER OF RECOGNITION","Responsible vulnerability disclosure"],
 ["02","LG Electronics","LETTER OF APPRECIATION","Product Security Response Team"],
 ["03","Philips","HALL OF HONORS","Security research"],
 ["04","Ministry of Education","LETTER OF APPRECIATION","Security research"],
 ["05","Leiden University","LETTER OF APPRECIATION","Security research"],
 ["06","Qwilr","SECURITY HALL OF FAME","Responsible disclosure"],
 ["07","KIT","LETTER OF ACKNOWLEDGEMENT","Security research"],
 ["08","Nokia","HALL OF FAME","Security research"]
];
const list=document.querySelector("#recognition-list");
if(list)list.innerHTML=awards.map(([n,name,type,desc])=>`<div class="recognition-row"><span class="num">${n}</span><h3>${name}</h3><span class="kind">${type} / ${desc.toUpperCase()}</span><span class="arrow">↗</span></div>`).join("");
document.querySelector("#year").textContent=new Date().getFullYear();
