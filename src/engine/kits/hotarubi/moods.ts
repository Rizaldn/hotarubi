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
      sunCol: rgb('#fff0cc'), sunI: 3.1, sunEl: 36, sunAz: 52,
      fillSky: rgb('#7ca4e8'), fillGround: rgb('#5e7a52'), fillI: 2.1,
      ambCol: rgb('#a6c2d8'), ambI: 0.34,
      fogCol: rgb('#b9d4c8'), fogD: 0.017, fogH: 0.11, fogMax: 0.72,
      skyTop: rgb('#3b73d8'), skyHor: rgb('#d8ece2'), skyMix: 0.85,
      exposure: 1.04, sat: 1.16, vib: 0.22, contrast: 1.09,
      bloomI: 0.75, bloomThr: 0.88, vignette: 0.22,
      dust: 0.65, rays: 0.35,
      ao: 1.25, aoCol: rgb('#22362a'), ink: 0.9,
    },
    scene: {sunAzWorld: 55, dustAt: [0, 2.0, -5]},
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
      sunCol: rgb('#7e98e8'), sunI: 0.95, sunEl: 42, sunAz: 135,
      fillSky: rgb('#253e8a'), fillGround: rgb('#121d2d'), fillI: 1.65,
      ambCol: rgb('#31447a'), ambI: 0.32,
      moonCol: rgb('#8cb6ff'), moonI: 0.95,
      rimCol: rgb('#88c8ff'), rimI: 0.42,
      fogCol: rgb('#1b2d52'), fogD: 0.032, fogH: 0.08, fogMax: 0.84,
      skyTop: rgb('#091334'), skyHor: rgb('#233a6b'), skyMix: 1.0, stars: 1,
      exposure: 1.12, lift: [0.008, 0.018, 0.048], sat: 1.08, contrast: 1.12,
      bloomI: 1.35, bloomThr: 0.78, vignette: 0.46,
      practI: 1.1, practCol: rgb('#ffd484'), fireI: 0,
      dust: 0.5, ao: 1.35, aoCol: rgb('#0e182c'), ink: 0.85,
    },
    scene: {sunAzWorld: 135, practicals: STONE_LANTERN_DIM, dustAt: [0, 1.8, -6]},
  },
  festival: {
    base: 'night-fire',
    o: {
      sunCol: rgb('#748ae0'), sunI: 0.82, sunEl: 38, sunAz: 135,
      fillSky: rgb('#2a3c8c'), fillGround: rgb('#2c1c28'), fillI: 1.75,
      ambCol: rgb('#3d3c7c'), ambI: 0.34,
      moonCol: rgb('#8aa4ff'), moonI: 0.65,
      fogCol: rgb('#242b5c'), fogD: 0.028, fogH: 0.09, fogMax: 0.82,
      skyTop: rgb('#0c123a'), skyHor: rgb('#3a366a'), skyMix: 1.0, stars: 1,
      exposure: 1.14, lift: [0.014, 0.014, 0.046], sat: 1.18, contrast: 1.12,
      bloomI: 1.45, bloomThr: 0.72, vignette: 0.40,
      practI: 4.5, practCol: rgb('#ff9840'), fireI: 0,
      dust: 0.7, ao: 1.3, aoCol: rgb('#1a1230'), ink: 0.9,
    },
    scene: {sunAzWorld: 135, practicals: LANTERN_PRACTICALS, dustAt: [0, 2.2, -6]},
  },
};

export function hotarubiMoodKey(at: number | string, atm: HotarubiAtmosphere, blend = 0): MoodKey {
  const cfg = HOTARUBI_MOOD_OVERRIDES[atm];
  return {at, mood: cfg.base, o: cfg.o, blend, scene: cfg.scene};
}
