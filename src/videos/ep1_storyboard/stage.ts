// EP1_STORYBOARD staging: exact character placement, poses & expressions for all 15 storyboard frames
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const P = (who: PersonP['who'], p: V3, extra: Partial<PersonP> = {}): PersonP => ({
  who, p, act: 'idle', expr: 'calm', seed: who.length * 7 + 3, ...extra,
} as PersonP);

export function stage(f: number): Stage {
  const s = Math.max(0, Math.min(14, Math.floor(f / 30)));
  let people: PersonP[] = [];

  switch (s) {
    case 0: // #01 Hook: hands nearly touching in golden forest
      people = [
        P('hotaru_seragam', [-0.42, 0, -5.2], {act: 'holdOut', expr: 'worried', view: 'side', dir: 1, gaze: [0.42, 1.3, -5.2]}),
        P('gin', [0.42, 0, -5.2], {act: 'idle', expr: 'worried', view: 'side', dir: -1, gaze: [-0.42, 1.2, -5.2]}),
      ];
      break;
    case 1: // #02 Entering the Spirit Forest at Torii Gate
      people = [
        P('hotaru', [-0.25, 0, 3.3], {act: 'idle', expr: 'worried', turn: -0.35, look: -0.3}),
      ];
      break;
    case 2: // #03 Lost Hotaru, Gin appears from behind Giant Tree
      people = [
        P('hotaru', [-1.25, 0, -0.6], {act: 'idle', expr: 'worried', turn: 0.45, gaze: [1.45, 1.3, -2.1]}),
        P('gin', [1.45, 0, -2.1], {act: 'idle', expr: 'calm', turn: -0.45, gaze: [-1.25, 0.9, -0.6]}),
      ];
      break;
    case 3: // #04 Hotaru runs toward Gin; Gin backs off holding hand up
      people = [
        P('hotaru', [-0.65, 0, -1.0], {act: 'walk', expr: 'happy', view: 'side', dir: 1, gaze: [0.75, 1.3, -1.3]}),
        P('gin', [0.75, 0, -1.3], {act: 'point', expr: 'surprised', view: 'side', dir: -1, gaze: [-0.65, 0.9, -1.0]}),
      ];
      break;
    case 4: // #05 Symbolic flashback (no baby Gin): Gin alone under Giant Tree in gloomy night
      people = [
        P('gin', [0.25, 0, -1.7], {act: 'slump', expr: 'sad', gaze: 'cam'}),
      ];
      break;
    case 5: // #06 Summer montage: Hotaru laughing & playing in meadow flowers with Gin
      people = [
        P('hotaru', [-0.65, 0, -0.8], {act: 'laugh', expr: 'laugh', gaze: [0.75, 1.3, -1.4]}),
        P('gin', [0.75, 0, -1.4], {act: 'idle', expr: 'happy', gaze: [-0.65, 0.9, -0.8]}),
      ];
      break;
    case 6: // #07 Farewell at Torii gate edge
      people = [
        P('hotaru', [-0.85, 0, 2.8], {act: 'wave', expr: 'happy', gaze: [0.75, 1.3, -0.4]}),
        P('gin', [0.75, 0, -0.4], {act: 'wave', expr: 'calm', gaze: [-0.85, 0.9, 2.8]}),
      ];
      break;
    case 7: // #08 Time passes: Hotaru grows into teen in sailor uniform, Gin unchanged
      people = [
        P('hotaru_seragam', [-0.75, 0, -4.6], {act: 'walk', expr: 'happy', turn: 0.4, gaze: [0.75, 1.3, -6.2]}),
        P('gin', [0.75, 0, -6.2], {act: 'idle', expr: 'calm', turn: -0.35, gaze: [-0.75, 1.2, -4.6]}),
      ];
      break;
    case 8: // #09 Talking & longing beneath Giant Tree
      people = [
        P('hotaru_seragam', [-0.58, 0, -1.4], {act: 'idle', expr: 'blushing', turn: 0.45, gaze: [0.62, 1.3, -1.6]}),
        P('gin', [0.62, 0, -1.6], {act: 'idle', expr: 'happy', turn: -0.45, gaze: [-0.58, 1.2, -1.4]}),
      ];
      break;
    case 9: // #10 Emotional conflict: CU Hotaru sad/worried, Gin behind at a distance
      people = [
        P('hotaru_seragam', [-0.45, 0, -1.1], {act: 'slump', expr: 'sad', gaze: 'cam'}),
        P('gin', [0.95, 0, -2.5], {act: 'idle', expr: 'worried', gaze: [-0.45, 1.2, -1.1]}),
      ];
      break;
    case 10: // #11 Walking together with white cloth (CU)
      people = [
        P('gin', [0.42, 0, -5.6], {act: 'holdOut', expr: 'calm', prop: 'cloth', propHand: 'L', gaze: [-0.42, 1.2, -5.6]}),
        P('hotaru_seragam', [-0.42, 0, -5.6], {act: 'idle', expr: 'happy', gaze: [0.42, 1.3, -5.6]}),
      ];
      break;
    case 11: // #12 Walking down corridor hoping to hold hands
      people = [
        P('gin', [0.48, 0, -6.4], {act: 'walk', expr: 'calm', prop: 'cloth', propHand: 'L', gaze: [-0.48, 1.2, -6.2]}),
        P('hotaru_seragam', [-0.48, 0, -6.2], {act: 'walk', expr: 'worried', gaze: [0.48, 1.3, -6.4]}),
      ];
      break;
    case 12: // #13 Wide reveal: Spirit Festival Avenue with spirit extras + Gin & Hotaru
      people = [
        P('gin_yukata', [0.48, 0, -7.2], {act: 'idle', expr: 'happy', gaze: [-0.48, 1.2, -7.0]}),
        P('hotaru_remaja', [-0.48, 0, -7.0], {act: 'idle', expr: 'happy', prop: 'fan', propHand: 'R', gaze: [0.48, 1.3, -7.2]}),
        P('roh_hijau', [-2.2, 0, -10.8], {act: 'idle', expr: 'calm', turn: 0.4}),
        P('roh_biru', [2.1, 0, -12.4], {act: 'idle', expr: 'happy', turn: -0.45}),
        P('roh_ungu', [-1.8, 0, -15.6], {act: 'idle', expr: 'happy', turn: 0.3}),
        P('roh_kios', [2.3, 0, -6.2], {act: 'wave', expr: 'happy', turn: -0.5}),
      ];
      break;
    case 13: // #14 Happy festival evening: Gin yukata & Hotaru yukata + fan under lanterns
      people = [
        P('gin_yukata', [0.52, 0, -9.8], {act: 'idle', expr: 'happy', turn: -0.35, gaze: [-0.52, 1.2, -9.6]}),
        P('hotaru_remaja', [-0.52, 0, -9.6], {act: 'holdOut', expr: 'beaming', prop: 'fan', propHand: 'R', turn: 0.35, gaze: [0.52, 1.3, -9.8]}),
        P('roh_hijau', [-2.1, 0, -13.2], {act: 'idle', expr: 'calm', turn: 0.5}),
        P('roh_ungu', [2.0, 0, -14.2], {act: 'idle', expr: 'happy', turn: -0.4}),
      ];
      break;
    case 14: // #15 Cliffhanger: high/wide pull-up over festival lanterns & yagura
      people = [
        P('gin_yukata', [0.45, 0, -11.5], {act: 'idle', expr: 'calm', view: 'back'}),
        P('hotaru_remaja', [-0.45, 0, -11.5], {act: 'idle', expr: 'happy', view: 'back', prop: 'fan', propHand: 'R'}),
        P('roh_hijau', [-2.2, 0, -14.5], {act: 'idle', expr: 'calm', view: 'back'}),
        P('roh_biru', [2.0, 0, -15.8], {act: 'idle', expr: 'calm', view: 'back'}),
        P('roh_ungu', [-1.6, 0, -18.5], {act: 'idle', expr: 'happy', view: 'back'}),
      ];
      break;
  }

  return {people, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 17, nStoryCars: 0};
}
