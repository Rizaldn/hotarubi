// EP1 set: binds public/ep1/voice.wav, switches cleanly between all 3 Hotarubi sets,
// and renders the 3D white cloth IK-locked between Gin's right hand and Hotaru's left hand in Scene 6 (t10_cloth).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useHotarubiMats, SpiritForestWorld, SpiritFestivalWorld, ForestMeadowWorld, type HotarubiMats} from '../../engine/kits/hotarubi';
import {wind} from '../../engine/kits/hotarubi/life';
import {clothKnotsAt, type Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'ep1/voice.wav', bed: null};
export const useSetData = () => useHotarubiMats();

/** 3D white cloth band locked to the exact IK wrist positions of Gin (right hand) and Hotaru (left hand) */
const TetherCloth: React.FC<{f: number}> = ({f}) => {
  const mat = useMemo(() => lookToon({color: '#f7f3e8'}), []);
  const t = f / 30;
  const {ginRight, hotaruLeft, z} = clothKnotsAt(t);
  const sway = wind(f, 0, z) * 0.025;

  const pGin = new THREE.Vector3(...ginRight);
  const pHotaru = new THREE.Vector3(...hotaruLeft);
  const pMid = pGin.clone().lerp(pHotaru, 0.5);
  pMid.y -= 0.09 + Math.abs(sway) * 0.25;
  pMid.z += 0.03 + sway;

  const curve = new THREE.QuadraticBezierCurve3(pGin, pMid, pHotaru);
  const tubeGeo = new THREE.TubeGeometry(curve, 18, 0.020, 8, false);

  return (
    <group>
      {/* Draped white cloth connecting both hands */}
      <mesh geometry={tubeGeo} material={mat} castShadow />
      {/* Knot wrap right on Gin's right hand + short fluttering tail */}
      <group position={[pGin.x, pGin.y, pGin.z]}>
        <mesh material={mat} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.032, 0.015, 8, 12]} /></mesh>
        <mesh position={[-0.01, -0.055, 0.015]} rotation={[0.15, 0, 0.18 + sway * 2]} material={mat}>
          <boxGeometry args={[0.032, 0.10, 0.010]} />
        </mesh>
      </group>
      {/* Knot wrap right on Hotaru's left hand + short fluttering tail */}
      <group position={[pHotaru.x, pHotaru.y, pHotaru.z]}>
        <mesh material={mat} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.030, 0.014, 8, 12]} /></mesh>
        <mesh position={[0.01, -0.055, 0.015]} rotation={[0.15, 0, -0.18 + sway * 2]} material={mat}>
          <boxGeometry args={[0.030, 0.095, 0.010]} />
        </mesh>
      </group>
    </group>
  );
};

type P = {d: HotarubiMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => {
  const t = f / 30;
  if (t < 14.3) return <SpiritForestWorld m={d} f={f} atmosphere="golden" showFestival={false} />;
  if (t < 26.5) return <SpiritForestWorld m={d} f={f} atmosphere="day" showFestival={false} />;
  if (t < 61.4) return <ForestMeadowWorld m={d} f={f} atmosphere="day" />;
  if (t < 78.8) return <ForestMeadowWorld m={d} f={f} atmosphere="night-gloomy" />;
  if (t < 102.0) return <ForestMeadowWorld m={d} f={f} atmosphere="day" />;
  if (t < 130.0) return <SpiritForestWorld m={d} f={f} atmosphere="golden" showFestival={false} />;
  if (t < 157.3) return <ForestMeadowWorld m={d} f={f} atmosphere="golden" />;
  if (t < 183.6) return <SpiritForestWorld m={d} f={f} atmosphere="golden" showFestival={false} />;
  return <SpiritFestivalWorld m={d} f={f} atmosphere="festival" />;
};
export const SetAfter: React.FC<P> = ({f}) => {
  const t = f / 30;
  if (t >= 157.3 && t < 183.6) return <TetherCloth f={f} />;
  return null;
};
