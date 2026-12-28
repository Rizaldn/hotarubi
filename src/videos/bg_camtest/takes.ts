// BG_CAMTEST camera (v2): pure straight-line 5-second dolly push-in (no van Wijk-Nuij pullback oscillation)
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {
  torii_entry: [[0, 2.25, 0.2], [1.65, 2.15, 1.3]],
  corridor_mid: [[0.0, 1.85, -10.8], [1.45, 1.85, 1.5]],
};

export const TAKES: Take[] = [
  {
    name: 'glide',
    why: '5-second straight-line dolly push-in from Torii entrance into the glowing spirit forest corridor',
    keys: [
      K(0.0, 'prop:torii_entry', 'MS', 3, 2, 52, {creep: 0}),
      K(4.9, 'prop:corridor_mid', 'MS', -2, 2, 46, {move: 'dolly', lead: 4.9, dur: 4.9, ease: 'io', creep: 0}),
    ],
    fill: false,
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
