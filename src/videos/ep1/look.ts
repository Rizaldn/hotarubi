// EP1 look: per-take Hotarubi atmospheres (golden, day, night-gloomy, festival) + hard cuts between takes
import type {Tod} from '../../engine/look/look';
import type {MoodKey, FxEvent} from '../../engine/look/moods';
import {hotarubiMoodKey} from '../../engine/kits/hotarubi';

export const TOD: [number, Tod][] = [[0, 'golden'], [14.3, 'day'], [102.0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

const stallLit = (at: string): MoodKey => {
  const k = hotarubiMoodKey(at, 'festival');
  const practicals = ([[-2.9, -2.5], [2.9, -3.2], [-2.9, -13.6], [2.9, -14.8]] as const).map(([x, z]) => (
    {p: [x, 2.1, z] as [number, number, number], col: '#ffae5a', i: 7, flicker: 0.25, bulb: 0.02, dist: 10}));
  return {...k, scene: {...k.scene!, practicals}};
};

export const MOODS: MoodKey[] = [
  hotarubiMoodKey('t01_hook', 'golden'),
  hotarubiMoodKey('t02_enter', 'day'),
  hotarubiMoodKey('t03_lost', 'day'),
  hotarubiMoodKey('t04_warn', 'day'),
  hotarubiMoodKey('t05_flashback', 'night-gloomy'),
  hotarubiMoodKey('t06_summer', 'day'),
  hotarubiMoodKey('t07_farewell', 'golden'),
  hotarubiMoodKey('t08_grow', 'golden'),
  hotarubiMoodKey('t09_feelings', 'golden'),
  hotarubiMoodKey('t10_cloth', 'golden'),
  stallLit('t11_festival'),
];

export const TRANSITIONS = [
  't02_enter', 't03_lost', 't04_warn', 't05_flashback', 't06_summer',
  't07_farewell', 't08_grow', 't09_feelings', 't10_cloth', 't11_festival',
].map((at) => ({at, kind: 'cut' as const}));

export const FX: FxEvent[] = [];
// Optional engine look exports (silences webpack missing-export warnings in Remotion Studio)
export const INK_AMT = undefined;
export const INK_PX = undefined;
export const LOOK_DEBUG = false;
export const LOOK_DEBUG_VIEW = undefined;
export const CAPTIONS: {from: number; to: number; hide?: boolean}[] = [];
export const CAPTION_STYLE = undefined;
