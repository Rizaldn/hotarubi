// HOTARUBI Set 3 — Sunlit Forest Meadow & Giant Resting Tree (Padang Rumput & Pohon Raksasa)
// Inspired by refs (gin2.jpg, remaja6.jpg):
//   - Open grassy wildflower meadow surrounded by a distant ring of lush green forest & soft misty mountain hills
//   - One massive hero ancient tree with thick mossy bark & flared roots where Gin & Hotaru sit, lean, and reunite
//   - Living wind-swaying 3D grass tufts, wildflowers, falling leaves, drifting clouds/moon & fireflies
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {LAYER_FX} from '../../look/post';
import {type HotarubiMats} from './world';
import {type HotarubiAtmosphere} from './moods';
import {wind, Sway, Sky, Mist} from './life';
import {MeadowDetails} from './detail';

function sRng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/** Meadow 3D wind-swaying grass (open clearing, leaves a soft resting spot right in front of the giant tree) */
const MEADOW_GRASS_N = 4200;
const MeadowGrass: React.FC<{f: number}> = ({f}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => {
    const r = sRng(17);
    const pos: number[] = [];
    for (let i = 0; i < 7; i++) {
      const a = r() * Math.PI * 2, lean = 0.14 + r() * 0.28, h = 0.55 + r() * 0.42, w = 0.045 + r() * 0.025;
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
    g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array((pos.length / 3) * 2).fill(0), 2));
    return g;
  }, []);
  const mat = useMemo(() => lookToon({color: '#ffffff', side: THREE.DoubleSide}), []);
  const tufts = useMemo(() => {
    const r = sRng(5555);
    const out: {x: number; z: number; s: number; ry: number; c: THREE.Color}[] = [];
    const cols = ['#7cb44c', '#98c65c', '#689e4e', '#b8d26a'];
    while (out.length < MEADOW_GRASS_N) {
      const x = (r() - 0.5) * 28, z = 12 - r() * 34;
      const distTree = Math.hypot(x - 0.7, z + 3.4);
      if (distTree < 1.25) continue; // inside giant tree trunk
      const s = (0.24 + r() * 0.30) * (distTree < 2.6 ? 0.62 : 1.0);
      out.push({x, z, s, ry: r() * Math.PI * 2, c: new THREE.Color(cols[Math.floor(r() * cols.length)])});
    }
    return out;
  }, []);

  useLayoutEffect(() => {
    const mesh = ref.current!;
    mesh.layers.set(LAYER_FX); // skip 1px ink outline on thin meadow grass blades to prevent shimmer during camera motion
    const o = new THREE.Object3D();
    tufts.forEach((t, i) => {
      const w = wind(f, t.x * 1.8, t.z * 1.8);
      o.position.set(t.x, 0, t.z);
      o.rotation.set(w * 0.09, t.ry, w * 0.22, 'ZXY');
      o.scale.setScalar(t.s);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      mesh.setColorAt(i, t.c);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [f, tufts]);

  return <instancedMesh ref={ref} args={[geo, mat, MEADOW_GRASS_N]} receiveShadow frustumCulled={false} />;
};

/** Massive hero ancient tree where Gin & Hotaru lean and play */
const GiantHeroTree: React.FC<{m: HotarubiMats; f: number; p: [number, number, number]}> = ({m, f, p}) => {
  const roots = useMemo(() => [
    {a: 0.2, len: 2.6, rad: 0.42},
    {a: 1.25, len: 2.9, rad: 0.45},
    {a: 2.35, len: 2.5, rad: 0.38},
    {a: 3.4, len: 2.8, rad: 0.44},
    {a: 4.55, len: 2.4, rad: 0.39},
    {a: 5.5, len: 2.7, rad: 0.41},
  ], []);

  const canopy = useMemo(() => [
    {x: 0, y: 10.6, z: 0, sx: 5.2, sy: 3.2, sz: 5.0, warm: true},
    {x: -3.2, y: 8.6, z: 1.4, sx: 4.4, sy: 2.6, sz: 4.2, warm: false},
    {x: 3.4, y: 8.4, z: -1.1, sx: 4.5, sy: 2.7, sz: 4.3, warm: true},
    {x: -1.4, y: 7.4, z: 3.2, sx: 3.8, sy: 2.2, sz: 3.6, warm: false},
    {x: 2.2, y: 7.2, z: 2.6, sx: 3.9, sy: 2.3, sz: 3.8, warm: false},
    {x: 0.2, y: 7.6, z: -3.1, sx: 4.2, sy: 2.4, sz: 4.0, warm: false},
  ], []);

  return (
    <group position={p}>
      {/* Massive slightly-curved ancient trunk */}
      <mesh position={[0, 4.8, 0]} castShadow receiveShadow material={m.bark}>
        <cylinderGeometry args={[0.78, 1.28, 9.8, 14]} />
      </mesh>
      {/* Heavy flared roots curving down into the meadow */}
      {roots.map((rt, i) => (
        <group key={i} rotation={[0, rt.a, 0]}>
          <mesh position={[0.92 + rt.len * 0.26, rt.rad * 0.45, 0]} rotation={[0, 0, 1.08]} castShadow receiveShadow material={m.bark}>
            <cylinderGeometry args={[rt.rad * 0.92, rt.rad * 0.32, rt.len, 8]} />
          </mesh>
        </group>
      ))}
      {/* Major spreading boughs */}
      {[
        {y: 5.8, ry: 0.4, len: 4.2},
        {y: 6.4, ry: 2.3, len: 4.5},
        {y: 7.0, ry: 4.2, len: 3.9},
      ].map((b, i) => (
        <group key={i} position={[0, b.y, 0]} rotation={[0, b.ry, 0]}>
          <mesh position={[b.len * 0.45, 0.35, 0]} rotation={[0, 0, -1.15]} castShadow material={m.bark}>
            <cylinderGeometry args={[0.20, 0.38, b.len, 8]} />
          </mesh>
        </group>
      ))}
      {/* Lush layered swaying canopy */}
      {canopy.map((pf, i) => (
        <mesh
          key={i}
          position={[pf.x + wind(f, p[0] + pf.x, p[2] + i) * 0.12, pf.y + wind(f, p[2] + i, p[0]) * 0.05, pf.z]}
          scale={[pf.sx, pf.sy, pf.sz]}
          castShadow
          receiveShadow
          material={pf.warm ? m.leafWarm : i % 2 === 0 ? m.leafMid : m.leafDeep}
        >
          <dodecahedronGeometry args={[1, 1]} />
        </mesh>
      ))}
    </group>
  );
};

/** Full Set 3 — Sunlit Forest Meadow & Giant Tree */
export const ForestMeadowWorld: React.FC<{
  m: HotarubiMats;
  f: number;
  atmosphere?: HotarubiAtmosphere;
}> = ({m, f, atmosphere = 'day'}) => {
  
  // Wildflower clusters scattered around the meadow
  const flowers = useMemo(() => {
    const r = sRng(616);
    const mats = ['#fbf6e6', '#f7d45c', '#e698b2', '#a8d4f4'].map((c) => lookToon({color: c}));
    return Array.from({length: 190}, (_, i) => {
      const x = (r() - 0.5) * 18, z = 8 - r() * 20;
      return {x, z, y: 0.12 + r() * 0.12, s: 0.045 + r() * 0.035, mat: mats[i % mats.length]};
    });
  }, []);

  // Ring of surrounding forest trees keeping the central meadow open & bright
  const ringTrees = useMemo(() => {
    const r = sRng(4040);
    const list: {p: [number, number, number]; h: number; rad: number; v: 0 | 1 | 2}[] = [];
    for (let i = 0; i < 42; i++) {
      const ang = (i / 42) * Math.PI * 2 + (r() - 0.5) * 0.12;
      // Leave the entire front viewing hemisphere open (z > 0) so wide shots never clip behind foreground trunks
      const dist = 13.5 + r() * 14;
      const x = Math.cos(ang) * dist;
      const z = -6 + Math.sin(ang) * dist;
      if (z > -1.0 && Math.abs(x) < 11.5) continue;
      list.push({p: [x, -0.1, z], h: 8.5 + r() * 6.0, rad: 0.38 + r() * 0.30, v: (i % 3) as 0 | 1 | 2});
    }
    return list;
  }, []);

  // Drifting leaves & fireflies
  const leaves = useMemo(() => {
    const r = sRng(321);
    return {
      mats: ['#96c456', '#d8b44c', '#76a84c'].map((c) => lookToon({color: c, side: THREE.DoubleSide})),
      items: Array.from({length: 55}, () => ({x: (r() - 0.5) * 14, y: r() * 7, z: 5 - r() * 16, v: 0.22 + r() * 0.32, ph: r() * 6.28, s: 0.055 + r() * 0.04})),
    };
  }, []);

  const fireflies = useMemo(() => {
    const r = sRng(888);
    return Array.from({length: 48}, (_, i) => ({
      x: (r() - 0.5) * 12, y: 0.5 + r() * 4.5, z: 3 - r() * 14,
      sp: 0.35 + r() * 0.55, ph: r() * 6.28, sz: 0.024 + r() * 0.026, id: i,
    }));
  }, []);

  const t = f / 30;
  const fireflyInt = atmosphere === 'day' ? 0.3 : atmosphere === 'golden' ? 0.85 : 1.3;

  return (
    <group>
      {/* Rolling green meadow floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -14]} receiveShadow material={m.ground}>
        <planeGeometry args={[180, 180]} />
      </mesh>

      {/* Wind-swaying 3D meadow grass */}
      <MeadowGrass f={f} />

      {/* Scattered meadow wildflowers */}
      {flowers.map((fl, i) => (
        <mesh key={i} position={[fl.x, fl.y, fl.z]} scale={[fl.s, fl.s * 0.6, fl.s]} material={fl.mat}>
          <dodecahedronGeometry args={[1, 0]} />
        </mesh>
      ))}

      {/* Natural mossy resting boulders near tree roots */}
      <mesh position={[-1.4, 0.22, -2.5]} rotation={[0.1, 0.7, 0.05]} scale={[0.72, 0.42, 0.62]} castShadow receiveShadow material={m.boulder}>
        <dodecahedronGeometry args={[1, 1]} />
      </mesh>
      <mesh position={[2.45, 0.25, -4.1]} rotation={[0.08, 1.9, 0.06]} scale={[0.85, 0.48, 0.70]} castShadow receiveShadow material={m.boulder}>
        <dodecahedronGeometry args={[1, 1]} />
      </mesh>

      {/* Hero Giant Resting Tree */}
      <GiantHeroTree m={m} f={f} p={[0.7, 0, -3.4]} />

      {/* Surrounding ring of forest trees */}
      {ringTrees.map((tr, i) => {
        const lm = tr.v === 0 ? m.leafMid : tr.v === 1 ? m.leafWarm : m.leafDeep;
        return (
          <group key={i} position={tr.p}>
            <mesh position={[0, tr.h * 0.45, 0]} castShadow material={m.bark}>
              <cylinderGeometry args={[tr.rad * 0.42, tr.rad, tr.h * 0.9, 8]} />
            </mesh>
            <Sway f={f} at={[0, tr.h * 0.86, 0]} amp={0.025}>
              <mesh scale={[tr.rad * 4.4, tr.rad * 2.9, tr.rad * 4.4]} castShadow material={lm}>
                <dodecahedronGeometry args={[1, 1]} />
              </mesh>
            </Sway>
          </group>
        );
      })}

      {/* Layered distant blue-green mountain hills (like gin2.jpg & remaja6.jpg) */}
      {[
        [-28, -3, -52, 32, 16, 18],
        [4, -3, -64, 38, 20, 20],
        [34, -3, -50, 30, 15, 18],
      ].map(([x, y, z, sx, sy, sz], i) => (
        <mesh key={i} position={[x, y, z]} scale={[sx, sy, sz]} material={m.hillFar}>
          <sphereGeometry args={[1, 16, 10]} />
        </mesh>
      ))}

      <Sky f={f} atm={atmosphere} />
      <group position={[0, 0, -9]}><Mist f={f} atm={atmosphere} /></group>
      <MeadowDetails f={f} atm={atmosphere} />

      {/* Drifting leaves */}
      {leaves.items.map((l, i) => {
        const y = 7 - ((l.y + t * l.v) % 7);
        return (
          <mesh
            key={i}
            position={[l.x + Math.sin(t * 1.2 + l.ph) * 0.5 + wind(f, l.x, l.z) * 0.25, y, l.z]}
            rotation={[t * 1.5 + l.ph, t * 1.1 + l.ph, Math.sin(t * 2 + l.ph)]}
            scale={[l.s, l.s * 1.6, l.s]}
            material={leaves.mats[i % 3]}
          >
            <circleGeometry args={[1, 5]} />
          </mesh>
        );
      })}

      {/* Floating fireflies / sunlit pollen motes */}
      {fireflies.map((fl) => {
        const x = fl.x + Math.sin(t * fl.sp + fl.ph) * 0.45;
        const y = fl.y + Math.cos(t * fl.sp * 0.8 + fl.ph) * 0.25;
        const sc = (0.55 + 0.45 * Math.sin(t * 2.2 + fl.ph)) * fireflyInt;
        return (
          <group key={fl.id} position={[x, y, fl.z]} scale={sc}>
            <mesh material={m.fireflyMat}><sphereGeometry args={[fl.sz, 6, 6]} /></mesh>
            <mesh material={m.fireflyHalo}><sphereGeometry args={[fl.sz * 2.8, 6, 6]} /></mesh>
          </group>
        );
      })}
    </group>
  );
};
