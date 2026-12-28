// HOTARUBI "living world" layer: wind, grass, falling leaves, ground mist, clouds, moon, lantern light pools.
// Everything is a pure function of frame f, so renders stay deterministic.
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {LAYER_FX} from '../../look/post';
import type {HotarubiAtmosphere} from './moods';

const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
};

/** Wind strength around [-1, 1]; gusts travel across the world so things do not move in unison. */
export const wind = (f: number, x = 0, z = 0) => {
  const t = f / 30;
  return 0.7 * Math.sin(t * 1.5 + x * 0.35 + z * 0.22) + 0.3 * Math.sin(t * 3.4 + x * 0.9 - z * 0.5);
};

export const Sway: React.FC<{f: number; at: [number, number, number]; amp?: number; children: React.ReactNode}> = ({f, at, amp = 0.03, children}) => {
  const w = wind(f, at[0], at[2]);
  return (
    <group position={at}>
      <group rotation={[w * amp * 0.5, 0, w * amp]}>{children}</group>
    </group>
  );
};

export const softTex = (puffs: [number, number, number][]) => {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  for (const [x, y, r] of puffs) {
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.55, 'rgba(255,255,255,0.55)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

/** One tuft = 7 tapered, bent blades. */
export const tuftGeometry = () => {
  const r = rng(5);
  const pos: number[] = [];
  for (let i = 0; i < 7; i++) {
    const a = r() * Math.PI * 2, lean = 0.12 + r() * 0.3, h = 0.6 + r() * 0.4, w = 0.045 + r() * 0.025;
    const bx = (r() - 0.5) * 0.18, bz = (r() - 0.5) * 0.18;
    const sx = -Math.sin(a) * w, sz = Math.cos(a) * w;
    const mx = bx + Math.cos(a) * lean * 0.35, mz = bz + Math.sin(a) * lean * 0.35, my = h * 0.6;
    const tx = bx + Math.cos(a) * lean, tz = bz + Math.sin(a) * lean;
    pos.push(bx - sx, 0, bz - sz, bx + sx, 0, bz + sz, mx + sx * 0.6, my, mz + sz * 0.6);
    pos.push(bx - sx, 0, bz - sz, mx + sx * 0.6, my, mz + sz * 0.6, mx - sx * 0.6, my, mz - sz * 0.6);
    pos.push(mx - sx * 0.6, my, mz - sz * 0.6, mx + sx * 0.6, my, mz + sz * 0.6, tx, h, tz);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  // all normals point up: blades take the same light as the forest floor
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array((pos.length / 3) * 2).fill(0), 2));
  return g;
};

const GRASS_N = 5200;
const Grass: React.FC<{f: number}> = ({f}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(tuftGeometry, []);
  const mat = useMemo(() => lookToon({color: '#ffffff', side: THREE.DoubleSide}), []);
  const tufts = useMemo(() => {
    const r = rng(4242);
    const out: {x: number; z: number; s: number; ry: number; c: THREE.Color}[] = [];
    const cols = ['#78a94c', '#93bd58', '#639650', '#b4c966'];
    while (out.length < GRASS_N) {
      const x = (r() - 0.5) * 24, z = 22 - r() * 44;
      const d = Math.abs(x - Math.sin(z * 0.16) * 0.48);
      if (d < 0.9) continue; // keep the walking path clear for characters
      if (z > 0.6 && z < 2.8 && d < 1.7) continue; // stone steps
      out.push({x, z, s: (0.2 + r() * 0.28) * (d < 1.8 ? 0.55 : 1) * (z > 4 ? 0.55 : 1), ry: r() * Math.PI * 2, c: new THREE.Color(cols[Math.floor(r() * cols.length)])});
    }
    return out;
  }, []);
  useLayoutEffect(() => {
    const m = ref.current!;
    m.layers.set(LAYER_FX); // skip 1px ink outline on thin sub-pixel grass blades to prevent shimmer during camera motion
    const o = new THREE.Object3D();
    tufts.forEach((t, i) => {
      const w = wind(f, t.x * 2, t.z * 2);
      o.position.set(t.x, 0, t.z);
      o.rotation.set(w * 0.08, t.ry, w * 0.2, 'ZXY');
      o.scale.setScalar(t.s);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, t.c);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [f, tufts]);
  return <instancedMesh ref={ref} args={[geo, mat, GRASS_N]} receiveShadow frustumCulled={false} />;
};

/** Pebbles and small flowers so the floor is not a flat painted plane. */
const Clutter: React.FC = () => {
  const items = useMemo(() => {
    const r = rng(77);
    const stone = lookToon({color: '#8d887c'});
    const petals = ['#f2ead8', '#f4c95d', '#d98aa6'].map((c) => lookToon({color: c}));
    return Array.from({length: 260}, (_, i) => {
      const x = (r() - 0.5) * 12, z = 8 - r() * 24;
      const flower = i % 3 === 0 && Math.abs(x) > 1.3;
      const s = flower ? 0.035 + r() * 0.025 : 0.03 + r() * 0.07;
      return {x, z, y: flower ? 0.1 + r() * 0.08 : s * 0.3, s, ry: r() * 6, mat: flower ? petals[i % 9 / 3] : stone};
    });
  }, []);
  return (
    <group>
      {items.map((it, i) => (
        <mesh key={i} position={[it.x, it.y, it.z]} rotation={[0, it.ry, 0]} scale={[it.s, it.s * 0.55, it.s]} material={it.mat} receiveShadow>
          <dodecahedronGeometry args={[1, 0]} />
        </mesh>
      ))}
    </group>
  );
};

const FallingLeaves: React.FC<{f: number}> = ({f}) => {
  const {leaves, mats} = useMemo(() => {
    const r = rng(311);
    return {
      mats: ['#c9a443', '#8fae4a', '#c8763a'].map((c) => lookToon({color: c, side: THREE.DoubleSide})),
      leaves: Array.from({length: 70}, () => ({x: (r() - 0.5) * 14, y: r() * 6, z: 7 - r() * 20, v: 0.25 + r() * 0.35, ph: r() * 6.3, s: 0.05 + r() * 0.04})),
    };
  }, []);
  const t = f / 30;
  return (
    <group>
      {leaves.map((l, i) => {
        const y = 6 - ((l.y + t * l.v) % 6);
        return (
          <mesh key={i} position={[l.x + Math.sin(t * 1.3 + l.ph) * 0.45 + wind(f, l.x, l.z) * 0.25, y, l.z]}
            rotation={[t * 1.7 + l.ph, t * 1.1 + l.ph, Math.sin(t * 2 + l.ph)]} scale={[l.s, l.s * 1.6, l.s]} material={mats[i % 3]}>
            <circleGeometry args={[1, 5]} />
          </mesh>
        );
      })}
    </group>
  );
};

const MIST = {day: {c: '#e8f4ee', o: 0.09}, golden: {c: '#ffe0b0', o: 0.1}, 'night-gloomy': {c: '#8fa8d8', o: 0.24}, festival: {c: '#a99ad0', o: 0.15}};
export const Mist: React.FC<{f: number; atm: HotarubiAtmosphere}> = ({f, atm}) => {
  const tex = useMemo(() => softTex([[70, 140, 68], [128, 122, 80], [190, 142, 64]]), []);
  const banks = useMemo(() => {
    const r = rng(63);
    return Array.from({length: 22}, (_, i) => ({x: (r() - 0.5) * 22, z: 1 - i * 1.5, w: 6 + r() * 6, h: 1.2 + r() * 1.2, v: 0.12 + r() * 0.2}));
  }, []);
  return (
    <group>
      {banks.map((b, i) => (
        <mesh key={i} position={[((b.x + (f / 30) * b.v * (i % 2 ? 1 : -1) + 33) % 22) - 11, b.h * 0.3, b.z]}>
          <planeGeometry args={[b.w, b.h]} />
          <meshBasicMaterial map={tex} color={MIST[atm].c} transparent opacity={MIST[atm].o} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

export const Sky: React.FC<{f: number; atm: HotarubiAtmosphere}> = ({f, atm}) => {
  const cloud = useMemo(() => softTex([[60, 150, 52], [105, 118, 68], [160, 128, 62], [200, 154, 46]]), []);
  const halo = useMemo(() => softTex([[128, 128, 128]]), []);
  const night = atm === 'night-gloomy' || atm === 'festival';
  const col = atm === 'day' ? '#ffffff' : atm === 'golden' ? '#ffd9b8' : '#5d6ca8';
  return (
    <group>
      {night && (
        <group position={[5, 21, -52]}>
          <mesh><circleGeometry args={[2.6, 40]} /><meshBasicMaterial color="#fff6d8" fog={false} /></mesh>
          <mesh position={[0, 0, -0.1]}><planeGeometry args={[15, 15]} /><meshBasicMaterial map={halo} color="#b9c8ff" transparent opacity={0.45} fog={false} depthWrite={false} /></mesh>
        </group>
      )}
      {[[-16, 19, 12], [2, 24, 9], [15, 16, 13], [28, 23, 10], [-30, 25, 11]].map(([x, y, s], i) => (
        <mesh key={i} position={[((x + (f / 30) * (0.5 + i * 0.12) + 36) % 72) - 36, y, -50 + i]}>
          <planeGeometry args={[s, s * 0.6]} />
          <meshBasicMaterial map={cloud} color={col} transparent opacity={0.8} fog={false} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

/** Warm flickering pools of light on the ground under the stone lanterns. */
const LightPools: React.FC<{f: number; atm: HotarubiAtmosphere}> = ({f, atm}) => {
  const tex = useMemo(() => softTex([[128, 128, 128]]), []);
  if (atm === 'day') return null;
  const base = atm === 'golden' ? 0.14 : 0.3;
  return (
    <group>
      {[[-2.15, 1.65], [2.15, 1.65], [-1.65, -6.2], [1.95, -12.6]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.06, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.6, 3.6]} />
          <meshBasicMaterial map={tex} color="#ff9c3c" transparent blending={THREE.AdditiveBlending} depthWrite={false}
            opacity={base * (1 + 0.14 * Math.sin(f * 0.43 + i * 2) + 0.08 * Math.sin(f * 1.1 + i))} />
        </mesh>
      ))}
    </group>
  );
};

export const LivingLayer: React.FC<{f: number; atm: HotarubiAtmosphere}> = ({f, atm}) => (
  <group>
    <Grass f={f} />
    <Clutter />
    <FallingLeaves f={f} />
    <Mist f={f} atm={atm} />
    <Sky f={f} atm={atm} />
    <LightPools f={f} atm={atm} />
  </group>
);
