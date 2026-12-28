// BG_CAMTEST set: renders Set 1 (SpiritForestWorld v3) with full living layer for the 5-second camera test
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useHotarubiMats, SpiritForestWorld, type HotarubiMats} from '../../engine/kits/hotarubi';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useHotarubiMats();

type P = {d: HotarubiMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => (
  <SpiritForestWorld m={d} f={f} atmosphere="golden" showFestival={true} />
);
export const SetAfter: React.FC<P> = () => null;
