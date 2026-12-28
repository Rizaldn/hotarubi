// EP1_STORYBOARD look: per-frame moods matching all 15 storyboard scenes
import type {Tod} from '../../engine/look/look';
import type {MoodKey, FxEvent} from '../../engine/look/moods';
import {hotarubiMoodKey} from '../../engine/kits/hotarubi';

export const TOD: [number, Tod][] = [[0, 'golden'], [1, 'day'], [6, 'golden']];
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
  hotarubiMoodKey('s01', 'golden'),
  hotarubiMoodKey('s02', 'day'),
  hotarubiMoodKey('s03', 'day'),
  hotarubiMoodKey('s04', 'day'),
  hotarubiMoodKey('s05', 'night-gloomy'),
  hotarubiMoodKey('s06', 'day'),
  hotarubiMoodKey('s07', 'golden'),
  hotarubiMoodKey('s08', 'golden'),
  hotarubiMoodKey('s09', 'golden'),
  hotarubiMoodKey('s10', 'golden'),
  hotarubiMoodKey('s11', 'golden'),
  hotarubiMoodKey('s12', 'golden'),
  stallLit('s13'),
  stallLit('s14'),
  stallLit('s15'),
];

export const TRANSITIONS = ['s02', 's03', 's04', 's05', 's06', 's07', 's08', 's09', 's10', 's11', 's12', 's13', 's14', 's15'].map((at) => ({at, kind: 'cut' as const}));
export const FX: FxEvent[] = [];
export const CAPTIONS = [{from: 0, to: 99999, hide: true}];
