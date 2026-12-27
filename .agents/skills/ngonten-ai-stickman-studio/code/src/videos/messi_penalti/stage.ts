import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const sm = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};

export function stage(f: number): Stage {
  const P: PersonP[] = [];

  // Messi position: starts behind penalty spot (z=3.4), runs up (f=54..95) to z=0.45, kicks at f=96, celebrates f>=126
  const runK = sm((f - 54) / 40);
  const messiZ = 3.4 - runK * 2.95;
  const messiX = f >= 126 ? sm((f - 126) / 30) * 1.1 : -0.15 * (1 - runK);
  const jumpY = f >= 129 ? Math.abs(Math.sin((f - 129) * 0.25)) * 0.28 : 0;

  let messiAct: PersonP['act'] = 'idle';
  let messiExpr: PersonP['expr'] = 'proud';
  let messiLf = f;
  let messiGaze: V3 | 'cam' = [0, 0.2, -10.5];

  if (f < 54) {
    messiAct = 'hips';
    messiExpr = 'proud';
    messiLf = f;
  } else if (f < 95) {
    messiAct = 'walk';
    messiExpr = 'proud';
    messiLf = f - 54;
  } else if (f < 126) {
    messiAct = 'point';
    messiExpr = 'smug';
    messiLf = f - 95;
    messiGaze = [2.9, 1.9, -11.0];
  } else {
    messiAct = 'cheer';
    messiExpr = 'grin';
    messiLf = f - 126;
    messiGaze = 'cam';
  }

  P.push({
    who: 'youngman',
    p: [messiX, jumpY, messiZ],
    act: messiAct,
    expr: messiExpr,
    lf: messiLf,
    pace: 2.4,
    hat: 'none',
    sleeve: '#75aadb',
    gaze: messiGaze,
    seed: 10,
  });

  // Goalkeeper: starts on goal line (z=-10.8), dives LEFT (wrong way!) at f=98..126 while ball goes TOP RIGHT
  const diveK = sm((f - 98) / 24);
  const gkX = -2.5 * diveK;
  const gkLie = f >= 98 ? Math.min(0.85, diveK * 0.85) : 0;
  let gkAct: PersonP['act'] = 'crouch';
  let gkExpr: PersonP['expr'] = 'smug';
  if (f >= 98 && f < 130) {
    gkAct = 'reachOut';
    gkExpr = 'proud';
  } else if (f >= 130) {
    gkAct = 'slump';
    gkExpr = 'smug';
  }

  P.push({
    who: 'cop',
    p: [gkX, 0, -10.8],
    act: gkAct,
    expr: gkExpr,
    lf: f >= 98 ? f - 98 : f,
    hat: 'none',
    sleeve: '#f2b234',
    lie: gkLie,
    gaze: [messiX, 0.8, messiZ],
    seed: 1,
  });

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {},
    clock: 20,
    nStoryCars: 0,
  };
}
