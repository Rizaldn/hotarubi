// EP2 look: per-take Hotarubi atmospheres (night-gloomy, festival, dimmed festival) + hard cuts between takes
import type {Tod} from '../../engine/look/look';
import type {MoodKey, FxEvent} from '../../engine/look/moods';
import {hotarubiMoodKey} from '../../engine/kits/hotarubi';

export const TOD: [number, Tod][] = [[0, 'golden'], [14.0, 'golden']];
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
  hotarubiMoodKey('t01_hook', 'night-gloomy'),
  stallLit('t02_festival'),
  stallLit('t03_trip'),
  hotarubiMoodKey('t04_glow', 'night-gloomy'),
  hotarubiMoodKey('t05_realize', 'night-gloomy'),
  hotarubiMoodKey('t06_hug', 'night-gloomy'),
  hotarubiMoodKey('t07_vanish', 'night-gloomy'),
  hotarubiMoodKey('t08_ending', 'night-gloomy'),
];

export const TRANSITIONS = [
  't02_festival', 't03_trip', 't04_glow', 't05_realize', 't06_hug', 't07_vanish', 't08_ending',
].map((at) => ({at, kind: 'cut' as const}));

export const FX: FxEvent[] = [];
// Optional engine look exports (silences webpack missing-export warnings in Remotion Studio)
export const INK_AMT = undefined;
export const INK_PX = undefined;
export const LOOK_DEBUG = false;
export const LOOK_DEBUG_VIEW = undefined;
export const CAPTIONS: {from: number; to: number; hide?: boolean}[] = [];
export const CAPTION_STYLE = undefined;
