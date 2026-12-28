// BG_CAMTEST timeline: 5-second (150 frames @ 30fps) continuous camera glide test
export const FPS = 30;
export const OLD_TOTAL = 150;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {glide: 0};
export const SHOT_REAL: Record<string, number> = {glide: 0};
export const WORDS_REAL = WORDS;
export const END_REAL = 5.0;
export const VOICE_END = 5.0;
export const WARP: [number, number][] = [[0, 0], [5, 5]];
export const warp = (t: number) => t;
