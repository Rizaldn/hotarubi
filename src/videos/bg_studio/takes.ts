// BG_STUDIO camera takes: 3 framing distances (wide, medium, close-up) + 3 atmosphere tests on wide
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  wide_anchor: [[0, 2.35, -0.5], [2.4, 2.6, 2.0]],
  medium_anchor: [[0.35, 1.8, -8.8], [1.9, 2.0, 1.8]],
  closeup_anchor: [[-1.65, 1.05, -6.2], [0.68, 0.72, 0.65]],
};

export const TAKES: Take[] = [
  {name: 'wide_golden', why: 'Wide shot: Torii gate, stone steps, layered forest, golden hour', keys: [
    K(R.wide_golden, 'prop:wide_anchor', 'WS', 4, 4, 48, {creep: 0}),
  ]},
  {name: 'medium_golden', why: 'Medium shot: deep forest path, hero cedar tree, stone & paper lanterns', keys: [
    K(R.medium_golden, 'prop:medium_anchor', 'MS', -8, 3, 44, {creep: 0}),
  ]},
  {name: 'closeup_golden', why: 'Close-up: mossy stone lantern, cedar bark, ferns, stepping stones & fireflies', keys: [
    K(R.closeup_golden, 'prop:closeup_anchor', 'CU', 24, 5, 38, {creep: 0}),
  ]},
  {name: 'wide_day', why: 'Wide shot in bright summer daylight', keys: [
    K(R.wide_day, 'prop:wide_anchor', 'WS', 4, 4, 48, {creep: 0}),
  ]},
  {name: 'wide_night', why: 'Wide shot in gloomy moonlit night', keys: [
    K(R.wide_night, 'prop:wide_anchor', 'WS', 4, 4, 48, {creep: 0}),
  ]},
  {name: 'wide_festival', why: 'Wide shot in warm spirit festival night', keys: [
    K(R.wide_festival, 'prop:wide_anchor', 'WS', 4, 4, 48, {creep: 0}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
