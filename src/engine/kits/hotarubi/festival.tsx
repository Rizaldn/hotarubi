// HOTARUBI Set 2 — Spirit Festival Street (Malam Festival Para Roh)
// Inspired by refs (gin4.jpg, hotaru4.jpg, hotaru6.jpg):
//   - Wide dirt festival avenue flanked by colourful wooden yatai stalls with Japanese signs & warm glowing interiors
//   - Tall swaying nobori banners, multi-row hanging chochin lantern strings, and glowing tiered yagura lantern tower at the far end
//   - Dark cedar forest wall & night sky with moon/clouds/mist/fireflies and warm ground light pools
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {type HotarubiMats} from './world';
import {type HotarubiAtmosphere} from './moods';
import {stallSignTex, noboriTex, yaguraWallTex} from './tex';
import {wind, Sway} from './life';
import {FestivalDetails} from './detail';

function sRng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

type StallSpec = {
  p: [number, number, number];
  ry: number;
  sign: string;
  bg: string;
  fg: string;
  awning: string;
  kind: 'food' | 'masks' | 'goldfish';
};

const YataiStall: React.FC<{m: HotarubiMats; f: number; spec: StallSpec; lit: boolean}> = ({m, f, spec, lit}) => {
  const signMat = useMemo(() => {
    const tex = stallSignTex(spec.sign, spec.bg, spec.fg);
    return lit ? new THREE.MeshBasicMaterial({map: tex}) : lookToon({map: tex});
  }, [spec.sign, spec.bg, spec.fg, lit]);

  const awningMat = useMemo(() => lookToon({color: spec.awning}), [spec.awning]);
  const warmBackMat = useMemo(() => new THREE.MeshBasicMaterial({color: lit ? '#ffbe68' : '#7a6048'}), [lit]);
  const clothMat = useMemo(() => lookToon({color: spec.bg}), [spec.bg]);

  return (
    <group position={spec.p} rotation={[0, spec.ry, 0]}>
      {/* Wooden base counter + coloured front cloth */}
      <mesh position={[0, 0.46, 0]} castShadow receiveShadow material={m.woodDark}>
        <boxGeometry args={[3.4, 0.92, 1.65]} />
      </mesh>
      <mesh position={[0, 0.42, 0.84]} material={clothMat}>
        <boxGeometry args={[3.22, 0.72, 0.04]} />
      </mesh>
      <mesh position={[0, 0.96, 0.08]} castShadow receiveShadow material={m.stallCream}>
        <boxGeometry args={[3.58, 0.09, 1.82]} />
      </mesh>

      {/* Warm lit interior backdrop wall */}
      <mesh position={[0, 1.95, -0.76]} material={warmBackMat}>
        <boxGeometry args={[3.28, 2.05, 0.08]} />
      </mesh>
      {/* Side wooden partitions */}
      {[-1.65, 1.65].map((x, i) => (
        <mesh key={i} position={[x, 1.95, 0]} castShadow material={m.woodDark}>
          <boxGeometry args={[0.1, 2.05, 1.55]} />
        </mesh>
      ))}
      {/* Front support posts */}
      {[-1.62, 1.62].map((x, i) => (
        <mesh key={i} position={[x, 1.55, 0.78]} castShadow material={m.woodDark}>
          <boxGeometry args={[0.12, 3.1, 0.12]} />
        </mesh>
      ))}

      {/* Slanted canopy roof + coloured awning trim */}
      <mesh position={[0, 3.15, 0.05]} rotation={[0.14, 0, 0]} castShadow receiveShadow material={m.roof}>
        <boxGeometry args={[3.85, 0.14, 2.35]} />
      </mesh>
      <mesh position={[0, 2.98, 1.02]} material={awningMat}>
        <boxGeometry args={[3.82, 0.24, 0.08]} />
      </mesh>

      {/* Iconic illuminated Japanese signboard banner */}
      <mesh position={[0, 2.66, 0.92]} material={signMat}>
        <boxGeometry args={[3.15, 0.68, 0.06]} />
      </mesh>

      {/* Hanging warm bulbs & display props on counter */}
      {[-0.9, 0, 0.9].map((x, i) => (
        <mesh key={i} position={[x, 2.22, 0.42]} material={lit ? m.flameGlow : m.paperWhite}>
          <sphereGeometry args={[0.09, 8, 8]} />
        </mesh>
      ))}

      {/* Stall-specific counter props so close-ups look rich and detailed */}
      {spec.kind === 'masks' && (
        <group position={[0, 1.62, -0.66]}>
          {[-1.1, -0.55, 0, 0.55, 1.1].map((x, i) => (
            <group key={i} position={[x, i % 2 === 0 ? 0.25 : -0.18, 0]}>
              <mesh material={i % 2 === 0 ? m.paperWhite : m.stallRed} scale={[0.16, 0.21, 0.06]}>
                <sphereGeometry args={[1, 10, 8]} />
              </mesh>
              {/* Fox ears on masks */}
              <mesh position={[-0.08, 0.21, 0]} material={i % 2 === 0 ? m.paperWhite : m.stallRed}><coneGeometry args={[0.05, 0.11, 4]} /></mesh>
              <mesh position={[0.08, 0.21, 0]} material={i % 2 === 0 ? m.paperWhite : m.stallRed}><coneGeometry args={[0.05, 0.11, 4]} /></mesh>
            </group>
          ))}
        </group>
      )}
      {spec.kind === 'food' && (
        <group position={[0, 1.06, 0.22]}>
          <mesh position={[-0.75, 0.08, 0]} material={m.toriiDark}><boxGeometry args={[1.1, 0.14, 0.68]} /></mesh>
          {[0.25, 0.65, 1.05].map((x, i) => (
            <mesh key={i} position={[x, 0.09, 0.12]} material={i % 2 === 0 ? m.stallRed : m.paperWhite}>
              <cylinderGeometry args={[0.13, 0.1, 0.16, 8]} />
            </mesh>
          ))}
        </group>
      )}
      {spec.kind === 'goldfish' && (
        <group position={[0, 1.06, 0.15]}>
          <mesh position={[0, 0.06, 0]} material={m.woodDark}><boxGeometry args={[2.2, 0.16, 1.1]} /></mesh>
          <mesh position={[0, 0.15, 0]}><boxGeometry args={[2.0, 0.02, 0.92]} /><meshBasicMaterial color="#68b8d8" /></mesh>
        </group>
      )}

      {/* Corner hanging chochin lantern swaying with wind */}
      <group position={[1.55, 2.38, 1.02]} rotation={[wind(f, spec.p[0], spec.p[2]) * 0.15, 0, wind(f, spec.p[2], spec.p[0]) * 0.12]}>
        <group position={[0, -0.24, 0]}>
          <mesh position={[0, 0.20, 0]} material={m.toriiDark}><cylinderGeometry args={[0.1, 0.1, 0.04, 10]} /></mesh>
          <mesh material={lit ? m.lanternGlow : m.lanternDay} scale={[1, 1.25, 1]}><sphereGeometry args={[0.18, 12, 10]} /></mesh>
          <mesh position={[0, -0.20, 0]} material={m.toriiDark}><cylinderGeometry args={[0.09, 0.09, 0.04, 10]} /></mesh>
        </group>
      </group>
    </group>
  );
};

/** Tall vertical nobori banner pole swaying gently in the night breeze */
const NoboriBanner: React.FC<{
  m: HotarubiMats; f: number; p: [number, number, number]; ry?: number; chars: string[]; bg: string; fg: string; stripe: string;
}> = ({m, f, p, ry = 0, chars, bg, fg, stripe}) => {
  const mat = useMemo(() => {
    const tex = noboriTex(chars, bg, fg, stripe);
    return lookToon({map: tex, side: THREE.DoubleSide});
  }, [chars, bg, fg, stripe]);

  const w = wind(f, p[0] * 1.3, p[2] * 1.1);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh position={[0, 2.1, 0]} castShadow material={m.woodDark}><cylinderGeometry args={[0.035, 0.045, 4.2, 6]} /></mesh>
      <mesh position={[0.42, 4.05, 0]} rotation={[0, 0, Math.PI / 2]} material={m.woodDark}><cylinderGeometry args={[0.024, 0.024, 0.85, 6]} /></mesh>
      <mesh position={[0.44, 2.85, 0]} rotation={[0, w * 0.22, w * 0.04]} material={mat}>
        <planeGeometry args={[0.82, 2.35]} />
      </mesh>
    </group>
  );
};

/** Overhead string of festival chochin lanterns across the avenue */
const AvenueLanterns: React.FC<{m: HotarubiMats; f: number; z: number; y?: number; span?: number; count?: number; lit: boolean}> = ({
  m, f, z, y = 4.35, span = 9.2, count = 7, lit,
}) => {
  const lMat = lit ? m.lanternGlow : m.lanternDay;
  return (
    <group>
      {/* Cable */}
      <mesh position={[0, y - 0.12, z]} rotation={[0, 0, Math.PI / 2]} material={m.toriiDark}>
        <cylinderGeometry args={[0.015, 0.015, span, 5]} />
      </mesh>
      {Array.from({length: count}, (_, i) => {
        const t = (i + 1) / (count + 1);
        const x = -span / 2 + span * t;
        const sag = Math.sin(t * Math.PI) * 0.45;
        return (
          <group key={i} position={[x, y - sag, z]} rotation={[wind(f, x, z + i) * 0.14, 0, wind(f, z, x + i) * 0.12]}>
            <group position={[0, -0.24, 0]}>
              <mesh position={[0, 0.20, 0]} material={m.toriiDark}><cylinderGeometry args={[0.09, 0.09, 0.04, 10]} /></mesh>
              <mesh material={lMat} scale={[1, 1.25, 1]}><sphereGeometry args={[0.17, 12, 10]} /></mesh>
              <mesh position={[0, -0.20, 0]} material={m.toriiDark}><cylinderGeometry args={[0.08, 0.08, 0.04, 10]} /></mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
};

/** Iconic background tiered glowing lantern tower (yagura) seen in hotaru4.jpg & gin4.jpg */
const YaguraTower: React.FC<{m: HotarubiMats; p: [number, number, number]; lit: boolean}> = ({m, p, lit}) => {
  const wallMat = useMemo(() => {
    const tex = yaguraWallTex();
    return lit ? new THREE.MeshBasicMaterial({map: tex}) : lookToon({map: tex});
  }, [lit]);

  return (
    <group position={p}>
      {/* Tier 1 */}
      <mesh position={[0, 2.2, 0]} material={wallMat}><boxGeometry args={[5.6, 4.4, 5.6]} /></mesh>
      <mesh position={[0, 4.55, 0]} material={m.roof}><coneGeometry args={[4.5, 1.1, 4]} /></mesh>
      {/* Tier 2 */}
      <mesh position={[0, 6.2, 0]} material={wallMat}><boxGeometry args={[4.0, 3.2, 4.0]} /></mesh>
      <mesh position={[0, 8.0, 0]} material={m.roof}><coneGeometry args={[3.3, 1.0, 4]} /></mesh>
      {/* Tier 3 */}
      <mesh position={[0, 9.3, 0]} material={wallMat}><boxGeometry args={[2.5, 2.2, 2.5]} /></mesh>
      <mesh position={[0, 10.8, 0]} material={m.roof}><coneGeometry args={[2.3, 1.1, 4]} /></mesh>
    </group>
  );
};

/** Full Set 2 — Spirit Festival Avenue */
export const SpiritFestivalWorld: React.FC<{
  m: HotarubiMats;
  f: number;
  atmosphere?: HotarubiAtmosphere;
}> = ({m, f, atmosphere = 'festival'}) => {
  const lit = atmosphere !== 'day';

  const stalls: StallSpec[] = useMemo(() => [
    // Left side stalls facing right (+x), wider 9.2m avenue so corridor is grand & open
    {p: [-4.6, 0, -2.5], ry: Math.PI / 2, sign: 'たこマヨ', bg: '#f2b838', fg: '#4a1d14', awning: '#c84232', kind: 'food'},
    {p: [-4.6, 0, -8.2], ry: Math.PI / 2, sign: 'お好み焼', bg: '#e88b3a', fg: '#3a1410', awning: '#b8362a', kind: 'food'},
    {p: [-4.6, 0, -14.0], ry: Math.PI / 2, sign: 'お面や', bg: '#f2e4cc', fg: '#8e2824', awning: '#3c5a8a', kind: 'masks'},
    {p: [-4.6, 0, -19.8], ry: Math.PI / 2, sign: 'やきそば', bg: '#e6583e', fg: '#fff4dc', awning: '#2f2934', kind: 'food'},
    // Right side stalls facing left (-x)
    {p: [4.6, 0, -3.2], ry: -Math.PI / 2, sign: '金魚すくい', bg: '#6ec49e', fg: '#1e3a30', awning: '#d45a3a', kind: 'goldfish'},
    {p: [4.6, 0, -9.0], ry: -Math.PI / 2, sign: 'りんご飴', bg: '#e8685a', fg: '#fff6e4', awning: '#f0b844', kind: 'masks'},
    {p: [4.6, 0, -14.8], ry: -Math.PI / 2, sign: 'クレープ', bg: '#84c86a', fg: '#20381e', awning: '#d8783a', kind: 'food'},
    {p: [4.6, 0, -20.6], ry: -Math.PI / 2, sign: '綿あめ', bg: '#e89eb4', fg: '#4a1e2e', awning: '#6a4a8a', kind: 'food'},
  ], []);

  const banners = useMemo(() => [
    {p: [-3.25, 0, -0.2] as [number, number, number], ry: 0.35, chars: ['や', 'き', 'そ', 'ば'], bg: '#f6eedc', fg: '#3b2420', stripe: '#c83e32'},
    {p: [3.25, 0, -0.9] as [number, number, number], ry: -0.4, chars: ['金', '魚', 'す', 'く', 'い'], bg: '#f4f0e4', fg: '#2a5682', stripe: '#3c8c78'},
    {p: [-3.25, 0, -11.2] as [number, number, number], ry: 0.25, chars: ['お', '面'], bg: '#f8e6d2', fg: '#8e2428', stripe: '#d49a38'},
    {p: [3.25, 0, -12.0] as [number, number, number], ry: -0.3, chars: ['祭', 'り'], bg: '#f2e8f6', fg: '#5a2e72', stripe: '#c84862'},
  ], []);

  // Backdrop dark cedar trees flanking the festival clearing
  const bgTrees = useMemo(() => {
    const r = sRng(777);
    const list: {p: [number, number, number]; h: number; rad: number}[] = [];
    for (let i = 0; i < 36; i++) {
      const z = 4 - r() * 44;
      const side = i % 2 === 0 ? 1 : -1;
      const x = z < -28 ? (r() - 0.5) * 38 : side * (7.2 + r() * 14);
      list.push({p: [x, 0, z], h: 11 + r() * 6, rad: 0.48 + r() * 0.3});
    }
    return list;
  }, []);

  // Warm ground light pools along the stalls
  const poolTex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d')!;
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,180,90,0.85)');
    gr.addColorStop(1, 'rgba(255,140,50,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  // Subtle floating glowing festival embers / fireflies
  const motes = useMemo(() => {
    const r = sRng(912);
    return Array.from({length: 44}, (_, i) => ({
      x: (r() - 0.5) * 9, y: 0.8 + r() * 4.8, z: 2 - r() * 26,
      sp: 0.4 + r() * 0.6, ph: r() * 6.28, sz: 0.025 + r() * 0.025, id: i,
    }));
  }, []);
  const t = f / 30;

  return (
    <group>
      {/* Forest ground + wide packed-earth festival avenue */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -18]} receiveShadow material={m.ground}>
        <planeGeometry args={[160, 160]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -12]} receiveShadow material={m.path}>
        <planeGeometry args={[7.4, 46]} />
      </mesh>

      {/* Festival Yatai Stalls */}
      {stalls.map((sp, i) => <YataiStall key={i} m={m} f={f} spec={sp} lit={lit} />)}

      {/* Swaying Nobori Banners */}
      {banners.map((b, i) => <NoboriBanner key={i} m={m} f={f} {...b} />)}

      {/* Multi-row overhead chochin lantern strings */}
      {[-0.6, -4.8, -9.2, -13.6, -18.0, -22.4].map((z, i) => (
        <AvenueLanterns key={i} m={m} f={f} z={z} y={4.35 + (i % 2) * 0.25} span={10.2} lit={lit} />
      ))}

      {/* Iconic background glowing yagura lantern tower */}
      <YaguraTower m={m} p={[0, 0, -28]} lit={lit} />

      {/* Warm ground light pools spilling from stalls */}
      {lit && [-2.5, -8.5, -14.5, -20.0].map((z, i) => (
        <React.Fragment key={i}>
          <mesh position={[-2.2, 0.05, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[4.8, 4.8]} />
            <meshBasicMaterial map={poolTex} transparent blending={THREE.AdditiveBlending} depthWrite={false} opacity={0.28 + 0.05 * Math.sin(f * 0.35 + i)} />
          </mesh>
          <mesh position={[2.2, 0.05, z - 0.7]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[4.8, 4.8]} />
            <meshBasicMaterial map={poolTex} transparent blending={THREE.AdditiveBlending} depthWrite={false} opacity={0.28 + 0.05 * Math.cos(f * 0.31 + i)} />
          </mesh>
        </React.Fragment>
      ))}

      <FestivalDetails m={m} f={f} atm={atmosphere} />

      {/* Flanking dark cedar forest backdrop */}
      {bgTrees.map((tr, i) => (
        <group key={i} position={tr.p}>
          <mesh position={[0, tr.h * 0.45, 0]} castShadow material={m.bark}>
            <cylinderGeometry args={[tr.rad * 0.45, tr.rad, tr.h * 0.9, 8]} />
          </mesh>
          <Sway f={f} at={[0, tr.h * 0.85, 0]} amp={0.025}>
            <mesh scale={[tr.rad * 4.5, tr.rad * 3.0, tr.rad * 4.5]} material={m.leafDeep}>
              <dodecahedronGeometry args={[1, 1]} />
            </mesh>
          </Sway>
        </group>
      ))}

      {/* Distant dark forested hills */}
      {[[-20, -2, -52, 24, 11, 14], [18, -2, -54, 24, 12, 14]].map(([x, y, z, sx, sy, sz], i) => (
        <mesh key={i} position={[x, y, z]} scale={[sx, sy, sz]} material={m.hillFar}><sphereGeometry args={[1, 12, 8]} /></mesh>
      ))}

      {/* Warm festival light motes & fireflies */}
      {motes.map((fl) => {
        const y = fl.y + Math.sin(t * fl.sp + fl.ph) * 0.3;
        const x = fl.x + Math.cos(t * fl.sp * 0.7 + fl.ph) * 0.35;
        const sc = 0.65 + 0.35 * Math.sin(t * 2.4 + fl.ph);
        return (
          <group key={fl.id} position={[x, y, fl.z]} scale={sc}>
            <mesh material={fl.id % 2 === 0 ? m.fireflyMat : m.flameGlow}><sphereGeometry args={[fl.sz, 6, 6]} /></mesh>
            <mesh material={m.fireflyHalo}><sphereGeometry args={[fl.sz * 2.6, 6, 6]} /></mesh>
          </group>
        );
      })}
    </group>
  );
};
