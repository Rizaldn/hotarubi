// CAM_DEMO timeline: 6 shots showing camera variation across the 3 Hotarubi sets (no voice)
export const FPS = 30;
export const OLD_TOTAL = 810;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_REAL: Record<string, number> = {push_in: 0, crane_up: 5, fly_through: 9, high_arc: 14, orbit: 18, low_pan: 23};
export const SHOT_START: Record<string, number> = Object.fromEntries(Object.entries(SHOT_REAL).map(([k, s]) => [k, s * 30]));
export const WORDS_REAL = WORDS;
export const END_REAL = 27.0;
export const VOICE_END = 27.0;
export const WARP: [number, number][] = [[0, 0], [27, 27]];
export const warp = (t: number) => t;
