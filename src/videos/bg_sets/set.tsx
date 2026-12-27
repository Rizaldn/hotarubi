// BG_SETS set: renders Set 2 (SpiritFestivalWorld) for frames 0..89 and Set 3 (ForestMeadowWorld) for frames 90..179
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useHotarubiMats, SpiritFestivalWorld, ForestMeadowWorld, type HotarubiMats} from '../../engine/kits/hotarubi';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useHotarubiMats();

type P = {d: HotarubiMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => {
  if (f < 90) return <SpiritFestivalWorld m={d} f={f} atmosphere="festival" />;
  const atm = f >= 150 ? 'night-gloomy' : f >= 120 ? 'golden' : 'day';
  return <ForestMeadowWorld m={d} f={f} atmosphere={atm} />;
};
export const SetAfter: React.FC<P> = () => null;
