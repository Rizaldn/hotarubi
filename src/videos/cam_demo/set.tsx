// CAM_DEMO set: forest (0-269), festival (270-539), meadow (540-809)
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useHotarubiMats, SpiritForestWorld, SpiritFestivalWorld, ForestMeadowWorld, type HotarubiMats} from '../../engine/kits/hotarubi';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useHotarubiMats();

type P = {d: HotarubiMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => {
  if (f < 270) return <SpiritForestWorld m={d} f={f} atmosphere={f < 150 ? 'golden' : 'night-gloomy'} />;
  if (f < 540) return <SpiritFestivalWorld m={d} f={f} atmosphere="festival" />;
  return <ForestMeadowWorld m={d} f={f} atmosphere={f < 690 ? 'day' : 'golden'} />;
};
export const SetAfter: React.FC<P> = () => null;
