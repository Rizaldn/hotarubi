// BG_SETS timeline: 6 still setups (3 for Set 2 Festival, 3 for Set 3 Meadow)
export const FPS = 30;
export const OLD_TOTAL = 180;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {
  fest_wide: 0,
  fest_medium: 30,
  fest_closeup: 60,
  meadow_wide: 90,
  meadow_medium: 120,
  meadow_closeup: 150,
};
export const SHOT_REAL: Record<string, number> = {
  fest_wide: 0,
  fest_medium: 1,
  fest_closeup: 2,
  meadow_wide: 3,
  meadow_medium: 4,
  meadow_closeup: 5,
};
export const WORDS_REAL = WORDS;
export const END_REAL = 6.0;
export const VOICE_END = 6.0;
export const WARP: [number, number][] = [[0, 0], [6, 6]];
export const warp = (t: number) => t;
