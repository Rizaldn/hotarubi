// EP2 camera takes: 8 continuous cinematic takes across all 3 Hotarubi sets
// Follows BACKGROUND-GUIDE.md: uses move: 'dolly' for long straight pushes (>4m) and keeps festival camera centered.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  fest_entry: [[0, 2.3, -8.5], [1.9, 2.1, 1.5]],
  fest_trip: [[0, 1.4, -10.6], [1.5, 1.6, 1.3]],
  vanish_spot: [[0.0, 0.95, -1.45], [0.55, 0.72, 0.55]],
  vanish_wide: [[0.0, 1.0, -1.45], [0.85, 1.05, 0.75]],
  torii_end_near: [[-0.08, 1.15, 0.45], [0.65, 0.85, 0.65]],
  torii_end_far: [[0.0, 1.45, -0.4], [1.15, 1.35, 1.0]],
};

export const TAKES: Take[] = [
  {name: 't01_hook', why: 'Flash-forward hook: slow dolly into MCU of Hotaru & Gin embracing amid spirit glow', fill: false, keys: [
    K(R.t01_hook, ['hotaru_remaja', 'gin_yukata'], 'MS', -6, 3, 44, {creep: 0}),
    K(13.2, ['hotaru_remaja', 'gin_yukata'], 'MCU', 4, 3, 38, {move: 'dolly', lead: 12.2, dur: 12.2, ease: 'io', creep: 0.8}),
  ]},
  {name: 't02_festival', why: 'Spirit Festival date: straight corridor reveal -> gentle dolly into Gin & Hotaru talking', fill: false, keys: [
    K(R.t02_festival, 'prop:fest_entry', 'MS', 0, 2, 54, {creep: 0}),
    K(26.5, ['hotaru_remaja', 'gin_yukata'], 'MS', -3, 3, 44, {move: 'dolly', lead: 11.5, dur: 11.5, ease: 'io', creep: 0.8}),
    K(39.0, ['hotaru_remaja', 'gin_yukata'], 'MCU', 3, 3, 40, {move: 'dolly', lead: 10.0, dur: 10.0, ease: 'io', creep: 0.6}),
  ]},
  {name: 't03_trip', why: 'Human child trips in festival corridor; Gin lunges to catch him', fill: false, keys: [
    K(R.t03_trip, ['hotaru_remaja', 'gin_yukata', 'anak_kecil'], 'FS', 0, 3, 48, {creep: 0}),
    K(54.5, ['gin_yukata', 'anak_kecil'], 'MS', -4, 2, 42, {move: 'dolly', lead: 9.0, dur: 9.0, ease: 'io', creep: 0.8}),
  ]},
  {name: 't04_glow', why: 'Festival dims abruptly; Gin stares at his glowing hand as Hotaru gasps', fill: false, keys: [
    K(R.t04_glow, ['hotaru_remaja', 'gin_yukata'], 'MS', -4, 3, 44, {creep: 0}),
    K(66.5, ['hotaru_remaja', 'gin_yukata'], 'MCU', 2, 3, 38, {move: 'dolly', lead: 7.2, dur: 7.2, ease: 'io', creep: 0.6}),
  ]},
  {name: 't05_realize', why: 'Under Giant Tree: Hotaru realizes the magic is fading; slow push into emotional MCU', fill: false, keys: [
    K(R.t05_realize, ['hotaru_remaja', 'gin_yukata'], 'MS', -10, 3, 44, {creep: 0}),
    K(80.5, ['hotaru_remaja', 'gin_yukata'], 'MCU', -4, 3, 38, {move: 'dolly', lead: 11.0, dur: 11.0, ease: 'io', creep: 0.8}),
    K(92.5, ['hotaru_remaja', 'gin_yukata'], 'MCU', 6, 3, 38, {move: 'dolly', lead: 10.0, dur: 10.0, ease: 'io', creep: 0.5}),
  ]},
  {name: 't06_hug', why: 'Gin opens his arms; Hotaru runs into the first and last hug with slow gentle orbit', fill: false, keys: [
    K(R.t06_hug, ['hotaru_remaja', 'gin_yukata'], 'FS', 6, 3, 46, {creep: 0}),
    K(112.5, ['hotaru_remaja', 'gin_yukata'], 'MS', 0, 3, 42, {move: 'dolly', lead: 10.0, dur: 10.0, ease: 'io', creep: 0}),
    K(124.5, ['hotaru_remaja', 'gin_yukata'], 'MCU', -12, 3, 38, {move: 'dolly', lead: 11.0, dur: 11.0, ease: 'io', creep: 0.6}),
  ]},
  {name: 't07_vanish', why: 'Intimate emotional vanish: Gin dissolves into rising light motes; fox mask falls right before weeping Hotaru', fill: false, keys: [
    K(R.t07_vanish, 'prop:vanish_spot', 'MCU', -5, 2, 38, {creep: 0}),
    K(136.5, 'prop:vanish_spot', 'MS', 3, 4, 42, {move: 'dolly', lead: 9.0, dur: 9.0, ease: 'io', creep: 0}),
    K(147.2, 'prop:vanish_wide', 'MS', 8, 5, 45, {move: 'dolly', lead: 9.5, dur: 9.5, ease: 'io', creep: -0.5}),
  ]},
  {name: 't08_ending', why: 'Silent forest at Torii gate: intimate MS on Hotaru & fallen mask, pulling back softly as fireflies drift away', fill: false, keys: [
    K(R.t08_ending, 'prop:torii_end_near', 'MS', -4, 3, 42, {creep: 0}),
    K(165.8, 'prop:torii_end_far', 'FS', 0, 5, 48, {move: 'dolly', lead: 16.5, dur: 16.5, ease: 'io', creep: -0.6}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
