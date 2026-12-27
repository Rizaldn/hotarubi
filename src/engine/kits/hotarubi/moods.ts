// HOTARUBI mood presets: switchable atmospheres for the spirit forest world kit.
// Supports: 'day' (siang), 'golden' (sore/senja), 'night-gloomy' (malam suram), 'festival' (malam festival).
import {rgb, type MoodKey, type MoodState, type SceneLights} from '../../look/moods';

export type HotarubiAtmosphere = 'day' | 'golden' | 'night-gloomy' | 'festival';

const LANTERN_PRACTICALS: SceneLights['practicals'] = [
  {p: [-2.1, 1.55, 1.6], col: '#ffae52', i: 4.5, flicker: 0.4, bulb: 0.08, dist: 9},
  {p: [2.1, 1.55, 1.6], col: '#ffae52', i: 4.5, flicker: 0.4, bulb: 0.08, dist: 9},
  {p: [-1.8, 2.8, -6.5], col: '#ff8a3a', i: 5.5, flicker: 0.35, bulb: 0.1, dist: 12},
  {p: [1.8, 2.7, -11.5], col: '#ff8a3a', i: 5.5, flicker: 0.35, bulb: 0.1, dist: 12},
];

const STONE_LANTERN_DIM: SceneLights['practicals'] = [
  {p: [-2.1, 1.55, 1.6], col: '#ffd28a', i: 1.4, flicker: 0.25, bulb: 0.06, dist: 5},
  {p: [-1.65, 1.25, -6.2], col: '#ffd28a', i: 1.6, flicker: 0.25, bulb: 0.06, dist: 6},
];

export const HOTARUBI_MOOD_OVERRIDES: Record<HotarubiAtmosphere, {base: MoodKey['mood']; o: Partial<MoodState>; scene?: SceneLights}> = {
  day: {
    base: 'day',
    o: {
      sunCol: rgb('#fff2cf'), sunI: 3.3, sunEl: 34, sunAz: 48,
      fillSky: rgb('#7aa8ee'), fillGround: rgb('#5e7d50'), fillI: 2.0,
      ambCol: rgb('#a6c4dc'), ambI: 0.32,
      fogCol: rgb('#c2dcd0'), fogD: 0.015, fogH: 0.12, fogMax: 0.68,
      skyTop: rgb('#3b78dc'), skyHor: rgb('#dcefe4'), skyMix: 0.85,
      exposure: 1.06, sat: 1.18, vib: 0.24, contrast: 1.10,
      bloomI: 0.78, bloomThr: 0.88, vignette: 0.20,
      dust: 0.7, rays: 0.45, wet: 0,
      ao: 1.25, aoCol: rgb('#22362a'), ink: 0.9,
    },
    scene: {sunAzWorld: 52, dustAt: [0, 2.0, -5]},
  },
  golden: {
    base: 'golden',
    o: {
      sunCol: rgb('#ffbe70'), sunI: 3.4, sunEl: 17, sunAz: 38,
      fillSky: rgb('#6274cf'), fillGround: rgb('#7a5448'), fillI: 1.85,
      ambCol: rgb('#8a7ec4'), ambI: 0.32,
      moonCol: rgb('#92a4ff'), moonI: 0.35,
      fogCol: rgb('#d9ba86'), fogD: 0.021, fogH: 0.10, fogMax: 0.78,
      skyTop: rgb('#4652ad'), skyHor: rgb('#ffbf7e'), skyMix: 0.92, sunDisc: 1, rays: 0.85,
      exposure: 1.04, sat: 1.14, vib: 0.22, contrast: 1.12,
      bloomI: 1.05, bloomThr: 0.82, vignette: 0.28,
      dust: 0.85, practI: 1.8, practCol: rgb('#ffba66'),
      ao: 1.3, aoCol: rgb('#2b1e3a'), ink: 0.9,
    },
    scene: {sunAzWorld: 42, practicals: STONE_LANTERN_DIM, dustAt: [0, 1.8, -6]},
  },
  'night-gloomy': {
    base: 'night-fire',
    o: {
      sunCol: rgb('#88a6f2'), sunI: 1.15, sunEl: 42, sunAz: 135,
      fillSky: rgb('#2a4898'), fillGround: rgb('#162438'), fillI: 1.85,
      ambCol: rgb('#384e88'), ambI: 0.34,
      moonCol: rgb('#94beff'), moonI: 1.05,
      rimCol: rgb('#8ccdff'), rimI: 0.48,
      fogCol: rgb('#1d325a'), fogD: 0.028, fogH: 0.08, fogMax: 0.82,
      skyTop: rgb('#0a153a'), skyHor: rgb('#274074'), skyMix: 1.0, stars: 1,
      exposure: 1.16, lift: [0.010, 0.020, 0.052], sat: 1.10, contrast: 1.12,
      bloomI: 1.35, bloomThr: 0.78, vignette: 0.42,
      practI: 1.2, practCol: rgb('#ffd484'), fireI: 0, wet: 0,
      dust: 0.55, ao: 1.35, aoCol: rgb('#0e182c'), ink: 0.85,
    },
    scene: {sunAzWorld: 135, practicals: STONE_LANTERN_DIM, dustAt: [0, 1.8, -6]},
  },
  festival: {
    base: 'night-fire',
    o: {
      sunCol: rgb('#7a92e6'), sunI: 0.95, sunEl: 38, sunAz: 135,
      fillSky: rgb('#2e4296'), fillGround: rgb('#32202c'), fillI: 1.85,
      ambCol: rgb('#424084'), ambI: 0.36,
      moonCol: rgb('#8ea8ff'), moonI: 0.72,
      fogCol: rgb('#262e62'), fogD: 0.025, fogH: 0.09, fogMax: 0.80,
      skyTop: rgb('#0c133e'), skyHor: rgb('#3e3a72'), skyMix: 1.0, stars: 1,
      exposure: 1.18, lift: [0.016, 0.015, 0.048], sat: 1.20, contrast: 1.12,
      bloomI: 1.50, bloomThr: 0.70, vignette: 0.36,
      practI: 5.5, practCol: rgb('#ff9a42'), fireI: 0, wet: 0,
      dust: 0.75, ao: 1.3, aoCol: rgb('#1a1230'), ink: 0.9,
    },
    scene: {sunAzWorld: 135, practicals: LANTERN_PRACTICALS, dustAt: [0, 2.2, -6]},
  },
};

export function hotarubiMoodKey(at: number | string, atm: HotarubiAtmosphere, blend = 0): MoodKey {
  const cfg = HOTARUBI_MOOD_OVERRIDES[atm];
  return {at, mood: cfg.base, o: cfg.o, blend, scene: cfg.scene};
}
