// Generate src/videos/ep1/timeline.ts directly from public/ep1/words_tl.json & segments.json
import fs from 'fs';
import path from 'path';

const root = process.cwd();
const words = JSON.parse(fs.readFileSync(path.join(root, 'public/ep1/words_tl.json'), 'utf8'));
const segData = JSON.parse(fs.readFileSync(path.join(root, 'public/ep1/segments.json'), 'utf8'));
const dur = segData.duration;
const totalFrames = Math.ceil(dur * 30);

const SHOT_REAL = {
  t01_hook: 0.0,
  t02_enter: 14.3,
  t03_lost: 26.5,
  t04_warn: 44.7,
  t05_flashback: 61.4,
  t06_summer: 78.8,
  t07_farewell: 102.0,
  t08_grow: 112.7,
  t09_feelings: 130.0,
  t10_cloth: 157.3,
  t11_festival: 183.6,
};

// Build 2-word lowercase captions (matching SKILL.md caption rules) without crossing speaker/segment boundaries
const WORDS = words.map((x) => [x.w.toLowerCase(), x.s, x.e]);
const CAPS = [];
let i = 0;
while (i < words.length) {
  const cur = words[i];
  const nxt = words[i + 1];
  const sameSeg = nxt && nxt.spk === cur.spk && nxt.sc === cur.sc && (nxt.s - cur.e) < 0.35 && !/[.!?]$/.test(cur.w);
  if (sameSeg) {
    CAPS.push([i, i + 1]);
    i += 2;
  } else {
    CAPS.push([i, i]);
    i += 1;
  }
}

const SAY_GIN = words.filter((x) => x.spk === 'gin' || x.spk === 'gin_yukata').map((x) => [x.w, x.s, x.e]);
const SAY_HOTARU = words.filter((x) => x.spk === 'hotaru' || x.spk === 'hotaru_seragam' || x.spk === 'hotaru_remaja').map((x) => [x.w, x.s, x.e]);

const out = `// GENERATED from public/ep1/words_tl.json (${dur.toFixed(2)}s, ${totalFrames} frames @ 30fps)
export const FPS = 30;
export const OLD_TOTAL = ${totalFrames};
export const SHOT_REAL: Record<string, number> = ${JSON.stringify(SHOT_REAL, null, 2)};
export const SHOT_START: Record<string, number> = Object.fromEntries(Object.entries(SHOT_REAL).map(([k, s]) => [k, Math.round(s * 30)]));
export const WORDS: [string, number, number][] = ${JSON.stringify(WORDS)};
export const CAPS: [number, number][] = ${JSON.stringify(CAPS)};
export const SAY_GIN: [string, number, number][] = ${JSON.stringify(SAY_GIN)};
export const SAY_HOTARU: [string, number, number][] = ${JSON.stringify(SAY_HOTARU)};
export const WORDS_REAL = WORDS;
export const END_REAL = ${dur.toFixed(3)};
export const VOICE_END = ${dur.toFixed(3)};
export const WARP: [number, number][] = [[0, 0], [${dur.toFixed(3)}, ${dur.toFixed(3)}]];
export const warp = (t: number) => t;
`;

fs.mkdirSync(path.join(root, 'src/videos/ep1'), {recursive: true});
fs.writeFileSync(path.join(root, 'src/videos/ep1/timeline.ts'), out);
console.log(`Wrote src/videos/ep1/timeline.ts (${totalFrames} frames, ${WORDS.length} words, ${CAPS.length} captions, Gin:${SAY_GIN.length}w, Hotaru:${SAY_HOTARU.length}w)`);
