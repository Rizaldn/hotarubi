// EP1_STORYBOARD camera takes: 15 distinct storyboard framings (1 per second)
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  torii_wide: [[0, 2.1, 0.8], [1.9, 2.2, 1.4]],
  torii_farewell: [[0, 1.8, 1.2], [1.8, 2.0, 1.4]],
  fest_wide: [[0, 2.5, -9.5], [2.1, 2.3, 1.8]],
  fest_high: [[0, 2.4, -14.0], [3.0, 2.4, 2.5]],
};

export const TAKES: Take[] = [
  {name: 's01', why: '#01 Hook CU: hands nearly touching', keys: [K(R.s01, ['hotaru_seragam', 'gin'], 'MCU', 6, 3, 40, {creep: 0})]},
  {name: 's02', why: '#02 Wide: Hotaru kecil entering Torii gate', keys: [K(R.s02, 'prop:torii_wide', 'MS', 4, 3, 52, {creep: 0})]},
  {name: 's03', why: '#03 Medium: Hotaru lost, Gin appears by Giant Tree', keys: [K(R.s03, ['hotaru', 'gin'], 'FS', -8, 4, 46, {creep: 0})]},
  {name: 's04', why: '#04 Action: Hotaru runs, Gin holds hand up', keys: [K(R.s04, ['hotaru', 'gin'], 'MS', 8, 3, 44, {creep: 0})]},
  {name: 's05', why: '#05 Flashback night: Gin alone under Giant Tree', keys: [K(R.s05, 'gin', 'FS', -12, 6, 46, {creep: 0})]},
  {name: 's06', why: '#06 Summer montage: laughing in meadow flowers', keys: [K(R.s06, ['hotaru', 'gin'], 'FS', 14, 4, 48, {creep: 0})]},
  {name: 's07', why: '#07 Farewell at Torii edge', keys: [K(R.s07, 'prop:torii_farewell', 'MS', -6, 3, 50, {creep: 0})]},
  {name: 's08', why: '#08 Time passes: teen Hotaru walking to Gin', keys: [K(R.s08, ['hotaru_seragam', 'gin'], 'FS', 12, 3, 46, {creep: 0})]},
  {name: 's09', why: '#09 Warm longing talk at Giant Tree', keys: [K(R.s09, ['hotaru_seragam', 'gin'], 'MS', -10, 3, 42, {creep: 0})]},
  {name: 's10', why: '#10 CU emotional conflict: Hotaru sad, Gin behind', keys: [K(R.s10, 'hotaru_seragam', 'MCU', -14, 3, 38, {creep: 0})]},
  {name: 's11', why: '#11 CU walking with white cloth', keys: [K(R.s11, ['hotaru_seragam', 'gin'], 'MCU', 8, 3, 40, {creep: 0})]},
  {name: 's12', why: '#12 Medium walking down corridor toward shrine', keys: [K(R.s12, ['hotaru_seragam', 'gin'], 'FS', -10, 3, 46, {creep: 0})]},
  {name: 's13', why: '#13 Wide reveal: Spirit Festival Avenue with crowd', keys: [K(R.s13, 'prop:fest_wide', 'MS', 2, 2, 56, {creep: 0})]},
  {name: 's14', why: '#14 Medium: happy festival night under lanterns', keys: [K(R.s14, ['hotaru_remaja', 'gin_yukata'], 'MS', -8, 3, 44, {creep: 0})]},
  {name: 's15', why: '#15 Cliffhanger: high crane over festival lanterns & yagura', keys: [K(R.s15, 'prop:fest_high', 'MS', 0, 14, 54, {creep: 0})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
