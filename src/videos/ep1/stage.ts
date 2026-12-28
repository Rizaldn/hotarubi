// EP1 staging: Full Episode 1 ("Gadis yang Tak Boleh Memeluknya") synchronized to public/ep1/voice.wav
// Indonesian lip-sync (setLipLang('id')) drives Gin & Hotaru mouths ONLY on their quoted lines (silent on narration).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {setLipLang} from '../../engine/chars/lipsync';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SAY_GIN, SAY_HOTARU} from './timeline';

setLipLang('id');
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const sm = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const seg = (t: number, t0: number, t1: number) => sm((t - t0) / Math.max(0.01, t1 - t0));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

/** Exact shared world coordinates for Scene 6 (t10_cloth) wrist knots so IK hands & 3D cloth lock together */
export function clothKnotsAt(t: number): {ginRight: V3; hotaruLeft: V3; z: number} {
  const walk = seg(t, 158.0, 182.5);
  const z = lerp(-3.8, -9.2, walk);
  const bob = Math.sin(t * 4.5) * 0.010;
  return {
    ginRight: [-0.46 + 0.165, 0.365 + bob, z + 0.03],
    hotaruLeft: [0.46 - 0.155, 0.335 - bob, z + 0.09],
    z,
  };
}

const P = (who: PersonP['who'], p: V3, extra: Partial<PersonP> = {}): PersonP => {
  const isGin = who === 'gin' || who === 'gin_yukata';
  const isHotaru = who === 'hotaru' || who === 'hotaru_seragam' || who === 'hotaru_remaja';
  const seed = isGin ? 11 : who === 'hotaru' ? 22 : isHotaru ? 33 : who.length * 7 + 5;
  return {
    who, p, act: 'idle', expr: 'calm', seed,
    ...(isGin ? {say: SAY_GIN} : {}),
    ...(isHotaru ? {say: SAY_HOTARU} : {}),
    ...extra,
  } as PersonP;
};

export function stage(f: number): Stage {
  const t = f / 30;
  let people: PersonP[] = [];

  if (t < 14.3) {
    // t01_hook (0.00 - 14.30): Set 1 Golden — Hotaru's hand nearly touches Gin's, then halts
    const reach = seg(t, 4.0, 9.5);
    const pull = seg(t, 10.5, 13.5);
    const hx = lerp(-0.56, -0.34, reach) - pull * 0.14;
    const gx = lerp(0.42, 0.50, pull);
    people = [
      P('hotaru_seragam', [hx, 0, -5.2], {act: t > 3.5 && t < 11.5 ? 'holdOut' : 'idle', expr: t > 9.5 ? 'worried' : 'calm', view: 'side', dir: 1, gaze: [gx, 1.3, -5.2]}),
      P('gin', [gx, 0, -5.2], {act: 'idle', expr: t > 9.0 ? 'worried' : 'calm', view: 'side', dir: -1, gaze: [hx, 1.2, -5.2]}),
    ];
  } else if (t < 26.5) {
    // t02_enter (14.30 - 26.50): Set 1 Day — Young Hotaru walks up to & through the Torii gate
    const u = seg(t, 15.0, 25.5);
    const hz = lerp(4.2, -0.8, u);
    people = [
      P('hotaru', [-0.15, 0, hz], {act: u < 0.92 ? 'walk' : 'idle', expr: t > 22 ? 'worried' : 'happy', turn: -0.2, look: Math.sin(t * 0.9) * 0.35}),
    ];
  } else if (t < 44.7) {
    // t03_lost (26.50 - 44.70): Set 3 Day — Lost Hotaru calls out; Gin steps out from behind Giant Tree
    const walkIn = seg(t, 26.8, 32.5);
    const ginOut = seg(t, 37.2, 42.0);
    const hx = lerp(-2.1, -1.25, walkIn);
    const gx = lerp(2.25, 1.25, ginOut);
    const hotaruSeesGin = t > 39.5;
    people = [
      P('hotaru', [hx, 0, -0.6], {
        act: t < 32.5 ? 'walk' : (t >= 33.4 && t <= 36.7) ? 'talk' : 'idle',
        expr: hotaruSeesGin ? 'surprised' : 'worried',
        turn: hotaruSeesGin ? 0.45 : Math.sin(t * 1.1) * 0.35,
        gaze: hotaruSeesGin ? [gx, 1.3, -2.0] : 'cam',
      }),
      P('gin', [gx, 0, -2.0], {
        act: (t >= 37.2 && t <= 42.0) ? 'walk' : 'idle',
        expr: 'calm',
        turn: -0.45,
        gaze: [hx, 0.9, -0.6],
      }),
    ];
  } else if (t < 61.4) {
    // t04_warn (44.70 - 61.40): Set 3 Day — Hotaru runs to Gin; Gin backs away warning her not to touch
    const run = seg(t, 45.0, 48.6);
    const back = seg(t, 48.6, 51.4);
    const hx = lerp(-1.35, -0.45, run);
    const gx = lerp(0.65, 1.15, back);
    const ginSpeaking = (t >= 48.7 && t <= 51.8) || (t >= 55.5 && t <= 61.2);
    const hotaruSpeaking = (t >= 44.9 && t <= 48.5) || (t >= 52.0 && t <= 55.3);
    people = [
      P('hotaru', [hx, 0, -1.0], {
        act: t < 48.6 ? 'walk' : hotaruSpeaking ? 'talk' : 'idle',
        expr: t < 48.7 ? 'happy' : t < 55.5 ? 'surprised' : 'worried',
        view: 'side', dir: 1, gaze: [gx, 1.3, -1.2],
      }),
      P('gin', [gx, 0, -1.2], {
        act: t >= 48.6 && t <= 52.2 ? 'point' : ginSpeaking ? 'talk' : 'idle',
        expr: t >= 48.6 && t <= 52.2 ? 'surprised' : 'calm',
        view: 'side', dir: -1, gaze: [hx, 0.9, -1.0],
      }),
    ];
  } else if (t < 78.8) {
    // t05_flashback (61.40 - 78.80): Set 3 Night-Gloomy — Symbolic flashback (no baby Gin): Gin alone under Giant Tree
    people = [
      P('gin', [0.25, 0, -1.7], {act: 'slump', expr: 'sad', gaze: 'cam'}),
    ];
  } else if (t < 102.0) {
    // t06_summer (78.80 - 102.00): Set 3 Day — Summer montage: playing, laughing & bantering in meadow
    const sway = Math.sin((t - 78.8) * 0.65) * 0.32;
    const hSpeak = (t >= 88.7 && t <= 91.6) || (t >= 95.1 && t <= 97.8);
    const gSpeak = t >= 91.8 && t <= 94.9;
    people = [
      P('hotaru', [-0.70 + sway, 0, -0.8], {
        act: t < 88.5 ? 'laugh' : hSpeak ? 'talk' : 'idle',
        expr: t < 88.5 ? 'laugh' : t >= 95.0 && t <= 98.0 ? 'beaming' : 'happy',
        turn: 0.35, gaze: [0.75, 1.3, -1.4],
      }),
      P('gin', [0.75, 0, -1.4], {
        act: gSpeak ? 'talk' : 'idle',
        expr: gSpeak ? 'smirk' : 'happy',
        turn: -0.35, gaze: [-0.70 + sway, 0.9, -0.8],
      }),
    ];
  } else if (t < 112.7) {
    // t07_farewell (102.00 - 112.70): Set 1 Golden — End of summer farewell at Torii gate
    const stepBack = seg(t, 102.5, 106.5);
    const hz = lerp(1.9, 2.7, stepBack);
    const hSpeak = t >= 106.3 && t <= 109.9;
    const gSpeak = t >= 110.1 && t <= 112.4;
    people = [
      P('hotaru', [-0.62, 0, hz], {act: hSpeak ? 'wave' : 'idle', expr: t < 106 ? 'sad' : 'happy', turn: 0.3, gaze: [0.62, 1.3, 0.1]}),
      P('gin', [0.62, 0, 0.1], {act: gSpeak ? 'wave' : 'idle', expr: 'calm', turn: -0.3, gaze: [-0.62, 0.9, hz]}),
    ];
  } else if (t < 130.0) {
    // t08_grow (112.70 - 130.00): Set 1 Golden — Years pass: Hotaru grows into teen in sailor uniform, Gin unchanged
    const walk = seg(t, 113.5, 128.0);
    const hx = lerp(-1.15, -0.45, walk);
    const hz = lerp(-3.6, -5.8, walk);
    people = [
      P('hotaru_seragam', [hx, 0, hz], {act: walk < 0.92 ? 'walk' : 'idle', expr: 'happy', turn: 0.35, gaze: [0.72, 1.3, -6.3]}),
      P('gin', [0.72, 0, -6.3], {act: 'idle', expr: 'calm', turn: -0.35, gaze: [hx, 1.2, hz]}),
    ];
  } else if (t < 157.3) {
    // t09_feelings (130.00 - 157.30): Set 3 Golden — Growing feelings & painful realization beneath Giant Tree
    const hSpeak = t >= 136.8 && t <= 142.3;
    const gSpeak = t >= 142.5 && t <= 146.8;
    const sadPhase = t >= 147.2;
    people = [
      P('hotaru_seragam', [-0.55, 0, -1.35], {
        act: sadPhase ? 'slump' : hSpeak ? 'talk' : 'idle',
        expr: sadPhase ? 'sad' : hSpeak ? 'blushing' : 'happy',
        turn: sadPhase ? 0.1 : 0.42,
        gaze: sadPhase ? 'cam' : [0.65, 1.3, -1.65],
      }),
      P('gin', [0.65, 0, -1.65], {
        act: gSpeak ? 'talk' : 'idle',
        expr: sadPhase ? 'worried' : 'happy',
        turn: -0.42,
        gaze: [-0.55, 1.2, -1.35],
      }),
    ];
  } else if (t < 183.6) {
    // t10_cloth (157.30 - 183.60): Set 1 Golden — IK-locked 3D cloth tied between Gin's right hand & Hotaru's left hand
    const {ginRight, hotaruLeft, z} = clothKnotsAt(t);
    const hSpeak = t >= 167.6 && t <= 171.0;
    const gSpeak = t >= 171.2 && t <= 173.6;
    people = [
      P('gin', [-0.46, 0, z], {
        act: 'walk',
        expr: 'calm',
        view: 'back',
        reach: ginRight,
        gaze: [0.46, 1.2, z],
      }),
      P('hotaru_seragam', [0.46, 0, z + 0.08], {
        act: hSpeak ? 'talk' : 'walk',
        expr: t > 174.0 ? 'sad' : hSpeak ? 'worried' : 'happy',
        view: 'back',
        reach: hotaruLeft,
        swapArms: true,
        gaze: [-0.46, 1.3, z],
      }),
    ];
    void gSpeak;
  } else {
    // t11_festival (183.60 - 212.07): Set 2 Festival Night — Spirit Festival with extras + Gin yukata & Hotaru yukata
    const walk = seg(t, 184.5, 204.5);
    const z = lerp(-6.2, -10.4, walk);
    const hSpeak = t >= 205.5 && t <= 208.0;
    const gSpeak = t >= 208.2 && t <= 211.1;
    people = [
      P('gin_yukata', [0.50, 0, z], {
        act: walk < 0.96 ? 'walk' : gSpeak ? 'talk' : 'idle',
        expr: 'happy', turn: -0.32, gaze: [-0.50, 1.2, z + 0.1],
      }),
      P('hotaru_remaja', [-0.50, 0, z + 0.1], {
        act: walk < 0.96 ? 'walk' : hSpeak ? 'holdOut' : 'idle',
        expr: hSpeak ? 'beaming' : 'happy',
        prop: 'fan', propHand: 'R', turn: 0.32, gaze: [0.50, 1.3, z],
      }),
      P('roh_hijau', [-2.2, 0, -11.4], {act: 'idle', expr: 'calm', turn: 0.4}),
      P('roh_biru', [2.1, 0, -13.0], {act: 'idle', expr: 'happy', turn: -0.45}),
      P('roh_ungu', [-1.8, 0, -16.0], {act: 'idle', expr: 'happy', turn: 0.3}),
      P('roh_kios', [2.2, 0, -7.8], {act: 'wave', expr: 'happy', turn: -0.5}),
    ];
  }

  return {people, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 17, nStoryCars: 0};
}
