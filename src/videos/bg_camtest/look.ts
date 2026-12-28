// BG_CAMTEST look: golden hour atmosphere for the 5-second camera movement test
import type {Tod} from '../../engine/look/look';
import type {MoodKey, FxEvent} from '../../engine/look/moods';
import {hotarubiMoodKey} from '../../engine/kits/hotarubi';

export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const MOODS: MoodKey[] = [hotarubiMoodKey('glide', 'golden')];
export const TRANSITIONS: {at: string; kind: 'cut'}[] = [];
export const FX: FxEvent[] = [];
export const CAPTIONS = [{from: 0, to: 99999, hide: true}];
