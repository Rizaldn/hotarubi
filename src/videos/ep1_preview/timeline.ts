// EP1_PREVIEW timeline: 15 key scenes x 2s = 30s (900 frames @ 30fps) animated storyboard preview
export const FPS = 30;
export const OLD_TOTAL = 900;
export const SHOT_REAL: Record<string, number> = {
  s01: 0, s02: 2, s03: 4, s04: 6, s05: 8,
  s06: 10, s07: 12, s08: 14, s09: 16, s10: 18,
  s11: 20, s12: 22, s13: 24, s14: 26, s15: 28,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(Object.entries(SHOT_REAL).map(([k, s]) => [k, s * 30]));

// Short preview caption words timed to each 2-second beat
const LINES: [number, string][] = [
  [0.15, 'sekali saja menyentuhnya, dia menghilang selamanya.'],
  [2.15, 'ia memasuki hutan tempat tinggal para roh.'],
  [4.15, 'kakek? ada orang di sini?'],
  [6.15, 'hei, berhenti! jangan sentuh aku.'],
  [8.15, 'gin adalah manusia yang sejak bayi ditinggalkan di hutan.'],
  [10.15, 'gin! besok aku datang lagi, ya!'],
  [12.15, 'aku pasti kembali tahun depan. tunggu aku, ya.'],
  [14.15, 'hotaru tumbuh remaja, gin tetap sama.'],
  [16.15, 'setiap mau pulang, aku ingin bertemu lagi.'],
  [18.15, 'semakin besar perasaannya, semakin menyakitkan.'],
  [20.15, 'mereka memakai seutas kain saat berjalan bersama.'],
  [22.15, 'andai saja aku bisa menggenggam tanganmu.'],
  [24.15, 'suatu malam, gin mengajak hotaru ke festival roh.'],
  [26.15, 'malam ini indah banget, gin.'],
  [28.15, 'malam itu adalah malam terakhir mereka bersama.'],
];

export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
for (const [t0, line] of LINES) {
  const ws = line.split(' ');
  const dur = 1.65 / ws.length;
  const startIdx = WORDS.length;
  ws.forEach((w, i) => WORDS.push([w, +(t0 + i * dur).toFixed(3), +(t0 + (i + 1) * dur).toFixed(3)]));
  // 2-word caption chunks
  for (let i = startIdx; i < WORDS.length; i += 2) {
    CAPS.push([i, Math.min(WORDS.length - 1, i + 1)]);
  }
}

export const WORDS_REAL = WORDS;
export const END_REAL = 30.0;
export const VOICE_END = 30.0;
export const WARP: [number, number][] = [[0, 0], [30, 30]];
export const warp = (t: number) => t;
