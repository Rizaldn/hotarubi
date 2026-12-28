// EP1 camera takes: 11 continuous cinematic takes across all 3 Hotarubi sets
// Follows BACKGROUND-GUIDE.md: uses move: 'dolly' for long straight pushes (>4m) and keeps festival camera centered.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  torii_far: [[0, 2.2, 1.2], [1.9, 2.2, 1.3]],
  torii_near: [[0, 2.0, -0.4], [1.4, 1.7, 1.0]],
  torii_farewell: [[0, 1.5, 1.4], [1.5, 1.7, 1.2]],
  fest_entry: [[0, 2.5, -8.5], [1.9, 2.2, 1.5]],
  fest_mid: [[0, 2.1, -11.0], [1.5, 1.8, 1.3]],
  fest_end: [[0, 2.6, -13.5], [2.0, 2.2, 1.5]],
};

export const TAKES: Take[] = [
  {name: 't01_hook', why: 'Hook: slow dolly into MCU of Hotaru & Gin nearly touching', fill: false, keys: [
    K(R.t01_hook, ['hotaru_seragam', 'gin'], 'MS', 8, 3, 44, {creep: 0}),
    K(12.5, ['hotaru_seragam', 'gin'], 'MCU', 4, 3, 38, {move: 'dolly', lead: 11.5, dur: 11.5, ease: 'io', creep: 1.0}),
  ]},
  {name: 't02_enter', why: 'Young Hotaru walks through the Torii gate into the Spirit Forest', fill: false, keys: [
    K(R.t02_enter, 'prop:torii_far', 'MS', 3, 3, 52, {creep: 0}),
    K(25.5, 'prop:torii_near', 'MS', -2, 2, 48, {move: 'dolly', lead: 10.5, dur: 10.5, ease: 'io', creep: 0}),
  ]},
  {name: 't03_lost', why: 'Lost Hotaru calls out; arc smoothly to reveal Gin by the Giant Tree', fill: false, keys: [
    K(R.t03_lost, 'hotaru', 'MS', -14, 4, 44, {creep: 1.2}),
    K(42.5, ['hotaru', 'gin'], 'FS', 8, 4, 46, {move: 'dolly', lead: 6.0, dur: 6.0, ease: 'io', creep: 1.0}),
  ]},
  {name: 't04_warn', why: 'Hotaru runs toward Gin; Gin backs off warning her', fill: false, keys: [
    K(R.t04_warn, ['hotaru', 'gin'], 'FS', 6, 3, 46, {creep: 0}),
    K(51.5, ['hotaru', 'gin'], 'MS', 10, 3, 42, {move: 'dolly', lead: 5.5, dur: 5.5, ease: 'io', creep: 1.0}),
  ]},
  {name: 't05_flashback', why: 'Symbolic night flashback: Gin alone under Giant Tree, slow crane up', fill: false, keys: [
    K(R.t05_flashback, 'gin', 'MS', -12, 2, 44, {crane: 10, arc: 8, creep: -1.5}),
  ]},
  {name: 't06_summer', why: 'Summer montage in meadow flowers: gentle orbit around Hotaru & Gin', fill: false, keys: [
    K(R.t06_summer, ['hotaru', 'gin'], 'FS', -12, 4, 48, {arc: 24, creep: 1.0}),
  ]},
  {name: 't07_farewell', why: 'End-of-summer farewell at Torii gate: slow pull back', fill: false, keys: [
    K(R.t07_farewell, 'prop:torii_farewell', 'MS', -4, 3, 48, {creep: -1.8}),
  ]},
  {name: 't08_grow', why: 'Years pass: teen Hotaru in sailor uniform walks down corridor to Gin', fill: false, keys: [
    K(R.t08_grow, ['hotaru_seragam', 'gin'], 'FS', 14, 3, 46, {arc: -12, creep: 1.4}),
  ]},
  {name: 't09_feelings', why: 'Warm talk by Giant Tree, then slow push to CU of Hotaru sad realization', fill: false, keys: [
    K(R.t09_feelings, ['hotaru_seragam', 'gin'], 'MS', -10, 3, 44, {creep: 1.0}),
    K(152.0, 'hotaru_seragam', 'MCU', -14, 3, 38, {move: 'dolly', lead: 6.5, dur: 6.5, ease: 'io', creep: 1.0}),
  ]},
  {name: 't10_cloth', why: 'Walking together with white cloth between them down forest corridor', fill: false, keys: [
    K(R.t10_cloth, ['hotaru_seragam', 'gin'], 'MCU', 6, 3, 42, {creep: 0}),
    K(181.5, ['hotaru_seragam', 'gin'], 'FS', -6, 3, 46, {move: 'dolly', lead: 14.0, dur: 14.0, ease: 'io', creep: 0}),
  ]},
  {name: 't11_festival', why: 'Spirit Festival night: straight corridor reveal -> close on Gin & Hotaru -> gentle rise in corridor center', fill: false, keys: [
    K(R.t11_festival, 'prop:fest_entry', 'MS', 0, 2, 56, {creep: 0}),
    K(203.0, ['hotaru_remaja', 'gin_yukata'], 'MS', -4, 3, 44, {move: 'dolly', lead: 16.0, dur: 16.0, ease: 'io', creep: 0.8}),
    K(211.5, 'prop:fest_end', 'MS', 0, 10, 52, {move: 'dolly', lead: 4.5, dur: 4.5, ease: 'io', creep: 0}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
