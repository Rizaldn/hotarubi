// BG_SETS look: Set 2 Festival (festival night) + Set 3 Meadow (day, golden, night-gloomy)
import type {Tod} from '../../engine/look/look';
import type {MoodKey, FxEvent} from '../../engine/look/moods';
import {hotarubiMoodKey} from '../../engine/kits/hotarubi';

export const TOD: [number, Tod][] = [[0, 'day'], [4, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

export const MOODS: MoodKey[] = [
  hotarubiMoodKey('fest_wide', 'festival'),
  hotarubiMoodKey('fest_medium', 'festival'),
  hotarubiMoodKey('fest_closeup', 'festival'),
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
