import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {
    name: 'ready',
    why: 'Behind/side view of Messi facing the penalty spot and goal',
    keys: [
      K(R.ready, ['youngman', 'cop'], 'FS', 145, 10, 46, {push: 1.02}),
      K(2.2, 'youngman', 'MS', 155, 8, 42, {move: 'arc', dur: 1.6, push: 1.06}),
    ],
  },
  {
    name: 'kick',
    why: 'Follow Messi run-up and penalty kick toward the goal',
    keys: [
      K(R.kick, ['youngman', 'cop'], 'FS', 135, 12, 48, {push: 1.05}),
      K(3.8, ['youngman', 'cop'], 'FS', 165, 14, 52, {move: 'arc', dur: 1.1, push: 1.02}),
    ],
  },
  {
    name: 'gol',
    why: 'Close celebratory shot on Messi cheering after scoring',
    keys: [
      K(R.gol, 'youngman', 'MCU', 20, 4, 40, {push: 1.08}),
      K(6.2, 'youngman', 'MS', -15, 6, 42, {move: 'arc', dur: 1.6, push: 1.04}),
    ],
  },
];

export const KICKS: Kick[] = [{t: 3.2, amp: 0.12}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
