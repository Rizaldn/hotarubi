// BG_SETS look: Set 2 Festival (festival night) + Set 3 Meadow (day, golden, night-gloomy)
import type {Tod} from '../../engine/look/look';
import type {MoodKey, FxEvent} from '../../engine/look/moods';
import {hotarubiMoodKey} from '../../engine/kits/hotarubi';

export const TOD: [number, Tod][] = [[0, 'day'], [4, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

// warm light spilling from the stalls (the engine allows up to 4 point lights per mood)
const stallLit = (at: string): MoodKey => {
  const k = hotarubiMoodKey(at, 'festival');
  const practicals = ([[-2.9, -2.5], [2.9, -3.2], [-2.9, -13.6], [2.9, -14.8]] as const).map(([x, z]) => (
    {p: [x, 2.1, z] as [number, number, number], col: '#ffae5a', i: 7, flicker: 0.25, bulb: 0.02, dist: 10}));
  return {...k, scene: {...k.scene!, practicals}};
};

export const MOODS: MoodKey[] = [
  stallLit('fest_wide'),
  stallLit('fest_medium'),
  stallLit('fest_closeup'),
  hotarubiMoodKey('meadow_wide', 'day'),
  hotarubiMoodKey('meadow_medium', 'golden'),
  hotarubiMoodKey('meadow_closeup', 'night-gloomy'),
];

export const TRANSITIONS = [
  {at: 'fest_medium', kind: 'cut' as const},
  {at: 'fest_closeup', kind: 'cut' as const},
  {at: 'meadow_wide', kind: 'cut' as const},
  {at: 'meadow_medium', kind: 'cut' as const},
  {at: 'meadow_closeup', kind: 'cut' as const},
];

export const FX: FxEvent[] = [];
export const CAPTIONS = [{from: 0, to: 99999, hide: true}];
