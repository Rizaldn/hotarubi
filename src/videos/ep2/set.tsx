// EP2 set: binds public/ep2/voice.wav, switches cleanly between all 3 Hotarubi sets,
// and renders Episode 2's custom 3D story effects:
// 1. SpiritGlowParticles — luminous green-gold light motes rising from Gin's body & dissolution burst
// 2. FallenFoxMask — Gin's white fox mask dropping gently onto the grass when he vanishes
// 3. EndingFireflies — fireflies drifting softly deeper into the Torii forest corridor at the ending
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {LAYER_FX} from '../../engine/look/post';
import {useHotarubiMats, SpiritForestWorld, SpiritFestivalWorld, ForestMeadowWorld, type HotarubiMats} from '../../engine/kits/hotarubi';
import {spiritGlowAt, type Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'ep2/voice.wav', bed: null};
export const useSetData = () => useHotarubiMats();

const sm = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };

/** Smooth radial gradient glow texture (zero hard edges) for anime-style blinding spirit light */
function makeGlowTex(innerCol: string, midCol: string, outerCol: string): THREE.CanvasTexture {
  const cv = document.createElement('canvas');
  cv.width = 256; cv.height = 256;
  const ctx = cv.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 128);
  grad.addColorStop(0.0, innerCol);
  grad.addColorStop(0.28, midCol);
  grad.addColorStop(0.62, outerCol);
  grad.addColorStop(1.0, 'rgba(200, 255, 190, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(cv);
  tex.needsUpdate = true;
  return tex;
}

/** Luminous rising spirit motes + silky-smooth blinding radial light enveloping Gin before he vanishes */
const SpiritGlowParticles: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const g = spiritGlowAt(t);
  const coreTex = useMemo(() => makeGlowTex('rgba(255,255,255,1)', 'rgba(255,255,235,0.92)', 'rgba(210,255,180,0.28)'), []);
  const haloTex = useMemo(() => makeGlowTex('rgba(245,255,220,0.85)', 'rgba(185,255,165,0.45)', 'rgba(130,240,150,0.10)'), []);
  const particles = useMemo(() => {
    const arr: {ang: number; rad: number; y0: number; speed: number; phase: number; size: number; driftX: number}[] = [];
    for (let i = 0; i < 92; i++) {
      const h1 = Math.sin(i * 127.1 + 31.7) * 43758.5453;
      const r1 = h1 - Math.floor(h1);
      const h2 = Math.sin(i * 269.5 + 17.3) * 43758.5453;
      const r2 = h2 - Math.floor(h2);
      const h3 = Math.sin(i * 419.2 + 91.1) * 43758.5453;
      const r3 = h3 - Math.floor(h3);
      const h4 = Math.sin(i * 547.3 + 53.9) * 43758.5453;
      const r4 = h4 - Math.floor(h4);
      arr.push({
        ang: r1 * Math.PI * 2,
        rad: 0.04 + r2 * 0.28,           // born tightly inside Gin's torso/arms/head silhouette
        y0: -0.62 + r4 * 1.15,           // distributed from legs up to head
        speed: 0.28 + r3 * 0.45,
        phase: r2 * 6.0,
        size: 0.011 + r3 * 0.022,        // mix of tiny stardust & soft firefly embers
        driftX: (r4 - 0.5) * 0.35,
      });
    }
    return arr;
  }, []);

  if (!g.active || g.intensity <= 0.01) return null;

  const [gx, gy, gz] = g.pos;
  // Number of visible motes scales smoothly with intensity + dissolution burst
  const activeCount = Math.min(particles.length, Math.round(28 + g.intensity * 36 + g.burst * 28));

  return (
    <group position={[gx, gy, gz]}>
      {/* Gentle melancholic green-gold point light illuminating Gin & Hotaru's faces */}
      <pointLight color="#d6ffba" intensity={g.intensity * (4.2 + g.burst * 11.0)} distance={6.5} decay={2} />
      {/* Silky-smooth blinding vertical radial light enveloping Gin's entire silhouette (zero hard capsule borders) */}
      {g.burst > 0.01 && (
        <group position={[0, 0.06, 0.14]}>
          {/* Wide soft emerald-gold bloom */}
          <sprite scale={[1.65 + g.burst * 1.45, 2.35 + g.burst * 1.55, 1]} layers={LAYER_FX} renderOrder={9000}>
            <spriteMaterial map={haloTex} transparent opacity={Math.min(0.95, g.burst * 0.95)} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
          </sprite>
          {/* Intense blinding white-gold core covering Gin's full character silhouette at peak */}
          <sprite scale={[1.05 + g.burst * 0.95, 1.75 + g.burst * 0.95, 1]} layers={LAYER_FX} renderOrder={9001}>
            <spriteMaterial map={coreTex} transparent opacity={Math.min(1.0, Math.pow(g.burst, 1.15) * 1.05)} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
          </sprite>
          {/* Second crisp white flare at peak blinding moment so Gin is completely veiled in light before vanishing */}
          {g.burst > 0.55 && (
            <sprite scale={[0.90 + g.burst * 0.70, 1.55 + g.burst * 0.70, 1]} layers={LAYER_FX} renderOrder={9002}>
              <spriteMaterial map={coreTex} transparent opacity={Math.min(1.0, (g.burst - 0.55) / 0.45)} depthWrite={false} toneMapped={false} />
            </sprite>
          )}
        </group>
      )}
      {/* Delicate rising stardust / firefly motes peeling off Gin's silhouette */}
      {particles.slice(0, activeCount).map((pt, idx) => {
        const cycle = ((t * pt.speed + pt.phase) % 2.6) / 2.6; // 0..1 slow melancholic rise
        const expand = 1 + cycle * (0.85 + g.burst * 1.1);
        const x = Math.cos(pt.ang + t * 0.45) * pt.rad * expand + pt.driftX * cycle;
        const z = Math.sin(pt.ang + t * 0.45) * pt.rad * expand;
        const y = pt.y0 + cycle * (1.45 + g.burst * 0.9);
        const alpha = Math.sin(cycle * Math.PI) * g.intensity;
        if (alpha <= 0.02) return null;
        return (
          <group key={idx} position={[x, y, z]}>
            {/* Soft outer halo matching main spirit glow */}
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[pt.size * 2.1, 8, 6]} />
              <meshBasicMaterial color="#c8ffb8" transparent opacity={Math.min(0.28, alpha * 0.28)} depthWrite={false} toneMapped={false} />
            </mesh>
            {/* Bright luminous core matching main spirit glow */}
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[pt.size * (0.85 + g.burst * 0.35), 8, 6]} />
              <meshBasicMaterial color="#f8ffed" transparent opacity={Math.min(0.95, alpha)} depthWrite={false} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Gin's white fox mask dropping gently to the ground when he dissolves, and resting as a keepsake in the ending */
const FallenFoxMask: React.FC<{f: number; mode: 'fall' | 'rest'}> = ({f, mode}) => {
  const whiteMat = useMemo(() => lookToon({color: '#faf7f0'}), []);
  const redMat = useMemo(() => lookToon({color: '#c8372d'}), []);
  const darkMat = useMemo(() => lookToon({color: '#2a2224'}), []);
  const t = f / 30;

  let pos: [number, number, number] = [0.22, 0.055, -1.44];
  let rot: [number, number, number] = [-Math.PI / 2 + 0.14, 0.35, 0.22];

  if (mode === 'fall') {
    const u = sm((t - 131.5) / 1.85);
    const sway = Math.sin((1 - u) * Math.PI * 2.2) * 0.16 * (1 - u);
    const y = 1.48 * (1 - u) + 0.055 * u;
    pos = [0.22 + sway, y, -1.44 + (1 - u) * 0.04];
    rot = [(-Math.PI / 2 + 0.14) * u + (1 - u) * 0.2, 0.35 * u + (1 - u) * 0.5, 0.22 * u + sway * 1.4];
  } else {
    // Resting on the stone steps near Hotaru in Scene 7 ending
    pos = [0.35, 0.06, 0.52];
    rot = [-Math.PI / 2 + 0.12, -0.42, 0.18];
  }

  return (
    <group position={pos} rotation={rot} scale={1.15}>
      {/* Main mask face plate */}
      <mesh material={whiteMat} castShadow>
        <cylinderGeometry args={[0.14, 0.11, 0.035, 16]} />
      </mesh>
      {/* Pointed fox ears */}
      <mesh position={[-0.085, 0.01, -0.14]} rotation={[Math.PI / 2, 0, 0.25]} material={whiteMat}>
        <coneGeometry args={[0.048, 0.11, 6]} />
      </mesh>
      <mesh position={[0.085, 0.01, -0.14]} rotation={[Math.PI / 2, 0, -0.25]} material={whiteMat}>
        <coneGeometry args={[0.048, 0.11, 6]} />
      </mesh>
      {/* Red ear accents & forehead marking */}
      <mesh position={[-0.085, 0.022, -0.13]} rotation={[Math.PI / 2, 0, 0.25]} material={redMat}>
        <coneGeometry args={[0.025, 0.06, 5]} />
      </mesh>
      <mesh position={[0.085, 0.022, -0.13]} rotation={[Math.PI / 2, 0, -0.25]} material={redMat}>
        <coneGeometry args={[0.025, 0.06, 5]} />
      </mesh>
      <mesh position={[0, 0.022, -0.04]} material={redMat}>
        <boxGeometry args={[0.08, 0.008, 0.018]} />
      </mesh>
      {/* Slanted fox eyes */}
      <mesh position={[-0.052, 0.022, 0.01]} rotation={[0, 0.22, 0]} material={darkMat}>
        <boxGeometry args={[0.048, 0.008, 0.012]} />
      </mesh>
      <mesh position={[0.052, 0.022, 0.01]} rotation={[0, -0.22, 0]} material={darkMat}>
        <boxGeometry args={[0.048, 0.008, 0.012]} />
      </mesh>
    </group>
  );
};

/** Drifting fireflies gently receding down the silent Torii forest corridor in the ending */
const EndingFireflies: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const elapsed = Math.max(0, t - 148.0);
  const flies = useMemo(() => Array.from({length: 26}, (_, i) => {
    const h = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    return {
      x0: (h(i * 3 + 1) - 0.5) * 3.6,
      y0: 0.45 + h(i * 3 + 2) * 2.2,
      z0: -0.5 - h(i * 3 + 3) * 5.5,
      spd: 0.22 + h(i * 5 + 1) * 0.28,
      ph: h(i * 7 + 2) * 6.28,
    };
  }), []);

  return (
    <group>
      {flies.map((fl, i) => {
        const z = fl.z0 - elapsed * fl.spd;
        const x = fl.x0 + Math.sin(t * 0.8 + fl.ph) * 0.35;
        const y = fl.y0 + Math.sin(t * 1.1 + fl.ph) * 0.22 + elapsed * 0.03;
        const pulse = 0.45 + 0.55 * Math.sin(t * 2.8 + fl.ph);
        return (
          <mesh key={i} position={[x, y, z]} layers={LAYER_FX}>
            <sphereGeometry args={[0.024, 8, 6]} />
            <meshBasicMaterial color="#dcff9e" transparent opacity={pulse * 0.9} depthWrite={false} toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
};

type P = {d: HotarubiMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => {
  const t = f / 30;
  if (t < 14.0) return <ForestMeadowWorld m={d} f={f} atmosphere="night-gloomy" />;
  if (t < 58.4) return <SpiritFestivalWorld m={d} f={f} atmosphere="festival" />;
  if (t < 67.5) return <SpiritFestivalWorld m={d} f={f} atmosphere="night-gloomy" />;
  if (t < 148.0) return <ForestMeadowWorld m={d} f={f} atmosphere="night-gloomy" />;
  return <SpiritForestWorld m={d} f={f} atmosphere="night-gloomy" showFestival={false} />;
};

export const SetAfter: React.FC<P> = ({f}) => {
  const t = f / 30;
  return (
    <group>
      <SpiritGlowParticles f={f} />
      {t >= 131.5 && t < 148.0 && <FallenFoxMask f={f} mode="fall" />}
      {t >= 148.0 && <FallenFoxMask f={f} mode="rest" />}
      {t >= 148.0 && <EndingFireflies f={f} />}
    </group>
  );
};
