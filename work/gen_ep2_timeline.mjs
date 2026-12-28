// Generate src/videos/ep2/timeline.ts directly from public/ep2/words_tl.json & segments.json
import fs from 'fs';
import path from 'path';

const root = process.cwd();
const words = JSON.parse(fs.readFileSync(path.join(root, 'public/ep2/words_tl.json'), 'utf8'));
const segData = JSON.parse(fs.readFileSync(path.join(root, 'public/ep2/segments.json'), 'utf8'));
const dur = segData.duration;
const totalFrames = Math.ceil(dur * 30);

const SHOT_REAL = {
  t01_hook: 0.0,
  t02_festival: 14.0,
  t03_trip: 40.1,
  t04_glow: 58.4,
  t05_realize: 67.5,
  t06_hug: 93.45,
  t07_vanish: 125.35,
  t08_ending: 148.0,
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

const out = `// GENERATED from public/ep2/words_tl.json (${dur.toFixed(2)}s, ${totalFrames} frames @ 30fps)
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

fs.mkdirSync(path.join(root, 'src/videos/ep2'), {recursive: true});
fs.writeFileSync(path.join(root, 'src/videos/ep2/timeline.ts'), out);
console.log(`Wrote src/videos/ep2/timeline.ts (${totalFrames} frames, ${WORDS.length} words, ${CAPS.length} captions, Gin:${SAY_GIN.length}w, Hotaru:${SAY_HOTARU.length}w)`);
