// BG_STUDIO set: renders the Hotarubi Spirit Forest world kit with switchable atmospheres
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useHotarubiMats, SpiritForestWorld, type HotarubiMats, type HotarubiAtmosphere} from '../../engine/kits/hotarubi';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useHotarubiMats();

function atmosphereAt(f: number): {atm: HotarubiAtmosphere; showFestival: boolean} {
  if (f >= 150) return {atm: 'festival', showFestival: true};
  if (f >= 120) return {atm: 'night-gloomy', showFestival: false};
  if (f >= 90) return {atm: 'day', showFestival: false};
  return {atm: 'golden', showFestival: true};
}

type P = {d: HotarubiMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => {
  const {atm, showFestival} = atmosphereAt(f);
  return <SpiritForestWorld m={d} f={f} atmosphere={atm} showFestival={showFestival} />;
};
export const SetAfter: React.FC<P> = () => null;
