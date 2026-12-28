// HOTARUBI polish layer for Set 2 (festival) and Set 3 (meadow). Deterministic from frame f.
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {LAYER_FX} from '../../look/post';
import {type HotarubiMats} from './world';
import {type HotarubiAtmosphere} from './moods';
import {wind, softTex, tuftGeometry, Mist, Sky} from './life';

const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
};

/** Soft additive halo that always faces the (corridor) camera. */
const Glow: React.FC<{tex: THREE.Texture; p: [number, number, number]; s: number; o: number; c?: string}> = ({tex, p, s, o, c = '#ffab4a'}) => (
  <sprite position={p} scale={[s, s, 1]}>
    <spriteMaterial map={tex} color={c} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} />
  </sprite>
);

type Inst = {p: [number, number, number]; r: [number, number, number]; s: [number, number, number]; c: string; ph?: number};

/** Many small copies of one shape; optionally flutters with the wind. */
const Scatter: React.FC<{items: Inst[]; geo: THREE.BufferGeometry; f?: number; amp?: number; basic?: boolean; noInk?: boolean}> = ({items, geo, f = 0, amp = 0, basic, noInk}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const mat = useMemo(
    () => (basic ? new THREE.MeshBasicMaterial({color: '#ffffff', side: THREE.DoubleSide}) : lookToon({color: '#ffffff', side: THREE.DoubleSide})),
    [basic],
  );
  useLayoutEffect(() => {
    const m = ref.current!;
    if (noInk) m.layers.set(LAYER_FX);
    const o = new THREE.Object3D();
    const col = new THREE.Color();
    items.forEach((it, i) => {
      const w = amp ? wind(f, it.p[0] * 2 + (it.ph ?? 0), it.p[2] * 2) * amp : 0;
      o.position.set(it.p[0] + w * 0.3, it.p[1], it.p[2]);
      o.rotation.set(it.r[0] + w, it.r[1], it.r[2] + w);
      o.scale.set(...it.s);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, col.set(it.c));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [f, items, amp]);
  return <instancedMesh ref={ref} args={[geo, mat, items.length]} frustumCulled={false} />;
};

// ---------------------------------------------------------------- Set 2: festival

const STALL_Z: [number, number][] = [[-1, -2.5], [-1, -8.2], [-1, -14.0], [-1, -19.8], [1, -3.2], [1, -9.0], [1, -14.8], [1, -20.6]];

export const FestivalDetails: React.FC<{m: HotarubiMats; f: number; atm: HotarubiAtmosphere}> = ({m, f, atm}) => {
  const lit = atm !== 'day';
  const halo = useMemo(() => softTex([[128, 128, 128]]), []);
  const disc = useMemo(() => new THREE.CircleGeometry(1, 6), []);
  const ball = useMemo(() => new THREE.IcosahedronGeometry(1, 1), []);

  const {confetti, goods, edge, flags} = useMemo(() => {
    const r = rng(2026);
    const cols = ['#f06a5a', '#f7c948', '#6fd0b0', '#f49ac1', '#8fb4ff', '#fff1d8'];
    const pick = () => cols[Math.floor(r() * cols.length)];
    const confetti: Inst[] = Array.from({length: 520}, () => ({
      p: [(r() - 0.5) * 7, 0.035, 9 - r() * 34], r: [-Math.PI / 2, 0, r() * 6.3], s: [0.03 + r() * 0.04, 0.02 + r() * 0.025, 1], c: pick(),
    }));
    const goods: Inst[] = [];
    STALL_Z.forEach(([side, z]) => {
      for (let i = 0; i < 16; i++) {
        const s = 0.07 + r() * 0.05;
        goods.push({p: [side * (3.82 + r() * 0.3), 1.06 + s, z + (i / 15 - 0.5) * 2.8], r: [0, r() * 6, 0], s: [s, s * (0.8 + r() * 0.5), s], c: pick()});
      }
    });
    // grass tufts and pebbles where the packed earth meets the forest
    const edge: Inst[] = Array.from({length: 900}, (_, i) => {
      const side = i % 2 ? 1 : -1;
      const h = 0.1 + r() * 0.22;
      return {p: [side * (2.9 + r() * r() * 1.0), 0, 9 - r() * 34], r: [(r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5], s: [h * 1.1, h * 1.2, h * 1.1], c: ['#4d7a48', '#6a9450', '#3c6146'][i % 3], ph: r() * 6};
    });
    // zig-zag pennant lines between the lantern rows
    const flags: Inst[] = [];
    [-2.7, -7.0, -11.4, -15.8, -20.2].forEach((z) => {
      for (let i = 0; i < 26; i++) {
        const t = i / 25;
        flags.push({p: [-5 + t * 10, 4.55 - Math.sin(t * Math.PI) * 0.6, z], r: [0, 0, Math.PI], s: [0.13, 0.19, 1], c: pick(), ph: i});
      }
    });
    return {confetti, goods, edge, flags};
  }, []);

  const tri = useMemo(() => new THREE.CircleGeometry(1, 3, Math.PI / 2), []);
  const blade = useMemo(tuftGeometry, []);

  return (
    <group>
      <Scatter items={confetti} geo={disc} noInk />
      <Scatter items={goods} geo={ball} />
      <Scatter items={edge} geo={blade} f={f} amp={0.14} noInk />
      <Scatter items={flags} geo={tri} f={f} amp={0.22} basic={lit} />

      {/* Stall fronts: noren flaps, side barrels, bench, warm spill and food steam */}
      {STALL_Z.map(([side, z], i) => (
        <group key={i}>
          {Array.from({length: 6}, (_, k) => (
            <mesh key={k} position={[side * 3.72, 2.22, z - 1.25 + k * 0.5]} rotation={[0, -side * Math.PI / 2, wind(f, k, z) * 0.12]}
              material={k % 2 ? m.stallCream : m.stallRed}>
              <boxGeometry args={[0.4, 0.2, 0.025]} />
            </mesh>
          ))}
          {[0.34, 0.92].map((y, k) => (
            <group key={k} position={[side * 3.55, y, z - 2.05]}>
              <mesh material={m.stallCream} castShadow><cylinderGeometry args={[0.3, 0.27, 0.56, 12]} /></mesh>
              <mesh material={m.stallRed}><cylinderGeometry args={[0.315, 0.315, 0.16, 12]} /></mesh>
            </group>
          ))}
          <mesh position={[side * 3.2, 0.42, z]} material={m.stallRed} castShadow><boxGeometry args={[0.42, 0.09, 2.1]} /></mesh>
          {[-0.85, 0.85].map((dz) => (
            <mesh key={dz} position={[side * 3.2, 0.2, z + dz]} material={m.woodDark}><boxGeometry args={[0.34, 0.38, 0.1]} /></mesh>
          ))}
          {lit && <Glow tex={halo} p={[side * 3.6, 1.8, z]} s={3.4} o={0.2 + 0.025 * Math.sin(f * 0.3 + i)} />}
          {i % 2 === 0 && Array.from({length: 4}, (_, k) => {
            const a = ((f / 45 + k / 4) % 1);
            return <Glow key={k} tex={halo} c="#cfd4e8" p={[side * 3.9 + wind(f, k, z) * a * 0.3, 1.25 + a * 1.3, z + 0.4]} s={0.25 + a * 0.7} o={0.22 * (1 - a)} />;
          })}
        </group>
      ))}

      {/* Lantern halos */}
      {lit && [-0.6, -4.8, -9.2, -13.6, -18.0, -22.4].map((z, row) =>
        Array.from({length: 7}, (_, i) => {
          const t = (i + 1) / 8;
          const y = 4.35 + (row % 2) * 0.25 - Math.sin(t * Math.PI) * 0.45 - 0.24;
          return <Glow key={`${row}-${i}`} tex={halo} p={[-5.1 + 10.2 * t, y, z + 0.05]} s={1.1} o={0.26 + 0.04 * Math.sin(f * 0.4 + i + row)} />;
        }),
      )}

      {/* Yagura tower: floor decks, red railings, corner posts and drum stage */}
      <group position={[0, 0, -28]}>
        {([[4.45, 6.4], [7.9, 4.6], [10.5, 3.1]] as const).map(([y, w]) => (
          <group key={y} position={[0, y, 0]}>
            <mesh material={m.woodDark}><boxGeometry args={[w, 0.22, w]} /></mesh>
            <mesh position={[0, 0.55, w / 2]} material={m.stallRed}><boxGeometry args={[w, 0.12, 0.1]} /></mesh>
            {Array.from({length: 9}, (_, i) => (
              <mesh key={i} position={[-w / 2 + (i * w) / 8, 0.3, w / 2]} material={m.stallRed}><boxGeometry args={[0.09, 0.52, 0.09]} /></mesh>
            ))}
          </group>
        ))}
        {([[2.2, 4.4, 2.85], [6.2, 3.2, 2.05], [9.3, 2.2, 1.3]] as const).map(([y, h, x]) =>
          [-x, -x / 3, x / 3, x].map((px) => (
            <mesh key={`${y}-${px}`} position={[px, y, x]} material={m.woodDark}><boxGeometry args={[0.2, h, 0.2]} /></mesh>
          )),
        )}
        {lit && <Glow tex={halo} p={[0, 5.5, 3.4]} s={15} o={0.22} />}
      </group>

      <Sky f={f} atm={atm} />
      <Mist f={f} atm={atm} />
    </group>
  );
};

// ---------------------------------------------------------------- Set 3: meadow

const TREE: [number, number, number] = [0.7, 0, -3.4];
const CANOPY: [number, number, number, number, number, number][] = [
  [0, 10.6, 0, 5.2, 3.2, 5.0], [-3.2, 8.6, 1.4, 4.4, 2.6, 4.2], [3.4, 8.4, -1.1, 4.5, 2.7, 4.3],
  [-1.4, 7.4, 3.2, 3.8, 2.2, 3.6], [2.2, 7.2, 2.6, 3.9, 2.3, 3.8], [0.2, 7.6, -3.1, 4.2, 2.4, 4.0],
];

export const MeadowDetails: React.FC<{f: number; atm: HotarubiAtmosphere}> = ({f, atm}) => {
  const night = atm === 'night-gloomy' || atm === 'festival';
  const halo = useMemo(() => softTex([[128, 128, 128]]), []);
  const leafGeo = useMemo(() => new THREE.CircleGeometry(1, 5), []);
  const ball = useMemo(() => new THREE.IcosahedronGeometry(1, 0), []);
  const stem = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 4), []);
  const blade = useMemo(tuftGeometry, []);

  const {fringe, vines, heads, stems, short} = useMemo(() => {
    const r = rng(909090);
    // leaf fringe breaks up the faceted outline of the canopy
    const fringe: Inst[] = [];
    CANOPY.forEach(([x, y, z, sx, sy, sz]) => {
      for (let i = 0; i < 420; i++) {
        const u = r() * 2 - 1, a = r() * Math.PI * 2, q = Math.sqrt(1 - u * u);
        const k = 0.94 + r() * 0.14, s = 0.16 + r() * 0.16;
        fringe.push({
          p: [TREE[0] + x + Math.cos(a) * q * sx * k, y + u * sy * k, TREE[2] + z + Math.sin(a) * q * sz * k],
          r: [r() * 3, r() * 6, r() * 3], s: [s, s * 1.7, s], c: ['#4f8f42', '#73ac4e', '#3a7040', '#8cbc58'][i % 4], ph: r() * 6,
        });
      }
    });
    const vines: Inst[] = [];
    for (let v = 0; v < 16; v++) {
      const x = TREE[0] + (v % 2 ? 1 : -1) * (1.6 + r() * 3.2), z = TREE[2] - 0.5 + r() * 3.5, len = 8 + Math.floor(r() * 12);
      for (let i = 0; i < len; i++) vines.push({p: [x + Math.sin(i * 0.7) * 0.06, 6.6 - i * 0.2, z], r: [r(), r() * 6, r()], s: [0.07, 0.13, 0.07], c: i % 2 ? '#5d9446' : '#7fae50', ph: v});
    }
    // flower clusters on stems, taller than the grass so they read on camera
    const heads: Inst[] = [], stems: Inst[] = [];
    for (let n = 0; n < 90; n++) {
      const cx = (r() - 0.5) * 16, cz = 9 - r() * 18, col = ['#fbf6e6', '#f7d45c', '#e698b2', '#a8c4f4'][n % 4];
      for (let i = 0; i < 9; i++) {
        const x = cx + (r() - 0.5) * 0.8, z = cz + (r() - 0.5) * 0.8, h = 0.2 + r() * 0.22;
        if (Math.hypot(x - TREE[0], z - TREE[2]) < 1.6) continue;
        stems.push({p: [x, h / 2, z], r: [0, 0, 0], s: [0.008, h, 0.008], c: '#5c8a44', ph: n});
        heads.push({p: [x, h, z], r: [0, r() * 6, 0], s: [0.045, 0.025, 0.045], c: col, ph: n});
      }
    }
    // short undergrowth fills the bare strip in front of the camera
    const short: Inst[] = Array.from({length: 6000}, (_, i) => {
      const h = 0.07 + r() * 0.13;
      return {p: [(r() - 0.5) * 22, 0, 16 - r() * 28], r: [(r() - 0.5) * 0.7, r() * 6, (r() - 0.5) * 0.7], s: [h * 1.2, h, h * 1.2], c: ['#6fa348', '#8dbb54', '#568c46', '#a6c660'][i % 4], ph: r() * 6};
    });
    return {fringe, vines, heads, stems, short};
  }, []);

  return (
    <group>
      <Scatter items={fringe} geo={leafGeo} f={f} amp={0.12} />
      <Scatter items={vines} geo={ball} f={f} amp={0.09} />
      <Scatter items={stems} geo={stem} f={f} amp={0.05} noInk />
      <Scatter items={heads} geo={ball} f={f} amp={0.05} />
      <Scatter items={short} geo={blade} f={f} amp={0.16} noInk />

      {/* Slanted sun / moon shafts through the canopy */}
      {[-4.2, -2.3, 2.9, 4.8].map((x, i) => (
        <mesh key={x} position={[x, 4.2, -2.2 - (i % 2) * 2.5]} rotation={[0, 0, -0.42]}>
          <planeGeometry args={[1.1 + (i % 3) * 0.5, 10]} />
          <meshBasicMaterial map={halo} color={night ? '#7d9cff' : atm === 'golden' ? '#ffc474' : '#fff4c4'} transparent
            opacity={(night ? 0.14 : 0.2) * (1 + 0.2 * Math.sin(f * 0.05 + i * 2))} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}

      {/* Butterflies by day */}
      {!night && Array.from({length: 9}, (_, i) => {
        const t = f / 30 + i * 2.7;
        const flap = 0.25 + Math.abs(Math.sin(f * 0.9 + i)) * 1.1;
        return (
          <group key={i} position={[Math.sin(t * 0.45 + i) * 3.4, 0.9 + Math.sin(t * 1.3) * 0.35 + (i % 3) * 0.25, 1.5 - (i % 5) * 1.3 + Math.cos(t * 0.6) * 0.8]} rotation={[0.5, Math.sin(t * 0.45) * 1.2, 0]}>
            {[-1, 1].map((s) => (
              <group key={s} rotation={[0, 0, s * flap]}>
                <mesh position={[s * 0.07, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.075, 0.055, 1]}>
                  <circleGeometry args={[1, 7]} />
                  <meshBasicMaterial color={i % 2 ? '#fff2a8' : '#ffffff'} side={THREE.DoubleSide} />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}
    </group>
  );
};
