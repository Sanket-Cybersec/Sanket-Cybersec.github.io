/*
  Sanket J. Jagtap — Cybersecurity Research & Responsible Disclosure Portfolio
  Scroll-driven WebGL particle story (no external dependencies; works from file://).

  ==============================================================================
  QUICK EDIT GUIDE — EVERYTHING YOU NEED TO UPDATE IS RIGHT AT THE TOP BELOW!
  ==============================================================================
  1) RECOGNITIONS         -> Add/edit recognitions, letters, URLs & logos.
                             (Automatically updates BOTH the DNA Recognition Cards
                              AND the Scrolling Company Logo Carousel!)
  2) EXTRA_CAROUSEL_LOGOS -> Add any extra company logo ONLY to the scrolling bar.
  3) CERTIFICATIONS       -> Add new certifications whenever you earn them.
  ==============================================================================
*/
(() => {
'use strict';

/* ████████████████████████████████████████████████████████████████████████████
   [1] EDIT HERE — RECOGNITIONS & APPRECIATIONS
   ----------------------------------------------------------------------------
   To add a NEW recognition:
   1. Copy the template block at the bottom of this list.
   2. Paste it inside the [ ... ] array and fill in your details.
   3. Save! The card, numbering, modal viewer, dots, AND scrolling company logo
      carousel will all update automatically.
   ████████████████████████████████████████████████████████████████████████████ */
const RECOGNITIONS = [
  {
    id: 'nasa',
    org: 'NASA',
    carouselName: 'NASA',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/NASA_logo.svg',
    logoFallback: 'https://www.google.com/s2/favicons?domain=nasa.gov&sz=128',
    award: 'Letter of Recognition',
    description: 'Formally recognised by NASA for responsibly identifying and reporting a security vulnerability within NASA\'s digital ecosystem.',
    documentType: 'PDF LETTER',
    documentUrl: 'assets/recognitions/nasa-letter-of-recognition.pdf',
    externalUrl: 'https://bugcrowd.com/nasa-vdp',
    note: 'Replace assets/recognitions/nasa-letter-of-recognition.pdf with your official NASA Letter of Recognition.'
  },
  {
    id: 'philips',
    org: 'Philips',
    carouselName: 'Philips',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Philips_logo_new.svg',
    logoFallback: 'https://www.google.com/s2/favicons?domain=philips.com&sz=128',
    award: 'Hall of Honor',
    description: 'Inducted into the Philips Hall of Honor for responsible vulnerability disclosure contributing to the protection of Philips systems.',
    documentType: 'PDF / CERTIFICATE',
    documentUrl: 'assets/recognitions/philips-hall-of-honor.pdf',
    externalUrl: 'https://www.philips.com/a-w/security/coordinated-vulnerability-disclosure/hall-of-honors.html',
    note: 'Replace assets/recognitions/philips-hall-of-honor.pdf with your Philips Hall of Honor screenshot or certificate.'
  },
  {
    id: 'moe-nz',
    short: 'MoE NZ',
    org: 'Ministry of Education, New Zealand',
    carouselName: 'Ministry of Education – New Zealand',
    logo: 'https://www.education.govt.nz/themes/custom/moe/logo.svg',
    logoFallback: 'https://www.google.com/s2/favicons?domain=education.govt.nz&sz=128',
    award: 'Acknowledgement & Appreciation Letter',
    description: 'Received an official Acknowledgement and Appreciation Letter from the Government of New Zealand\'s Ministry of Education for responsible security reporting.',
    documentType: 'PDF LETTER',
    documentUrl: 'assets/recognitions/moe-nz-acknowledgement-letter.pdf',
    externalUrl: 'https://www.education.govt.nz/',
    note: 'Replace assets/recognitions/moe-nz-acknowledgement-letter.pdf with your official Ministry of Education NZ letter.'
  },
  {
    id: 'leiden',
    org: 'Leiden University',
    carouselName: 'Leiden University',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Leiden_University_seal.svg',
    logoFallback: 'https://www.google.com/s2/favicons?domain=universiteitleiden.nl&sz=128',
    award: 'Appreciation Letter',
    description: 'Awarded an official Appreciation Letter by Leiden University for responsibly disclosing a security issue and helping strengthen institutional security.',
    documentType: 'PDF LETTER',
    documentUrl: 'assets/recognitions/leiden-university-appreciation-letter.pdf',
    externalUrl: 'https://www.universiteitleiden.nl/en/responsible-disclosure',
    note: 'Replace assets/recognitions/leiden-university-appreciation-letter.pdf with your official Leiden University Appreciation Letter.'
  },
  {
    id: 'qwilr',
    org: 'Qwilr',
    carouselName: 'Qwilr',
    logo: 'https://www.google.com/s2/favicons?domain=qwilr.com&sz=128',
    logoFallback: 'https://qwilr.com/favicon.ico',
    award: 'Hall of Fame',
    description: 'Recognised in the Qwilr Security Hall of Fame for identifying and responsibly reporting a vulnerability in their web platform.',
    documentType: 'PDF / CERTIFICATE',
    documentUrl: 'assets/recognitions/qwilr-hall-of-fame.pdf',
    externalUrl: 'https://qwilr.com/security/',
    note: 'Replace assets/recognitions/qwilr-hall-of-fame.pdf with your Qwilr Hall of Fame proof or screenshot.'
  },
  {
    id: 'kit',
    short: 'KIT',
    org: 'KIT — Karlsruhe Institute of Technology',
    carouselName: 'KIT – Karlsruhe Institute of Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Logo_KIT.svg',
    logoFallback: 'https://www.google.com/s2/favicons?domain=kit.edu&sz=128',
    award: 'Letter of Acknowledgment',
    description: 'Issued a formal Letter of Acknowledgment by the Karlsruhe Institute of Technology for responsible vulnerability disclosure.',
    documentType: 'PDF LETTER',
    documentUrl: 'assets/recognitions/kit-letter-of-acknowledgment.pdf',
    externalUrl: 'https://www.kit.edu/english/',
    note: 'Replace assets/recognitions/kit-letter-of-acknowledgment.pdf with your official KIT Letter of Acknowledgment.'
  },
  {
    id: 'nokia',
    org: 'Nokia',
    carouselName: 'Nokia',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Nokia_wordmark.svg',
    logoFallback: 'https://www.google.com/s2/favicons?domain=nokia.com&sz=128',
    award: 'Hall of Fame',
    description: 'Listed in the Nokia Security Hall of Fame for responsibly disclosing a vulnerability and supporting infrastructure resilience.',
    documentType: 'PDF / CERTIFICATE',
    documentUrl: 'assets/recognitions/nokia-hall-of-fame.pdf',
    externalUrl: 'https://www.nokia.com/notices/responsible-disclosure/',
    note: 'Replace assets/recognitions/nokia-hall-of-fame.pdf with your Nokia Hall of Fame confirmation.'
  },
  {
    id: 'lg',
    short: 'LG',
    org: 'LG Electronics',
    carouselName: 'LG Electronics',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/LG_logo_%282015%29.svg',
    logoFallback: 'https://www.google.com/s2/favicons?domain=lg.com&sz=128',
    award: 'Letter of Appreciation',
    description: 'Honoured with a Letter of Appreciation from LG Electronics in recognition of responsible security research and disclosure.',
    documentType: 'PDF LETTER',
    documentUrl: 'assets/recognitions/lg-electronics-appreciation-letter.pdf',
    externalUrl: 'https://lgsecurity.lge.com/',
    note: 'Replace assets/recognitions/lg-electronics-appreciation-letter.pdf with your official LG Electronics Letter of Appreciation.'
  }

  /* ---- COPY-PASTE TEMPLATE FOR A NEW RECOGNITION (uncomment & edit) ----
  ,{
    id: 'company-slug',                                       // unique short ID (no spaces)
    org: 'New Company Name',                                  // title shown on recognition card
    carouselName: 'New Company Name',                         // label shown in scrolling logo bar
    logo: 'https://example.com/logo.svg',                     // official logo URL or 'assets/logos/company.png'
    logoFallback: 'https://www.google.com/s2/favicons?domain=example.com&sz=128',
    award: 'Hall of Fame / Letter of Appreciation',           // award title
    description: 'Short description of your responsible disclosure.',
    documentType: 'PDF LETTER',                               // e.g. 'PDF LETTER' or 'IMAGE / CERTIFICATE'
    documentUrl: 'assets/recognitions/company-letter.pdf',    // your PDF or image file path
    externalUrl: 'https://example.com/security/hall-of-fame', // optional official URL (or '' to hide)
    note: 'Official recognition document.'
  }
  ------------------------------------------------------------------------ */
];

/* ████████████████████████████████████████████████████████████████████████████
   [2] EDIT HERE — EXTRA COMPANY LOGOS FOR THE SCROLLING LOGO CAROUSEL
   ----------------------------------------------------------------------------
   Note: Every company in `RECOGNITIONS` above is ALREADY included in the
   scrolling logo carousel automatically!
   Only add items here if you want to show an EXTRA company logo in the
   scrolling carousel WITHOUT creating a Recognition Card for it.
   ████████████████████████████████████████████████████████████████████████████ */
const EXTRA_CAROUSEL_LOGOS = [
  /* ---- COPY-PASTE TEMPLATE FOR AN EXTRA SCROLLING LOGO (uncomment & edit) ----
  {
    name: 'New Company Name',
    logo: 'https://example.com/logo.svg', // or 'assets/logos/new-company.png'
    logoFallback: 'https://www.google.com/s2/favicons?domain=example.com&sz=128',
    url: '' // optional external URL when clicked (leave '' if not clickable)
  }
  ----------------------------------------------------------------------------- */
];

/* ████████████████████████████████████████████████████████████████████████████
   [3] EDIT HERE — CERTIFICATIONS
   ----------------------------------------------------------------------------
   Whenever you complete a new certification, just copy-paste the template
   block below inside `CERTIFICATIONS` and save. No HTML or CSS editing needed!
   ████████████████████████████████████████████████████████████████████████████ */
const CERTIFICATIONS = [
  {
    title: 'Certified Red Team Analyst (CRTA)',
    issuer: 'CyberWarFare Labs',
    date: 'FEB 2026',
    description: 'Hands-on red teaming certification covering Active Directory enumeration, lateral movement, privilege escalation, and adversary simulation.',
    certificateUrl: 'assets/certifications/crta-certificate.pdf', // Replace with your PDF/image or set '' to hide button
    verifyUrl: ''                                                 // Paste your credential verification URL here (optional)
  }

  /* ---- COPY-PASTE TEMPLATE FOR A NEW CERTIFICATION (uncomment & edit) ----
  ,{
    title: 'Certification Name (e.g., eJPT / PNPT / OSCP)',
    issuer: 'Issuing Organisation',
    date: 'MONTH YEAR',
    description: 'One-line summary of the skills validated by this certification.',
    certificateUrl: 'assets/certifications/your-certificate.pdf', // or '' to hide
    verifyUrl: 'https://verify.example.com/credential-id'         // or '' to hide
  }
  ------------------------------------------------------------------------- */
];


/* ======================================================================
   CORE ENGINE BELOW — NO NEED TO EDIT BELOW THIS LINE FOR CONTENT UPDATES
   ====================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = x => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const seg = (s, a, b) => clamp((s - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const pad2 = n => String(n).padStart(2, '0');

/* Build Recognition Lookup Map with automatic numbering */
const CARD_COUNT = RECOGNITIONS.length;
const REC_MAP = Object.fromEntries(
  RECOGNITIONS.map((item, idx) => [
    item.id,
    { ...item, cardIndex: idx, index: `${pad2(idx + 1)} / ${pad2(CARD_COUNT)}` }
  ])
);

/* ======================================================================
   Dynamic DOM Rendering (Recognitions, Scrolling Logo Carousel, Certifications)
   ====================================================================== */
/* Logo loader: primary URL -> fallback URL -> generated monogram (never a broken image) */
function monogram(rec) {
  const raw = rec.short || (rec.org || '').split(/[\s—,–-]+/)[0] || '?';
  const txt = raw.slice(0, 8).replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 48"><text x="80" y="31" text-anchor="middle" font-family="Inter Tight,Arial,sans-serif" font-weight="600" font-size="${txt.length > 5 ? 20 : 26}" letter-spacing="1" fill="#0b3d1a">${txt}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
function attachLogo(img, rec) {
  const chain = [rec.logo, rec.logoFallback].filter(Boolean);
  let i = 0;
  img.onerror = () => {
    i++;
    if (i < chain.length) { img.src = chain[i]; }
    else { img.onerror = null; img.src = monogram(rec); }
  };
  img.src = chain.length ? chain[0] : monogram(rec);
}
const canProbe = location.protocol === 'http:' || location.protocol === 'https:';
async function assetExists(url) {
  if (!url || !canProbe) return true;               // file:// can't be probed -> assume OK
  try { return (await fetch(url, { method: 'HEAD', cache: 'no-store' })).ok; }
  catch (e) { return true; }                         // offline / blocked -> don't block the user
}

const ARROW_SVG = '<svg viewBox="0 0 12 12"><path d="M3 9l6-6M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';

function renderRecognitions() {
  const stage = $('#rec-stage');
  stage.innerHTML = '';
  RECOGNITIONS.forEach((rec, idx) => {
    const info = REC_MAP[rec.id];
    const art = document.createElement('article');
    art.className = 'gcard';
    art.id = `rec-${rec.id}`;
    art.dataset.recId = rec.id;
    art.innerHTML = `
      <header>
        <img class="rec-card-logo" referrerpolicy="no-referrer" decoding="async" width="120" height="48" alt="${rec.org} logo">
        <span>[ ${info.index} ]</span>
      </header>
      <p class="rec-award">${rec.award}</p>
      <h3>${rec.org}</h3>
      <p>${rec.description}</p>
      <div class="card-actions">
        <button type="button" class="info-btn" data-open-rec="${rec.id}">
          <span>View Recognition</span>
          ${ARROW_SVG}
        </button>
      </div>
    `;
    attachLogo(art.querySelector('.rec-card-logo'), rec);
    stage.appendChild(art);
  });
}

function renderCarousel() {
  const track = $('#marquee-track');
  track.innerHTML = '';

  // Combine all recognitions + any extra standalone company logos
  const items = [
    ...RECOGNITIONS.map(r => ({
      name: r.carouselName || r.org,
      short: r.short,
      logo: r.logo,
      logoFallback: r.logoFallback,
      jumpRec: r.id,
      url: `#rec-${r.id}`
    })),
    ...EXTRA_CAROUSEL_LOGOS.map(e => ({
      name: e.name,
      logo: e.logo,
      logoFallback: e.logoFallback,
      jumpRec: null,
      url: e.url || ''
    }))
  ];

  const makeGroup = (isClone) => {
    const grp = document.createElement('div');
    grp.className = 'marquee-group';
    if (isClone) grp.setAttribute('aria-hidden', 'true');
    items.forEach(item => {
      const tag = item.jumpRec || item.url ? 'a' : 'div';
      const el = document.createElement(tag);
      el.className = 'org-card';
      if (tag === 'a') {
        el.href = item.url || '#';
        if (item.jumpRec) {
          el.dataset.jumpRec = item.jumpRec;
        } else if (item.url) {
          el.target = '_blank';
          el.rel = 'noopener noreferrer';
        }
        if (isClone) el.tabIndex = -1;
      }
      el.innerHTML = `
        <div class="org-logo-box"><img referrerpolicy="no-referrer" decoding="async" width="176" height="50" alt="${isClone ? '' : item.name + ' logo'}"></div>
        <span class="org-name">${item.name}</span>
      `;
      attachLogo(el.querySelector('img'), { logo: item.logo, logoFallback: item.logoFallback, short: item.short, org: item.name });
      grp.appendChild(el);
    });
    return grp;
  };

  track.appendChild(makeGroup(false));
  track.appendChild(makeGroup(true));
}

function renderCertifications() {
  const grid = $('#cert-grid');
  grid.innerHTML = '';
  CERTIFICATIONS.forEach((cert, idx) => {
    const card = document.createElement('article');
    card.className = 'cert-card';

    let actionsHTML = '';
    if (cert.certificateUrl) {
      actionsHTML += `<a class="cert-link-btn" data-probe="${cert.certificateUrl}" href="${cert.certificateUrl}" target="_blank" rel="noopener noreferrer"><span>View Certificate</span>${ARROW_SVG}</a>`;
    }
    if (cert.verifyUrl) {
      actionsHTML += `<a class="cert-link-btn secondary" href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer"><span>Verify Credential</span>${ARROW_SVG}</a>`;
    }

    card.innerHTML = `
      <div>
        <div class="cert-top">
          <span class="cert-idx">[ ${pad2(idx + 1)} ]</span>
          ${cert.date ? `<span class="cert-date">${cert.date}</span>` : ''}
        </div>
        <div style="margin-top:18px">
          ${cert.issuer ? `<p class="cert-issuer">${cert.issuer}</p>` : ''}
          <h3>${cert.title}</h3>
          ${cert.description ? `<p class="cert-desc">${cert.description}</p>` : ''}
        </div>
      </div>
      ${actionsHTML ? `<div class="cert-actions">${actionsHTML}</div>` : ''}
    `;
    grid.appendChild(card);
  });
  // Flag certificate files that are not uploaded yet instead of sending visitors to a 404 page
  $$('[data-probe]', grid).forEach(a => assetExists(a.dataset.probe).then(ok => {
    if (ok) return;
    a.classList.add('is-missing'); a.setAttribute('aria-disabled', 'true'); a.removeAttribute('href'); a.removeAttribute('target');
    a.title = 'Certificate file not uploaded yet — add it at ' + a.dataset.probe;
    a.querySelector('span').textContent = 'Certificate coming soon';
  }));
}

renderRecognitions();
renderCarousel();
renderCertifications();

/* ======================================================================
   Timeline & Viewport Setup
   ====================================================================== */
const params = new URLSearchParams(location.search);
const motionMQ = matchMedia('(prefers-reduced-motion: reduce)');
let reduced = motionMQ.matches;
motionMQ.addEventListener && motionMQ.addEventListener('change', e => { reduced = e.matches; document.documentElement.classList.toggle('reduced', reduced); });
document.documentElement.classList.toggle('reduced', reduced);
const mobile = matchMedia('(max-width:760px)').matches;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const N = +params.get('particles') || (mobile ? 45000 : 88000);

const REC_START = 5.20;
const REC_END = 9.30;
const S_MAX = 18.05;
const cardScrollPos = idx => CARD_COUNT <= 1 ? REC_START : REC_START + (idx / (CARD_COUNT - 1)) * (REC_END - REC_START);

let W = innerWidth, H = innerHeight, UH = innerHeight;   // UH = stable scroll unit (ignores mobile URL-bar height jitter)
let DPR = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75);
let drawN = N;                                          // adaptive particle budget
const scroller = $('.scroller');

/* ======================================================================
   Particle shape generation
   Shapes:
     0 = Animated Saturn + Rings
     1 = Nebula
     2 = Ambient Radar Dust
     3 = DNA Helix
     4 = 3D Brilliant-Cut Diamond (Contact — Let's Connect)
     5 = 3D Topological Security Horizon Wave (Footer)
   ====================================================================== */
function rng(seed) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const r = rng(20261206);
const gauss = () => (r() + r() + r() - 1.5) * 0.82;
function h3(x, y, z) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function noise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf), l = (a, b, t) => a + (b - a) * t;
  return l(
    l(l(h3(xi, yi, zi), h3(xi + 1, yi, zi), u), l(h3(xi, yi + 1, zi), h3(xi + 1, yi + 1, zi), u), v),
    l(l(h3(xi, yi, zi + 1), h3(xi + 1, yi, zi + 1), u), l(h3(xi, yi + 1, zi + 1), h3(xi + 1, yi + 1, zi + 1), u), v),
    w
  );
}
const ridge = n => 1 - Math.abs(2 * n - 1);
function sphereDir() {
  const u = r() * 2 - 1, a = r() * 6.2832, q = Math.sqrt(1 - u * u);
  return [q * Math.cos(a), u, q * Math.sin(a)];
}

/* 0 — JUPITER (refined)
   Banded gas giant: turbulent belts & zones, Great Spot, faint ring system and four orbiting moons.
   Tweak RING_SHARE (0 = no rings) or MOON_SHARE below. body tone 0..1, spot 2..3 (see shader). */
const RING_SHARE = 0.05, MOON_SHARE = 0.007;
const MOONS = [ { rad: 2.42, size: .030 }, { rad: 2.95, size: .026 }, { rad: 3.55, size: .042 }, { rad: 4.15, size: .038 } ]
  .map((m, i) => ({ ...m, a0: i * 1.9 + 0.6, speed: 0.44 / Math.pow(m.rad, 1.25) }));
const SPOT = { lat: -0.40, lon: 1.05, rx: .34, ry: .115 };

function jupiterTone(d) {
  const lat = Math.asin(d[1]), lon = Math.atan2(d[2], d[0]);
  // warp latitude so belt edges look turbulent rather than ruled
  const w = lat + 0.040 * (noise(d[0] * 5.0 + 3, d[1] * 12.0, d[2] * 5.0) - 0.5) * 2 + 0.010 * Math.sin(lon * 7 + lat * 26);
  let t = 0.56 + 0.27 * Math.sin(w * 17.0 + 0.5) + 0.13 * Math.sin(w * 41.0 + 1.3)
        + 0.20 * (ridge(noise(d[0] * 9.0, d[1] * 30.0, d[2] * 9.0)) - 0.5);
  t += 0.18 * Math.exp(-Math.pow(w / 0.14, 2));          // bright equatorial zone
  t *= 1 - 0.38 * Math.pow(Math.abs(d[1]), 3);           // darker polar caps
  t = clamp(t, 0.10, 1.0);
  // Great Spot: dark collar then bright core, with the belt swirled around it
  let dl = lon - SPOT.lon; dl = Math.atan2(Math.sin(dl), Math.cos(dl));
  const ex = dl / SPOT.rx, ey = (lat - SPOT.lat) / SPOT.ry, e2 = ex * ex + ey * ey;
  if (e2 < 1.0) return { tone: 2.0 + clamp(1.15 - e2 * 0.9, 0, 1), spot: true };
  if (e2 < 1.9) t *= 0.55 + 0.45 * (e2 - 1.0) / 0.9;
  return { tone: t, spot: false };
}

function saturnPoint() {            // (name kept so the keyframe tables below still read the same)
  const pick = r();
  if (pick < MOON_SHARE) {
    const m = MOONS[(r() * MOONS.length) | 0];
    const cx = Math.cos(m.a0) * m.rad, cz = Math.sin(m.a0) * m.rad;
    const d = sphereDir(), k = Math.cbrt(r()) * m.size;
    return [cx + d[0] * k, d[1] * k, cz + d[2] * k, 0, 1, 0, 2.0, m.speed];
  }
  if (pick < MOON_SHARE + RING_SHARE) {
    const bandPick = r();
    let rad, thick = 0.008;
    if (bandPick < 0.30)      { rad = 1.30 + r() * 0.22; thick = 0.05; }      // diffuse halo ring
    else if (bandPick < 0.86) { rad = 1.52 + r() * 0.26; }                    // main ring
    else                      { rad = 1.82 + r() * 0.50; thick = 0.02; }      // gossamer
    const ang = r() * 6.2831853;
    return [Math.cos(ang) * rad, gauss() * thick, Math.sin(ang) * rad, 0, 1, 0, 1.0, 0.44 / Math.pow(rad, 1.25)];
  }
  // rejection-sample by tone: dark belts get fewer particles, bright zones more (density = visible banding)
  let d, jt, tries = 0;
  do { d = sphereDir(); jt = jupiterTone(d); } while (!jt.spot && ++tries < 6 && r() > 0.16 + 0.84 * Math.pow(jt.tone, 1.4));
  const isHalo = r() < 0.035;
  const lift = isHalo ? (0.045 + r() * 0.04) : ((jt.tone > 1.5 ? 0.012 : (jt.tone - 0.5) * 0.034) + (r() - .5) * 0.02);
  const rad = 0.935 + r() * 0.045 + lift;
  // oblate: Jupiter's polar radius is ~93.5% of its equatorial radius
  return [d[0] * rad, d[1] * rad * 0.935, d[2] * rad, d[0], d[1], d[2], 0.0, isHalo ? 0.55 : jt.tone];
}

/* 1 — Nebula */
const WISPS = Array.from({ length: 16 }, () => ({
  b: [(r() - .5) * 8, (r() - .5) * 4.5, (r() - .5) * 3],
  d: [(r() - .5) * 2, (r() - .5) * 1.4, (r() - .5) * .6],
  f: 1.5 + r() * 3, ph: r() * 6.28, A: .25 + r() * .55, L: 2 + r() * 3.5
}));
function nebulaPoint() {
  if (r() < .24) {
    const w = WISPS[(r() * WISPS.length) | 0], t = r() - .5, s = gauss() * .1;
    return [
      w.b[0] + t * w.L * w.d[0] + Math.sin(t * w.f * 3 + w.ph) * w.A + s,
      w.b[1] + t * w.L * w.d[1] + Math.cos(t * w.f * 2.4 + w.ph) * w.A * .8 + s,
      w.b[2] + t * w.L * w.d[2] + Math.sin(t * w.f * 2 + w.ph * 2) * w.A * .6 + s
    ];
  }
  const cl = r() < .45;
  return cl ? [gauss() * 3.4, gauss() * 2.1, gauss() * 1.6 - .3] : [(r() - .5) * 11, (r() - .5) * 6.4, (r() - .5) * 4.5 - .4];
}

/* 2 — Subtle orbital dust */
function orbitDustPoint() {
  const rad = 1.6 + r() * 2.6;
  const ang = r() * 6.2832;
  return [Math.cos(ang) * rad, (r() - .5) * 2.4, Math.sin(ang) * rad - 0.5];
}

/* 3 — DNA helix */
function helixPoint() {
  const k = r(), y = (r() * 2 - 1) * 4.4, R = .62 + .12 * Math.sin(y * .7);
  if (k < .46) {
    const a = y * 1.9 + (r() < .5 ? 0 : Math.PI);
    return [Math.cos(a) * R + gauss() * .05, y, Math.sin(a) * R + gauss() * .05];
  }
  if (k < .64) {
    const yy = Math.round(y / .26) * .26, a = yy * 1.9, t = r() * 2 - 1;
    return [Math.cos(a) * R * t, yy + gauss() * .01, Math.sin(a) * R * t];
  }
  return [gauss() * 1.0, y, gauss() * .8];
}

/* 4 — 3D Brilliant-Cut Diamond (Contact — medium size) */
const DIA_SIDES = 8;
const DIA_TOP = [];
const DIA_MID = [];
const DIA_BOT = [0, -0.78, 0];
for (let i = 0; i < DIA_SIDES; i++) {
  const a1 = (i / DIA_SIDES) * Math.PI * 2;
  const a2 = ((i + 0.5) / DIA_SIDES) * Math.PI * 2;
  DIA_TOP.push([Math.cos(a1) * 0.52, 0.44, Math.sin(a1) * 0.52]); // flat octagonal table
  DIA_MID.push([Math.cos(a2) * 0.86, 0.12, Math.sin(a2) * 0.86]); // wider faceted girdle
}
const DIA_EDGES = [];
for (let i = 0; i < DIA_SIDES; i++) {
  const nxt = (i + 1) % DIA_SIDES;
  DIA_EDGES.push([DIA_TOP[i], DIA_TOP[nxt]]); // top table rim
  DIA_EDGES.push([DIA_MID[i], DIA_MID[nxt]]); // girdle rim
  DIA_EDGES.push([DIA_TOP[i], DIA_MID[i]]);   // crown facet edge 1
  DIA_EDGES.push([DIA_TOP[nxt], DIA_MID[i]]); // crown facet edge 2
  DIA_EDGES.push([DIA_MID[i], DIA_BOT]);      // pavilion edge to culet
}
function diamondPoint() {
  const pick = r();
  if (pick < 0.62) {
    // Crisp glowing diamond wireframe facet edges
    const e = DIA_EDGES[(r() * DIA_EDGES.length) | 0];
    const t = r();
    return [
      lerp(e[0][0], e[1][0], t) + gauss() * 0.012,
      lerp(e[0][1], e[1][1], t) + gauss() * 0.012,
      lerp(e[0][2], e[1][2], t) + gauss() * 0.012
    ];
  } else if (pick < 0.76) {
    // Subtle luminous top table surface
    const rad = Math.sqrt(r()) * 0.50;
    const ang = r() * Math.PI * 2;
    return [Math.cos(ang) * rad, 0.44 + gauss() * 0.008, Math.sin(ang) * rad];
  } else {
    // Shimmering crystalline facet fill across crown & pavilion faces
    const i = (r() * DIA_SIDES) | 0;
    const nxt = (i + 1) % DIA_SIDES;
    let u = r(), v = r();
    if (u + v > 1) { u = 1 - u; v = 1 - v; }
    const w = 1 - u - v;
    const tri = r() < 0.45
      ? [DIA_TOP[i], DIA_TOP[nxt], DIA_MID[i]]
      : [DIA_MID[i], DIA_MID[nxt], DIA_BOT];
    return [
      tri[0][0] * w + tri[1][0] * u + tri[2][0] * v + gauss() * 0.01,
      tri[0][1] * w + tri[1][1] * u + tri[2][1] * v + gauss() * 0.01,
      tri[0][2] * w + tri[1][2] * u + tri[2][2] * v + gauss() * 0.01
    ];
  }
}

/* 5 — 3D Topological Security Horizon Wave (Footer) */
function cyberWavePoint() {
  const gx = (r() - 0.5) * 5.4;
  const gz = (r() - 0.5) * 3.6;
  const snapX = r() < 0.55 ? Math.round(gx * 5) / 5 : gx;
  const snapZ = r() < 0.55 ? Math.round(gz * 5) / 5 : gz;
  const y = -0.65 + 0.28 * Math.sin(snapX * 1.15) * Math.cos(snapZ * 1.15) + 0.12 * ridge(noise(snapX * 0.9, snapZ * 0.9, 1.0));
  return [snapX + gauss() * 0.015, y + gauss() * 0.015, snapZ + gauss() * 0.015];
}

/* Build vertex buffers */
const SH = Array.from({ length: 6 }, () => new Float32Array(N * 3));
const NRM = new Float32Array(N * 3);
const RS = new Float32Array(N * 2);
const RING = new Float32Array(N * 2);

for (let i = 0; i < N; i++) {
  const sp = saturnPoint();
  SH[0].set(sp.slice(0, 3), i * 3);
  NRM.set(sp.slice(3, 6), i * 3);
  RING[i * 2] = sp[6];
  RING[i * 2 + 1] = sp[7];

  SH[1].set(nebulaPoint(), i * 3);
  SH[2].set(orbitDustPoint(), i * 3);
  SH[3].set(helixPoint(), i * 3);
  SH[4].set(diamondPoint(), i * 3);
  SH[5].set(cyberWavePoint(), i * 3);

  RS[i * 2] = r();
  RS[i * 2 + 1] = .8 + r() * 1.55;
}

/* ======================================================================
   WebGL Setup
   ====================================================================== */
const canvas = $('#gl');
const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
let prog, U = {};

const VS = `
precision highp float;
attribute vec3 a0,a1,a2,a3,a4,a5,aN;
attribute vec2 aR,aRing;
uniform vec3 uWa,uWb;
uniform mat4 uMVP;
uniform mat3 uRot;
uniform float uTime,uTurb,uKeep,uSize,uJit,uDpr,uNeon,uAlpha;
varying vec3 vC;
varying float vA;

void main(){
  float s = aR.x, t = uTime;
  vec3 satP = a0;
  vec3 satN = aN;
  float isOrb  = step(0.5, aRing.x);     // ring or moon
  float isMoon = step(1.5, aRing.x);
  float body   = 1.0 - isOrb;

  if(uWa.x > 0.001){
    float ang = (isOrb > 0.5) ? (t * aRing.y) : (t * 0.14);
    float ca = cos(ang), sa = sin(ang);
    satP = vec3(a0.x * ca - a0.z * sa, a0.y, a0.x * sa + a0.z * ca);
    if(isOrb < 0.5){
      satN = vec3(aN.x * ca - aN.z * sa, aN.y, aN.x * sa + aN.z * ca);
    } else {
      satP.y += sin(ang * 3.0 + s * 25.0) * 0.008 * (1.0 - isMoon);
    }
  }

  vec3 p = satP*uWa.x + a1*uWa.y + a2*uWa.z + a3*uWb.x + a4*uWb.y + a5*uWb.z;

  p += vec3(sin(t*.6+s*40.+p.y*3.), cos(t*.5+s*31.+p.z*3.), sin(t*.55+s*27.+p.x*3.)) * uJit * (.4+s);
  p += vec3(sin(s*91.+t*.7), cos(s*57.-t*.6), sin(s*33.+t*.5)) * uTurb * (.5+s) + normalize(p+1e-4) * uTurb * .7 * s;

  vec4 c = uMVP * vec4(p, 1.0);
  gl_Position = c;

  float vis = clamp((uKeep - s) * 30.0, 0.0, 1.0);

  // ---- planet shading -------------------------------------------------
  vec3 lightDir = normalize(vec3(-0.50, 0.46, 0.72));
  vec3 n = normalize(uRot * satN);
  float tone  = aRing.y;
  float spotM = step(1.5, tone) * body;
  float bt    = mix(tone, clamp(tone - 2.0, 0.0, 1.0), spotM);

  // hide the far hemisphere so the globe reads as a solid, lit sphere
  float facing = smoothstep(-0.10, 0.30, n.z);
  float solid  = mix(1.0, 0.05 + 0.95 * facing, body * uWa.x);

  float ndl  = dot(n, lightDir);
  float diff = smoothstep(-0.30, 0.95, ndl);                 // soft terminator
  float limb = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.6);         // atmospheric rim light
  float bodyLight = diff * (0.16 + 0.92 * bt) + limb * 0.30 * diff + 0.04;

  float orbLight = 0.55 + 0.45 * smoothstep(-0.35, 0.55, dot(normalize(uRot * satP), lightDir));
  orbLight = mix(orbLight, 1.0, isMoon);

  float satLight = mix(bodyLight, orbLight, isOrb);
  float light = mix(0.74, clamp(satLight, 0.0, 1.25), uWa.x);
  float tw = 0.86 + 0.14 * sin(t * 2.2 + s * 100.0);

  vec3 shade = mix(vec3(0.01, 0.13, 0.05), vec3(0.50, 1.0, 0.34), pow(clamp(light, 0.0, 1.0), 1.25));
  shade += vec3(0.10, 0.30, 0.10) * limb * diff * body;       // faint green atmosphere glow at the limb
  shade = mix(shade, vec3(0.96, 0.98, 0.42) * (0.55 + 0.6 * light), spotM * 0.78);  // Great Spot hue shift
  vec3 orbCol = mix(vec3(0.14, 0.76, 0.20), vec3(0.78, 1.0, 0.46), clamp(light, 0.0, 1.0));
  orbCol = mix(orbCol, vec3(0.62, 0.95, 0.46), isMoon);
  vec3 moss = mix(shade, orbCol, isOrb * uWa.x);
  vec3 neon = mix(vec3(0.12, 0.92, 0.14), vec3(0.72, 1.0, 0.22), s);

  float pSize = aR.y * uSize * mix(1.0, 0.88, (isOrb - isMoon) * uWa.x) * (1.0 - isMoon * 0.15 * uWa.x) * (1.0 + body * 0.22 * uWa.x);
  gl_PointSize = clamp(pSize * uDpr * (5.3 / max(c.w, 0.5)), 1.0, 9.0);

  float orbFaint = mix(1.0, 0.62, (isOrb - isMoon) * uWa.x) * mix(1.0, 0.5, isMoon * uWa.x) * mix(1.0, 1.45, body * uWa.x);   // rings subtle, moons small & soft, body denser
  vC = mix(moss, neon, uNeon) * tw;
  vA = uAlpha * vis * solid * orbFaint * (0.46 + 0.54 * clamp(light, 0.0, 1.0)) * clamp(1.18 - c.w * 0.06, 0.32, 1.0);
}
`;

const FS = `
precision mediump float;
varying vec3 vC;
varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if(d > 0.5) discard;
  float a = smoothstep(0.5, 0.08, d) * vA;
  gl_FragColor = vec4(vC * a, a * 0.72);
}
`;

function sh(type, src) {
  const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}
function initGL() {
  prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  ['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'aN', 'aR', 'aRing'].forEach((n, i) => gl.bindAttribLocation(prog, i, n));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  ['uWa', 'uWb', 'uMVP', 'uRot', 'uTime', 'uTurb', 'uKeep', 'uSize', 'uJit', 'uDpr', 'uNeon', 'uAlpha']
    .forEach(n => U[n] = gl.getUniformLocation(prog, n));

  const bind = (i, data, size) => {
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 0, 0);
  };
  SH.forEach((d, i) => bind(i, d, 3));
  bind(6, NRM, 3);
  bind(7, RS, 2);
  bind(8, RING, 2);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.disable(gl.DEPTH_TEST);
}

let glOK = false;
try { if (!gl) throw 0; initGL(); glOK = true; } catch (e) { console.warn('WebGL unavailable', e); canvas.style.display = 'none'; }

/* Matrix helpers */
const mul = (a, b) => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) {
    let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + rr] * b[c * 4 + k];
    o[c * 4 + rr] = s;
  }
  return o;
};
const persp = (fov, asp, n, f) => {
  const t = 1 / Math.tan(fov / 2);
  return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]);
};
const trans = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
const rotY = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
const rotX = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
const rotZ = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
const scl = k => new Float32Array([k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, 0, 0, 0, 1]);

/* ======================================================================
   Particle keyframes along s (0 .. S_MAX)
   ====================================================================== */
const KD = { a: 1, keep: 1, x: 0, y: 0, sc: 1, neon: 0, size: 1, spin: 1, jit: .012, rx: 0, rz: 0 };
const K = (s, sh, o = {}) => Object.assign({ s, sh }, KD, o);

const SATURN = { x: .36, y: .02, sc: 1.05, spin: .18, rx: .22, rz: .10, size: 1.5, jit: .004 };   // Jupiter pose
const DOTS   = { a: .85, keep: .48, sc: 1.65, neon: .45, size: .8, spin: .15 };
const HELIX  = { a: .92, keep: .66, sc: 1.04, neon: .76, size: .95, spin: .36 };
const DIAMOND = { a: .96, keep: .54, y: .66, sc: .66, neon: .95, size: .95, spin: .42, rx: .26, jit: .006 };
const WAVE   = { a: .68, keep: .48, y: -.35, sc: 1.12, neon: .72, size: .82, spin: .12, rx: .32, jit: .008 };

const KF = [
  K(0.0,   0, SATURN),
  K(0.5,   0, SATURN),
  K(1.15,  0, { ...SATURN, x: 0, sc: 1.25, rx: .26, rz: .10 }),
  K(2.0,   1, { a: .85, keep: .55, sc: 1.15, neon: .55, size: .9 }),
  K(3.0,   1, { a: .60, keep: .45, sc: 1.35, neon: .45, size: .8 }),
  K(3.7,   1, DOTS),
  K(4.35,  1, DOTS),
  K(4.95,  3, HELIX),
  K(9.45,  3, HELIX),
  K(9.95,  1, { a: .42, keep: .36, sc: 1.5, neon: .5, size: .75, spin: .1 }),
  K(15.35, 1, { a: .36, keep: .32, sc: 1.5, neon: .45, size: .75, spin: .1 }),
  K(15.85, 4, { ...DIAMOND, a: .15 }),
  K(16.25, 4, DIAMOND),
  K(16.85, 4, DIAMOND),
  K(17.35, 5, WAVE),
  K(17.75, 5, { ...WAVE, a: .55 }),
  K(18.05, 5, { ...WAVE, a: .35 })
];
const NUM = ['a', 'keep', 'x', 'y', 'sc', 'neon', 'size', 'spin', 'jit', 'rx', 'rz'];

function sample(s) {
  let i = 0; while (i < KF.length - 2 && s > KF[i + 1].s) i++;
  const A = KF[i], B = KF[i + 1], f = clamp((s - A.s) / (B.s - A.s)), t = sm(f), o = { turb: 0, wa: [0, 0, 0], wb: [0, 0, 0] };
  NUM.forEach(k => o[k] = lerp(A[k], B[k], t));
  const w = [0, 0, 0, 0, 0, 0]; w[A.sh] += 1 - t; w[B.sh] += t;
  o.wa = w.slice(0, 3); o.wb = w.slice(3);
  if (A.sh !== B.sh) o.turb = 4 * t * (1 - t) * 1.05;
  return o;
}

const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => {
  if (reduced || e.pointerType === 'touch') return;
  ptr.tx = (e.clientX / W - .5) * 2;
  ptr.ty = (.5 - e.clientY / H) * 2;
}, { passive: true });

function resizeGL() {
  DPR = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75);
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  if (glOK) gl.viewport(0, 0, canvas.width, canvas.height);
}

/* Where the model sits on screen. Landscape: keyframe offsets. Portrait: a larger planet parked in the open
   lower area (above the dock) so it isn't buried under the headline. Shared by the renderer and the glow. */
const TAN_H = Math.tan(35 * Math.PI / 360), DEPTH = 6;
function pose(p, asp) {
  const k = clamp(p.wa[0]);
  const oldFit = asp < 1.1 ? clamp(asp / 1.35, .52, 1) : 1;
  let fit = oldFit, X = p.x * Math.min(1, asp / 1.5), Y = p.y;
  if (asp < 1) {
    const rT = Math.min(.34 * W, .185 * H);                         // target planet radius in px
    const fitP = rT * 2 * TAN_H * DEPTH / (H * 1.05);
    const cy = H * .9 - rT * 1.15;                                 // centre y in px
    const yP = -((cy / H) * 2 - 1) * TAN_H * DEPTH;
    fit = lerp(oldFit, fitP, k); X = lerp(X, p.x * .3, k); Y = lerp(Y, p.y + yP, k);
  }
  return { X: X + ptr.x * .05, Y: Y + ptr.y * .035, fit };
}

function drawGL(s, time, intro) {
  if (!glOK) return null;
  const p = sample(s);
  const asp = W / H, { X: px0, Y: py0, fit } = pose(p, asp);
  const yaw = time * .11 * p.spin + ptr.x * .2 + s * .08 * p.spin;
  const pitch = p.rx + ptr.y * .11 + Math.sin(time * .25) * .035 * p.spin;
  const rotM = mul(rotZ(p.rz), mul(rotX(pitch), rotY(yaw)));
  const model = mul(trans(px0, py0, 0), mul(rotM, scl(p.sc * fit)));
  const mvp = mul(persp(35 * Math.PI / 180, asp, .1, 60), mul(trans(0, 0, -6), model));
  const R = rotM;
  const r3 = new Float32Array([R[0], R[1], R[2], R[4], R[5], R[6], R[8], R[9], R[10]]);

  gl.useProgram(prog);
  gl.uniform3fv(U.uWa, p.wa); gl.uniform3fv(U.uWb, p.wb);
  gl.uniformMatrix4fv(U.uMVP, false, mvp); gl.uniformMatrix3fv(U.uRot, false, r3);
  gl.uniform1f(U.uTime, time); gl.uniform1f(U.uTurb, p.turb); gl.uniform1f(U.uKeep, p.keep);
  gl.uniform1f(U.uSize, p.size * (asp < 1.1 ? .85 : 1)); gl.uniform1f(U.uJit, p.jit);
  gl.uniform1f(U.uDpr, DPR); gl.uniform1f(U.uNeon, p.neon); gl.uniform1f(U.uAlpha, p.a * intro);
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.POINTS, 0, drawN);
  return p;
}

/* ======================================================================
   2D network lines (scene 02)
   ====================================================================== */
const net = $('#net'), nctx = net.getContext('2d');
const NODES = Array.from({ length: 15 }, () => ({ x: r(), y: r(), vx: (r() - .5) * .015, vy: (r() - .5) * .015, p: r() * 6 }));
const EDGES = [];
NODES.forEach((_, i) => {
  EDGES.push([i, (i + 1) % NODES.length]);
  EDGES.push([i, (i + 4) % NODES.length]);
  if (i % 3 === 0) EDGES.push([i, (i + 7) % NODES.length]);
});
function resizeNet() { net.width = Math.round(W * DPR); net.height = Math.round(H * DPR); }
let netCleared = false;
function drawNet(alpha, dt, time) {
  if (alpha < .01) {
    if (!netCleared) { nctx.clearRect(0, 0, net.width, net.height); netCleared = true; }
    return;
  }
  netCleared = false;
  nctx.clearRect(0, 0, net.width, net.height);
  const w = net.width, h = net.height;
  NODES.forEach(n => {
    n.x += n.vx * dt; n.y += n.vy * dt;
    if (n.x < -.1 || n.x > 1.1) n.vx *= -1;
    if (n.y < -.1 || n.y > 1.1) n.vy *= -1;
  });
  nctx.lineWidth = Math.max(1, DPR);
  EDGES.forEach(([a, b]) => {
    const A = NODES[a], B = NODES[b];
    const g = nctx.createLinearGradient(A.x * w, A.y * h, B.x * w, B.y * h);
    g.addColorStop(0, `rgba(80,235,90,${.55 * alpha})`);
    g.addColorStop(.5, `rgba(60,200,80,${.12 * alpha})`);
    g.addColorStop(1, `rgba(80,235,90,${.55 * alpha})`);
    nctx.strokeStyle = g; nctx.beginPath(); nctx.moveTo(A.x * w, A.y * h); nctx.lineTo(B.x * w, B.y * h); nctx.stroke();
  });
  NODES.forEach(n => {
    const rr = (3 + Math.sin(time * 2 + n.p) * 1) * DPR;
    const g = nctx.createRadialGradient(n.x * w, n.y * h, 0, n.x * w, n.y * h, rr * 5);
    g.addColorStop(0, `rgba(190,255,150,${.9 * alpha})`);
    g.addColorStop(.25, `rgba(80,240,90,${.45 * alpha})`);
    g.addColorStop(1, 'rgba(60,220,80,0)');
    nctx.fillStyle = g; nctx.beginPath(); nctx.arc(n.x * w, n.y * h, rr * 5, 0, 6.2832); nctx.fill();
  });
}

/* ======================================================================
   Scroll-scrubbed text (GPU-composited word reveal)
   ====================================================================== */
function scrubInit(el) {
  const words = [], frag = document.createDocumentFragment();
  [...el.childNodes].forEach(n => {
    if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach(tok => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
      const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = tok; frag.appendChild(sp); words.push(sp);
    });
    else if (n.nodeName === 'BR') frag.appendChild(n.cloneNode());
    else { const sp = document.createElement('span'); sp.className = 'w'; sp.appendChild(n.cloneNode(true)); frag.appendChild(sp); words.push(sp); }
  });
  el.textContent = ''; el.appendChild(frag); el._w = words; el._p = -1;
}
function scrub(el, p) {
  if (!el || Math.abs(p - el._p) < .001) return; el._p = p;
  const w = el._w, n = w.length;
  for (let i = 0; i < n; i++) {
    const o = sm((p * (n + 2.6) - i) / 2.6);
    w[i].style.opacity = (.12 + .88 * o).toFixed(3);
    w[i].style.transform = o < .995 ? `translate3d(0,${((1 - o) * 10).toFixed(1)}px,0)` : 'none';
  }
}
const SC = {}; $$('[data-scrub]').forEach(el => { scrubInit(el); SC[el.dataset.scrub] = el; });

/* ======================================================================
   Recognition card dots & prev/next controls
   ====================================================================== */
const dotsWrap = $('#rec-dots');
const recDots = RECOGNITIONS.map((rec, idx) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'rec-dot';
  b.setAttribute('aria-label', `Jump to ${rec.org}`);
  b.addEventListener('click', () => jumpToCard(idx));
  dotsWrap.appendChild(b);
  return b;
});

let activeCardIdx = 0;
function jumpToCard(idx) {
  const clamped = clamp(idx, 0, CARD_COUNT - 1);
  goTo(cardScrollPos(clamped), { silent: true });
}
$('#rec-prev').addEventListener('click', () => jumpToCard(activeCardIdx - 1));
$('#rec-next').addEventListener('click', () => jumpToCard(activeCardIdx + 1));

/* Organisation carousel click -> smooth scroll to matching recognition card */
document.addEventListener('click', e => {
  const orgLink = e.target.closest('[data-jump-rec]');
  if (!orgLink) return;
  e.preventDefault();
  const rec = REC_MAP[orgLink.dataset.jumpRec];
  if (rec) jumpToCard(rec.cardIndex);
});

/* ======================================================================
   Recognition Document Viewer Modal
   ====================================================================== */
const modal = $('#rec-modal');
const modalLogo = $('#modal-logo');
const modalIdx = $('#modal-index');
const modalOrg = $('#modal-org');
const modalAward = $('#modal-award');
const modalDesc = $('#modal-desc');
const modalDocType = $('#modal-doc-type');
const modalDocPath = $('#modal-doc-path');
const modalDocBtn = $('#modal-doc-btn');
const modalExtBtn = $('#modal-ext-btn');
const modalNote = $('#modal-note');

let modalOpener = null, modalToken = 0;
async function openRecModal(recId, opener) {
  const rec = REC_MAP[recId];
  if (!rec) return;
  modalOpener = opener || document.activeElement;
  attachLogo(modalLogo, rec);
  modalLogo.alt = `${rec.org} logo`;
  modalIdx.textContent = `[ ${rec.index} ]`;
  modalOrg.textContent = rec.org;
  modalAward.textContent = rec.award;
  modalDesc.textContent = rec.description;
  modalDocType.textContent = rec.documentType || 'DOCUMENT';
  modalDocPath.textContent = rec.documentUrl || 'No document attached yet';
  modalNote.textContent = '';
  modalDocBtn.classList.remove('is-missing'); modalDocBtn.removeAttribute('aria-disabled');
  if (rec.documentUrl) { modalDocBtn.href = rec.documentUrl; modalDocBtn.style.display = 'inline-flex'; }
  else { modalDocBtn.style.display = 'none'; }
  if (rec.externalUrl) { modalExtBtn.href = rec.externalUrl; modalExtBtn.style.display = 'inline-flex'; }
  else { modalExtBtn.style.display = 'none'; }
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => modal.classList.add('open'));
  modal.querySelector('.rec-modal-close').focus({ preventScroll: true });

  // If the supporting file isn't in the deployed site yet, say so instead of linking to a 404 page
  const token = ++modalToken;
  if (rec.documentUrl && !(await assetExists(rec.documentUrl)) && token === modalToken && !modal.hidden) {
    modalDocBtn.classList.add('is-missing'); modalDocBtn.setAttribute('aria-disabled', 'true');
    modalDocBtn.removeAttribute('href'); modalDocBtn.removeAttribute('target');
    modalDocPath.textContent = 'Document not uploaded yet';
    modalNote.textContent = rec.note || '';
  }
}

function closeRecModal() {
  if (modal.hidden) return;
  modalToken++;
  modal.classList.remove('open');
  modal.hidden = true;
  document.body.style.overflow = '';
  if (modalOpener && modalOpener.focus) modalOpener.focus({ preventScroll: true });
}

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-open-rec]');
  if (btn) { e.preventDefault(); openRecModal(btn.dataset.openRec, btn); return; }
  if (e.target.closest('[data-close-modal]')) { closeRecModal(); return; }
  const dead = e.target.closest('.is-missing');
  if (dead) e.preventDefault();
});
addEventListener('keydown', e => {
  if (!modal.hidden) {
    if (e.key === 'Escape') { closeRecModal(); return; }
    if (e.key === 'Tab') {                                   // keep focus inside the dialog
      const f = $$('a[href],button', modal).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
    return;
  }
  if (activeScene === 'recognitions') {
    if (e.key === 'ArrowRight') jumpToCard(activeCardIdx + 1);
    if (e.key === 'ArrowLeft') jumpToCard(activeCardIdx - 1);
  }
});

/* ======================================================================
   Scene refs & scroll update
   ====================================================================== */
const el = id => document.getElementById(id);
const S = {
  hero: el('hero'), know: el('know'), tailored: el('tailored'),
  recognitions: el('recognitions'), organisations: el('organisations'),
  academic: el('academic'), certifications: el('certifications'),
  about: el('about'), contact: el('contact'), foot: el('foot')
};
const bgHero = $('.bg-hero'), bgSwirl = $('.bg-swirl'), starsEl = $('#stars');
const heroL = $('.hero-l'), heroR = $('.hero-r'), knowBtn = $('.know-btn'), knowR = $('.know-r');
const gcards = $$('.gcard'), aboutCol = $('.about-col'), contactC = $('.contact-c');
const dockLinks = $$('.dock a');

function show(node, o, drift = 12) {
  o = clamp(o);
  node.style.opacity = o.toFixed(3);
  node.style.visibility = o < .005 ? 'hidden' : 'visible';
  node.style.pointerEvents = o > .5 ? 'auto' : 'none';
  node.classList.toggle('live', o > .5);                 // only interactive when actually visible
  node.style.transform = (o > .995 || reduced) ? 'none' : `translate3d(0,${((1 - o) * drift).toFixed(1)}px,0)`;
}
let activeScene = 'hero';
const SCENE_RANGES = [['hero', 0, 4.6], ['recognitions', 4.6, 11.45], ['academic', 11.45, 12.95], ['certifications', 12.95, 14.45], ['about', 14.45, 15.85], ['contact', 15.85, 99]];

function update(s, time) {
  // ---- 01 Hero ------------------------------------------------------
  const hx = sm(seg(s, .3, 1.2)), heroO = 1 - sm(seg(s, .95, 1.35));
  show(S.hero, heroO);
  heroL.style.transform = `translate3d(${-hx * 70}vw,0,0)`;
  heroR.style.transform = `translate3d(${-hx * 92}vw,${-hx * 6}vh,0) scale(${1 + hx * .25})`;
  heroR.style.transformOrigin = '0 0';
  bgHero.style.opacity = (1 - sm(seg(s, .7, 1.9))).toFixed(3);
  starsEl.style.opacity = (sm(seg(s, .9, 2.2)) * .9).toFixed(3);

  // ---- 02 Know Your Assets -----------------------------------------
  const knowO = sm(seg(s, 1.75, 2.0)) * (1 - sm(seg(s, 3.0, 3.35)));
  show(S.know, knowO); scrub(SC.know, seg(s, 1.85, 2.7));
  const kb = sm(seg(s, 2.55, 2.95));
  knowBtn.style.opacity = kb; knowR.style.opacity = kb;
  knowBtn.style.pointerEvents = kb > .5 ? 'auto' : 'none';
  knowR.style.transform = `translateY(${(1 - kb) * 20}px)`;

  // ---- 03 Tailored Transition --------------------------------------
  show(S.tailored, sm(seg(s, 3.4, 3.65)) * (1 - sm(seg(s, 4.3, 4.6))));
  scrub(SC.tailored, seg(s, 3.45, 4.1));

  // ---- 04 Recognitions & Appreciations (DNA Glass Cards) -----------
  const cIn = sm(seg(s, 4.6, 5.15)), cOut = sm(seg(s, 9.4, 9.8));
  const c = Math.max(0, CARD_COUNT - 1) * seg(s, REC_START, REC_END);
  show(S.recognitions, cIn * (1 - cOut));
  const gap = (W < 760 ? .88 : .38) * W;
  activeCardIdx = Math.round(c);
  recDots.forEach((dot, idx) => dot.classList.toggle('active', idx === activeCardIdx));

  gcards.forEach((g, i) => {
    const d = i - c, ad = Math.abs(d);
    const x = d * gap, ry = -d * 32, z = -ad * 290 - (1 - cIn) * 480;
    const op = clamp(1 - Math.max(0, ad - 1.25));
    g.style.opacity = op.toFixed(3);
    g.style.pointerEvents = (cIn * (1 - cOut) > 0.5 && ad < 0.75) ? 'auto' : 'none';
    g.style.transform = `translate3d(${x.toFixed(1)}px,${(-cOut * UH * .85 + (1 - cIn) * 70).toFixed(1)}px,${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${(1 - Math.min(ad, 2.5) * .08).toFixed(3)})`;
  });

  // ---- 05 Organisations Logo Carousel ------------------------------
  const orgO = sm(seg(s, 9.85, 10.25)) * (1 - sm(seg(s, 11.05, 11.4)));
  show(S.organisations, orgO);

  // ---- 06 Academic Background --------------------------------------
  const acadO = sm(seg(s, 11.45, 11.8)) * (1 - sm(seg(s, 12.55, 12.9)));
  show(S.academic, acadO);
  scrub(SC.academic, seg(s, 11.5, 12.05));

  // ---- 07 Certifications -------------------------------------------
  const certO = sm(seg(s, 12.95, 13.3)) * (1 - sm(seg(s, 14.05, 14.4)));
  show(S.certifications, certO);
  scrub(SC.certifications, seg(s, 13.0, 13.55));

  // ---- 08 About Me -------------------------------------------------
  const aboutO = sm(seg(s, 14.45, 14.8)) * (1 - sm(seg(s, 15.5, 15.85)));
  show(S.about, aboutO);
  scrub(SC.about, seg(s, 14.5, 15.05));
  aboutCol.style.transform = `translate3d(0,${((1 - sm(seg(s, 14.45, 14.95))) * 36).toFixed(1)}px,0)`;

  // ---- 09 Contact (3D Brilliant-Cut Diamond) -----------------------
  bgSwirl.style.opacity = (sm(seg(s, 15.55, 16.1)) * (1 - sm(seg(s, 17.35, 17.95))) * .85).toFixed(3);
  const contactO = sm(seg(s, 15.85, 16.2)) * (1 - sm(seg(s, 16.9, 17.25)));
  show(S.contact, contactO);
  scrub(SC.contact, seg(s, 15.9, 16.4));
  contactC.style.transform = `translateY(${(1 - sm(seg(s, 15.85, 16.3))) * 28}px)`;

  // ---- 10 Footer (Topological Horizon Wave) ------------------------
  show(S.foot, sm(seg(s, 17.3, 17.65)));
  scrub(SC.foot, seg(s, 17.35, 18.0));

  // ---- Active Dock Highlight ---------------------------------------
  let onLink = null;
  dockLinks.forEach(a => {
    const [lo, hi] = a.dataset.range.split(',').map(Number);
    const on = s >= lo && s < hi;
    if (on) onLink = a;
    if (a.classList.contains('on') !== on) { a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }
  });
  if (onLink && onLink !== dockOn) { dockOn = onLink; moveDockInd(); }
  const sc = SCENE_RANGES.find(([, lo, hi]) => s >= lo && s < hi);
  if (sc) activeScene = sc[0];
  progressBar.style.transform = `scaleX(${clamp(s / S_MAX).toFixed(4)})`;
}
let dockOn = null;
const dockEl = $('.dock'), dockInd = document.createElement('span');
dockInd.className = 'dock-ind'; dockEl.prepend(dockInd);
function moveDockInd() {
  if (!dockOn) return;
  dockInd.style.width = dockOn.offsetWidth + 'px';
  dockInd.style.transform = `translate3d(${dockOn.offsetLeft}px,0,0)`;
  dockInd.style.opacity = 1;
  const want = dockOn.offsetLeft - (dockEl.clientWidth - dockOn.offsetWidth) / 2;   // keep active item visible on small screens
  if (dockEl.scrollWidth > dockEl.clientWidth + 2) dockEl.scrollTo({ left: want, behavior: reduced ? 'auto' : 'smooth' });
}
const progressBar = $('.progress i');

/* ======================================================================
   Main animation loop
   ====================================================================== */
let smoothS = -1, last = performance.now(), t0 = last, emaDt = 1 / 60, frames = 0;
const halo = $('.planet-halo');
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  const target = scrollY / UH;
  if (smoothS < 0) smoothS = target;
  smoothS += (target - smoothS) * (reduced ? 1 : 1 - Math.exp(-dt * 4.4));
  if (Math.abs(target - smoothS) < .00005) smoothS = target;

  if (!reduced && !coarse) {
    ptr.x += (ptr.tx - ptr.x) * (1 - Math.exp(-dt * 2.4));
    ptr.y += (ptr.ty - ptr.y) * (1 - Math.exp(-dt * 2.4));
  }

  const time = reduced ? 0.6 : (now - t0) / 1000, intro = reduced ? 1 : sm(((now - t0) / 1000) / 2.0);
  update(smoothS, time);
  const p = drawGL(smoothS, time, intro);
  drawNet((sm(seg(smoothS, 1.3, 2.0)) * (1 - sm(seg(smoothS, 2.9, 3.35)))), dt, time);
  updateHalo(p, intro);

  // adaptive quality: if the GPU can't hold ~30fps, thin out the particle count (never below 35%)
  emaDt += (dt - emaDt) * .06; frames++;
  if (frames > 150 && frames % 45 === 0 && emaDt > .036 && drawN > N * .35) drawN = Math.floor(drawN * .82);
  requestAnimationFrame(frame);
}

/* Soft atmospheric glow that follows the planet's projected position (compositor-only: transform + opacity) */
function updateHalo(p, intro) {
  if (!halo || !p) return;
  const asp = W / H, { X, Y, fit } = pose(p, asp), tanH = TAN_H, depth = DEPTH;
  const px = (X / (tanH * asp * depth) * .5 + .5) * W, py = (.5 - Y / (tanH * depth) * .5) * H;
  const rpx = (p.sc * fit / (tanH * depth)) * H * .5;
  const o = clamp(p.wa[0]) * p.a * intro;
  halo.style.opacity = o.toFixed(3);
  halo.style.transform = `translate3d(${(px - W / 2).toFixed(1)}px,${(py - H / 2).toFixed(1)}px,0) scale(${(rpx * 2.1 / 220).toFixed(3)})`;
}

const coarse = matchMedia('(pointer:coarse)').matches;
/* Static starfield, painted once per resize (zero per-frame cost) */
function drawStars() {
  const c = starsEl, ctx = c.getContext('2d');
  c.width = Math.round(W * Math.min(DPR, 1.25)); c.height = Math.round(H * Math.min(DPR, 1.25));
  ctx.clearRect(0, 0, c.width, c.height);
  const rs = rng(7731), count = Math.round(W * H / 5200);
  for (let i = 0; i < count; i++) {
    const x = rs() * c.width, y = rs() * c.height, m = rs(), rad = (m < .94 ? .5 + rs() * .55 : 1 + rs() * .8) * Math.min(DPR, 1.25);
    const tint = rs() < .35 ? '170,255,150' : '225,245,235';
    ctx.fillStyle = `rgba(${tint},${(.25 + rs() * .55).toFixed(2)})`;
    ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.2832); ctx.fill();
  }
}
let laidOut = false;
function layout() {
  const w = innerWidth, h = innerHeight;
  // Mobile browsers resize the viewport when the URL bar collapses. That must NOT change the scroll unit,
  // or scrollY/UH drifts and every "jump to section" lands in the wrong place.
  if (!laidOut || w !== W || Math.abs(h - UH) > 160) UH = h;
  W = w; H = h;
  scroller.style.height = ((S_MAX + 1) * UH + 240) + 'px';
  resizeGL(); resizeNet(); drawStars(); moveDockInd();
  laidOut = true;
}
let rsz = 0;
addEventListener('resize', () => { cancelAnimationFrame(rsz); rsz = requestAnimationFrame(layout); });
layout();

/* ======================================================================
   Navigation — one animated scroller for every button, dock link, card arrow and #hash.
   (Replaces native smooth-scroll: it can't be interrupted by layout changes,
    works the same on every browser, and always ends exactly on target.)
   ====================================================================== */
const SECTION_S = { hero: 0, know: 2.4, tailored: 3.9, recognitions: 5.2, organisations: 10.55, academic: 12.1, certifications: 13.6, about: 15.0, contact: 16.3, foot: 17.9 };
$$('[data-goto]').forEach(a => { const id = (a.getAttribute('href') || '').slice(1); if (id && !(id in SECTION_S)) SECTION_S[id] = parseFloat(a.dataset.goto); });
let tween = null;
function stopTween() { if (tween) { cancelAnimationFrame(tween.raf); tween = null; } }
function goTo(s, opts = {}) {
  stopTween();
  const to = Math.round(clamp(s, 0, S_MAX) * UH), from = scrollY, dist = to - from;
  if (reduced || opts.instant || Math.abs(dist) < 3) { scrollTo(0, to); if (opts.instant) smoothS = to / UH; return; }
  const dur = clamp(.75 + Math.abs(dist) / UH * .11, .9, 1.9) * 1000, t1 = performance.now();
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  tween = { raf: 0 };
  const step = now => {
    if (!tween) return;
    const k = clamp((now - t1) / dur);
    scrollTo(0, Math.round(from + dist * ease(k)));
    if (k < 1) tween.raf = requestAnimationFrame(step); else { tween = null; scrollTo(0, to); }
  };
  tween.raf = requestAnimationFrame(step);
}
['wheel', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, e => { if (ev !== 'keydown' || ['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)) stopTween(); }, { passive: true }));

function setHash(id) { try { const h = id ? '#' + id : ''; if (location.hash !== h) history.replaceState(null, '', h || (location.pathname + location.search)); } catch (e) { /* file:// or sandbox */ } }
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-goto], a[href^="#"]');
  if (!a || a.classList.contains('is-missing')) return;
  const id = (a.getAttribute('href') || '').slice(1);
  const s = a.dataset.goto !== undefined ? parseFloat(a.dataset.goto) : SECTION_S[id];
  if (s === undefined || isNaN(s)) return;
  e.preventDefault();
  goTo(s);
  if (id) setHash(id);
});
addEventListener('hashchange', () => { const id = location.hash.slice(1); if (id in SECTION_S) goTo(SECTION_S[id]); });
let idleT = 0;
addEventListener('scroll', () => {                       // keep the URL shareable: #recognitions etc.
  clearTimeout(idleT);
  idleT = setTimeout(() => { if (!tween && activeScene) setHash(activeScene === 'hero' ? '' : activeScene); }, 450);
}, { passive: true });

/* Spotlight that follows the pointer on cards (desktop only) */
if (!coarse) document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.gcard,.acad-card,.cert-card');
  if (!c) return;
  const b = c.getBoundingClientRect();
  c.style.setProperty('--mx', (e.clientX - b.left).toFixed(0) + 'px');
  c.style.setProperty('--my', (e.clientY - b.top).toFixed(0) + 'px');
}, { passive: true });

$('#year').textContent = new Date().getFullYear();
window.__goto = v => { scrollTo(0, v * UH); smoothS = v; };

// Deep links (…/#recognitions) land on the right scene; then reveal the page
{
  const id = location.hash.slice(1);
  if (id in SECTION_S && id !== 'hero') goTo(SECTION_S[id], { instant: true });
}
requestAnimationFrame(frame);
const reveal = () => document.documentElement.classList.add('ready');
(document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1400))]) : Promise.resolve()).then(() => requestAnimationFrame(reveal));
})();
