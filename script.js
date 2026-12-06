/*
  Sanket J. Jagtap — Security Research
  Scroll-driven particle story. Plain WebGL (no libraries) so it also works from file://.

  HOW IT WORKS
  - The page is one fixed "stage". Scrolling only moves a timeline value `s` (in viewport-heights, 0..S_MAX).
  - Every scene (text, cards, glow, particles) is computed from `s` each frame.
  - ONE particle system morphs between 6 shapes: 0 brain, 1 nebula, 2 wireframe head, 3 DNA helix, 4 beans, 5 blob.
  - To retime anything, edit the KF (keyframes) table or the scene windows in update().
*/
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const seg = (s, a, b) => clamp((s - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;

const params = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width:760px)').matches;
const N = +params.get('particles') || (mobile ? 55000 : 110000);
const S_MAX = 12;

let W = innerWidth, H = innerHeight, DPR = Math.min(devicePixelRatio || 1, 2);
const scroller = $('.scroller');

/* ======================================================================
   Particle shape generation
   ====================================================================== */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(20240611);
const gauss = () => (r() + r() + r() - 1.5) * 0.82;
function h3(x, y, z) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function noise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf), l = (a, b, t) => a + (b - a) * t;
  return l(l(l(h3(xi, yi, zi), h3(xi + 1, yi, zi), u), l(h3(xi, yi + 1, zi), h3(xi + 1, yi + 1, zi), u), v),
           l(l(h3(xi, yi, zi + 1), h3(xi + 1, yi, zi + 1), u), l(h3(xi, yi + 1, zi + 1), h3(xi + 1, yi + 1, zi + 1), u), v), w);
}
const ridge = n => 1 - Math.abs(2 * n - 1);
function sphereDir() { const u = r() * 2 - 1, a = r() * 6.2832, q = Math.sqrt(1 - u * u); return [q * Math.cos(a), u, q * Math.sin(a)]; }

/* 0 — brain: lumpy two-hemisphere mass with gyri ridges + cerebellum */
function brainPoint() {
  const pick = r(); let cx = 0, cy = 0, cz = 0, sx = 1.18, sy = .84, sz = 1.0, part = 0;
  if (pick > .9) { part = 1; sx = .56; sy = .32; sz = .42; cy = -.5; cz = -.62; }
  else if (pick > .86) { part = 2; sx = .16; sy = .36; sz = .16; cy = -.72; cz = -.1; }
  const d = sphereDir();
  let x = cx + d[0] * sx, y = cy + d[1] * sy, z = cz + d[2] * sz;
  if (part === 0) {
    if (y < -.22) y = -.22 + (y + .22) * .55;
    x += Math.sign(x || 1) * .035;
    y -= .15 * Math.exp(-(x * x) / .009) * Math.max(0, y / sy);
  }
  const g = .1 * ridge(noise(x * 2.7 + 4, y * 2.7, z * 2.7)) + .045 * ridge(noise(x * 6.3, y * 6.3 + 8, z * 6.3)) + .015 * noise(x * 14, y * 14, z * 14);
  const k = (.9 + .1 * r());
  return [(x + d[0] * g) * k, (y + d[1] * g) * k, (z + d[2] * g) * k, d[0], d[1], d[2]];
}

/* 1 — nebula: scattered stars + curling green wisps */
const WISPS = Array.from({ length: 16 }, () => ({ b: [(r() - .5) * 8, (r() - .5) * 4.5, (r() - .5) * 3], d: [(r() - .5) * 2, (r() - .5) * 1.4, (r() - .5) * .6], f: 1.5 + r() * 3, ph: r() * 6.28, A: .25 + r() * .55, L: 2 + r() * 3.5 }));
function nebulaPoint() {
  if (r() < .24) {
    const w = WISPS[(r() * WISPS.length) | 0], t = r() - .5;
    const s = gauss() * .1;
    return [w.b[0] + t * w.L * w.d[0] + Math.sin(t * w.f * 3 + w.ph) * w.A + s,
            w.b[1] + t * w.L * w.d[1] + Math.cos(t * w.f * 2.4 + w.ph) * w.A * .8 + s,
            w.b[2] + t * w.L * w.d[2] + Math.sin(t * w.f * 2 + w.ph * 2) * w.A * .6 + s];
  }
  const cl = r() < .45;
  return cl ? [gauss() * 3.4, gauss() * 2.1, gauss() * 1.6 - .3] : [(r() - .5) * 11, (r() - .5) * 6.4, (r() - .5) * 4.5 - .4];
}

/* 2 — wireframe head, neck and shoulders (points snapped to lat/lon lines) */
function headR(y) {
  if (y > -.3) {
    const t = clamp((y - .22) / .6, -1, 1), e = Math.sqrt(Math.max(0, 1 - t * t));
    const jaw = 1 - .3 * Math.pow(Math.max(0, -t), 1.7);
    return [.43 * e * jaw, .5 * e * (1 - .12 * Math.max(0, -t))];
  }
  const k = sm((-.68 - y) / .36);
  return [lerp(.15, .8, k), lerp(.17, .28, k)];
}
function headPoint() {
  const y0 = -1.02, y1 = .82;
  let y, th;
  if (r() < .5) { y = y0 + Math.round(r() * 30) / 30 * (y1 - y0); th = r() * 6.2832; y += gauss() * .004; }
  else { th = Math.round(r() * 34) / 34 * 6.2832; y = y0 + r() * (y1 - y0); th += gauss() * .004; }
  const [rx, rz] = headR(y);
  let x = rx * Math.sin(th), z = rz * Math.cos(th);
  const front = Math.cos(th);
  if (front > 0 && y > -.25 && y < .3) {                             // nose bridge
    z += .13 * Math.exp(-Math.pow((y + .02) / .15, 2)) * Math.exp(-Math.pow(Math.sin(th) / .2, 2));
  }
  if (front > .4 && y > .1 && y < .2) z -= .035 * Math.exp(-Math.pow((Math.abs(x) - .17) / .06, 2)); // eye sockets
  x += gauss() * .004; z += gauss() * .004;
  return [x, y + .0, z];
}

/* 3 — DNA helix: two strands, rungs and drifting code-rain */
function helixPoint() {
  const k = r(), y = (r() * 2 - 1) * 4.4, R = .62 + .12 * Math.sin(y * .7);
  if (k < .46) { const a = y * 1.9 + (r() < .5 ? 0 : Math.PI); return [Math.cos(a) * R + gauss() * .05, y, Math.sin(a) * R + gauss() * .05]; }
  if (k < .64) { const yy = Math.round(y / .26) * .26, a = yy * 1.9, t = r() * 2 - 1; return [Math.cos(a) * R * t, yy + gauss() * .01, Math.sin(a) * R * t]; }
  return [gauss() * 1.0, y, gauss() * .8];
}

/* 4 — two kidney-shaped beans, 5 — blob (rounded bear-like silhouette) */
function beanPoint() {
  const d = sphereDir(), A = r() < .5;
  let x = d[0] * .4, y = d[1] * .74, z = d[2] * .34;
  x += .2 * (1 - Math.pow(y / .74, 2)) * -1 * (A ? 1 : -1) * .6;
  if (x * (A ? 1 : -1) > .2) x -= .07 * Math.exp(-y * y / .12) * (A ? 1 : -1);
  const n = .035 * ridge(noise(x * 9 + 1, y * 9, z * 9)); x += d[0] * n; y += d[1] * n; z += d[2] * n;
  const ang = A ? .5 : -.45, ca = Math.cos(ang), sa = Math.sin(ang);
  const rx = x * ca - y * sa, ry = x * sa + y * ca;
  return A ? [rx - .72, ry + .55, z] : [rx + .72, ry - .35, z];
}
const BLOBS = [[0, .2, 0, .66, .5], [-.52, .8, -.05, .28, .09], [.52, .8, -.05, .28, .09], [-.46, -.62, 0, .42, .2], [.46, -.62, 0, .42, .2]];
function blobPoint() {
  let q = r(), i = 0, acc = 0; for (; i < BLOBS.length; i++) { acc += BLOBS[i][4]; if (q <= acc) break; } const b = BLOBS[Math.min(i, 4)];
  const d = sphereDir(), n = .04 * ridge(noise(d[0] * 5 + i, d[1] * 5, d[2] * 5));
  return [b[0] + d[0] * (b[3] + n), b[1] + d[1] * (b[3] + n), b[2] + d[2] * (b[3] + n)];
}

/* build buffers */
const SH = Array.from({ length: 6 }, () => new Float32Array(N * 3));
const NRM = new Float32Array(N * 3), RS = new Float32Array(N * 2);
for (let i = 0; i < N; i++) {
  const b = brainPoint(); SH[0].set(b.slice(0, 3), i * 3); NRM.set(b.slice(3), i * 3);
  SH[1].set(nebulaPoint(), i * 3); SH[2].set(headPoint(), i * 3); SH[3].set(helixPoint(), i * 3);
  SH[4].set(beanPoint(), i * 3); SH[5].set(blobPoint(), i * 3);
  RS[i * 2] = r(); RS[i * 2 + 1] = .8 + r() * 1.6;
}

/* ======================================================================
   WebGL
   ====================================================================== */
const canvas = $('#gl');
const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
let prog, U = {};
const VS = `
precision highp float;
attribute vec3 a0,a1,a2,a3,a4,a5,aN; attribute vec2 aR;
uniform vec3 uWa,uWb; uniform mat4 uMVP; uniform mat3 uRot;
uniform float uTime,uTurb,uKeep,uSize,uJit,uDpr,uNeon,uAlpha;
varying vec3 vC; varying float vA;
void main(){
  vec3 p=a0*uWa.x+a1*uWa.y+a2*uWa.z+a3*uWb.x+a4*uWb.y+a5*uWb.z;
  float s=aR.x,t=uTime;
  p+=vec3(sin(t*.6+s*40.+p.y*3.),cos(t*.5+s*31.+p.z*3.),sin(t*.55+s*27.+p.x*3.))*uJit*(.4+s);
  p+=vec3(sin(s*91.+t*.7),cos(s*57.-t*.6),sin(s*33.+t*.5))*uTurb*(.5+s)+normalize(p+1e-4)*uTurb*.7*s;
  vec4 c=uMVP*vec4(p,1.); gl_Position=c;
  float vis=clamp((uKeep-s)*30.,0.,1.);
  gl_PointSize=clamp(aR.y*uSize*uDpr*(5.2/c.w),1.,9.);
  vec3 n=normalize(uRot*aN);
  float lit=clamp(dot(n,normalize(vec3(-.35,.75,.55)))*.5+.5,0.,1.);
  float light=mix(.72,lit,uWa.x);
  float tw=.78+.22*sin(t*2.1+s*100.);
  vec3 moss=mix(vec3(.03,.24,.07),vec3(.5,1.,.34),pow(light,1.6)*1.2);
  vec3 neon=mix(vec3(.12,.92,.14),vec3(.72,1.,.22),s);
  vC=mix(moss,neon,uNeon)*tw;
  vA=uAlpha*vis*(.5+.5*light)*clamp(1.15-c.w*.06,.35,1.);
}`;
const FS = `
precision mediump float; varying vec3 vC; varying float vA;
void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard;
  float a=smoothstep(.5,.1,d)*vA; gl_FragColor=vec4(vC*a,a*.7); }`;

function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
function initGL() {
  prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  ['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'aN', 'aR'].forEach((n, i) => gl.bindAttribLocation(prog, i, n));
  gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  ['uWa', 'uWb', 'uMVP', 'uRot', 'uTime', 'uTurb', 'uKeep', 'uSize', 'uJit', 'uDpr', 'uNeon', 'uAlpha'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
  const bind = (i, data, size) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 0, 0); };
  SH.forEach((d, i) => bind(i, d, 3)); bind(6, NRM, 3); bind(7, RS, 2);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.disable(gl.DEPTH_TEST);
}
let glOK = false;
try { if (!gl) throw 0; initGL(); glOK = true; } catch (e) { console.warn('WebGL unavailable', e); canvas.style.display = 'none'; }

/* tiny matrix helpers (column-major) */
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + rr] * b[c * 4 + k]; o[c * 4 + rr] = s; } return o; };
const persp = (fov, asp, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
const trans = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
const rotY = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
const rotX = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
const rotZ = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
const scl = k => new Float32Array([k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, 0, 0, 0, 1]);

/* ======================================================================
   Particle keyframes: s = scroll position in viewport-heights
   sh = shape, a = alpha, keep = fraction of particles shown, x/y = offset,
   sc = scale, neon = moss(0)→neon(1), size, spin = rotation speed, jit = shimmer
   ====================================================================== */
const KD = { a: 1, keep: 1, x: 0, y: 0, sc: 1, neon: 0, size: 1, spin: 1, jit: .014, rz: 0 };
const K = (s, sh, o = {}) => Object.assign({ s, sh }, KD, o);
const HEAD = { a: .9, keep: .42, sc: .86, y: .16, neon: 1, spin: 0, size: 1, jit: .004 };
const DOTS = { a: .9, keep: .5, sc: 1.7, neon: .45, size: .8, spin: .15 };
const HELIX = { a: .85, keep: .6, sc: 1, neon: .7, size: .9, spin: .35 };
const BEAN = { a: 1, keep: .5, y: .5, sc: .8, neon: 1, size: 1, spin: .45 };
const KF = [
  K(0, 0, { x: .55, sc: 1.15, spin: .55, rz: .18, size: 1.7 }),
  K(.5, 0, { x: .55, sc: 1.15, spin: .55, rz: .18, size: 1.7 }),
  K(1.15, 0, { x: 0, sc: 1.4, spin: .55, rz: .1, size: 1.7 }),
  K(2.0, 1, { a: .85, keep: .55, sc: 1.15, neon: .55, size: .9 }),
  K(3.0, 1, { a: .55, keep: .4, sc: 1.15, neon: .4, size: .8 }),
  K(3.9, 2, HEAD), K(4.7, 2, HEAD),
  K(5.4, 1, DOTS), K(6.1, 1, DOTS),
  K(6.9, 3, HELIX), K(7.9, 3, HELIX),
  K(8.5, 3, { ...HELIX, a: 0 }),
  K(9.9, 4, { ...BEAN, a: 0 }),
  K(10.4, 4, BEAN),
  K(10.8, 4, BEAN),
  K(11.25, 5, BEAN),
  K(11.5, 5, BEAN),
  K(11.9, 5, { ...BEAN, a: 0 }),
];
const NUM = ['a', 'keep', 'x', 'y', 'sc', 'neon', 'size', 'spin', 'jit', 'rz'];

function sample(s) {
  let i = 0; while (i < KF.length - 2 && s > KF[i + 1].s) i++;
  const A = KF[i], B = KF[i + 1], f = clamp((s - A.s) / (B.s - A.s)), t = sm(f), o = { turb: 0, wa: [0, 0, 0], wb: [0, 0, 0] };
  NUM.forEach(k => o[k] = lerp(A[k], B[k], t));
  const w = [0, 0, 0, 0, 0, 0]; w[A.sh] += 1 - t; w[B.sh] += t;
  o.wa = w.slice(0, 3); o.wb = w.slice(3);
  if (A.sh !== B.sh) o.turb = 4 * t * (1 - t) * 1.1;
  return o;
}

const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => { ptr.tx = (e.clientX / W - .5) * 2; ptr.ty = (.5 - e.clientY / H) * 2; }, { passive: true });

function resizeGL() {
  DPR = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
  if (glOK) gl.viewport(0, 0, canvas.width, canvas.height);
}
function drawGL(s, time, intro) {
  if (!glOK) return;
  const p = sample(s);
  const asp = W / H, fit = asp < 1.1 ? clamp(asp / 1.3, .5, 1) : 1;
  const yaw = time * .11 * p.spin + ptr.x * .22 + s * .12 * p.spin, pitch = ptr.y * .12 + Math.sin(time * .2) * .06 * p.spin;
  const rotM = mul(rotY(yaw), mul(rotX(pitch), rotZ(p.rz)));
  const model = mul(trans(p.x * Math.min(1, asp / 1.5) + ptr.x * .06, p.y * 1 + ptr.y * .04, 0), mul(rotM, scl(p.sc * fit)));
  const mvp = mul(persp(35 * Math.PI / 180, asp, .1, 60), mul(trans(0, 0, -6), model));
  const R = rotM; const r3 = new Float32Array([R[0], R[1], R[2], R[4], R[5], R[6], R[8], R[9], R[10]]);
  gl.useProgram(prog);
  gl.uniform3fv(U.uWa, p.wa); gl.uniform3fv(U.uWb, p.wb);
  gl.uniformMatrix4fv(U.uMVP, false, mvp); gl.uniformMatrix3fv(U.uRot, false, r3);
  gl.uniform1f(U.uTime, time); gl.uniform1f(U.uTurb, p.turb); gl.uniform1f(U.uKeep, p.keep);
  gl.uniform1f(U.uSize, p.size * (asp < 1.1 ? .85 : 1)); gl.uniform1f(U.uJit, p.jit); gl.uniform1f(U.uDpr, DPR);
  gl.uniform1f(U.uNeon, p.neon); gl.uniform1f(U.uAlpha, p.a * intro);
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.POINTS, 0, N);
}

/* ======================================================================
   2D network lines (scene 02)
   ====================================================================== */
const net = $('#net'), nctx = net.getContext('2d');
const NODES = Array.from({ length: 15 }, () => ({ x: r(), y: r(), vx: (r() - .5) * .015, vy: (r() - .5) * .015, p: r() * 6 }));
const EDGES = []; NODES.forEach((_, i) => { EDGES.push([i, (i + 1) % NODES.length]); EDGES.push([i, (i + 4) % NODES.length]); if (i % 3 === 0) EDGES.push([i, (i + 7) % NODES.length]); });
function resizeNet() { net.width = Math.round(W * DPR); net.height = Math.round(H * DPR); }
function drawNet(alpha, dt, time) {
  nctx.clearRect(0, 0, net.width, net.height);
  if (alpha < .01) return;
  const w = net.width, h = net.height;
  NODES.forEach(n => { n.x += n.vx * dt; n.y += n.vy * dt; if (n.x < -.1 || n.x > 1.1) n.vx *= -1; if (n.y < -.1 || n.y > 1.1) n.vy *= -1; });
  nctx.lineWidth = Math.max(1, DPR);
  EDGES.forEach(([a, b]) => {
    const A = NODES[a], B = NODES[b], g = nctx.createLinearGradient(A.x * w, A.y * h, B.x * w, B.y * h);
    g.addColorStop(0, `rgba(80,235,90,${.55 * alpha})`); g.addColorStop(.5, `rgba(60,200,80,${.12 * alpha})`); g.addColorStop(1, `rgba(80,235,90,${.55 * alpha})`);
    nctx.strokeStyle = g; nctx.beginPath(); nctx.moveTo(A.x * w, A.y * h); nctx.lineTo(B.x * w, B.y * h); nctx.stroke();
  });
  NODES.forEach(n => {
    const rr = (3 + Math.sin(time * 2 + n.p) * 1) * DPR, g = nctx.createRadialGradient(n.x * w, n.y * h, 0, n.x * w, n.y * h, rr * 5);
    g.addColorStop(0, `rgba(190,255,150,${.9 * alpha})`); g.addColorStop(.25, `rgba(80,240,90,${.45 * alpha})`); g.addColorStop(1, 'rgba(60,220,80,0)');
    nctx.fillStyle = g; nctx.beginPath(); nctx.arc(n.x * w, n.y * h, rr * 5, 0, 6.2832); nctx.fill();
  });
}

/* ======================================================================
   Scroll-scrubbed text (word by word reveal)
   ====================================================================== */
function scrubInit(el) {
  const words = [], frag = document.createDocumentFragment();
  [...el.childNodes].forEach(n => {
    if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach(tok => {
      if (!tok) return; if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
      const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = tok; frag.appendChild(sp); words.push(sp);
    });
    else if (n.nodeName === 'BR') frag.appendChild(n.cloneNode());
    else { const sp = document.createElement('span'); sp.className = 'w'; sp.appendChild(n.cloneNode(true)); frag.appendChild(sp); words.push(sp); }
  });
  el.textContent = ''; el.appendChild(frag); el._w = words; el._p = -1;
}
function scrub(el, p) {
  if (Math.abs(p - el._p) < .002) return; el._p = p;
  const w = el._w, n = w.length;
  for (let i = 0; i < n; i++) { const o = clamp((p * (n + 2.5) - i) / 2.5); w[i].style.opacity = (.1 + .9 * o).toFixed(3); w[i].style.filter = o < .98 ? `blur(${((1 - o) * 5).toFixed(1)}px)` : 'none'; }
}
const SC = {}; $$('[data-scrub]').forEach(el => { scrubInit(el); SC[el.dataset.scrub] = el; });

/* ======================================================================
   Scene refs + helpers
   ====================================================================== */
const el = id => document.getElementById(id);
const S = { hero: el('hero'), know: el('know'), face: el('face'), tailored: el('tailored'), cards: el('cards'), about: el('about'), contact: el('contact'), foot: el('foot') };
const bgHero = $('.bg-hero'), bgSwirl = $('.bg-swirl'), beam = $('.beam'), gTop = $('.glow-top'), gBot = $('.glow-bottom'), faceBack = $('.face-back');
const heroL = $('.hero-l'), heroR = $('.hero-r'), knowBtn = $('.know-btn'), knowR = $('.know-r'), faceFront = $('.face-front');
const gcards = $$('.gcard'), aboutCol = $('.about-col'), contactC = $('.contact-c'), scanline = $('.scanline');
const dockLinks = $$('.dock a');
let aboutH = 0;
function measure() { aboutH = aboutCol.offsetHeight; }

function show(node, o) { o = clamp(o); node.style.opacity = o.toFixed(3); node.style.visibility = o < .005 ? 'hidden' : 'visible'; node.style.pointerEvents = o > .5 ? 'auto' : 'none'; }

function update(s, time) {
  // ---- 01 hero ------------------------------------------------------
  const hx = sm(seg(s, .3, 1.2)), heroO = 1 - sm(seg(s, .95, 1.35));
  show(S.hero, heroO);
  heroL.style.transform = `translate3d(${-hx * 70}vw,0,0)`;
  heroR.style.transform = `translate3d(${-hx * 92}vw,${-hx * 6}vh,0) scale(${1 + hx * .25})`;
  heroR.style.transformOrigin = '0 0';
  bgHero.style.opacity = (1 - sm(seg(s, .7, 1.9))).toFixed(3);

  // ---- 02 know your systems ----------------------------------------
  const knowO = sm(seg(s, 1.75, 2.0)) * (1 - sm(seg(s, 3.0, 3.4)));
  show(S.know, knowO); scrub(SC.know, seg(s, 1.85, 2.7));
  const kb = sm(seg(s, 2.6, 3.0)); knowBtn.style.opacity = kb; knowR.style.opacity = kb; knowR.style.transform = `translateY(${(1 - kb) * 20}px)`;
  // beam rises, then splits into top/bottom glows around the face card
  const grow = sm(seg(s, 2.0, 2.8)), collapse = 1 - sm(seg(s, 3.1, 3.7));
  beam.style.opacity = (grow * collapse).toFixed(3); beam.style.transform = `translateX(-50%) scaleY(${(grow * (.55 + .45 * collapse)).toFixed(3)}) scaleX(${(1 + (1 - collapse) * 1.4).toFixed(3)})`;
  const cardIn = sm(seg(s, 3.4, 4.0)), cardOut = sm(seg(s, 4.55, 5.05)), glowO = sm(seg(s, 3.3, 3.9)) * (1 - sm(seg(s, 4.6, 5.1)));
  gTop.style.opacity = glowO.toFixed(3); gBot.style.opacity = glowO.toFixed(3);

  // ---- 03 face card -------------------------------------------------
  const faceO = cardIn * (1 - cardOut), fs = lerp(.72, 1, cardIn) * lerp(1, 1.1, cardOut);
  faceBack.style.opacity = faceO.toFixed(3); faceBack.style.transform = `translate(-50%,-50%) scale(${fs.toFixed(4)})`;
  show(S.face, faceO); faceFront.style.transform = `translate(-50%,-50%) scale(${fs.toFixed(4)})`;
  scanline.style.setProperty('--sy', (50 + Math.sin(time * 1.4) * 22).toFixed(1) + '%');

  // ---- 04 tailored --------------------------------------------------
  show(S.tailored, sm(seg(s, 5.0, 5.25)) * (1 - sm(seg(s, 6.0, 6.4)))); scrub(SC.tailored, seg(s, 5.1, 5.75));

  // ---- 05 glass card carousel --------------------------------------
  const cIn = sm(seg(s, 6.3, 6.95)), cOut = sm(seg(s, 7.85, 8.35)), c = 2 * seg(s, 6.9, 7.8);
  show(S.cards, cIn * (1 - cOut));
  const gap = (W < 760 ? .62 : .36) * W;
  gcards.forEach((g, i) => {
    const d = i - c, ad = Math.abs(d), x = d * gap, ry = -d * 34, z = -ad * 300 - (1 - cIn) * 500;
    g.style.opacity = clamp(1 - Math.max(0, ad - 1.25)).toFixed(3);
    g.style.transform = `translate3d(${x.toFixed(1)}px,${(-cOut * H * .9 + (1 - cIn) * 70).toFixed(1)}px,${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${(1 - ad * .08).toFixed(3)})`;
  });

  // ---- 06 about + bento --------------------------------------------
  const aboutO = sm(seg(s, 8.0, 8.4)) * (1 - sm(seg(s, 9.7, 10.15)));
  show(S.about, aboutO); scrub(SC.about, seg(s, 8.15, 8.75));
  const enter = 1 - sm(seg(s, 8.0, 8.7)), scrollUp = sm(seg(s, 8.9, 9.7)), travel = Math.max(0, aboutH - H * .9);
  aboutCol.style.transform = `translate3d(-50%,${(enter * H * .55 - scrollUp * travel).toFixed(1)}px,0)`;
  bgSwirl.style.opacity = (sm(seg(s, 9.6, 10.3)) * (1 - sm(seg(s, 11.4, 11.9))) * .9).toFixed(3);

  // ---- 07 contact ---------------------------------------------------
  const contactO = sm(seg(s, 10.15, 10.5)) * (1 - sm(seg(s, 11.3, 11.6)));
  show(S.contact, contactO); scrub(SC.contact, seg(s, 10.25, 10.8));
  contactC.style.transform = `translateY(${(1 - sm(seg(s, 10.15, 10.7))) * 30}px)`;

  // ---- 08 footer ----------------------------------------------------
  show(S.foot, sm(seg(s, 11.5, 11.8))); scrub(SC.foot, seg(s, 11.55, 12));

  // ---- dock highlight ----------------------------------------------
  dockLinks.forEach(a => { const [lo, hi] = a.dataset.range.split(',').map(Number); a.classList.toggle('on', s >= lo && s < hi); });
}

/* ======================================================================
   Main loop
   ====================================================================== */
let smoothS = -1, last = performance.now(), t0 = last;
function frame(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  const target = scrollY / H;
  if (smoothS < 0) smoothS = target;
  smoothS += (target - smoothS) * (reduced ? 1 : 1 - Math.exp(-dt * 5.5));
  if (Math.abs(target - smoothS) < .0004) smoothS = target;
  ptr.x += (ptr.tx - ptr.x) * (1 - Math.exp(-dt * 3)); ptr.y += (ptr.ty - ptr.y) * (1 - Math.exp(-dt * 3));
  const time = (now - t0) / 1000, intro = sm(time / 2.2);
  update(smoothS, time);
  drawGL(smoothS, time, intro);
  drawNet((sm(seg(smoothS, 1.3, 2.0)) * (1 - sm(seg(smoothS, 2.9, 3.4)))), dt, time);
  requestAnimationFrame(frame);
}

function layout() {
  W = innerWidth; H = innerHeight; scroller.style.height = ((S_MAX + 1) * H) + 'px';
  resizeGL(); resizeNet(); measure();
}
addEventListener('resize', layout);
layout();

/* navigation: any [data-goto] jumps to a point on the timeline */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-goto]'); if (!a) return; e.preventDefault();
  scrollTo({ top: parseFloat(a.dataset.goto) * H, behavior: reduced ? 'auto' : 'smooth' });
});
$('#year').textContent = new Date().getFullYear();

/* debug helper: window.__goto(5.2) jumps instantly */
window.__goto = v => { scrollTo(0, v * H); smoothS = v; };

requestAnimationFrame(frame);
})();
