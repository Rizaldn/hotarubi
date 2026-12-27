// HOTARUBI procedural textures (Canvas2D): stylized hand-painted 2.5D cartoon textures with subtle plum ink lines.
// No flat untextured boxes — every surface (bark, torii wood, mossy stone, dirt path, foliage, washi lanterns, roof tiles) has grain & wear.
import * as THREE from 'three';

const INKS = 'rgba(36,23,38,';
const cache = new Map<string, THREE.Texture>();

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const cv = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
};

const fin = (key: string, c: HTMLCanvasElement, rep = true, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (rep) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
  }
  cache.set(key, t);
  return t;
};

const memo = (key: string, f: () => THREE.Texture) => cache.get(key) ?? f();

function blot(g: CanvasRenderingContext2D, r: () => number, w: number, h: number, n: number, col: string, a: number, sz: number) {
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, s = sz * (0.4 + r());
    const gr = g.createRadialGradient(x, y, 0, x, y, s);
    gr.addColorStop(0, `rgba(${col},${a * r()})`);
    gr.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = gr;
    g.fillRect(x - s, y - s, s * 2, s * 2);
  }
}

/** Cedar / hinoki bark: deep vertical grooves, warm-cool brown strips, subtle lichen & moss near base */
export const barkTex = () => memo('hotarubi:bark', () => {
  const [c, g] = cv(512, 512), r = rng(101);
  g.fillStyle = '#5a4337';
  g.fillRect(0, 0, 512, 512);
  // vertical bark strips
  const strips = 22;
  const sw = 512 / strips;
  for (let i = 0; i < strips; i++) {
    const shade = 0.8 + r() * 0.35;
    const col = new THREE.Color('#664b3c').multiplyScalar(shade);
    g.fillStyle = '#' + col.getHexString();
    g.fillRect(i * sw, 0, sw - 2, 512);
    // highlight ridge
    g.fillStyle = 'rgba(245,220,195,0.12)';
    g.fillRect(i * sw + 2, 0, 4, 512);
    // wavy dark bark fissure
    g.strokeStyle = INKS + '0.58)';
    g.lineWidth = 2.5 + r() * 2;
    g.beginPath();
    let x = i * sw;
    g.moveTo(x, 0);
    for (let y = 0; y <= 512; y += 32) {
      g.lineTo(x + Math.sin(y * 0.03 + i * 1.7) * 5, y);
    }
    g.stroke();
    // cross cracks
    for (let k = 0; k < 4; k++) {
      const cy = r() * 512;
      g.strokeStyle = INKS + '0.35)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(i * sw + 2, cy);
      g.lineTo(i * sw + sw - 3, cy + (r() - 0.5) * 14);
      g.stroke();
    }
  }
  // moss patches (heavier near bottom)
  blot(g, r, 512, 512, 18, '88,128,70', 0.38, 70);
  const gr = g.createLinearGradient(0, 320, 0, 512);
  gr.addColorStop(0, 'rgba(66,102,52,0)');
  gr.addColorStop(1, 'rgba(66,102,52,0.55)');
  g.fillStyle = gr;
  g.fillRect(0, 320, 512, 192);
  return fin('hotarubi:bark', c, true, 1, 2);
});

/** Weathered vermilion torii wood: subtle grain, faded streaks, soft plum ink edges & base moss */
export const toriiWoodTex = () => memo('hotarubi:torii', () => {
  const [c, g] = cv(512, 512), r = rng(202);
  g.fillStyle = '#b93f32';
  g.fillRect(0, 0, 512, 512);
  blot(g, r, 512, 512, 24, '165,48,36', 0.25, 110);
  blot(g, r, 512, 512, 16, '245,175,130', 0.14, 90);
  // fine vertical wood grain
  for (let i = 0; i < 65; i++) {
    const x = r() * 512;
    g.strokeStyle = r() > 0.5 ? 'rgba(55,18,22,0.22)' : 'rgba(255,210,180,0.12)';
    g.lineWidth = 1 + r() * 2;
    g.beginPath();
    g.moveTo(x, 0);
    for (let y = 0; y <= 512; y += 48) g.lineTo(x + Math.sin(y * 0.02 + i) * 3, y);
    g.stroke();
  }
  // weathered peeling specks & moss near base
  blot(g, r, 512, 512, 12, '90,115,68', 0.22, 65);
  return fin('hotarubi:torii', c, true, 1, 1);
});

/** Mossy granite stone for steps, toro lanterns, plinths & stepping stones */
export const mossStoneTex = (base = '#9d9a94') => memo('hotarubi:stone:' + base, () => {
  const [c, g] = cv(512, 512), r = rng(303), col = new THREE.Color(base);
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 512);
  // stone blocks & subtle colour variation
  const rows = 4, rh = 512 / rows;
  for (let j = 0; j < rows; j++) {
    let x = j % 2 ? -64 : 0;
    while (x < 512) {
      const w = 128 + Math.floor(r() * 2) * 64;
      const cc = col.clone().multiplyScalar(0.88 + r() * 0.22);
      g.fillStyle = '#' + cc.getHexString();
      g.fillRect(x + 3, j * rh + 3, w - 6, rh - 6);
      g.strokeStyle = INKS + '0.42)';
      g.lineWidth = 3;
      g.strokeRect(x + 3, j * rh + 3, w - 6, rh - 6);
      x += w;
    }
  }
  // granite speckles
  for (let i = 0; i < 2400; i++) {
    g.fillStyle = r() > 0.5 ? `rgba(45,38,48,${0.18 * r()})` : `rgba(255,250,240,${0.16 * r()})`;
    const s = 2 + r() * 3;
    g.fillRect(r() * 512, r() * 512, s, s);
  }
  // organic moss patches
  blot(g, r, 512, 512, 22, '84,132,68', 0.42, 75);
  blot(g, r, 512, 512, 12, '122,162,82', 0.28, 48);
  return fin('hotarubi:stone:' + base, c, true, 1, 1);
});

/** Organic natural mossy granite boulder texture (no ashlar block seams) */
export const mossBoulderTex = (base = '#8f8d88') => memo('hotarubi:boulder:' + base, () => {
  const [c, g] = cv(512, 512), r = rng(355);
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 512);
  blot(g, r, 512, 512, 28, '108,104,98', 0.32, 110);
  blot(g, r, 512, 512, 22, '178,174,166', 0.24, 95);
  // subtle natural rock cracks
  g.strokeStyle = INKS + '0.32)';
  g.lineWidth = 2;
  for (let k = 0; k < 8; k++) {
    let x = r() * 512, y = r() * 512;
    g.beginPath(); g.moveTo(x, y);
    for (let j = 0; j < 5; j++) { x += (r() - 0.5) * 44; y += (r() - 0.5) * 44; g.lineTo(x, y); }
    g.stroke();
  }
  // fine granite speckles
  for (let i = 0; i < 2000; i++) {
    g.fillStyle = r() > 0.5 ? `rgba(45,40,48,${0.16 * r()})` : `rgba(255,250,242,${0.14 * r()})`;
    const s = 2 + r() * 3;
    g.fillRect(r() * 512, r() * 512, s, s);
  }
  // lush moss patches on rock surface
  blot(g, r, 512, 512, 26, '78,128,64', 0.48, 82);
  blot(g, r, 512, 512, 14, '124,166,82', 0.32, 52);
  return fin('hotarubi:boulder:' + base, c, true, 1, 1);
});

/** Forest floor: rich mossy grass + earthy soil + fallen leaves & pebbles */
export const forestGroundTex = () => memo('hotarubi:ground', () => {
  const [c, g] = cv(1024, 1024), r = rng(404);
  g.fillStyle = '#4e6f45';
  g.fillRect(0, 0, 1024, 1024);
  blot(g, r, 1024, 1024, 48, '58,92,48', 0.45, 160);
  blot(g, r, 1024, 1024, 38, '106,138,68', 0.35, 120);
  blot(g, r, 1024, 1024, 24, '96,74,52', 0.32, 130);
  // grass blades & fallen leaf strokes
  for (let i = 0; i < 1600; i++) {
    const x = r() * 1024, y = r() * 1024;
    const h = 8 + r() * 14;
    g.strokeStyle = r() > 0.35 ? 'rgba(42,74,38,0.45)' : 'rgba(154,186,92,0.42)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (r() - 0.5) * 8, y - h);
    g.stroke();
  }
  // small pebbles & warm fallen leaves
  for (let i = 0; i < 220; i++) {
    const x = r() * 1024, y = r() * 1024;
    g.fillStyle = r() > 0.5 ? 'rgba(168,142,96,0.45)' : 'rgba(128,122,110,0.4)';
    g.beginPath();
    g.ellipse(x, y, 4 + r() * 6, 2.5 + r() * 4, r() * 3, 0, 7);
    g.fill();
  }
  return fin('hotarubi:ground', c, true, 12, 12);
});

/** Packed dirt shrine path with pebbles and mossy edges */
export const dirtPathTex = () => memo('hotarubi:path', () => {
  const [c, g] = cv(512, 512), r = rng(505);
  g.fillStyle = '#9c8668';
  g.fillRect(0, 0, 512, 512);
  blot(g, r, 512, 512, 28, '124,102,74', 0.35, 95);
  blot(g, r, 512, 512, 20, '182,162,126', 0.25, 80);
  // pebbles
  for (let i = 0; i < 550; i++) {
    const x = r() * 512, y = r() * 512;
    g.fillStyle = r() > 0.45 ? 'rgba(84,68,54,0.38)' : 'rgba(225,212,188,0.32)';
    g.beginPath();
    g.ellipse(x, y, 2 + r() * 5, 1.5 + r() * 3.5, r() * 3, 0, 7);
    g.fill();
  }
  // mossy borders on left & right of path
  const grL = g.createLinearGradient(0, 0, 95, 0);
  grL.addColorStop(0, 'rgba(68,104,56,0.85)');
  grL.addColorStop(1, 'rgba(68,104,56,0)');
  g.fillStyle = grL;
  g.fillRect(0, 0, 95, 512);
  const grR = g.createLinearGradient(417, 0, 512, 0);
  grR.addColorStop(0, 'rgba(68,104,56,0)');
  grR.addColorStop(1, 'rgba(68,104,56,0.85)');
  g.fillStyle = grR;
  g.fillRect(417, 0, 95, 512);
  return fin('hotarubi:path', c, true, 1, 8);
});

/** Painted foliage texture so canopy puffs & bushes read as layered cartoon leaves, never smooth balls */
export const foliageTex = (base = '#4c844a', hi = '#88be64') => memo(`hotarubi:leaf:${base}:${hi}`, () => {
  const [c, g] = cv(512, 512), r = rng(606);
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 512);
  blot(g, r, 512, 512, 26, '30,58,42', 0.35, 90);
  const cDark = new THREE.Color(base).multiplyScalar(0.72).getStyle();
  const cMid = base;
  const cHi = hi;
  for (let i = 0; i < 420; i++) {
    const x = r() * 512, y = r() * 512;
    const rx = 14 + r() * 20, ry = 8 + r() * 12, rot = (r() - 0.5) * 1.8;
    const pick = r();
    g.fillStyle = pick < 0.32 ? cDark : pick < 0.72 ? cMid : cHi;
    g.beginPath();
    g.ellipse(x, y, rx, ry, rot, 0, 7);
    g.fill();
    g.strokeStyle = INKS + '0.32)';
    g.lineWidth = 1.6;
    g.stroke();
  }
  return fin(`hotarubi:leaf:${base}:${hi}`, c, true, 1, 1);
});

/** Japanese paper chochin lantern texture: warm washi paper, horizontal bamboo ribs, red-orange tint & crest */
export const lanternTex = (col = '#ffcf86') => memo('hotarubi:lantern:' + col, () => {
  const [c, g] = cv(256, 256);
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#d8663a');
  gr.addColorStop(0.22, col);
  gr.addColorStop(0.78, col);
  gr.addColorStop(1, '#d8663a');
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);
  // horizontal bamboo ribs
  for (let y = 24; y < 240; y += 22) {
    g.strokeStyle = 'rgba(72,32,24,0.42)';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(256, y);
    g.stroke();
  }
  // stylized spirit-festival seal mark
  g.strokeStyle = 'rgba(54,22,26,0.72)';
  g.lineWidth = 5;
  for (const cx of [64, 192]) {
    g.beginPath();
    g.arc(cx, 128, 22, 0, 7);
    g.stroke();
    g.beginPath();
    g.moveTo(cx, 110); g.lineTo(cx, 146);
    g.moveTo(cx - 14, 128); g.lineTo(cx + 14, 128);
    g.stroke();
  }
  return fin('hotarubi:lantern:' + col, c, false);
});

/** Dark cedar/tile shrine roof texture */
export const roofTileTex = () => memo('hotarubi:roof', () => {
  const [c, g] = cv(512, 512), r = rng(707);
  g.fillStyle = '#383d4a';
  g.fillRect(0, 0, 512, 512);
  const cols = 10, rows = 10, cw = 512 / cols, rh = 512 / rows;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * cw, y = j * rh;
      const v = 0.85 + r() * 0.25;
      const cc = new THREE.Color('#444a5c').multiplyScalar(v);
      g.fillStyle = '#' + cc.getHexString();
      g.beginPath();
      g.roundRect(x + 2, y + 2, cw - 4, rh - 2, 6);
      g.fill();
      g.strokeStyle = INKS + '0.6)';
      g.lineWidth = 2.2;
      g.stroke();
    }
  }
  blot(g, r, 512, 512, 16, '82,118,68', 0.22, 65);
  return fin('hotarubi:roof', c, true, 2, 2);
});

/** Japanese festival stall horizontal signboard (e.g. たこマヨ, お好み焼, やきそば) */
export const stallSignTex = (text: string, bg = '#f2b838', fg = '#3a1a16') => memo(`hotarubi:sign:${text}:${bg}`, () => {
  const [c, g] = cv(512, 160);
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 160);
  // subtle paper/wood warmth gradient
  const gr = g.createLinearGradient(0, 0, 0, 160);
  gr.addColorStop(0, 'rgba(255,255,255,0.18)');
  gr.addColorStop(1, 'rgba(50,20,10,0.18)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 512, 160);
  // border
  g.strokeStyle = fg;
  g.lineWidth = 8;
  g.strokeRect(10, 10, 492, 140);
  // Japanese stall lettering
  g.fillStyle = fg;
  g.font = 'bold 84px "Yu Gothic", "Meiryo", "MS Gothic", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 256, 84);
  return fin(`hotarubi:sign:${text}:${bg}`, c, false);
});

/** Vertical festival nobori banner with vertical Japanese lettering */
export const noboriTex = (chars: string[], bg = '#f4ead8', fg = '#2f4a7a', stripe = '#c84236') => memo(`hotarubi:nobori:${chars.join('')}:${bg}`, () => {
  const [c, g] = cv(192, 512);
  g.fillStyle = bg;
  g.fillRect(0, 0, 192, 512);
  g.fillStyle = stripe;
  g.fillRect(0, 0, 192, 42);
  g.fillRect(0, 470, 192, 42);
  g.strokeStyle = 'rgba(36,23,38,0.65)';
  g.lineWidth = 6;
  g.strokeRect(4, 4, 184, 504);
  g.fillStyle = fg;
  g.font = 'bold 74px "Yu Gothic", "Meiryo", "MS Gothic", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const step = 380 / Math.max(1, chars.length);
  chars.forEach((ch, i) => {
    g.fillText(ch, 96, 78 + step * (i + 0.5));
  });
  return fin(`hotarubi:nobori:${chars.join('')}:${bg}`, c, false);
});

/** Glowing lantern-wall texture for the iconic background festival yagura tower */
export const yaguraWallTex = () => memo('hotarubi:yagura', () => {
  const [c, g] = cv(512, 512);
  g.fillStyle = '#2c1e24';
  g.fillRect(0, 0, 512, 512);
  const cols = 8, rows = 8, cw = 512 / cols, rh = 512 / rows;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * cw + 7, y = j * rh + 8, w = cw - 14, h = rh - 16;
      const gr = g.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, w * 0.7);
      gr.addColorStop(0, '#fff2b0');
      gr.addColorStop(0.6, '#ff9f3c');
      gr.addColorStop(1, '#c84a24');
      g.fillStyle = gr;
      g.beginPath();
      g.roundRect(x, y, w, h, 8);
      g.fill();
      g.strokeStyle = 'rgba(40,18,18,0.75)';
      g.lineWidth = 2.5;
      g.stroke();
    }
  }
  return fin('hotarubi:yagura', c, true, 1, 1);
});

