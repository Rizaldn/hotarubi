// HOTARUBI Spirit Forest World Kit (Three.js + React Three Fiber)
// Layered 2.5D stylized cartoon environment:
//   - Foreground: overhanging branches, fern clusters, mossy rocks, stone steps & front toro lanterns
//   - Midground: weathered vermilion Torii gate with shimenawa rope, curving stepping-stone path, hero cedar trees with flared roots,
//                hanging festival chochin lantern strings, small hokora shrine & wooden stall silhouettes
//   - Background: multi-layered distant cedar forest, rolling forested hills, atmospheric sky dome + drifting fireflies
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {barkTex, toriiWoodTex, mossStoneTex, mossBoulderTex, forestGroundTex, dirtPathTex, foliageTex, lanternTex, roofTileTex} from './tex';
import type {HotarubiAtmosphere} from './moods';
import {LivingLayer, Sway, wind} from './life';

export type HotarubiMats = ReturnType<typeof useHotarubiMats>;

export function useHotarubiMats() {
  return useMemo(() => {
    const bark = barkTex();
    const torii = toriiWoodTex();
    const stone = mossStoneTex('#9e9b93');
    const stoneDark = mossStoneTex('#6c6b69');
    const boulder = mossBoulderTex('#8e8c86');
    const ground = forestGroundTex();
    const path = dirtPathTex();
    const leafMid = foliageTex('#427c44', '#7db65c');
    const leafWarm = foliageTex('#538e46', '#98ca64');
    const leafDeep = foliageTex('#2b583d', '#4d8456');
    const lantern = lanternTex('#ffd284');
    const roof = roofTileTex();

    return {
      bark: lookToon({map: bark}),
      toriiRed: lookToon({map: torii}),
      toriiDark: lookToon({color: '#2e2932'}),
      stone: lookToon({map: stone}),
      stoneDark: lookToon({map: stoneDark}),
      boulder: lookToon({map: boulder}),
      ground: lookToon({map: ground}),
      path: lookToon({map: path}),
      leafMid: lookToon({map: leafMid}),
      leafWarm: lookToon({map: leafWarm}),
      leafDeep: lookToon({map: leafDeep}),
      leafFar: lookToon({color: '#2d5248'}),
      hillFar: lookToon({color: '#264446'}),
      roof: lookToon({map: roof}),
      rope: lookToon({color: '#d4b878'}),
      paperWhite: lookToon({color: '#f6f2e8'}),
      woodDark: lookToon({map: bark, color: '#8a7262'}),
      stallRed: lookToon({color: '#b84238'}),
      stallCream: lookToon({color: '#f0e4cc'}),
      lanternDay: lookToon({map: lantern, emissive: new THREE.Color('#ff9a38'), emissiveIntensity: 0.25}),
      lanternGlow: new THREE.MeshBasicMaterial({map: lantern, color: '#ffe4a8'}),
      flameGlow: new THREE.MeshBasicMaterial({color: '#ffdf88'}),
      fireflyMat: new THREE.MeshBasicMaterial({color: '#dcff8a', transparent: true, opacity: 0.92}),
      fireflyHalo: new THREE.MeshBasicMaterial({color: '#a8ff70', transparent: true, opacity: 0.28, depthWrite: false}),
    };
  }, []);
}

/** Deterministic pseudo-random helper */
function sRng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/** Stylized cedar / hinoki tree with tapered trunk, flared roots, side branches, and layered foliage puffs */
const CedarTree: React.FC<{
  m: HotarubiMats; f: number; p: [number, number, number]; h?: number; r?: number; seed?: number; variant?: 0 | 1 | 2;
}> = ({m, f, p, h = 9.5, r = 0.42, seed = 1, variant = 0}) => {
  const leafMat = variant === 0 ? m.leafMid : variant === 1 ? m.leafWarm : m.leafDeep;
  const {roots, puffs, branches} = useMemo(() => {
    const rnd = sRng(seed * 97 + 13);
    const roots = Array.from({length: 5}, (_, i) => {
      const a = (i / 5) * Math.PI * 2 + rnd() * 0.5;
      return {a, len: r * (1.8 + rnd() * 0.9), rad: r * (0.28 + rnd() * 0.14)};
    });
    const puffs = [
      {x: 0, y: h * 0.98, z: 0, sx: r * 4.4, sy: r * 2.9, sz: r * 4.4},
      {x: -r * 2.1, y: h * 0.80, z: r * 1.1, sx: r * 3.8, sy: r * 2.4, sz: r * 3.6},
      {x: r * 2.2, y: h * 0.76, z: -r * 0.9, sx: r * 3.9, sy: r * 2.4, sz: r * 3.7},
      {x: r * 0.6, y: h * 0.64, z: r * 1.9, sx: r * 3.5, sy: r * 2.1, sz: r * 3.4},
      {x: -r * 1.4, y: h * 0.58, z: -r * 1.6, sx: r * 3.4, sy: r * 2.0, sz: r * 3.2},
    ];
    const branches = [
      {y: h * 0.54, ry: rnd() * 6, len: r * 3.4},
      {y: h * 0.68, ry: rnd() * 6 + 2.1, len: r * 3.0},
      {y: h * 0.80, ry: rnd() * 6 + 4.2, len: r * 2.4},
    ];
    return {roots, puffs, branches};
  }, [h, r, seed]);

  return (
    <group position={p}>
      {/* Main tapered trunk */}
      <mesh position={[0, h * 0.45, 0]} castShadow receiveShadow material={m.bark}>
        <cylinderGeometry args={[r * 0.42, r * 1.08, h * 0.9, 10]} />
      </mesh>
      {/* Flared roots curving DOWNWARD from the trunk into the forest floor */}
      {roots.map((rt, i) => (
        <group key={i} rotation={[0, rt.a, 0]}>
          <mesh
            position={[r * 0.78 + rt.len * 0.28, rt.rad * 0.48, 0]}
            rotation={[0, 0, 1.08]}
            castShadow
            receiveShadow
            material={m.bark}
          >
            <cylinderGeometry args={[rt.rad * 0.95, rt.rad * 0.32, rt.len, 7]} />
          </mesh>
        </group>
      ))}
      {/* Side limbs */}
      {branches.map((b, i) => (
        <group key={i} position={[0, b.y, 0]} rotation={[0, b.ry, 0]}>
          <mesh position={[b.len * 0.45, 0.15, 0]} rotation={[0, 0, -1.25]} castShadow material={m.bark}>
            <cylinderGeometry args={[r * 0.12, r * 0.24, b.len, 6]} />
          </mesh>
        </group>
      ))}
      {/* Layered foliage canopy puffs (gentle wind sway so cast shadows stay calm) */}
      {puffs.map((pf, i) => (
        <mesh key={i} position={[pf.x + wind(f, p[0] + pf.x, p[2] + i) * 0.04, pf.y + wind(f, p[2] + i, p[0]) * 0.02, pf.z]} scale={[pf.sx, pf.sy, pf.sz]} castShadow receiveShadow material={i === 0 ? m.leafWarm : leafMat}>
          <dodecahedronGeometry args={[1, 1]} />
        </mesh>
      ))}
    </group>
  );
};

/** Traditional Japanese Torii Gate with curved kasagi lintel, stone plinths, shimenawa rope & paper shide */
const ToriiGate: React.FC<{m: HotarubiMats; p: [number, number, number]; scale?: number; f: number}> = ({m, p, f, scale = 1}) => (
  <group position={p} scale={scale}>
    {/* Two slightly inward-leaning pillars (hashira) + dark stone bases (kamebara) */}
    {[-1.65, 1.65].map((x, idx) => (
      <group key={idx} position={[x, 0, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow material={m.stoneDark}>
          <cylinderGeometry args={[0.25, 0.30, 0.64, 10]} />
        </mesh>
        <mesh position={[x > 0 ? -0.06 : 0.06, 2.25, 0]} rotation={[0, 0, x > 0 ? 0.032 : -0.032]} castShadow receiveShadow material={m.toriiRed}>
          <cylinderGeometry args={[0.175, 0.21, 4.15, 12]} />
        </mesh>
      </group>
    ))}
    {/* Lower tie beam (nuki) with protruding ends & wedges */}
    <mesh position={[0, 3.35, 0]} castShadow receiveShadow material={m.toriiRed}>
      <boxGeometry args={[4.55, 0.24, 0.22]} />
    </mesh>
    {/* Center plaque (gakuzuka) */}
    <mesh position={[0, 3.76, 0]} castShadow receiveShadow material={m.toriiDark}>
      <boxGeometry args={[0.42, 0.62, 0.14]} />
    </mesh>
    <mesh position={[0, 3.76, 0.08]} material={m.toriiRed}>
      <boxGeometry args={[0.32, 0.50, 0.03]} />
    </mesh>
    {/* Upper lintel (shimaki + dark curved kasagi cap) */}
    <mesh position={[0, 4.18, 0]} castShadow receiveShadow material={m.toriiRed}>
      <boxGeometry args={[5.1, 0.22, 0.34]} />
    </mesh>
    <mesh position={[0, 4.35, 0]} castShadow receiveShadow material={m.toriiDark}>
      <boxGeometry args={[5.45, 0.18, 0.44]} />
    </mesh>
    {/* Upturned kasagi eaves tips */}
    {[-2.8, 2.8].map((x, i) => (
      <mesh key={i} position={[x, 4.44, 0]} rotation={[0, 0, x > 0 ? 0.26 : -0.26]} castShadow material={m.toriiDark}>
        <boxGeometry args={[0.62, 0.16, 0.42]} />
      </mesh>
    ))}
    {/* Shimenawa braided rope + hanging white paper shide zigzags */}
    <mesh position={[0, 3.12, 0.14]} rotation={[0, 0, Math.PI / 2]} castShadow material={m.rope}>
      <cylinderGeometry args={[0.065, 0.065, 3.15, 8]} />
    </mesh>
    {[-0.95, -0.32, 0.32, 0.95].map((x, i) => (
      <group key={i} position={[x, 2.95, 0.16]} rotation={[wind(f, x * 6) * 0.3, 0, wind(f, x * 9) * 0.18]}>
        <mesh position={[0, 0, 0]} rotation={[0, 0, 0.18]} material={m.paperWhite}><boxGeometry args={[0.09, 0.14, 0.015]} /></mesh>
        <mesh position={[0.03, -0.11, 0]} rotation={[0, 0, -0.22]} material={m.paperWhite}><boxGeometry args={[0.09, 0.14, 0.015]} /></mesh>
        <mesh position={[-0.01, -0.22, 0]} rotation={[0, 0, 0.18]} material={m.paperWhite}><boxGeometry args={[0.08, 0.12, 0.015]} /></mesh>
      </group>
    ))}
  </group>
);

/** Mossy stone shrine lantern (tōrō) with carved firebox and optional warm flame glow */
const StoneLantern: React.FC<{m: HotarubiMats; p: [number, number, number]; scale?: number; lit?: boolean}> = ({m, p, scale = 1, lit = true}) => (
  <group position={p} scale={scale}>
    {/* Hexagonal base plinth */}
    <mesh position={[0, 0.12, 0]} castShadow receiveShadow material={m.stone}>
      <cylinderGeometry args={[0.34, 0.42, 0.24, 6]} />
    </mesh>
    {/* Pillar */}
    <mesh position={[0, 0.56, 0]} castShadow receiveShadow material={m.stone}>
      <cylinderGeometry args={[0.13, 0.17, 0.68, 8]} />
    </mesh>
    {/* Middle platform (chūdai) */}
    <mesh position={[0, 0.96, 0]} castShadow receiveShadow material={m.stone}>
      <cylinderGeometry args={[0.32, 0.20, 0.16, 6]} />
    </mesh>
    {/* Firebox corner pillars + warm inner glow */}
    {[0, 1, 2, 3].map((i) => {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      return (
        <mesh key={i} position={[Math.cos(a) * 0.16, 1.22, Math.sin(a) * 0.16]} castShadow material={m.stone}>
          <boxGeometry args={[0.06, 0.36, 0.06]} />
        </mesh>
      );
    })}
    {lit && (
      <mesh position={[0, 1.20, 0]} material={m.flameGlow}>
        <octahedronGeometry args={[0.11, 1]} />
      </mesh>
    )}
    {/* Pyramidal stone roof (kasa) + lotus finial (hōju) */}
    <mesh position={[0, 1.50, 0]} castShadow receiveShadow material={m.stone}>
      <coneGeometry args={[0.46, 0.28, 6]} />
    </mesh>
    <mesh position={[0, 1.68, 0]} castShadow material={m.stone}>
      <sphereGeometry args={[0.08, 8, 8]} />
    </mesh>
  </group>
);

/** Mossy boulder cluster (organic granite texture, no brick lines) */
const MossyRock: React.FC<{m: HotarubiMats; p: [number, number, number]; s?: [number, number, number]; ry?: number}> = ({m, p, s = [0.6, 0.42, 0.55], ry = 0}) => (
  <mesh position={p} rotation={[0.12, ry, 0.08]} scale={s} castShadow receiveShadow material={m.boulder}>
    <dodecahedronGeometry args={[1, 1]} />
  </mesh>
);

/** Layered fern cluster (angled fronds radiating from center) */
const FernCluster: React.FC<{m: HotarubiMats; p: [number, number, number]; scale?: number; seed?: number}> = ({m, p, scale = 1, seed = 1}) => {
  const fronds = useMemo(() => {
    const r = sRng(seed * 31 + 7);
    return Array.from({length: 7}, (_, i) => ({
      ry: (i / 7) * Math.PI * 2 + r() * 0.35,
      rx: 0.45 + r() * 0.45,
      len: 0.52 + r() * 0.35,
      w: 0.16 + r() * 0.08,
    }));
  }, [seed]);
  return (
    <group position={p} scale={scale}>
      {fronds.map((fr, i) => (
        <group key={i} rotation={[0, fr.ry, 0]}>
          <mesh position={[0, 0.18, fr.len * 0.45]} rotation={[fr.rx, 0, 0]} castShadow receiveShadow material={i % 2 === 0 ? m.leafWarm : m.leafMid}>
            <coneGeometry args={[fr.w, fr.len, 4]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/** Hanging string of glowing Japanese festival chochin lanterns between two points */
const LanternString: React.FC<{
  m: HotarubiMats; f: number; a: [number, number, number]; b: [number, number, number]; count?: number; sag?: number; glowing?: boolean;
}> = ({m, f, a, b, count = 5, sag = 0.55, glowing = true}) => {
  const items = useMemo(() => {
    const arr: {pos: [number, number, number]; segPos: [number, number, number]; segLen: number; segRot: THREE.Euler}[] = [];
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= count + 1; i++) {
      const t = i / (count + 1);
      const x = a[0] + (b[0] - a[0]) * t;
      const y = a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag;
      const z = a[2] + (b[2] - a[2]) * t;
      pts.push(new THREE.Vector3(x, y, z));
    }
    for (let i = 1; i <= count; i++) {
      const p0 = pts[i - 1], p1 = pts[i];
      const mid = p0.clone().add(p1).multiplyScalar(0.5);
      const dir = p1.clone().sub(p0);
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      arr.push({pos: [pts[i].x, pts[i].y, pts[i].z], segPos: [mid.x, mid.y, mid.z], segLen: dir.length(), segRot: new THREE.Euler().setFromQuaternion(q)});
    }
    return {arr, last: [pts[count], pts[count + 1]] as [THREE.Vector3, THREE.Vector3]};
  }, [a, b, count, sag]);

  const lMat = glowing ? m.lanternGlow : m.lanternDay;
  return (
    <group>
      {items.arr.map((it, i) => (
        <group key={i}>
          <mesh position={it.segPos} rotation={it.segRot} material={m.toriiDark}>
            <cylinderGeometry args={[0.012, 0.012, it.segLen, 5]} />
          </mesh>
          <group position={[it.pos[0], it.pos[1], it.pos[2]]} rotation={[wind(f, it.pos[0], it.pos[2] + i) * 0.14, 0, wind(f, it.pos[2], it.pos[0] + i * 2) * 0.12]}>
           <group position={[0, -0.22, 0]}>
            <mesh position={[0, 0.19, 0]} material={m.toriiDark}><cylinderGeometry args={[0.09, 0.09, 0.04, 10]} /></mesh>
            <mesh material={lMat} scale={[1, 1.25, 1]}><sphereGeometry args={[0.16, 12, 10]} /></mesh>
            <mesh position={[0, -0.19, 0]} material={m.toriiDark}><cylinderGeometry args={[0.08, 0.08, 0.04, 10]} /></mesh>
           </group>
          </group>
        </group>
      ))}
    </group>
  );
};

/** Small wooden shrine (hokora) at the deep end of the forest path as a visual focal anchor */
const HokoraShrine: React.FC<{m: HotarubiMats; p: [number, number, number]; lit?: boolean}> = ({m, p, lit = true}) => (
  <group position={p}>
    <mesh position={[0, 0.25, 0]} castShadow receiveShadow material={m.stone}><boxGeometry args={[2.8, 0.5, 2.4]} /></mesh>
    <mesh position={[0, 1.35, 0]} castShadow receiveShadow material={m.woodDark}><boxGeometry args={[2.1, 1.7, 1.7]} /></mesh>
    {/* Warm shrine doorway / offering box */}
    <mesh position={[0, 1.25, 0.86]} material={lit ? m.lanternGlow : m.toriiDark}><boxGeometry args={[0.85, 1.15, 0.06]} /></mesh>
    <mesh position={[0, 0.72, 1.05]} castShadow material={m.woodDark}><boxGeometry args={[0.9, 0.42, 0.42]} /></mesh>
    {/* Gabled roof */}
    <mesh position={[-0.85, 2.62, 0]} rotation={[0, 0, 0.42]} castShadow receiveShadow material={m.roof}><boxGeometry args={[2.0, 0.16, 2.5]} /></mesh>
    <mesh position={[0.85, 2.62, 0]} rotation={[0, 0, -0.42]} castShadow receiveShadow material={m.roof}><boxGeometry args={[2.0, 0.16, 2.5]} /></mesh>
    <mesh position={[0, 3.04, 0]} castShadow material={m.toriiDark}><boxGeometry args={[0.24, 0.22, 2.65]} /></mesh>
  </group>
);

/** Wooden festival mask/snack stall with striped noren curtains & hanging lanterns */
const FestivalStall: React.FC<{m: HotarubiMats; p: [number, number, number]; ry?: number; lit?: boolean}> = ({m, p, ry = 0, lit = true}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {/* Counter */}
    <mesh position={[0, 0.48, 0]} castShadow receiveShadow material={m.woodDark}><boxGeometry args={[2.4, 0.96, 1.25]} /></mesh>
    <mesh position={[0, 0.98, 0.04]} castShadow receiveShadow material={m.stallCream}><boxGeometry args={[2.55, 0.08, 1.38]} /></mesh>
    {/* 4 corner posts */}
    {[[-1.12, -0.55], [1.12, -0.55], [-1.12, 0.55], [1.12, 0.55]].map(([x, z], i) => (
      <mesh key={i} position={[x, 1.45, z]} castShadow material={m.woodDark}><boxGeometry args={[0.1, 2.9, 0.1]} /></mesh>
    ))}
    {/* Slanted roof */}
    <mesh position={[0, 2.95, 0]} rotation={[0.16, 0, 0]} castShadow receiveShadow material={m.roof}><boxGeometry args={[2.85, 0.14, 1.85]} /></mesh>
    {/* Noren curtain flaps */}
    {[-0.8, -0.27, 0.27, 0.8].map((x, i) => (
      <mesh key={i} position={[x, 2.52, 0.62]} material={i % 2 === 0 ? m.stallRed : m.stallCream}><boxGeometry args={[0.48, 0.52, 0.04]} /></mesh>
    ))}
    {/* Warm glowing sign lantern */}
    <mesh position={[0, 2.1, 0.72]} scale={[1, 1.2, 1]} material={lit ? m.lanternGlow : m.lanternDay}><sphereGeometry args={[0.16, 10, 8]} /></mesh>
  </group>
);

/** Floating fireflies / spirit light motes (deterministic motion from frame f, never per-frame random) */
const Fireflies: React.FC<{m: HotarubiMats; f: number; intensity: number}> = ({m, f, intensity}) => {
  const flies = useMemo(() => {
    const r = sRng(808);
    return Array.from({length: 58}, (_, i) => ({
      x0: (r() - 0.5) * 14,
      y0: 0.45 + r() * 4.4,
      z0: 3.5 - r() * 24,
      ax: 0.25 + r() * 0.55,
      ay: 0.18 + r() * 0.35,
      sp: 0.35 + r() * 0.65,
      ph: r() * Math.PI * 2,
      sz: 0.024 + r() * 0.028,
      id: i,
    }));
  }, []);

  if (intensity <= 0.02) return null;
  const t = f / 30;
  return (
    <group>
      {flies.map((fl) => {
        const x = fl.x0 + Math.sin(t * fl.sp + fl.ph) * fl.ax;
        const y = fl.y0 + Math.cos(t * fl.sp * 0.8 + fl.ph) * fl.ay;
        const z = fl.z0 + Math.sin(t * fl.sp * 0.5 + fl.ph * 1.4) * 0.35;
        const pulse = (0.55 + 0.45 * Math.sin(t * (2.2 + fl.sp) + fl.ph)) * intensity;
        return (
          <group key={fl.id} position={[x, y, z]} scale={pulse}>
            <mesh material={m.fireflyMat}><sphereGeometry args={[fl.sz, 6, 6]} /></mesh>
            <mesh material={m.fireflyHalo}><sphereGeometry args={[fl.sz * 2.8, 6, 6]} /></mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Main Spirit Forest World Kit */
export const SpiritForestWorld: React.FC<{
  m: HotarubiMats;
  f: number;
  atmosphere?: HotarubiAtmosphere;
  showFestival?: boolean;
}> = ({m, f, atmosphere = 'golden', showFestival = true}) => {
  const isNight = atmosphere === 'night-gloomy' || atmosphere === 'festival';
  const lanternLit = atmosphere === 'festival' || atmosphere === 'golden';
  const stoneLit = atmosphere !== 'day';
  const fireflyInt = atmosphere === 'day' ? 0.35 : atmosphere === 'golden' ? 0.85 : 1.25;

  // Curving stepping stones (tobi-ishi) along the forest path from z=+6 to z=-17
  const steppingStones = useMemo(() => {
    const r = sRng(909);
    const list: {p: [number, number, number]; sx: number; sz: number; ry: number}[] = [];
    for (let z = 6.2; z >= -16.5; z -= 1.05) {
      if (z > 0.6 && z < 2.8) continue; // stone stairs area
      const curveX = Math.sin(z * 0.16) * 0.48 + (r() - 0.5) * 0.25;
      list.push({p: [curveX, 0.03, z], sx: 0.44 + r() * 0.22, sz: 0.36 + r() * 0.18, ry: (r() - 0.5) * 0.7});
    }
    return list;
  }, []);

  // Layered cedar trees: foreground frame, midground corridor, and deep background forest wall
  const trees = useMemo(() => {
    const r = sRng(1234);
    const list: {p: [number, number, number]; h: number; r: number; seed: number; v: 0 | 1 | 2}[] = [
      // Foreground framing trees (wide enough so Torii gate stays 100% unobstructed)
      {p: [-5.2, 0, 5.2], h: 11.2, r: 0.54, seed: 1, v: 2},
      {p: [5.4, 0, 4.8], h: 10.8, r: 0.52, seed: 2, v: 0},
      {p: [-7.6, 0, 1.5], h: 11.8, r: 0.56, seed: 13, v: 1},
      {p: [7.8, 0, 1.8], h: 11.4, r: 0.54, seed: 14, v: 2},
      // Midground corridor flanking Torii & forest path (including hero cedar at x=2.85, z=-9.6)
      {p: [-4.2, 0, -1.2], h: 11.4, r: 0.52, seed: 3, v: 0},
      {p: [4.3, 0, -1.6], h: 10.8, r: 0.50, seed: 4, v: 1},
      {p: [-3.4, 0, -5.6], h: 12.0, r: 0.58, seed: 5, v: 2},
      {p: [3.8, 0, -6.2], h: 11.4, r: 0.52, seed: 6, v: 0},
      {p: [-3.6, 0, -10.2], h: 11.8, r: 0.54, seed: 7, v: 1},
      {p: [2.85, 0, -9.6], h: 12.8, r: 0.64, seed: 8, v: 2}, // Hero big cedar (Gin appears from behind)
      {p: [-4.2, 0, -14.5], h: 11.5, r: 0.55, seed: 9, v: 0},
      {p: [4.4, 0, -14.8], h: 11.8, r: 0.56, seed: 10, v: 2},
      {p: [-2.9, 0, -19.5], h: 12.2, r: 0.58, seed: 11, v: 1},
      {p: [3.1, 0, -19.8], h: 12.0, r: 0.56, seed: 12, v: 0},
    ];
    // Background forest depth layers (full left-to-right coverage so no empty horizon edge)
    for (let i = 0; i < 56; i++) {
      const z = 2 - r() * 50;
      const side = i % 2 === 0 ? 1 : -1;
      const x = z < -21 ? (r() - 0.5) * 52 : side * (5.8 + r() * 22);
      list.push({
        p: [x, -0.1, z],
        h: 9.8 + r() * 6.8,
        r: 0.44 + r() * 0.34,
        seed: 20 + i,
        v: (i % 3) as 0 | 1 | 2,
      });
    }
    return list;
  }, []);

  return (
    <group>
      {/* Forest floor plane (large enough to reach horizon) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -20]} receiveShadow material={m.ground}>
        <planeGeometry args={[180, 180]} />
      </mesh>

      {/* Curving dirt shrine path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -6]} receiveShadow material={m.path}>
        <planeGeometry args={[3.4, 34]} />
      </mesh>

      {/* Stone steps leading up to Torii gate */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, 0.05 + i * 0.03, 2.6 - i * 0.55]} castShadow receiveShadow material={m.stone}>
          <boxGeometry args={[3.1, 0.14, 0.52]} />
        </mesh>
      ))}

      {/* Stepping stones (tobi-ishi) */}
      {steppingStones.map((st, i) => (
        <mesh key={i} position={st.p} rotation={[0, st.ry, 0]} scale={[st.sx, 0.08, st.sz]} receiveShadow castShadow material={m.stone}>
          <cylinderGeometry args={[1, 1.08, 1, 7]} />
        </mesh>
      ))}

      {/* Main Torii Gate */}
      <ToriiGate m={m} f={f} p={[0, 0, 0]} scale={1.08} />

      {/* Stone Lanterns (tōrō) flanking entrance & path */}
      <StoneLantern m={m} p={[-2.15, 0, 1.65]} scale={1.0} lit={stoneLit} />
      <StoneLantern m={m} p={[2.15, 0, 1.65]} scale={1.0} lit={stoneLit} />
      <StoneLantern m={m} p={[-1.65, 0, -6.2]} scale={0.95} lit={stoneLit} />
      <StoneLantern m={m} p={[1.95, 0, -12.6]} scale={0.92} lit={stoneLit} />

      {/* Foreground & Midground Mossy Rocks + Ferns for rich layering */}
      <MossyRock m={m} p={[-2.8, 0.25, 3.3]} s={[0.85, 0.55, 0.72]} ry={0.5} />
      <MossyRock m={m} p={[2.9, 0.22, 3.0]} s={[0.72, 0.46, 0.64]} ry={1.2} />
      <MossyRock m={m} p={[-2.35, 0.20, -5.4]} s={[0.68, 0.45, 0.58]} ry={0.9} />
      <MossyRock m={m} p={[2.25, 0.24, -8.7]} s={[0.78, 0.52, 0.68]} ry={2.1} />
      <MossyRock m={m} p={[-2.4, 0.22, -11.5]} s={[0.72, 0.48, 0.62]} ry={1.7} />

      {[
        [-2.4, 0, 3.9, 1.15, 1], [2.5, 0, 3.6, 1.1, 2], [-2.7, 0, 0.9, 1.0, 3], [2.6, 0, 0.7, 0.95, 4],
        [-2.2, 0, -3.2, 1.05, 5], [2.3, 0, -4.0, 1.1, 6], [-1.95, 0, -5.7, 0.9, 7], [-1.35, 0, -6.6, 0.75, 8],
        [2.0, 0, -7.8, 1.0, 9], [1.9, 0, -10.3, 1.15, 10], [-2.5, 0, -9.2, 1.05, 11], [-2.1, 0, -13.2, 1.0, 12],
      ].map(([x, y, z, sc, sd], i) => (
        <Sway key={i} f={f} at={[x, y, z]} amp={0.09}><FernCluster m={m} p={[0, 0, 0]} scale={sc} seed={sd} /></Sway>
      ))}

      {/* Foreground overhanging leafy boughs at top corners (adds 2.5D depth framing) */}
      <Sway f={f} at={[-2.8, 4.4, 4.8]} amp={0.06}>
        <mesh position={[0.6, 0, 0]} scale={[1.8, 0.75, 1.1]} castShadow material={m.leafDeep}><dodecahedronGeometry args={[1, 1]} /></mesh>
        <mesh position={[1.4, -0.25, -0.2]} scale={[1.2, 0.55, 0.9]} castShadow material={m.leafMid}><dodecahedronGeometry args={[1, 1]} /></mesh>
      </Sway>
      <Sway f={f} at={[2.9, 4.7, 4.4]} amp={0.06}>
        <mesh position={[-0.7, 0, 0]} scale={[1.7, 0.72, 1.0]} castShadow material={m.leafDeep}><dodecahedronGeometry args={[1, 1]} /></mesh>
        <mesh position={[-1.5, -0.2, -0.2]} scale={[1.1, 0.5, 0.85]} castShadow material={m.leafMid}><dodecahedronGeometry args={[1, 1]} /></mesh>
      </Sway>

      {/* Festival Lantern Strings & Wooden Stalls (Zone C integration) */}
      {showFestival && (
        <>
          <LanternString m={m} f={f} a={[-3.7, 3.6, -1.5]} b={[3.9, 3.6, -1.9]} count={5} sag={0.45} glowing={lanternLit} />
          <LanternString m={m} f={f} a={[-3.0, 3.7, -5.8]} b={[3.4, 3.6, -6.4]} count={5} sag={0.5} glowing={lanternLit} />
          <LanternString m={m} f={f} a={[-3.4, 3.6, -10.4]} b={[2.7, 3.7, -9.8]} count={5} sag={0.48} glowing={lanternLit} />
          <LanternString m={m} f={f} a={[-4.0, 3.5, -14.6]} b={[4.2, 3.5, -14.8]} count={6} sag={0.55} glowing={lanternLit} />
          <FestivalStall m={m} p={[-3.3, 0, -13.0]} ry={1.38} lit={lanternLit} />
          <FestivalStall m={m} p={[3.4, 0, -14.2]} ry={-1.42} lit={lanternLit} />
        </>
      )}

      {/* Deep Forest Shrine Focal Point */}
      <HokoraShrine m={m} p={[0, 0, -19.2]} lit={lanternLit || isNight} />

      {/* Layered Cedar Forest */}
      {trees.map((tr, i) => (
        <CedarTree key={i} m={m} f={f} p={tr.p} h={tr.h} r={tr.r} seed={tr.seed} variant={tr.v} />
      ))}

      {/* Distant forested hills closing the horizon */}
      {[
        [-18, -2, -56, 22, 11, 14],
        [0, -2, -62, 26, 13, 16],
        [20, -2, -54, 22, 10, 14],
      ].map(([x, y, z, sx, sy, sz], i) => (
        <mesh key={i} position={[x, y, z]} scale={[sx, sy, sz]} material={m.hillFar}>
          <sphereGeometry args={[1, 14, 10]} />
        </mesh>
      ))}

      {/* Wind, grass, leaves, mist, sky */}
      <LivingLayer f={f} atm={atmosphere} />

      {/* Floating fireflies / spirit motes */}
      <Fireflies m={m} f={f} intensity={fireflyInt} />
    </group>
  );
};
