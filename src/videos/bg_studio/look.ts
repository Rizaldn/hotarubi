// BG_STUDIO look: switchable atmospheres (golden, day, night-gloomy, festival) + hard cuts between setups
import type {Tod} from '../../engine/look/look';
import type {MoodKey, FxEvent} from '../../engine/look/moods';
import {hotarubiMoodKey} from '../../engine/kits/hotarubi';

export const TOD: [number, Tod][] = [[0, 'golden'], [3, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;

export const MOODS: MoodKey[] = [
  hotarubiMoodKey('wide_golden', 'golden'),
  hotarubiMoodKey('medium_golden', 'golden'),
  hotarubiMoodKey('closeup_golden', 'golden'),
  hotarubiMoodKey('wide_day', 'day'),
  hotarubiMoodKey('wide_night', 'night-gloomy'),
  hotarubiMoodKey('wide_festival', 'festival'),
];

export const TRANSITIONS = [
  {at: 'medium_golden', kind: 'cut' as const},
  {at: 'closeup_golden', kind: 'cut' as const},
  {at: 'wide_day', kind: 'cut' as const},
  {at: 'wide_night', kind: 'cut' as const},
  {at: 'wide_festival', kind: 'cut' as const},
];

export const FX: FxEvent[] = [];
export const CAPTIONS = [{from: 0, to: 99999, hide: true}];
