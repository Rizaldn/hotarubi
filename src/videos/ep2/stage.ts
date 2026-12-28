// EP2 staging: Full Episode 2 ("Pelukan Pertama dan Terakhir") synchronized to public/ep2/voice.wav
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

/** Shared spirit-glow state so set.tsx renders rising light motes & dissolution burst locked to Gin's exact position */
export function spiritGlowAt(t: number): {active: boolean; pos: V3; intensity: number; burst: number} {
  if (t < 14.0) {
    // t01_hook flash-forward embrace glow
    const ramp = seg(t, 1.5, 11.5);
    return {active: true, pos: [0.22, 0.95, -1.46], intensity: 0.45 + 0.45 * ramp, burst: 0};
  }
  if (t >= 51.4 && t < 58.4) {
    // t03_trip: first spirit spark right at the hand-contact point when Gin catches the stumbling child
    const spark = seg(t, 51.4, 56.8);
    return {active: true, pos: [0.22, 0.52, -10.72], intensity: 0.25 + 0.45 * spark, burst: 0};
  }
  if (t >= 58.4 && t < 67.5) {
    // t04_glow: Gin's hand & body begin emitting light
    const rise = seg(t, 58.6, 66.0);
    return {active: true, pos: [0.45, 0.90, -10.6], intensity: 0.35 + 0.45 * rise, burst: 0};
  }
  if (t >= 67.5 && t < 93.45) {
    // t05_realize: light motes steadily lifting off Gin's body under Giant Tree
    const rise = seg(t, 68.0, 92.0);
    return {active: true, pos: [0.58, 0.95, -1.55], intensity: 0.55 + 0.30 * rise, burst: 0};
  }
  if (t >= 93.45 && t < 125.35) {
    // t06_hug: warm swirling glow intensifying during the embrace
    const hug = seg(t, 112.0, 124.5);
    return {active: true, pos: [0.24, 0.95, -1.46], intensity: 0.75 + 0.25 * hug, burst: 0};
  }
  if (t >= 125.35 && t < 141.0) {
    // t07_vanish: progressively blinding light envelops Gin's entire body (127.5->131.5s),
    // then Gin vanishes at peak brightness (131.5s) and the light dissipates into rising particles
    const buildup = seg(t, 125.5, 131.5);
    const fadeOut = 1 - seg(t, 132.5, 140.5);
    const burst = t < 131.5 ? seg(t, 127.8, 131.4) : 1 - seg(t, 131.6, 134.6);
    return {active: true, pos: [0.21, 0.86, -1.46], intensity: (0.85 + 0.15 * buildup) * fadeOut, burst};
  }
  return {active: false, pos: [0, 0, 0], intensity: 0, burst: 0};
}

const P = (who: PersonP['who'], p: V3, extra: Partial<PersonP> = {}): PersonP => {
  const isGin = who === 'gin' || who === 'gin_yukata';
  const isHotaru = who === 'hotaru' || who === 'hotaru_seragam' || who === 'hotaru_remaja';
  const seed = isGin ? 11 : who === 'hotaru' ? 22 : isHotaru ? 33 : who === 'anak_kecil' ? 44 : who.length * 7 + 5;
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

  if (t < 14.0) {
    // t01_hook (0.00 - 14.00): Set 3 Night-Gloomy — Flash-forward embrace amidst rising spirit light
    const close = seg(t, 0.5, 4.5);
    const hx = lerp(-0.34, -0.21, close);
    const gx = lerp(0.34, 0.21, close);
    people = [
      P('hotaru_remaja', [hx, 0, -1.40], {
        act: 'reach', reach: [gx + 0.05, 0.95, -1.46],
        expr: t > 6.5 ? 'sad' : 'happy', view: 'side', dir: 1,
        fx: t > 7.5 ? {tears: 'cry'} : undefined,
        gaze: [gx, 1.32, -1.46],
      }),
      P('gin_yukata', [gx, 0, -1.46], {
        act: 'reach', reach: [hx - 0.05, 0.92, -1.40],
        expr: 'happy', view: 'side', dir: -1,
        gaze: [hx, 1.25, -1.40],
      }),
    ];
  } else if (t < 40.1) {
    // t02_festival (14.00 - 40.10): Set 2 Festival — Hotaru & Gin enjoying the Spirit Festival like a first date
    const walk = seg(t, 14.5, 25.8);
    const z = lerp(-6.4, -10.2, walk);
    const hSpeak = t >= 26.2 && t <= 29.8;
    const gSpeak = t >= 29.9 && t <= 33.7;
    people = [
      P('hotaru_remaja', [-0.52, 0, z + 0.08], {
        act: walk < 0.96 ? 'walk' : hSpeak ? 'talk' : 'idle',
        expr: hSpeak ? 'beaming' : 'happy',
        prop: 'fan', propHand: 'R', turn: 0.35, gaze: [0.52, 1.32, z],
      }),
      P('gin_yukata', [0.52, 0, z], {
        act: walk < 0.96 ? 'walk' : gSpeak ? 'talk' : 'idle',
        expr: gSpeak ? 'happy' : 'calm',
        turn: -0.35, gaze: [-0.52, 1.25, z + 0.08],
      }),
      P('roh_hijau', [-2.2, 0, -11.6], {act: 'idle', expr: 'calm', turn: 0.4}),
      P('roh_biru', [2.1, 0, -13.2], {act: 'idle', expr: 'happy', turn: -0.45}),
      P('roh_ungu', [-1.9, 0, -15.8], {act: 'idle', expr: 'happy', turn: 0.3}),
      P('roh_kios', [2.2, 0, -8.0], {act: 'wave', expr: 'happy', turn: -0.5}),
    ];
  } else if (t < 58.4) {
    // t03_trip (40.10 - 58.40): Set 2 Festival — Child keeps running all the way toward Gin (not stopping in the middle);
    // right as he nears Gin (~50.8s), he stumbles forward and Gin immediately catches his hand mid-fall ("Hati-hati!")
    const walk = seg(t, 40.5, 49.5);
    const kidRun = seg(t, 41.2, 50.8);
    const stumbleSlide = seg(t, 50.8, 51.6);
    const ginReact = seg(t, 50.6, 51.5);
    const kx = lerp(-2.35, -0.34, kidRun) + stumbleSlide * 0.14;
    const kz = -10.75;
    const gx = lerp(0.68, 0.46, ginReact);
    const gz = lerp(-10.1, -10.68, ginReact);
    const hx = -1.10;
    const hz = lerp(-9.7, -10.2, walk);
    const kidStumble = t >= 50.8;
    const ginCatch = t >= 51.15;
    const handMeet: V3 = [kx + 0.50, 0.46, kz + 0.03];
    people = [
      P('anak_kecil', [kx, 0, kz], {
        act: !kidStumble ? 'walk' : 'stumble',
        lf: kidStumble ? Math.max(0, Math.round((t - 50.8) * 30)) : undefined,
        pace: 1.45,
        expr: kidStumble ? 'surprised' : 'happy',
        view: 'side', dir: 1, gaze: [gx, 1.15, gz],
      }),
      P('gin_yukata', [gx, 0, gz], {
        act: ginCatch ? 'reach' : ginReact > 0.05 && ginReact < 0.95 ? 'walk' : 'idle',
        reach: ginCatch ? handMeet : undefined,
        expr: t >= 50.8 ? 'surprised' : 'calm',
        view: 'side', dir: -1, gaze: [kx + 0.20, 0.52, kz],
      }),
      P('hotaru_remaja', [hx, 0, hz], {
        act: walk < 0.92 ? 'walk' : 'idle',
        expr: t >= 50.9 ? 'surprised' : 'happy',
        prop: 'fan', propHand: 'R', turn: 0.45, gaze: [gx, 1.2, gz],
      }),
      P('roh_hijau', [-2.25, 0, -12.6], {act: 'idle', expr: 'calm', turn: 0.35}),
      P('roh_biru', [2.15, 0, -13.8], {act: 'idle', expr: 'calm', turn: -0.4}),
    ];
  } else if (t < 67.5) {
    // t04_glow (58.40 - 67.50): Set 2 Night-Gloomy (dimmed festival) — Child walks off; Gin's hand glows; Hotaru gasps "Gin...?"
    const kidAway = seg(t, 60.0, 67.0);
    const kx = lerp(-0.2, -2.9, kidAway);
    const hSpeak = t >= 66.2 && t <= 67.3;
    people = [
      P('anak_kecil', [kx, 0, -11.2], {
        act: t < 60.0 ? 'getUp' : 'walk',
        expr: 'calm', view: 'side', dir: -1,
      }),
      P('gin_yukata', [0.45, 0, -10.6], {
        act: 'holdOut',
        expr: t > 62.0 ? 'worried' : 'surprised',
        view: 'side', dir: -1, gaze: [0.12, 0.95, -10.6],
      }),
      P('hotaru_remaja', [-0.58, 0, -10.45], {
        act: hSpeak ? 'talk' : 'tremble',
        expr: t > 63.5 ? 'worried' : 'surprised',
        turn: 0.42, gaze: [0.45, 1.25, -10.6],
      }),
    ];
  } else if (t < 93.45) {
    // t05_realize (67.50 - 93.45): Set 3 Night-Gloomy — Beneath Giant Tree: Hotaru cries "Tidak... Gin, jangan pergi."
    const hSpeak = t >= 79.5 && t <= 82.4;
    const gSpeak = t >= 82.5 && t <= 84.5;
    people = [
      P('hotaru_remaja', [-0.58, 0, -1.45], {
        act: hSpeak ? 'talk' : t > 75.0 ? 'tremble' : 'slump',
        expr: t > 74.0 ? 'sad' : 'worried',
        fx: t > 76.5 ? {tears: 'cry'} : undefined,
        turn: 0.42, gaze: [0.58, 1.32, -1.55],
      }),
      P('gin_yukata', [0.58, 0, -1.55], {
        act: gSpeak ? 'talk' : 'idle',
        expr: t > 84.0 ? 'calm' : 'worried',
        turn: -0.42, gaze: [-0.58, 1.25, -1.45],
      }),
    ];
  } else if (t < 125.35) {
    // t06_hug (93.45 - 125.35): Set 3 Night-Gloomy — Gin smiles & opens arms ("Kemarilah, Hotaru."); Hotaru runs & hugs him!
    const run = seg(t, 109.6, 113.4);
    const hx = lerp(-1.15, -0.21, run);
    const gx = lerp(0.55, 0.21, seg(t, 110.5, 113.4));
    const hugging = t >= 113.2;
    const ginOpenArms = t >= 98.5 && !hugging;
    const gSpeak1 = t >= 106.8 && t <= 108.5;
    const hSpeak = t >= 108.5 && t <= 110.0;
    const gSpeak2 = t >= 117.2 && t <= 120.2;
    people = [
      P('hotaru_remaja', [hx, 0, -1.40], {
        act: hugging ? 'reach' : run > 0.02 && run < 0.98 ? 'walk' : hSpeak ? 'talk' : 'idle',
        reach: hugging ? [gx + 0.05, 0.95, -1.46] : undefined,
        expr: hugging ? 'happy' : t > 106.8 ? 'surprised' : 'sad',
        fx: {tears: 'cry'},
        view: 'side', dir: 1, gaze: [gx, 1.32, -1.46],
      }),
      P('gin_yukata', [gx, 0, -1.46], {
        act: hugging ? 'reach' : ginOpenArms ? 'spread' : gSpeak1 ? 'talk' : 'idle',
        reach: hugging ? [hx - 0.05, 0.92, -1.40] : undefined,
        expr: gSpeak2 || hugging || t > 96.5 ? 'happy' : 'calm',
        view: 'side', dir: -1, gaze: [hx, 1.25, -1.40],
      }),
    ];
  } else if (t < 148.0) {
    // t07_vanish (125.35 - 148.00): Set 3 Night-Gloomy — Gin vanishes into light at t=131.5s; fox mask falls; Hotaru left alone
    const ginGone = t >= 131.5;
    const hSpeak = t >= 135.0 && t <= 137.4;
    const kneelPhase = t >= 134.8;
    people = [
      P('hotaru_remaja', [-0.24, 0, -1.40], {
        act: !ginGone ? 'reach' : !kneelPhase ? 'reachOut' : hSpeak ? 'talk' : 'kneel',
        reach: !ginGone ? [0.24, 0.95, -1.46] : undefined,
        expr: !ginGone ? 'sad' : t < 133.5 ? 'surprised' : 'sad',
        fx: {tears: 'cry'},
        view: 'side', dir: 1,
        gaze: kneelPhase ? [0.22, 0.12, -1.44] : [0.22, 1.25, -1.46],
      }),
      ...(!ginGone ? [
        P('gin_yukata', [0.21, 0, -1.46], {
          act: 'reach', reach: [-0.26, 0.92, -1.40],
          expr: 'happy', view: 'side', dir: -1,
          gaze: [-0.24, 1.25, -1.40],
        }),
      ] : []),
    ];
  } else {
    // t08_ending (148.00 - 166.62): Set 1 Night-Gloomy — Hotaru stands quietly by Torii gate as fireflies drift away ("Selamat tinggal, Gin.")
    const hSpeak = t >= 163.5 && t <= 165.3;
    people = [
      P('hotaru_remaja', [-0.25, 0, 0.45], {
        act: hSpeak ? 'talk' : 'idle',
        expr: t >= 162.5 ? 'calm' : 'sad',
        turn: 0.15,
        gaze: [0, 1.4, -8.0],
      }),
    ];
  }

  return {people, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21, nStoryCars: 0};
}
