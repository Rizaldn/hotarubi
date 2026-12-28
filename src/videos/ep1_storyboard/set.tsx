// EP1_STORYBOARD set: selects the right Hotarubi set & atmosphere for each of the 15 frames
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useHotarubiMats, SpiritForestWorld, SpiritFestivalWorld, ForestMeadowWorld, type HotarubiMats} from '../../engine/kits/hotarubi';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useHotarubiMats();

type P = {d: HotarubiMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => {
  const s = Math.max(0, Math.min(14, Math.floor(f / 30)));
  if (s === 0) return <SpiritForestWorld m={d} f={f} atmosphere="golden" showFestival={false} />;
  if (s === 1) return <SpiritForestWorld m={d} f={f} atmosphere="day" showFestival={false} />;
  if (s === 2 || s === 3 || s === 5) return <ForestMeadowWorld m={d} f={f} atmosphere="day" />;
  if (s === 4) return <ForestMeadowWorld m={d} f={f} atmosphere="night-gloomy" />;
  if (s === 6 || s === 7 || s === 10 || s === 11) return <SpiritForestWorld m={d} f={f} atmosphere="golden" showFestival={false} />;
  if (s === 8 || s === 9) return <ForestMeadowWorld m={d} f={f} atmosphere="golden" />;
  return <SpiritFestivalWorld m={d} f={f} atmosphere="festival" />;
};
export const SetAfter: React.FC<P> = () => null;
