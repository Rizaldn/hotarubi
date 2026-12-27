export const FPS = 30;
export const OLD_TOTAL = 195;
export const WORDS: [string, number, number][] = [
  ['detik', 0.2, 0.7], ['penentuan...', 0.7, 1.5],
  ['messi', 1.7, 2.2], ['siap', 2.2, 2.6], ['menendang...', 2.6, 3.1],
  ['tendang!', 3.2, 3.9],
  ['GOOOL!!', 4.3, 6.2],
];
export const CAPS: [number, number][] = [[0, 1], [2, 4], [5, 5], [6, 6]];
export const SHOT_START: Record<string, number> = {ready: 0, kick: 78, gol: 129};
export const SHOT_REAL: Record<string, number> = {ready: 0, kick: 2.6, gol: 4.3};
export const WORDS_REAL = WORDS;
export const END_REAL = 6.5;
export const VOICE_END = 6.5;
export const WARP: [number, number][] = [[0, 0], [6.5, 6.5]];
export const warp = (t: number) => t;
