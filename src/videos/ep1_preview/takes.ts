// EP1_PREVIEW camera takes: 15 smooth moving 2-second takes matching the approved storyboard table
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  torii_wide: [[0, 2.1, 0.8], [1.9, 2.2, 1.4]],
  torii_farewell: [[0, 1.5, 1.3], [1.45, 1.65, 1.1]],
  fest_wide: [[0, 2.5, -10.5], [1.9, 2.2, 1.5]],
  fest_high_a: [[0, 2.2, -12.5], [2.4, 2.2, 2.0]],
  fest_high_b: [[0, 2.8, -14.5], [3.2, 2.6, 2.6]],
};

export const TAKES: Take[] = [
  {name: 's01', why: '#01 Hook CU: gentle push-in', fill: false, keys: [
    K(R.s01, ['hotaru_seragam', 'gin'], 'MCU', 6, 3, 42, {creep: 2.2}),
  ]},
  {name: 's02', why: '#02 Entering Torii: slow dolly in', fill: false, keys: [
    K(R.s02, 'prop:torii_wide', 'MS', 3, 3, 52, {creep: 3.0}),
  ]},
  {name: 's03', why: '#03 Lost Hotaru -> Gin appears: gentle arc/pan', fill: false, keys: [
    K(R.s03, ['hotaru', 'gin'], 'FS', -12, 4, 46, {arc: 10, creep: 1.5}),
  ]},
  {name: 's04', why: '#04 Hotaru runs, Gin warns: brisk push', fill: false, keys: [
    K(R.s04, ['hotaru', 'gin'], 'MS', 8, 3, 44, {creep: 4.0}),
  ]},
  {name: 's05', why: '#05 Flashback night: crane up slowly', fill: false, keys: [
    K(R.s05, 'gin', 'FS', -12, 3, 46, {crane: 9, creep: -1.5}),
  ]},
  {name: 's06', why: '#06 Summer montage: gentle orbit', fill: false, keys: [
    K(R.s06, ['hotaru', 'gin'], 'FS', 10, 4, 48, {arc: 14, creep: 1.5}),
  ]},
  {name: 's07', why: '#07 Farewell at Torii: slow pull back', fill: false, keys: [
    K(R.s07, 'prop:torii_farewell', 'MS', -4, 3, 48, {creep: -2.8}),
  ]},
  {name: 's08', why: '#08 Time passes: teen Hotaru walking in', fill: false, keys: [
    K(R.s08, ['hotaru_seragam', 'gin'], 'FS', 14, 3, 46, {arc: -10, creep: 1.5}),
  ]},
  {name: 's09', why: '#09 Warm longing talk: slow push', fill: false, keys: [
    K(R.s09, ['hotaru_seragam', 'gin'], 'MS', -10, 3, 42, {creep: 2.5}),
  ]},
  {name: 's10', why: '#10 Emotional conflict CU: subtle creep', fill: false, keys: [
    K(R.s10, 'hotaru_seragam', 'MCU', -14, 3, 38, {creep: 2.0}),
  ]},
  {name: 's11', why: '#11 White cloth CU: smooth follow', fill: false, keys: [
    K(R.s11, ['hotaru_seragam', 'gin'], 'MCU', 6, 3, 40, {creep: 1.8}),
  ]},
  {name: 's12', why: '#12 Corridor walk: gentle pull', fill: false, keys: [
    K(R.s12, ['hotaru_seragam', 'gin'], 'FS', -6, 3, 46, {creep: -2.2}),
  ]},
  {name: 's13', why: '#13 Wide festival reveal: straight corridor dolly in', fill: false, keys: [
    K(R.s13, 'prop:fest_wide', 'MS', 0, 2, 56, {creep: 3.0}),
  ]},
  {name: 's14', why: '#14 Happy festival evening: gentle side arc', fill: false, keys: [
    K(R.s14, ['hotaru_remaja', 'gin_yukata'], 'MS', -10, 3, 44, {arc: 12, creep: 1.5}),
  ]},
  {name: 's15', why: '#15 Cliffhanger: crane up & pull back over festival', fill: false, keys: [
    K(R.s15, 'prop:fest_high_a', 'MS', 0, 8, 54, {creep: 0}),
    K(R.s15 + 1.9, 'prop:fest_high_b', 'MS', 0, 16, 54, {move: 'dolly', lead: 1.9, dur: 1.9, ease: 'io', creep: 0}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
