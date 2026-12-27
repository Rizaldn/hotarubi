// BG_SETS camera takes (v2): clean open corridor views for Set 2 Festival & unobstructed meadow views for Set 3
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // Set 2 — Festival Avenue: camera positioned squarely down the open central street
  fest_wide_a: [[0, 2.8, -8.5], [1.7, 2.2, 1.2]],
  fest_med_a: [[-0.8, 2.0, -14.5], [1.6, 1.8, 1.2]],
  fest_cu_a: [[-3.8, 1.75, -14.0], [0.95, 0.95, 0.95]],
  // Set 3 — Meadow & Giant Tree (tree at [0.7, 0, -3.4])
  meadow_wide_a: [[0.5, 3.0, -3.4], [2.2, 2.6, 1.6]],
  meadow_med_a: [[0.5, 1.65, -3.2], [1.6, 1.6, 1.4]],
  meadow_cu_a: [[0.2, 0.95, -2.5], [0.8, 0.85, 0.75]],
};

export const TAKES: Take[] = [
  {name: 'fest_wide', why: 'Set 2 Festival Wide: down the central avenue, stalls left & right, lanterns overhead & yagura ahead', keys: [
    K(R.fest_wide, 'prop:fest_wide_a', 'MS', 0, 2, 58, {creep: 0}),
  ]},
  {name: 'fest_medium', why: 'Set 2 Festival Medium: inside the avenue looking slightly toward the left mask/food stalls & nobori', keys: [
    K(R.fest_medium, 'prop:fest_med_a', 'MS', 14, 2, 50, {creep: 0}),
  ]},
  {name: 'fest_closeup', why: 'Set 2 Festival Close-up: mask stall counter, lanterns & Japanese signboard', keys: [
    K(R.fest_closeup, 'prop:fest_cu_a', 'CU', 62, 4, 42, {creep: 0}),
  ]},
  {name: 'meadow_wide', why: 'Set 3 Meadow Wide (day): unobstructed sunlit grassy clearing, giant resting tree & distant hills', keys: [
    K(R.meadow_wide, 'prop:meadow_wide_a', 'MS', -6, 3, 54, {creep: 0}),
  ]},
  {name: 'meadow_medium', why: 'Set 3 Meadow Medium (golden): giant tree trunk & flared roots with swaying grass & flowers', keys: [
    K(R.meadow_medium, 'prop:meadow_med_a', 'MS', -16, 3, 44, {creep: 0}),
  ]},
  {name: 'meadow_closeup', why: 'Set 3 Meadow Close-up (night-gloomy): mossy bark, roots, wildflowers & glowing fireflies', keys: [
    K(R.meadow_closeup, 'prop:meadow_cu_a', 'CU', -22, 4, 40, {creep: 0}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
