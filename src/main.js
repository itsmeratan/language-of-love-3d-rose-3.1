import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

/* ------------------------------------------------------------------ *
 *  "I love you" in many languages
 * ------------------------------------------------------------------ */
const PHRASES = [
  ['English', 'I love you'],
  ['Hindi', 'मैं तुमसे प्यार करता हूँ'],
  ['Spanish', 'Te quiero'],
  ['French', "Je t'aime"],
  ['German', 'Ich liebe dich'],
  ['Italian', 'Ti amo'],
  ['Portuguese', 'Eu te amo'],
  ['Russian', 'Я тебя люблю'],
  ['Japanese', '愛してる'],
  ['Chinese (Mandarin)', '我爱你'],
  ['Korean', '사랑해'],
  ['Arabic', 'أحبك'],
  ['Turkish', 'Seni seviyorum'],
  ['Greek', 'Σ’ αγαπώ'],
  ['Dutch', 'Ik hou van jou'],
  ['Swedish', 'Jag älskar dig'],
  ['Polish', 'Kocham cię'],
  ['Hebrew', 'אני אוהב אותך'],
  ['Thai', 'ฉันรักคุณ'],
  ['Vietnamese', 'Anh yêu em'],
  ['Indonesian', 'Aku cinta kamu'],
  ['Bengali', 'আমি তোমাকে ভালোবাসি'],
  ['Tamil', 'நான் உன்னை காதலிக்கிறேன்'],
  ['Telugu', 'నేను నిన్ను ప్రేమిస్తున్నాను'],
  ['Marathi', 'मी तुझ्यावर प्रेम करतो'],
  ['Gujarati', 'હું તને પ્રેમ કરું છું'],
  ['Punjabi', 'ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ'],
  ['Urdu', 'میں تم سے پیار کرتا ہوں'],
  ['Nepali', 'म तिमीलाई माया गर्छु'],
  ['Malayalam', 'ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു'],
  ['Kannada', 'ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ'],
  ['Persian', 'دوستت دارم'],
  ['Swahili', 'Nakupenda'],
  ['Hawaiian', 'Aloha au iā ʻoe'],
  ['Finnish', 'Minä rakastan sinua'],
  ['Norwegian', 'Jeg elsker deg'],
  ['Danish', 'Jeg elsker dig'],
  ['Czech', 'Miluji tě'],
  ['Hungarian', 'Szeretlek'],
  ['Romanian', 'Te iubesc'],
  ['Ukrainian', 'Я тебе кохаю'],
  ['Filipino', 'Mahal kita'],
  ['Irish', 'Tá grá agam duit'],
  ['Welsh', "Rwy'n dy garu di"],
  ['Latin', 'Te amo'],
  ['Esperanto', 'Mi amas vin'],
  ['Māori', 'Aroha au ki a koe'],
  ['Zulu', 'Ngiyakuthanda'],
  ['Afrikaans', 'Ek is lief vir jou'],
  ['Icelandic', 'Ég elska þig'],
  ['Catalan', "T'estimo"],
  ['Croatian', 'Volim te'],
  ['Serbian', 'Волим те'],
  ['Bulgarian', 'Обичам те'],
  ['Albanian', 'Të dua'],
  ['Georgian', 'მიყვარხარ'],
  ['Armenian', 'Ես քեզ սիրում եմ'],
  ['Mongolian', 'Би чамд хайртай'],
  ['Khmer', 'ខ្ញុំស្រលាញ់អ្នក'],
  ['Lao', 'ຂ້ອຍຮັກເຈົ້າ'],
  ['Burmese', 'ချစ်တယ်'],
  ['Sinhala', 'මම ඔබට ආදරෙයි'],
  ['Amharic', 'እወድሻለሁ'],
  ['Yoruba', 'Mo nífẹ̀ẹ́ rẹ'],
  ['Hausa', 'Ina son ka'],
  ['Malay', 'Saya cintakan awak'],
  ['Cantonese', '我愛你'],
  ['Slovak', 'Milujem ťa'],
  ['Slovenian', 'Ljubim te'],
  ['Lithuanian', 'Aš tave myliu'],
  ['Latvian', 'Es tevi mīlu'],
  ['Estonian', 'Ma armastan sind'],
  ['Basque', 'Maite zaitut'],
  ['Galician', 'Quérote'],
  ['Scottish Gaelic', 'Tha gaol agam ort'],
  ['Maltese', 'Inħobbok'],
  ['Kazakh', 'Мен сені сүйемін'],
  ['Uzbek', 'Seni sevaman'],
  ['Azerbaijani', 'Səni sevirəm'],
  ['Tibetan', 'ངས་ཁྱོད་ལ་བརྩེ།'],
  ['Pashto', 'زه تا سره مینه کوم'],
  ['Somali', 'Waan ku jecelahay'],
  ['Javanese', 'Aku tresna kowe'],
];

/* ------------------------------------------------------------------ *
 *  Themes
 * ------------------------------------------------------------------ */
const THEMES = {
  crimson: { textA: '#9c0022', textB: '#ff5b7e', bodyA: '#2a0009', bodyB: '#86102a', bg1: '#2e0716', bg2: '#030005', spark: '#ff9fb0' },
  blush: { textA: '#b3176a', textB: '#ffb8e0', bodyA: '#26081c', bodyB: '#92205f', bg1: '#33102c', bg2: '#050006', spark: '#ffc6ea' },
  gold: { textA: '#a65f00', textB: '#ffe28c', bodyA: '#241200', bodyB: '#7d5100', bg1: '#2d1c06', bg2: '#040200', spark: '#ffe6a3' },
  midnight: { textA: '#1f43c4', textB: '#8fe6ff', bodyA: '#040a26', bodyB: '#153e95', bg1: '#07163f', bg2: '#010208', spark: '#a8ecff' },
};
const GREEN = { textA: '#0d7a3d', textB: '#86ffa6', bodyA: '#02150a', bodyB: '#0c5a2a' };

/* ------------------------------------------------------------------ *
 *  Helpers
 * ------------------------------------------------------------------ */
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20261215);

const params = new URLSearchParams(location.search);
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const skipIntro = params.has('nointro') || reduceMotion;
const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

/* ------------------------------------------------------------------ *
 *  Renderer
 * ------------------------------------------------------------------ */
const app = document.getElementById('app');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  document.getElementById('loader').innerHTML = 'Sorry — your browser could not start WebGL, which this rose needs.';
  throw e;
}
const PR = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.75 : 2);
renderer.setPixelRatio(PR);
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.04, 80);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 0.35;
controls.maxDistance = 14;
controls.zoomSpeed = 0.95;
controls.rotateSpeed = 0.75;
controls.zoomToCursor = true;
controls.screenSpacePanning = true;
controls.autoRotate = !reduceMotion;
controls.autoRotateSpeed = 0.7;
controls.listenToKeyEvents(window);

const HOME_TARGET = new THREE.Vector3(0, -0.5, 0);
function homeDistance() {
  const a = innerWidth / innerHeight;
  return a >= 1 ? 5.2 : clamp(5.2 / (a * 1.2), 5.2, 9);
}
function homePosition(dist = homeDistance(), azimuth = 0.35) {
  const el = 0.5; // radians above horizon
  return new THREE.Vector3(
    HOME_TARGET.x + dist * Math.cos(el) * Math.sin(azimuth),
    HOME_TARGET.y + dist * Math.sin(el),
    HOME_TARGET.z + dist * Math.cos(el) * Math.cos(azimuth)
  );
}
controls.target.copy(HOME_TARGET);
camera.position.copy(homePosition());

/* ------------------------------------------------------------------ *
 *  Text atlas
 * ------------------------------------------------------------------ */
const FONT = '"Noto Sans", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
function makeAtlas() {
  const CW = 512, CH = 72, COLS = 4, PAD = 14;
  const ROWS = Math.ceil(PHRASES.length / COLS);
  const W = CW * COLS, H = CH * ROWS;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.textBaseline = 'middle';
  g.fillStyle = '#fff';
  const info = [];
  PHRASES.forEach(([lang, text], i) => {
    const col = i % COLS, row = (i / COLS) | 0;
    let size = 42;
    g.font = `600 ${size}px ${FONT}`;
    let w = g.measureText(text).width;
    const maxW = CW - 2 * PAD - 4;
    if (w > maxW) {
      size = Math.floor((size * maxW) / w);
      g.font = `600 ${size}px ${FONT}`;
      w = g.measureText(text).width;
    }
    const x0 = col * CW, y0 = row * CH;
    g.fillText(text, x0 + PAD, y0 + CH / 2 + 1);
    const wpx = w + 2 * PAD;
    info.push({
      lang, text,
      u0: x0 / W, u1: (x0 + wpx) / W,
      v0: 1 - (y0 + CH) / H, v1: 1 - y0 / H,
      aspect: wpx / CH,
    });
  });
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  tex.colorSpace = THREE.NoColorSpace;
  return { tex, info };
}
const atlas = makeAtlas();

/* ------------------------------------------------------------------ *
 *  Shared uniforms & materials
 * ------------------------------------------------------------------ */
const col = (hex) => new THREE.Color(hex);
const U = {
  uReveal: { value: 0 },
  uTime: { value: 0 },
  uMap: { value: atlas.tex },
  uA: { value: col(THEMES.crimson.textA) },
  uB: { value: col(THEMES.crimson.textB) },
  uGA: { value: col(GREEN.textA) },
  uGB: { value: col(GREEN.textB) },
  uBA: { value: col(THEMES.crimson.bodyA) },
  uBB: { value: col(THEMES.crimson.bodyB) },
  uGBA: { value: col(GREEN.bodyA) },
  uGBB: { value: col(GREEN.bodyB) },
};
const themeTarget = {
  uA: col(THEMES.crimson.textA), uB: col(THEMES.crimson.textB),
  uBA: col(THEMES.crimson.bodyA), uBB: col(THEMES.crimson.bodyB),
  bg1: col(THEMES.crimson.bg1), bg2: col(THEMES.crimson.bg2), spark: col(THEMES.crimson.spark),
};

const GROW = /* glsl */ `
  float g = smoothstep(DELAY, DELAY + 0.35, uReveal);
`;

const textMat = new THREE.ShaderMaterial({
  uniforms: U,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  vertexShader: /* glsl */ `
    attribute vec4 aRect;
    attribute vec4 aInfo;   // tone, delay, kind, phase
    attribute float aHi;
    uniform float uReveal;
    varying vec2 vUv;
    varying vec4 vInfo;
    varying float vG;
    varying float vHi;
    void main() {
      float g = smoothstep(aInfo.y, aInfo.y + 0.35, uReveal);
      vUv = aRect.xy + uv * (aRect.zw - aRect.xy);
      vInfo = aInfo; vG = g; vHi = aHi;
      vec4 lp = instanceMatrix * vec4(position * vec3(g, g, 1.0), 1.0);
      vec4 wp = modelMatrix * lp;
      wp.xz *= g;
      wp.y = mix(wp.y * 0.35 + 0.15, wp.y, g);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D uMap;
    uniform vec3 uA, uB, uGA, uGB;
    uniform float uTime;
    varying vec2 vUv;
    varying vec4 vInfo;
    varying float vG;
    varying float vHi;
    void main() {
      float a = texture2D(uMap, vUv).a;
      a = smoothstep(0.05, 0.8, a);
      if (a < 0.01 || vG < 0.01) discard;
      vec3 flower = mix(uA, uB, vInfo.x);
      vec3 green = mix(uGA, uGB, vInfo.x);
      vec3 c = mix(flower, green, vInfo.z);
      float tw = 0.84 + 0.26 * sin(uTime * 1.5 + vInfo.w * 40.0);
      c *= tw * 1.3;
      if (!gl_FrontFacing) c *= 0.5;
      c = mix(c, vec3(3.2), vHi * 0.75);
      gl_FragColor = vec4(c, a * vG);
    }`,
});

const bodyMat = new THREE.ShaderMaterial({
  uniforms: U,
  side: THREE.DoubleSide,
  vertexShader: /* glsl */ `
    attribute vec4 aData;   // tone, delay, kind, v
    uniform float uReveal;
    varying vec3 vN;
    varying vec3 vVP;
    varying vec4 vData;
    void main() {
      float g = smoothstep(aData.y, aData.y + 0.35, uReveal);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      wp.xz *= g;
      wp.y = mix(wp.y * 0.35 + 0.15, wp.y, g);
      vec4 mv = viewMatrix * wp;
      vN = normalize(mat3(viewMatrix * modelMatrix) * normal);
      vVP = mv.xyz;
      vData = aData;
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uBA, uBB, uGBA, uGBB;
    varying vec3 vN;
    varying vec3 vVP;
    varying vec4 vData;
    void main() {
      vec3 n = normalize(vN);
      if (!gl_FrontFacing) n = -n;
      vec3 V = normalize(-vVP);
      float ndl = dot(n, normalize(vec3(0.35, 0.65, 0.7))) * 0.5 + 0.5;
      float fres = pow(1.0 - abs(dot(n, V)), 2.4);
      float ao = mix(0.4, 1.0, smoothstep(0.0, 0.55, vData.w));
      vec3 base = mix(mix(uBA, uBB, vData.x), mix(uGBA, uGBB, vData.x), vData.z);
      vec3 c = base * (0.3 + 0.95 * ndl) * ao + base * fres * 0.9;
      gl_FragColor = vec4(c, 1.0);
    }`,
});

/* ------------------------------------------------------------------ *
 *  Procedural surface → underlay mesh + text instances
 * ------------------------------------------------------------------ */
const body = { pos: [], idx: [], data: [] };
const inst = { mats: [], rect: [], info: [], phrase: [] };

const bag = [];
function drawPhrase() {
  if (!bag.length) {
    for (let i = 0; i < atlas.info.length; i++) bag.push(i);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = (rand() * (i + 1)) | 0;
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    // make sure plain "I love you" appears often
    for (let k = 0; k < 6; k++) bag.splice((rand() * bag.length) | 0, 0, 0);
  }
  return bag.pop();
}

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _p = new THREE.Vector3();
const _tu = new THREE.Vector3(), _tv = new THREE.Vector3(), _n = new THREE.Vector3(), _ref = new THREE.Vector3();
const _m = new THREE.Matrix4(), _x = new THREE.Vector3(), _y = new THREE.Vector3();

/**
 * P(u,v,out): surface point. u is a lateral coordinate already scaled by env(v), v in 0..1 along the petal.
 * Text lines run along u, rows are stacked along v.
 */
function addPatch(o) {
  const { P, env, nu = 16, nv = 22, pitch, toneFn, delayFn, kind = 0, outRef, offset = 0.004, upright = true, faces = 'outer' } = o;

  // --- underlay surface
  const base = body.pos.length / 3;
  for (let j = 0; j <= nv; j++) {
    const v = j / nv, e = env(v);
    for (let i = 0; i <= nu; i++) {
      const u = (-1 + (2 * i) / nu) * e;
      P(u, v, _p);
      body.pos.push(_p.x, _p.y, _p.z);
      body.data.push(toneFn(u, v), delayFn(u, v), kind, v);
    }
  }
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = base + j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
      body.idx.push(a, c, b, b, c, d);
    }
  }

  // --- text rows
  let Lv = 0;
  P(0, 0, _a);
  for (let k = 1; k <= 24; k++) {
    P(0, k / 24, _b);
    Lv += _a.distanceTo(_b);
    _a.copy(_b);
  }
  const R = Math.max(1, Math.round((Lv * 0.94) / pitch));
  const rowH = (Lv * 0.94) / R;
  const h = rowH * 1.22;

  const M = 28;
  const us = new Float32Array(M + 1), cum = new Float32Array(M + 1);
  for (let k = 0; k < R; k++) {
    const v = 0.03 + 0.95 * ((k + 0.5) / R);
    const e = env(v);
    if (e < 0.1) continue;
    for (let m = 0; m <= M; m++) {
      us[m] = -e + (2 * e * m) / M;
      P(us[m], v, _b);
      if (m === 0) cum[0] = 0;
      else cum[m] = cum[m - 1] + _a.distanceTo(_b);
      _a.copy(_b);
    }
    const W = cum[M];
    let cursor = h * 0.2 + rand() * h * 1.4;
    const skipped = [];
    let guard = 0;
    while (guard++ < 80) {
      let pi = -1;
      for (let t = 0; t < 10; t++) {
        const cand = drawPhrase();
        const w = h * atlas.info[cand].aspect;
        if (cursor + w <= W - h * 0.15) { pi = cand; break; }
        skipped.push(cand);
      }
      if (pi < 0) break;
      const ph = atlas.info[pi];
      const w = h * ph.aspect;
      const d = cursor + w / 2;
      // arc length -> u
      let m = 1;
      while (m < M && cum[m] < d) m++;
      const f = (d - cum[m - 1]) / Math.max(1e-6, cum[m] - cum[m - 1]);
      const u = lerp(us[m - 1], us[m], clamp(f, 0, 1));

      // local frame
      const eps = 0.02;
      P(u - eps, v, _a); P(u + eps, v, _b); _tu.subVectors(_b, _a).normalize();
      P(u, v - eps, _a); P(u, v + eps, _b); _tv.subVectors(_b, _a).normalize();
      _n.crossVectors(_tu, _tv).normalize();
      P(u, v, _p);
      outRef(_p, u, v, _ref);
      if (_n.dot(_ref) < 0) _n.negate();
      const climb = _tv.y; // 1 = surface runs straight up, <0.6 = leaning well over
      _tv.addScaledVector(_n, -_tv.dot(_n)).normalize();
      if (upright && _tv.y < -0.25) _tv.negate();
      _tu.crossVectors(_tv, _n).normalize();

      const tone = clamp(toneFn(u, v), 0, 1), delay = delayFn(u, v);
      const both = faces === 'both' || (typeof faces === 'function' && faces(climb));
      for (let side = 0; side < (both ? 2 : 1); side++) {
        const sg = side ? -1 : 1;
        _x.copy(_tu).multiplyScalar(w * sg);
        _y.copy(_tv).multiplyScalar(h);
        _a.copy(_n).multiplyScalar(sg);
        _m.makeBasis(_x, _y, _a);
        _m.setPosition(_p.x + _a.x * offset, _p.y + _a.y * offset, _p.z + _a.z * offset);
        inst.mats.push(_m.clone());
        inst.rect.push(ph.u0, ph.v0, ph.u1, ph.v1);
        inst.info.push(tone, delay, kind, rand());
        inst.phrase.push(pi);
      }

      cursor += w + h * (0.18 + rand() * 0.16);
    }
    bag.push(...skipped);
  }
}

/* ------------------------------------------------------------------ *
 *  The rose
 * ------------------------------------------------------------------ */
function buildRose() {
  const N = 66;
  const petalEnv = (v) => {
    let e = 0.34 + 0.66 * Math.sin(Math.min(v / 0.72, 1) * Math.PI / 2);
    if (v > 0.76) { const t = (v - 0.76) / 0.24; e *= Math.sqrt(Math.max(0, 1 - t * t)); }
    return e;
  };
  const petalRef = (p, u, v, out) => out.set(p.x, 0, p.z).normalize().add(_y.set(0, 0.55, 0));

  for (let i = 0; i < N; i++) {
    const s = i / (N - 1);
    const o = clamp((s - 0.22) / 0.78, 0, 1);
    const baseR = 0.05 + 0.16 * s;
    const y0 = -0.3 - 0.06 * s;
    const L = 1.12 + 0.3 * s;
    const bA = 0.1 + 1.3 * o;                    // angle leaving the receptacle
    const bM = 0.03 - 0.05 * o;                    // angle of the cup wall
    const bZ = -0.55 * (1 - o) + 1.6 * o;          // angle at the rim (negative = curls in)
    const K = 48;
    const pr = new Float32Array(K + 1), py = new Float32Array(K + 1);
    let r = baseR, y = y0;
    pr[0] = r; py[0] = y;
    for (let k = 1; k <= K; k++) {
      const v = k / K;
      const w0 = 1 - smooth(0.0, 0.42, v), w2 = smooth(0.58, 1.0, v);
      const b = bA * w0 + bM * (1 - w0 - w2) + bZ * w2;
      r += Math.sin(b) * L / K;
      y += Math.cos(b) * L / K;
      r = Math.max(r, 0.03);
      pr[k] = r; py[k] = y;
    }
    const a = i * GOLDEN + (rand() - 0.5) * 0.08;
    const half = lerp(0.9, 1.0, s);
    const ruffle = 0.01 + 0.04 * o;
    const ph = rand() * 6.28;
    const P = (u, v, out) => {
      const vv = clamp(v, 0, 1);
      const f = vv * K, k = Math.min(K - 1, Math.floor(f)), t = f - k;
      let rr = pr[k] + (pr[k + 1] - pr[k]) * t;
      let yy = py[k] + (py[k + 1] - py[k]) * t;
      const th = a - u * half * (0.7 + 0.5 * vv);
      rr += 0.05 * u * u * vv * (0.3 + o);
      yy += ruffle * Math.sin(u * 6 + ph) * vv * vv * vv;
      out.set(rr * Math.cos(th), yy, rr * Math.sin(th));
    };
    const tj = (rand() - 0.5) * 0.1;
    const delay = 0.02 + 0.5 * s;
    addPatch({
      P, env: petalEnv, outRef: petalRef,
      faces: (climb) => climb < 0.9,
      nu: 16, nv: 22,
      pitch: 0.034 + 0.03 * s,
      toneFn: (u, v) => clamp(0.1 + 0.5 * smooth(0, 1, v) + 0.28 * (1 - s) + 0.12 * Math.abs(u) * v + tj, 0, 1),
      delayFn: () => delay,
    });
  }

  // sepals
  for (let k = 0; k < 5; k++) {
    const th = (k * Math.PI * 2) / 5 + 0.3;
    const cs = Math.cos(th), sn = Math.sin(th);
    const P = (u, v, out) => {
      const rr = 0.1 + 0.95 * v;
      const yy = -0.62 - 0.12 * v - 0.38 * v * v - 0.05 * u * u;
      out.set(rr * cs - sn * u * 0.17, yy, rr * sn + cs * u * 0.17);
    };
    addPatch({
      P, nu: 6, nv: 14,
      env: (v) => Math.sin(Math.PI * Math.pow(v, 0.55)) * 0.9 + 0.1 * (1 - v),
      outRef: (p, u, v, out) => out.set(p.x, 0.25, p.z).normalize(),
      pitch: 0.05, kind: 1, faces: 'both',
      toneFn: (u, v) => 0.3 + 0.5 * v,
      delayFn: () => 0.4,
    });
  }

  // rose hip (the rounded green base under the petals)
  addPatch({
    P: (u, v, out) => {
      const th = u * Math.PI;
      const rr = (0.12 + 0.26 * Math.sin(Math.PI * Math.pow(v, 0.8) * 0.92)) * (1 - 0.5 * v * v * v) + 0.03;
      out.set(rr * Math.cos(th), -0.3 - 0.52 * v, rr * Math.sin(th));
    },
    env: () => 1, nu: 28, nv: 14, pitch: 0.04, kind: 1, upright: false,
    outRef: (p, u, v, out) => out.set(p.x, 0, p.z),
    toneFn: (u, v) => 0.35 + 0.3 * v,
    delayFn: () => 0.3,
  });

  // stem
  const stemC = (t, out) => out.set(0.1 * Math.sin(t * 2.6), -0.8 - t * 2.1, 0.07 * Math.sin(t * 2.0 + 0.8));
  const c0 = new THREE.Vector3(), c1 = new THREE.Vector3(), Tn = new THREE.Vector3(), Nn = new THREE.Vector3(), Bn = new THREE.Vector3();
  const stemP = (u, v, out) => {
    const t = clamp((u + 1) / 2, 0, 1);
    stemC(t, c0);
    stemC(Math.min(1, t + 0.01), c1); stemC(Math.max(0, t - 0.01), Tn);
    Tn.subVectors(c1, Tn).normalize();
    Nn.crossVectors(Tn, _y.set(0, 0, 1)).normalize();
    Bn.crossVectors(Tn, Nn);
    const psi = v * Math.PI * 2, rad = 0.046 + 0.022 * (1 - t);
    out.copy(c0).addScaledVector(Nn, Math.cos(psi) * rad).addScaledVector(Bn, Math.sin(psi) * rad);
  };
  addPatch({
    P: stemP, env: () => 1, nu: 70, nv: 12, pitch: 0.036, kind: 1, offset: 0.003, upright: false,
    outRef: (p, u, v, out) => { stemC(clamp((u + 1) / 2, 0, 1), _x); out.subVectors(p, _x); },
    toneFn: (u) => 0.3 + 0.35 * (1 - (u + 1) / 2),
    delayFn: (u) => 0.25 + 0.3 * ((u + 1) / 2),
  });

  // leaves
  const leaf = (t0, phi, Lf, Wf, droop, lift) => {
    const dx = Math.cos(phi), dz = Math.sin(phi);
    const c = new THREE.Vector3();
    stemC(t0, c);
    const P = (u, v, out) => {
      const al = 0.04 + v * Lf;
      out.set(
        c.x + dx * al - dz * u * Wf * 0.5,
        c.y + lift * al - droop * al * al + Math.abs(u) * Wf * 0.22,
        c.z + dz * al + dx * u * Wf * 0.5
      );
    };
    addPatch({
      P, nu: 10, nv: 18,
      env: (v) => Math.sin(Math.PI * Math.pow(v, 0.7)) * 0.95 + 0.05 * (1 - v),
      outRef: (p, u, v, out) => out.set(0, 1, 0),
      pitch: 0.045, kind: 1, faces: 'both',
      toneFn: (u, v) => 0.25 + 0.55 * v * 0.7 + 0.15 * (1 - Math.abs(u)),
      delayFn: () => 0.5,
    });
  };
  leaf(0.3, 0.7, 0.95, 0.46, 0.28, 0.55);
  leaf(0.52, 3.85, 0.8, 0.4, 0.3, 0.5);
}

buildRose();

/* ---- build GPU objects ---- */
const bodyGeo = new THREE.BufferGeometry();
bodyGeo.setAttribute('position', new THREE.Float32BufferAttribute(body.pos, 3));
bodyGeo.setAttribute('aData', new THREE.Float32BufferAttribute(body.data, 4));
bodyGeo.setIndex(body.idx);
bodyGeo.computeVertexNormals();
const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
bodyMesh.frustumCulled = false;
bodyMesh.renderOrder = 1;
scene.add(bodyMesh);

const COUNT = inst.mats.length;
const quad = new THREE.PlaneGeometry(1, 1);
quad.setAttribute('aRect', new THREE.InstancedBufferAttribute(new Float32Array(inst.rect), 4));
quad.setAttribute('aInfo', new THREE.InstancedBufferAttribute(new Float32Array(inst.info), 4));
const hiAttr = new THREE.InstancedBufferAttribute(new Float32Array(COUNT), 1);
hiAttr.setUsage(THREE.DynamicDrawUsage);
quad.setAttribute('aHi', hiAttr);
const textMesh = new THREE.InstancedMesh(quad, textMat, COUNT);
inst.mats.forEach((m, i) => textMesh.setMatrixAt(i, m));
textMesh.instanceMatrix.needsUpdate = true;
textMesh.frustumCulled = false;
textMesh.renderOrder = 2;
textMesh.computeBoundingSphere();
scene.add(textMesh);

/* ------------------------------------------------------------------ *
 *  Background + sparkles
 * ------------------------------------------------------------------ */
const bgU = { uC1: { value: col(THEMES.crimson.bg1) }, uC2: { value: col(THEMES.crimson.bg2) } };
const bg = new THREE.Mesh(
  new THREE.SphereGeometry(40, 32, 16),
  new THREE.ShaderMaterial({
    uniforms: bgU, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec3 uC1, uC2; varying vec3 vP;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){
        vec3 d = normalize(vP);
        float k = pow(max(0.0, 1.0 - abs(d.y + 0.05) * 1.35), 2.2);
        vec3 c = mix(uC2, uC1, k);
        c += (hash(gl_FragCoord.xy) - 0.5) / 160.0;
        gl_FragColor = vec4(c, 1.0);
      }`,
  })
);
bg.renderOrder = -10;
scene.add(bg);

const SPARK = 1100;
const sg = new THREE.BufferGeometry();
const seeds = new Float32Array(SPARK * 3);
for (let i = 0; i < SPARK; i++) { seeds[i * 3] = rand(); seeds[i * 3 + 1] = rand(); seeds[i * 3 + 2] = rand(); }
sg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(SPARK * 3), 3));
sg.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
const sparkU = { uTime: U.uTime, uScale: { value: 20 }, uColor: { value: col(THEMES.crimson.spark) } };
const sparks = new THREE.Points(sg, new THREE.ShaderMaterial({
  uniforms: sparkU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `
    attribute vec3 aSeed; uniform float uTime; uniform float uScale; varying float vA;
    void main(){
      float r = 0.9 + aSeed.x * 4.6;
      float ang = aSeed.y * 6.2831 + uTime * 0.05 * (0.4 + aSeed.z);
      float y = mod(aSeed.z * 7.0 + uTime * (0.07 + 0.12 * aSeed.x), 7.0) - 3.5;
      vec3 p = vec3(cos(ang) * r, y, sin(ang) * r);
      p.x += sin(uTime * 0.4 + aSeed.y * 20.0) * 0.15;
      vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.0);
      gl_PointSize = max(1.5, (aSeed.z * 0.8 + 0.5) * uScale / -mv.z);
      vA = smoothstep(-3.5, -2.2, y) * smoothstep(3.5, 2.0, y) * (0.5 + 0.5 * sin(uTime * 1.3 + aSeed.x * 30.0));
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `
    uniform vec3 uColor; varying float vA;
    void main(){
      float d = length(gl_PointCoord - 0.5);
      float a = smoothstep(0.5, 0.0, d); a *= a;
      gl_FragColor = vec4(uColor * 1.8, a * vA * 0.9);
    }`,
}));
sparks.frustumCulled = false;
sparks.renderOrder = 3;
scene.add(sparks);

/* ------------------------------------------------------------------ *
 *  Post-processing
 * ------------------------------------------------------------------ */
const composer = new EffectComposer(renderer);
composer.setPixelRatio(PR);
composer.setSize(innerWidth, innerHeight);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.62, 0.7, 0.82);
composer.addPass(bloom);
composer.addPass(new OutputPass());

function onResize() {
  const w = innerWidth, h = innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
  sparkU.uScale.value = 20 * PR * (h / 900);
}
addEventListener('resize', onResize);
onResize();

/* ------------------------------------------------------------------ *
 *  UI
 * ------------------------------------------------------------------ */
const $ = (id) => document.getElementById(id);
$('count').textContent = PHRASES.length;
const hint = $('hint');
const tip = $('tip');
const autoBtn = $('auto');
let autoWanted = !reduceMotion;
autoBtn.setAttribute('aria-pressed', autoWanted);
let resumeTimer = 0;
let dragging = false;
let hintHidden = false;

controls.addEventListener('start', () => {
  dragging = true;
  introActive = false;
  controls.autoRotate = false;
  clearTimeout(resumeTimer);
  if (!hintHidden) { hintHidden = true; hint.classList.add('gone'); }
  hideTip();
});
controls.addEventListener('end', () => {
  dragging = false;
  clearTimeout(resumeTimer);
  if (autoWanted) resumeTimer = setTimeout(() => { controls.autoRotate = true; }, 3500);
});

autoBtn.addEventListener('click', () => {
  autoWanted = !autoWanted;
  controls.autoRotate = autoWanted;
  autoBtn.setAttribute('aria-pressed', autoWanted);
  autoBtn.classList.toggle('on', autoWanted);
});
autoBtn.classList.toggle('on', autoWanted);

// camera tween (reset view)
let tween = null;
$('reset').addEventListener('click', () => {
  introActive = false;
  const toPos = homePosition(homeDistance(), controls.getAzimuthalAngle());
  tween = { t: 0, fromP: camera.position.clone(), toP: toPos, fromT: controls.target.clone(), toT: HOME_TARGET.clone() };
});

$('full').addEventListener('click', () => {
  const d = document;
  if (!d.fullscreenElement) (d.documentElement.requestFullscreen || (() => {})).call(d.documentElement);
  else d.exitFullscreen && d.exitFullscreen();
});

$('save').addEventListener('click', () => {
  composer.render();
  renderer.domElement.toBlob((b) => {
    if (!b) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = 'rose-of-a-thousand-loves.png';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, 'image/png');
});

document.querySelectorAll('[data-theme]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const t = THEMES[btn.dataset.theme];
    themeTarget.uA.set(t.textA); themeTarget.uB.set(t.textB);
    themeTarget.uBA.set(t.bodyA); themeTarget.uBB.set(t.bodyB);
    themeTarget.bg1.set(t.bg1); themeTarget.bg2.set(t.bg2); themeTarget.spark.set(t.spark);
    document.documentElement.style.setProperty('--accent', t.textB);
    document.querySelectorAll('[data-theme]').forEach((b) => b.classList.toggle('on', b === btn));
  });
});

// language ticker
const tkText = $('tkText'), tkLang = $('tkLang'), ticker = $('ticker');
let tkIndex = 0;
function nextTicker() {
  tkIndex = (tkIndex + 1 + ((rand() * 5) | 0)) % atlas.info.length;
  const p = atlas.info[tkIndex];
  ticker.classList.add('swap');
  setTimeout(() => {
    tkText.textContent = p.text;
    tkLang.textContent = p.lang;
    ticker.classList.remove('swap');
  }, 350);
}
setInterval(nextTicker, 2800);

/* ------------------------------------------------------------------ *
 *  Hover / tap → language tooltip
 * ------------------------------------------------------------------ */
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let pending = false, lastHi = -1, tipTimer = 0;
let pointerX = 0, pointerY = 0, downX = 0, downY = 0;
const canvas = renderer.domElement;

function setHi(id) {
  if (id === lastHi) return;
  if (lastHi >= 0) hiAttr.array[lastHi] = 0;
  if (id >= 0) hiAttr.array[id] = 1;
  hiAttr.needsUpdate = true;
  lastHi = id;
}
function hideTip() {
  tip.classList.remove('show');
  setHi(-1);
}
function pick(x, y) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObject(textMesh, false);
  if (!hits.length) return hideTip();
  const bh = raycaster.intersectObject(bodyMesh, false);
  const best = hits[0];
  if (bh.length && bh[0].distance < best.distance - 0.002) return hideTip();
  const p = atlas.info[inst.phrase[best.instanceId]];
  tip.innerHTML = '';
  const b = document.createElement('b'); b.textContent = p.text;
  const s = document.createElement('span'); s.textContent = p.lang;
  tip.append(b, s);
  const tw = 220;
  tip.style.left = clamp(x + 16, 8, innerWidth - tw) + 'px';
  tip.style.top = clamp(y + 18, 8, innerHeight - 70) + 'px';
  tip.classList.add('show');
  setHi(best.instanceId);
}
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch' || dragging) return;
  pointerX = e.clientX; pointerY = e.clientY;
  pending = true;
});
canvas.addEventListener('pointerleave', hideTip);
canvas.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; });
canvas.addEventListener('pointerup', (e) => {
  if (e.pointerType !== 'touch') return;
  if (Math.hypot(e.clientX - downX, e.clientY - downY) < 8) {
    pick(e.clientX, e.clientY);
    clearTimeout(tipTimer);
    tipTimer = setTimeout(hideTip, 2600);
  }
});

/* ------------------------------------------------------------------ *
 *  Loop
 * ------------------------------------------------------------------ */
const clock = new THREE.Clock();
const INTRO = 4.6;
let introT = 0;
let introActive = !skipIntro;
if (!introActive) U.uReveal.value = 1;
const ease = (t) => 1 - Math.pow(1 - t, 3);

if (introActive) {
  controls.autoRotate = false;
  camera.position.copy(homePosition(homeDistance() * 1.9, -1.4));
}
document.getElementById('loader').classList.add('gone');

function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  U.uTime.value += dt;

  if (introActive) {
    introT += dt;
    const k = clamp(introT / INTRO, 0, 1);
    U.uReveal.value = ease(clamp(introT / (INTRO * 0.8), 0, 1));
    const e = ease(k);
    camera.position.copy(homePosition(lerp(homeDistance() * 1.9, homeDistance(), e), lerp(-1.4, 0.35, e)));
    controls.target.copy(HOME_TARGET);
    if (k >= 1) {
      introActive = false;
      controls.autoRotate = autoWanted;
    }
  } else if (U.uReveal.value < 1) {
    U.uReveal.value = 1;
  }

  if (tween) {
    tween.t = Math.min(1, tween.t + dt / 0.9);
    const e = ease(tween.t);
    camera.position.lerpVectors(tween.fromP, tween.toP, e);
    controls.target.lerpVectors(tween.fromT, tween.toT, e);
    if (tween.t >= 1) tween = null;
  }

  // theme easing
  const k = 1 - Math.exp(-dt * 4);
  U.uA.value.lerp(themeTarget.uA, k); U.uB.value.lerp(themeTarget.uB, k);
  U.uBA.value.lerp(themeTarget.uBA, k); U.uBB.value.lerp(themeTarget.uBB, k);
  bgU.uC1.value.lerp(themeTarget.bg1, k); bgU.uC2.value.lerp(themeTarget.bg2, k);
  sparkU.uColor.value.lerp(themeTarget.spark, k);

  if (pending) { pending = false; pick(pointerX, pointerY); }

  bg.position.copy(camera.position);
  controls.update();
  composer.render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// tiny debugging hook (harmless in production)
window.__rose = { count: COUNT, phrases: PHRASES.length };
