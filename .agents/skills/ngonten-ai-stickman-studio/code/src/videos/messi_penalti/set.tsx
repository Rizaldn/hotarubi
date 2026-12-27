import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => ({});

type P = {d: Record<string, unknown>; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

function ballPosition(f: number): [number, number, number] {
  if (f < 96) {
    return [0, 0.15, 0];
  }
  if (f <= 126) {
    // Flight from penalty spot [0, 0.15, 0] to top-right corner [2.95, 2.02, -11.3]
    const t = clamp01((f - 96) / 30);
    const x = 2.95 * t + Math.sin(t * Math.PI) * 0.45; // slight curl
    const y = 0.15 + 1.87 * t + Math.sin(t * Math.PI) * 0.55; // arc
    const z = -11.3 * t;
    return [x, y, z];
  }
  // Drop inside net after hitting top corner
  const d = clamp01((f - 126) / 16);
  const y = 2.02 * (1 - d * d) + 0.15 * (d * d);
  const z = -11.3 - d * 0.7;
  return [2.95, Math.max(0.15, y), z];
}

export const SetBefore: React.FC<P> = ({f}) => {
  const [bx, by, bz] = ballPosition(f);
  const spin = f >= 96 ? (f - 96) * 0.45 : 0;
  const isGoal = f >= 126;

  // Confetti burst after goal
  const confetti = isGoal
    ? Array.from({length: 18}, (_, i) => {
        const dt = (f - 126) / 30;
        const ang = (i / 18) * Math.PI * 2;
        const r = 1.2 + dt * 2.2;
        const cx = Math.cos(ang) * r;
        const cy = Math.max(0.2, 2.2 + Math.sin(i * 1.7) * 0.8 - dt * 1.1);
        const cz = 0.6 + Math.sin(ang) * r * 0.6;
        const col = i % 3 === 0 ? '#75aadb' : i % 3 === 1 ? '#ffffff' : '#f5c542';
        return {cx, cy, cz, col, rot: dt * 4 + i};
      })
    : [];

  return (
    <group>
      {/* Lush striped stadium grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -4]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshToonMaterial color="#2e8b47" />
      </mesh>
      {[-14, -10, -6, -2, 2, 6, 10].map((z, idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, z]}>
          <planeGeometry args={[48, 2.0]} />
          <meshToonMaterial color="#359b50" />
        </mesh>
      ))}

      {/* Crisp white pitch markings: goal line, penalty box, penalty spot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -11.0]}>
        <planeGeometry args={[40, 0.14]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      {/* Penalty box lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 5.5]}>
        <planeGeometry args={[20.16, 0.14]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-10.08, 0.005, -2.75]}>
        <planeGeometry args={[0.14, 16.5]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[10.08, 0.005, -2.75]}>
        <planeGeometry args={[0.14, 16.5]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      {/* Penalty spot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}>
        <circleGeometry args={[0.16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* 3D Goal Frame at z = -11.0 (width 7.32m, height 2.44m) */}
      <group position={[0, 0, -11.0]}>
        {/* Left & Right posts */}
        <mesh position={[-3.66, 1.22, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 2.44, 12]} />
          <meshToonMaterial color="#ffffff" />
        </mesh>
        <mesh position={[3.66, 1.22, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 2.44, 12]} />
          <meshToonMaterial color="#ffffff" />
        </mesh>
        {/* Crossbar */}
        <mesh position={[0, 2.44, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 7.46, 12]} />
          <meshToonMaterial color="#ffffff" />
        </mesh>
        {/* Back supports & translucent net */}
        <mesh position={[0, 1.22, -1.8]}>
          <planeGeometry args={[7.32, 2.44]} />
          <meshBasicMaterial color="#e8f0f8" transparent opacity={0.32} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[-3.66, 1.22, -0.9]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[1.8, 2.44]} />
          <meshBasicMaterial color="#e8f0f8" transparent opacity={0.28} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[3.66, 1.22, -0.9]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[1.8, 2.44]} />
          <meshBasicMaterial color="#e8f0f8" transparent opacity={0.28} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 2.44, -0.9]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.32, 1.8]} />
          <meshBasicMaterial color="#e8f0f8" transparent opacity={0.28} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Stadium background stands + advertising board */}
      <mesh position={[0, 0.55, -16.2]}>
        <boxGeometry args={[36, 1.1, 0.3]} />
        <meshToonMaterial color="#1f4e79" />
      </mesh>
      <mesh position={[0, 4.2, -20.5]}>
        <boxGeometry args={[46, 7.5, 4.0]} />
        <meshToonMaterial color="#2c3545" />
      </mesh>
      {/* Stadium floodlight towers */}
      {[-15, 15].map((x, idx) => (
        <group key={idx} position={[x, 0, -21]}>
          <mesh position={[0, 7.5, 0]}>
            <cylinderGeometry args={[0.25, 0.35, 15, 8]} />
            <meshToonMaterial color="#556070" />
          </mesh>
          <mesh position={[0, 15.2, 0.4]}>
            <boxGeometry args={[3.2, 1.4, 0.5]} />
            <meshBasicMaterial color="#fffbe6" />
          </mesh>
        </group>
      ))}

      {/* 3D Soccer Ball */}
      <group position={[bx, by, bz]} rotation={[spin, spin * 0.6, 0]}>
        <mesh>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshToonMaterial color="#ffffff" />
        </mesh>
        {/* Classic dark pentagon accents */}
        <mesh position={[0, 0.13, 0.04]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshBasicMaterial color="#1d1d26" />
        </mesh>
        <mesh position={[0.11, -0.05, 0.07]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshBasicMaterial color="#1d1d26" />
        </mesh>
        <mesh position={[-0.11, -0.05, -0.07]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshBasicMaterial color="#1d1d26" />
        </mesh>
      </group>

      {/* Celebration confetti */}
      {confetti.map((c, idx) => (
        <mesh key={idx} position={[c.cx, c.cy, c.cz]} rotation={[c.rot, c.rot * 0.7, 0]}>
          <boxGeometry args={[0.14, 0.08, 0.02]} />
          <meshBasicMaterial color={c.col} />
        </mesh>
      ))}
    </group>
  );
};

export const SetAfter: React.FC<P> = () => null;
