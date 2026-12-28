// EP1_STORYBOARD timeline: 15 key storyboard stills (1s apart @ 30fps, rendered as stills only — never as video)
export const FPS = 30;
export const OLD_TOTAL = 450;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_REAL: Record<string, number> = {
  s01: 0, s02: 1, s03: 2, s04: 3, s05: 4,
  s06: 5, s07: 6, s08: 7, s09: 8, s10: 9,
  s11: 10, s12: 11, s13: 12, s14: 13, s15: 14,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(Object.entries(SHOT_REAL).map(([k, s]) => [k, s * 30]));
export const WORDS_REAL = WORDS;
export const END_REAL = 15.0;
export const VOICE_END = 15.0;
export const WARP: [number, number][] = [[0, 0], [15, 15]];
export const warp = (t: number) => t;
