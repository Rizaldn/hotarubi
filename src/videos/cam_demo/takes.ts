// CAM_DEMO takes. az: 0 = camera looks toward -z. el: + = from above. arc / crane = slow change of az / el during the hold.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {
  gate_far: [[0, 2.25, 0.3], [1.85, 2.2, 1.2]],
  gate_near: [[0, 2.15, -0.8], [1.3, 1.5, 0.8]],
  lantern: [[-2.15, 1.15, 1.65], [0.5, 0.75, 0.5]],
  gate_top: [[0, 3.7, 0], [1.2, 1.0, 0.5]],
  street_a: [[0, 2.6, -8], [2.0, 2.4, 1.2]],
  street_b: [[0, 2.4, -18], [1.6, 1.8, 1.2]],
  street_hi: [[0, 1.6, -12], [3.2, 2.0, 3.0]],
  tree: [[0.7, 2.4, -3.4], [1.7, 2.3, 1.2]],
  flowers_l: [[-1.0, 0.6, -1.2], [0.8, 0.7, 0.6]],
  flowers_r: [[1.8, 0.7, -1.4], [0.8, 0.8, 0.6]],
};

export const TAKES: Take[] = [
  {name: 'push_in', why: 'establishing: smooth straight dolly push from wide to the torii gate', keys: [
    K(0, 'prop:gate_far', 'MS', 0, 5, 52, {creep: 0}),
    K(4.8, 'prop:gate_near', 'MS', 0, 1, 50, {move: 'dolly', lead: 4.8, dur: 4.8, ease: 'io', creep: 0}),
  ]},
  {name: 'crane_up', why: 'detail to reveal: start on the stone lantern, rise to the gate roof', keys: [
    K(5, 'prop:lantern', 'MS', 28, 4, 42, {creep: 1.5}),
    K(8.4, 'prop:gate_top', 'MS', 4, -10, 48, {move: 'crane', lead: 2.4, dur: 2.4, creep: 0}),
  ]},
  {name: 'fly_through', why: 'walk down the festival street', keys: [
    K(9, 'prop:street_a', 'MS', 0, 2, 58, {creep: 0}),
    K(13.8, 'prop:street_b', 'MS', 0, 3, 58, {move: 'dolly', lead: 4.6, dur: 4.6, creep: 0}),
  ]},
  {name: 'high_arc', why: 'high angle over the stalls, slowly circling', keys: [
    K(14, 'prop:street_hi', 'MS', -14, 24, 50, {arc: 24, creep: 2}),
  ]},
  {name: 'orbit', why: 'orbit around the giant tree', keys: [
    K(18, 'prop:tree', 'MS', -12, 5, 50, {arc: 26, creep: 1.5}),
  ]},
  {name: 'low_pan', why: 'low camera in the flowers, sliding sideways', keys: [
    K(23, 'prop:flowers_l', 'MS', -10, 3, 44, {creep: 0}),
    K(26.8, 'prop:flowers_r', 'MS', 10, 3, 44, {move: 'glide', lead: 3.6, dur: 3.6, creep: 0}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
