// BG_STUDIO timeline: 6 still setups (1 second apart @ 30fps) for wide, medium, close-up + 3 atmosphere switches
export const FPS = 30;
export const OLD_TOTAL = 180;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {
  wide_golden: 0,
  medium_golden: 30,
  closeup_golden: 60,
  wide_day: 90,
  wide_night: 120,
  wide_festival: 150,
};
export const SHOT_REAL: Record<string, number> = {
  wide_golden: 0,
  medium_golden: 1,
  closeup_golden: 2,
  wide_day: 3,
  wide_night: 4,
  wide_festival: 5,
};
export const WORDS_REAL = WORDS;
export const END_REAL = 6.0;
export const VOICE_END = 6.0;
export const WARP: [number, number][] = [[0, 0], [6, 6]];
export const warp = (t: number) => t;
