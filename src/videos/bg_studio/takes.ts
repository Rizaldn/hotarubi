// BG_STUDIO camera takes (v2): clean framing along the shrine corridor (wide, medium, close-up) + 3 atmosphere tests
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // Wide: closer to the stone steps & Torii gate looking straight into the spirit forest corridor
  wide_anchor: [[0, 2.25, 0.2], [1.65, 2.15, 1.3]],
  // Medium: inside the forest corridor looking past lanterns & hero cedar toward the hokora shrine
  medium_anchor: [[0.0, 1.85, -10.8], [1.45, 1.85, 1.5]],
  // Close-up: mossy stone lantern, natural boulder, stepping stones, ferns & bokeh lanterns behind
  closeup_anchor: [[-1.65, 1.05, -6.2], [0.68, 0.72, 0.65]],
};

export const TAKES: Take[] = [
  {name: 'wide_golden', why: 'Wide shot: unobstructed Torii gate, stone steps, layered forest, golden hour', keys: [
    K(R.wide_golden, 'prop:wide_anchor', 'MS', 3, 2, 52, {creep: 0}),
  ]},
  {name: 'medium_golden', why: 'Medium shot: open shrine corridor, hanging lanterns, hero cedar on right, hokora ahead', keys: [
    K(R.medium_golden, 'prop:medium_anchor', 'MS', 2, 2, 48, {creep: 0}),
  ]},
  {name: 'closeup_golden', why: 'Close-up: mossy stone lantern, natural boulder, cedar bark, ferns & fireflies', keys: [
    K(R.closeup_golden, 'prop:closeup_anchor', 'CU', 24, 5, 38, {creep: 0}),
  ]},
  {name: 'wide_day', why: 'Wide shot in bright summer daylight', keys: [
    K(R.wide_day, 'prop:wide_anchor', 'MS', 3, 2, 52, {creep: 0}),
  ]},
  {name: 'wide_night', why: 'Wide shot in gloomy moonlit night', keys: [
    K(R.wide_night, 'prop:wide_anchor', 'MS', 3, 2, 52, {creep: 0}),
  ]},
  {name: 'wide_festival', why: 'Wide shot in warm spirit festival night', keys: [
    K(R.wide_festival, 'prop:wide_anchor', 'MS', 3, 2, 52, {creep: 0}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
