import React, {useLayoutEffect} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {Audio} from '@remotion/media';
import {TextureLoader, SRGBColorSpace} from 'three';
import {useLoader, useThree} from '@react-three/fiber';
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BRAND} from '../config/brand';
import '../brandFont';
import {COMMERCIAL_04_BEATS, COMMERCIAL_04_BEATS_TR, COMMERCIAL_04_DURATION_SECONDS, COMMERCIAL_04_TR_TIMING, type Commercial04Shot} from './timeline';
import {COMMERCIAL_04_COPY, type StoryLocale} from './locales';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const RED = BRAND.colors.red;
const INK = BRAND.colors.charcoal;
const CREAM = '#F2F0EB';
const DARK_WOOD = '#443731';

const beatsFor = (locale: StoryLocale) => locale === 'tr-TR' ? COMMERCIAL_04_BEATS_TR : COMMERCIAL_04_BEATS;
const endAt = (locale: StoryLocale) => locale === 'tr-TR' ? COMMERCIAL_04_TR_TIMING.end : 46.35;
const beatAt = (seconds: number, locale: StoryLocale) => {
  const beats = beatsFor(locale);
  return beats.find((beat) => seconds >= beat.from && seconds < beat.to) ?? beats.at(-1)!;
};

const shotPose = (shot: Commercial04Shot) => {
  if (shot === 'join') return {position: [-1.3, 0.38, 5.1] as [number, number, number], target: [-0.92, -0.17, -1.2] as [number, number, number]};
  if (shot === 'qr') return {position: [1.55, 0.2, 8.3] as [number, number, number], target: [1.55, 0.11, 1.58] as [number, number, number]};
  if (shot === 'friend') return {position: [-3.66, 0.95, 6.1] as [number, number, number], target: [-2.15, 0.72, 0.72] as [number, number, number]};
  if (shot === 'abu') return {position: [3.66, 0.95, 6.1] as [number, number, number], target: [2.15, 0.72, 0.72] as [number, number, number]};
  if (shot === 'phone' || shot === 'card') return {position: [1.55, 0.2, 8.3] as [number, number, number], target: [1.55, 0.11, 1.58] as [number, number, number]};
  if (shot === 'worker') return {position: [-3.8, 0.35, 9.5] as [number, number, number], target: [-3.0, 0.2, 0.6] as [number, number, number]};
  if (shot === 'worker-wide') return {position: [-1.15, 0.45, 20] as [number, number, number], target: [-1.15, 0.05, 0.5] as [number, number, number]};
  if (shot === 'wide-phone') return {position: [0, 0.45, 17] as [number, number, number], target: [0, 0.05, 0] as [number, number, number]};
  if (shot === 'end') return {position: [0, 0.1, 12.2] as [number, number, number], target: [0, 0.25, 0] as [number, number, number]};
  return {position: [0, 0.45, 15.4] as [number, number, number], target: [0, 0.05, 0] as [number, number, number]};
};

const cameraShotAt = (seconds: number, shot: Commercial04Shot, locale: StoryLocale): Commercial04Shot => {
  if (locale === 'tr-TR' && shot === 'worker') return 'worker-wide';
  if (locale === 'tr-TR' && ['join', 'qr', 'phone', 'card'].includes(shot)) return 'wide-phone';
  return (shot === 'join' || shot === 'qr' || shot === 'phone' || shot === 'card' ||
    (seconds >= 30.1 && seconds < 34.4) || (seconds >= 37.45 && seconds < 41.2)) ? 'wide' : shot;
};

const lookCamera = (frame: number, fps: number, locale: StoryLocale) => {
  const s = frame / fps;
  const beats = beatsFor(locale);
  const beatsList = [...beats];
  const activeIndex = beatsList.findIndex((beat) => beatAt(s, locale).id === beat.id);
  const activeBeat = beatsList[activeIndex] ?? beatsList[0];
  const workerPullback = locale === 'tr-TR'
    ? [COMMERCIAL_04_TR_TIMING.personalQr[0] - 0.2, COMMERCIAL_04_TR_TIMING.personalQr[1]] as [number, number]
    : [36.35, 36.95];
  const pullBackFromWorker = locale === 'tr-TR'
    ? (activeBeat.shot === 'worker' || activeBeat.shot === 'qr') && s >= workerPullback[0] && s < workerPullback[1]
    : activeBeat.shot === 'worker' && s >= workerPullback[0] && s < workerPullback[1];
  const activeShot = pullBackFromWorker ? (locale === 'tr-TR' ? 'wide-phone' : 'wide') : cameraShotAt(s, activeBeat.shot, locale);
  const previousBeat = beatsList[Math.max(0, activeIndex - 1)] ?? activeBeat;
  const previousShot = previousBeat.shot === 'worker' && s >= workerPullback[0]
    ? 'wide'
    : cameraShotAt(previousBeat.to - 0.01, previousBeat.shot, locale);
  const from = pullBackFromWorker ? shotPose(locale === 'tr-TR' ? 'worker-wide' : 'worker') : shotPose(previousShot);
  const to = shotPose(activeShot);
  const rawProgress = pullBackFromWorker
    ? interpolate(s, workerPullback, [0, 1], clamp)
    : interpolate(s, [activeBeat.from, activeBeat.from + 0.42], [0, 1], clamp);
  const progress = pullBackFromWorker ? 1 - Math.pow(1 - rawProgress, 4) : rawProgress * rawProgress * (3 - 2 * rawProgress);
  const mix = (a: number, b: number) => a + (b - a) * progress;
  let position: [number, number, number] = [
    mix(from.position[0], to.position[0]),
    mix(from.position[1], to.position[1]),
    mix(from.position[2], to.position[2]),
  ];
  const target: [number, number, number] = [
    mix(from.target[0], to.target[0]),
    mix(from.target[1], to.target[1]),
    mix(from.target[2], to.target[2]),
  ];
  const microPush = Math.sin(s * 0.75) * 0.08;
  position = [position[0], position[1], position[2] - microPush];
  return {position, target};
};

const CameraDirector: React.FC<{frame: number; fps: number; locale: StoryLocale}> = ({frame, fps, locale}) => {
  const {camera} = useThree();
  const {position, target} = lookCamera(frame, fps, locale);
  useLayoutEffect(() => {
    camera.position.set(...position);
    camera.lookAt(...target);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
  }, [camera, frame, position, target]);
  return null;
};

const RoundedBlock: React.FC<{
  position: [number, number, number]; size: [number, number, number]; color: string;
  roughness?: number; rotation?: [number, number, number];
}> = ({position, size, color, roughness = 0.72, rotation = [0, 0, 0]}) => (
  <mesh position={position} rotation={rotation} castShadow receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={roughness} />
  </mesh>
);

const CafeSign: React.FC<{locale: StoryLocale}> = ({locale}) => {
  const suffix = locale === 'ar-IQ' ? 'ar' : locale === 'tr-TR' ? 'tr' : 'en';
  const tex = useLoader(TextureLoader, staticFile(`commercial-04/sign-${suffix}.png`));
  tex.colorSpace = SRGBColorSpace;
  return <mesh position={[0, 2.42, -2.14]}>
    <planeGeometry args={[3.75, 0.72]} />
    <meshBasicMaterial map={tex} transparent toneMapped={false} />
  </mesh>;
};

const CafeSet: React.FC<{locale: StoryLocale; frame: number; seconds: number}> = ({locale, frame, seconds}) => {
  const lightsPulse = 0.9 + Math.sin(frame / 18) * 0.08;
  const steam = (seconds > 2 && seconds < 63) ? Math.sin(frame / 7) * 0.025 : 0;
  return <group>
    <color attach="background" args={['#D4D0C8']} />
    <ambientLight intensity={0.8} />
    <directionalLight position={[-4, 8, 8]} intensity={2.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <pointLight position={[0, 3.4, -1.4]} intensity={lightsPulse * 22} distance={9} color="#FFCF91" />
    <pointLight position={[-3.7, 1.4, 2.6]} intensity={12} distance={7} color="#FFF4DA" />
    <pointLight position={[4.2, 2.1, 1.2]} intensity={7} distance={6} color="#E99C6E" />
    <RoundedBlock position={[0, -3.15, -1.35]} size={[13.5, 0.28, 12]} color="#B7B2A9" />
    <RoundedBlock position={[0, 0.15, -3.15]} size={[10.4, 7.2, 0.25]} color="#E9E5DD" />
    <RoundedBlock position={[-3.6, 0.95, -2.93]} size={[2.9, 3.4, 0.09]} color="#74685E" />
    <RoundedBlock position={[-3.6, 0.95, -2.85]} size={[2.65, 3.14, 0.08]} color="#C8D6D0" roughness={0.18} />
    <RoundedBlock position={[-3.6, 0.95, -2.77]} size={[0.075, 3.2, 0.06]} color="#3B3632" />
    <RoundedBlock position={[-3.6, 0.95, -2.73]} size={[2.7, 0.075, 0.06]} color="#3B3632" />
    <RoundedBlock position={[3.55, 0.92, -2.95]} size={[2.7, 3.35, 0.1]} color="#74685E" />
    <RoundedBlock position={[3.55, 0.92, -2.86]} size={[2.48, 3.14, 0.07]} color="#C7D5CF" roughness={0.18} />
    <RoundedBlock position={[3.55, 0.92, -2.76]} size={[0.075, 3.2, 0.06]} color="#3B3632" />
    <RoundedBlock position={[3.55, 0.92, -2.72]} size={[2.5, 0.075, 0.06]} color="#3B3632" />
    <RoundedBlock position={[0, -1.25, -2.82]} size={[3.35, 2.9, 0.22]} color="#B5A89A" />
    <RoundedBlock position={[0, -0.48, -2.66]} size={[3.45, 0.18, 0.27]} color={DARK_WOOD} />
    <RoundedBlock position={[0, -0.34, -2.48]} size={[0.83, 0.75, 0.18]} color={INK} />
    <RoundedBlock position={[-0.17, 0.1, -2.36]} size={[0.43, 0.14, 0.12]} color="#8E8A84" />
    <RoundedBlock position={[0.22, 0.08, -2.38]} size={[0.12, 0.17, 0.14]} color="#C4BEB2" />
    <RoundedBlock position={[0, 0.24, -2.31]} size={[0.74, 0.09, 0.34]} color="#222120" />
    <CafeSign locale={locale} />
    <group position={[0, 2.02, -2.42]}>
      <RoundedBlock position={[0, 0, 0]} size={[5.25, 0.28, 0.62]} color={INK} />
      {Array.from({length: 9}, (_, i) => <RoundedBlock key={i} position={[-2.28 + i * 0.57, -0.22, 0.06]} size={[0.57, 0.27, 0.04]} color={i % 2 ? '#DAD9D4' : RED} />)}
    </group>
    <RoundedBlock position={[-4.25, -0.35, -1.7]} size={[0.8, 0.06, 0.65]} color={DARK_WOOD} />
    <RoundedBlock position={[4.25, -0.35, -1.7]} size={[0.8, 0.06, 0.65]} color={DARK_WOOD} />
    <mesh position={[-4.25, -0.72, -1.7]}><cylinderGeometry args={[0.05, 0.07, 0.7, 16]} /><meshStandardMaterial color={INK} /></mesh>
    <mesh position={[4.25, -0.72, -1.7]}><cylinderGeometry args={[0.05, 0.07, 0.7, 16]} /><meshStandardMaterial color={INK} /></mesh>
    <CafeChair x={-2.15} />
    <CafeChair x={2.15} />
    <mesh position={[0, -1.19, 1.08]} receiveShadow>
      <cylinderGeometry args={[1.68, 1.68, 0.14, 48]} /><meshStandardMaterial color="#765849" roughness={0.4} />
    </mesh>
    <mesh position={[0, -1.89, 1.08]}><cylinderGeometry args={[0.16, 0.24, 1.25, 20]} /><meshStandardMaterial color={DARK_WOOD} /></mesh>
    <mesh position={[0, -2.5, 1.08]}><cylinderGeometry args={[0.72, 0.75, 0.12, 32]} /><meshStandardMaterial color={DARK_WOOD} /></mesh>
    <Cup position={[-0.52, -0.99, 0.96]} steam={steam} accent={RED} />
    <Cup position={[0.96, -0.98, 1.04]} steam={steam * 0.9} accent={INK} />
  </group>;
};

const CafeChair: React.FC<{x: number}> = ({x}) => <group position={[x, -1.46, 0.2]}>
  <RoundedBlock position={[0, 0, 0.16]} size={[1.16, 0.14, 0.78]} color="#70594B" />
  <RoundedBlock position={[0, 0.98, -0.34]} size={[1.28, 1.76, 0.14]} color="#70594B" />
  {[-1, 1].flatMap((side) => [-1, 1].map((front) => (
    <RoundedBlock key={`${side}-${front}`} position={[side * 0.45, -0.76, 0.16 + front * 0.27]} size={[0.09, 1.42, 0.09]} color="#493A32" />
  )))}
</group>;

const Cup: React.FC<{position: [number, number, number]; steam: number; accent: string}> = ({position, steam, accent}) => <group position={position}>
  <mesh castShadow><cylinderGeometry args={[0.24, 0.2, 0.34, 28]} /><meshStandardMaterial color="#F8F7F3" roughness={0.26} /></mesh>
  <mesh position={[0, 0.18, 0]}><torusGeometry args={[0.23, 0.035, 10, 28]} /><meshStandardMaterial color="#FFFFFF" roughness={0.2} /></mesh>
  <mesh position={[0.24, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.105, 0.035, 10, 18]} /><meshStandardMaterial color="#F8F7F3" roughness={0.3} /></mesh>
  <mesh position={[0, 0.194, 0]}><cylinderGeometry args={[0.204, 0.204, 0.012, 28]} /><meshStandardMaterial color="#4B3025" roughness={0.18} /></mesh>
  <mesh position={[0, -0.02, 0.205]}><sphereGeometry args={[0.058, 18, 12]} /><meshStandardMaterial color={accent} roughness={0.5} /></mesh>
  {[0, 1, 2].map((i) => <mesh key={i} position={[-0.09 + i * 0.09 + steam * (i + 1), 0.42 + i * 0.075, 0]} scale={[0.018, 0.12 + (i % 2) * 0.04, 0.015]} rotation={[0, 0, Math.sin(i * 2 + steam * 15) * 0.2]}>
    <sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.26} />
  </mesh>)}
</group>;

type CharacterKind = 'friend' | 'abu' | 'worker';

const Character: React.FC<{
  kind: CharacterKind; frame: number; speaking: boolean; visible: number; glance: number; xOffset?: number;
}> = ({kind, frame, speaking, visible, glance, xOffset = 0}) => {
  const bob = speaking ? Math.sin(frame / 31 + (kind === 'abu' ? 0.7 : 0)) * 0.012 : 0;
  const mouth = speaking ? (0.012 + Math.abs(Math.sin(frame * 0.2)) * 0.072) : 0.002;
  const blinkFrame = frame % 239;
  const blink = blinkFrame < 4 ? 0.14 + Math.abs(Math.sin((blinkFrame / 4) * Math.PI)) * 0.86 : 1;
  const isAbu = kind === 'abu';
  const isWorker = kind === 'worker';
  const shirt = isAbu ? '#292826' : isWorker ? '#56534D' : '#A54139';
  const skin = isWorker ? '#B77755' : kind === 'friend' ? '#BB805C' : '#A86F50';
  // Keep the worker's final mark clear of the seated friend's silhouette.
  const x = isWorker ? -4.35 + Math.max(0, Math.min(1, visible)) * 0.55 + xOffset : kind === 'friend' ? -2.15 : 2.15;
  const y = isWorker ? -0.78 : -0.64;
  const scale = isWorker ? 0.78 : 1;
  const shirtLines = kind === 'friend' ? Array.from({length: 5}, (_, i) => i) : [];
  return <group position={[x, y + bob + (1 - visible) * -0.3, 0.72]} scale={[scale * visible, scale * visible, scale * visible]}>
    {/* Customers sit with their knees forward; the worker stays standing. */}
    <mesh position={[0, 0.08, 0]} castShadow><capsuleGeometry args={[0.48, 0.72, 8, 18]} /><meshStandardMaterial color={shirt} roughness={0.72} /></mesh>
    {kind === 'friend' && <group position={[0, 0.1, 0.43]}>{shirtLines.map((i) => <React.Fragment key={i}>
      <RoundedBlock position={[-0.33 + i * 0.16, 0, 0]} size={[0.026, 0.74, 0.018]} color="#321F1D" />
      <RoundedBlock position={[0, -0.28 + i * 0.14, 0.01]} size={[0.83, 0.026, 0.018]} color="#321F1D" />
    </React.Fragment>)}<RoundedBlock position={[0, 0.07, 0.03]} size={[0.02, 0.54, 0.024]} color="#F0E2D0" /></group>}
    {isAbu && <mesh position={[0, 0.05, 0.47]}><sphereGeometry args={[0.055, 16, 12]} /><meshStandardMaterial color={RED} /></mesh>}
    {isWorker ? <>
      <RoundedBlock position={[-0.3, -0.81, 0.12]} size={[0.25, 0.52, 0.24]} color={INK} rotation={[0, 0, -0.22]} />
      <RoundedBlock position={[0.31, -0.81, 0.12]} size={[0.25, 0.52, 0.24]} color={INK} rotation={[0, 0, 0.24]} />
      <RoundedBlock position={[-0.31, -1.07, 0.28]} size={[0.4, 0.16, 0.35]} color={INK} rotation={[0, 0, -0.05]} />
      <RoundedBlock position={[0.34, -1.07, 0.28]} size={[0.4, 0.16, 0.35]} color={INK} rotation={[0, 0, 0.05]} />
    </> : <>
      <mesh position={[-0.24, -0.59, 0.3]} rotation={[Math.PI / 2, 0, -0.08]} castShadow><capsuleGeometry args={[0.14, 0.43, 8, 14]} /><meshStandardMaterial color={kind === 'friend' ? '#51473F' : INK} roughness={0.72} /></mesh>
      <mesh position={[0.24, -0.59, 0.3]} rotation={[Math.PI / 2, 0, 0.08]} castShadow><capsuleGeometry args={[0.14, 0.43, 8, 14]} /><meshStandardMaterial color={kind === 'friend' ? '#51473F' : INK} roughness={0.72} /></mesh>
      <RoundedBlock position={[-0.24, -0.84, 0.57]} size={[0.21, 0.38, 0.22]} color={kind === 'friend' ? '#51473F' : INK} />
      <RoundedBlock position={[0.24, -0.84, 0.57]} size={[0.21, 0.38, 0.22]} color={kind === 'friend' ? '#51473F' : INK} />
      <RoundedBlock position={[-0.25, -1.06, 0.69]} size={[0.4, 0.15, 0.34]} color={INK} rotation={[0, 0, -0.03]} />
      <RoundedBlock position={[0.25, -1.06, 0.69]} size={[0.4, 0.15, 0.34]} color={INK} rotation={[0, 0, 0.03]} />
    </>}
    {/* Neck and oversized head */}
    <mesh position={[0, 0.65, 0]} castShadow><cylinderGeometry args={[0.18, 0.22, 0.36, 20]} /><meshStandardMaterial color={skin} roughness={0.7} /></mesh>
    <group position={[0, 1.37, 0]} rotation={[0, speaking ? Math.sin(frame / 94 + glance) * 0.055 : 0, speaking ? Math.sin(frame / 128) * 0.012 : 0]}>
      <mesh castShadow><sphereGeometry args={[0.78, 40, 32]} /><meshStandardMaterial color={skin} roughness={0.48} metalness={0.015} /></mesh>
      <mesh position={[0, 0.57, -0.02]} scale={[0.83, 0.42, 0.92]} castShadow><sphereGeometry args={[0.77, 32, 22]} /><meshStandardMaterial color={isAbu ? '#211F1E' : isWorker ? '#332822' : '#36251F'} roughness={0.75} /></mesh>
      <mesh position={[-0.75, -0.04, -0.01]} scale={[0.16, 0.24, 0.18]}><sphereGeometry args={[1, 18, 14]} /><meshStandardMaterial color={skin} /></mesh>
      <mesh position={[0.75, -0.04, -0.01]} scale={[0.16, 0.24, 0.18]}><sphereGeometry args={[1, 18, 14]} /><meshStandardMaterial color={skin} /></mesh>
      {isAbu ? <Sunglasses /> : <>
        {[-0.29, 0.29].map((ex) => <group key={ex} position={[ex, 0.05, 0.692]} scale={[1, blink, 1]}>
          <mesh scale={[0.17, 0.125, 0.07]}><sphereGeometry args={[1, 24, 18]} /><meshStandardMaterial color="#FFFDF8" roughness={0.24} /></mesh>
          <mesh position={[glance * 0.026, -0.012, 0.064]} scale={[0.064, 0.073, 0.03]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color="#30241F" roughness={0.28} /></mesh>
          <mesh position={[glance * 0.026 - 0.021, 0.02, 0.089]} scale={[0.017, 0.019, 0.009]}><sphereGeometry args={[1, 12, 10]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
        </group>)}
        <RoundedBlock position={[-0.29, 0.28, 0.69]} size={[0.24, 0.055, 0.06]} color="#372923" rotation={[0, 0, speaking ? 0.08 : -0.08]} />
        <RoundedBlock position={[0.29, 0.28, 0.69]} size={[0.24, 0.055, 0.06]} color="#372923" rotation={[0, 0, speaking ? -0.08 : 0.08]} />
      </>}
      <mesh position={[0, -0.16, 0.72]} scale={[0.12, 0.08, 0.1]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color="#A6684C" roughness={0.45} /></mesh>
      {kind === 'friend' && <Moustache />}
      <mesh position={[0, -0.39, 0.69]} scale={[0.22, mouth, 0.075]}><sphereGeometry args={[1, 24, 14]} /><meshStandardMaterial color="#38211C" roughness={0.35} /></mesh>
      <mesh position={[0, -0.49, 0.69]} scale={[0.1, 0.018, 0.02]}><sphereGeometry args={[1, 16, 10]} /><meshBasicMaterial color="#7C352D" /></mesh>
    </group>
    {/* Arms pivot into visible gestures */}
    <Arm side={-1} kind={kind} frame={frame} speaking={speaking} />
    <Arm side={1} kind={kind} frame={frame} speaking={speaking} />
    {isWorker && <RoundedBlock position={[0, -0.05, 0.45]} size={[0.59, 0.47, 0.055]} color="#322E2A" />}
  </group>;
};

const Sunglasses: React.FC = () => <group position={[0, 0.08, 0.72]}>
  {[-0.29, 0.29].map((x) => <mesh key={x} position={[x, 0, 0]} scale={[0.235, 0.165, 0.07]}><sphereGeometry args={[1, 28, 20]} /><meshStandardMaterial color="#101111" roughness={0.2} metalness={0.18} /></mesh>)}
  <RoundedBlock position={[0, 0.025, 0.01]} size={[0.22, 0.035, 0.045]} color="#171817" />
  {[-0.34, 0.34].map((x) => <mesh key={`glint${x}`} position={[x, 0.06, 0.08]} scale={[0.05, 0.012, 0.008]} rotation={[0, 0, -0.4]}><sphereGeometry args={[1, 12, 8]} /><meshBasicMaterial color="#89918E" /></mesh>)}
</group>;

const Moustache: React.FC = () => <group position={[0, -0.29, 0.72]} rotation={[0, 0, 0.02]}>
  {[-1, 1].map((side) => <mesh key={side} position={[side * 0.105, 0, 0]} rotation={[0, 0, side * -0.18]} scale={[0.17, 0.075, 0.07]}><sphereGeometry args={[1, 20, 14]} /><meshStandardMaterial color="#34251F" roughness={0.8} /></mesh>)}
</group>;

const Arm: React.FC<{side: number; kind: CharacterKind; frame: number; speaking: boolean}> = ({side, kind, frame, speaking}) => {
  const activeHand = speaking && side === (kind === 'friend' ? 1 : -1);
  const gesture = activeHand ? Math.sin(frame / 38 + side * 1.4) * 0.075 : 0;
  const handY = activeHand ? 0.04 + Math.abs(Math.sin(frame / 42)) * 0.16 : -0.27;
  return <group position={[side * 0.43, 0.39, 0.12]} rotation={[0, 0, side * (0.08 + gesture)]}>
    <mesh position={[side * 0.18, -0.2, 0.13]} rotation={[0, 0, side * -0.25]} castShadow><capsuleGeometry args={[0.14, 0.48, 8, 14]} /><meshStandardMaterial color={kind === 'friend' ? '#A54139' : kind === 'abu' ? '#292826' : '#56534D'} roughness={0.7} /></mesh>
    <mesh position={[side * 0.28, handY, 0.28]} castShadow><sphereGeometry args={[0.16, 20, 16]} /><meshStandardMaterial color={kind === 'friend' ? '#BB805C' : kind === 'abu' ? '#A86F50' : '#B77755'} roughness={0.5} /></mesh>
  </group>;
};

const OfficialCat: React.FC<{frame: number; locale: StoryLocale}> = ({frame, locale}) => {
  const texture = useLoader(TextureLoader, staticFile(BRAND.mascot));
  texture.colorSpace = SRGBColorSpace;
  const seconds = frame / 60;
  const rewardOpen = locale === 'tr-TR' ? seconds >= COMMERCIAL_04_TR_TIMING.rewardProgress[1] && seconds < COMMERCIAL_04_TR_TIMING.reward[1] : seconds > 39.1 && seconds < 41.2;
  return <group position={[2.4, -0.35, -2.15]} scale={[0.6, 0.6, 0.6]} rotation={[0, 0.13, Math.sin(frame / 180) * 0.008]}>
    <mesh position={[0, 0.48, 0]} scale={[0.78, 0.94, 1]}>
      <planeGeometry args={[1.05, 1.2]} />
      <meshBasicMaterial map={texture} transparent alphaTest={0.02} toneMapped={false} />
    </mesh>
    <mesh position={[0, -0.18, -0.03]}><sphereGeometry args={[0.32, 24, 18]} /><meshStandardMaterial color={INK} roughness={0.26} /></mesh>
    {rewardOpen && <pointLight position={[0.3, 0.95, 0.4]} intensity={0.5} distance={1.4} color={RED} />}
  </group>;
};

const CoffeeCupIcon: React.FC<{size: number; color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M11 23h34v20c0 9-7 15-16 15s-18-6-18-15V23Z" stroke={color} strokeWidth="5" strokeLinejoin="round" />
    <path d="M45 27h5c11 0 10 15 0 15h-5M8 59h43M20 17c-6-7 5-9 0-16m14 16c-6-7 5-9 0-16" stroke={color} strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const GiftIcon: React.FC<{size: number; color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M10 27h44v31H10zM7 19h50v12H7zM32 20v38" stroke={color} strokeWidth="5" strokeLinejoin="round" />
    <path d="M31 18c-3-15-21-17-21-5 0 10 13 8 21 7Zm2 0c3-15 21-17 21-5 0 10-13 8-21 7Z" stroke={color} strokeWidth="5" strokeLinejoin="round" />
  </svg>
);

const SteamReveal: React.FC<{frame: number; start: number}> = ({frame, start}) => {
  const p = interpolate(frame, [start * 60, (start + 2.95) * 60], [0, 1], clamp);
  return <group position={[0, 0.1, 2.2]}>
    {[0, 1, 2].map((i) => <mesh key={i} position={[-0.35 + i * 0.35, 0.25 + p * 1.1 + i * 0.07, 0]} rotation={[0, 0, Math.sin(frame / 26 + i) * 0.16]} scale={[0.026, 0.55 + 0.14 * Math.sin(frame / 15 + i), 0.025]}>
      <sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color="#EEEAE3" transparent opacity={0.62 * p} />
    </mesh>)}
  </group>;
};

const SPEECH_WINDOWS: Record<'friend' | 'abu' | 'worker', [number, number][]> = {
  friend: [[0, 5.15], [10.4, 14.08], [23.4, 26.12], [41.2, 44]],
  abu: [[5.2, 10.08], [14.7, 23.31], [26.7, 34.33], [37.45, 40.97], [44.25, 46.09]],
  worker: [[34.4, 36.72]],
};

const TR_SPEECH_WINDOWS: Record<'friend' | 'abu' | 'worker', [number, number][]> = {
  friend: [[0, 4.04], [10.66, 13.63], [24.66, 27.26], [42.9, 45.361]],
  abu: [[4.24, 10.46], [13.83, 24.46], [27.46, 37.63], [40.7, 42.7], [45.56, 46.86]],
  worker: [[37.83, 40.24]],
};

const isSpeakingAt = (seconds: number, kind: 'friend' | 'abu' | 'worker', locale: StoryLocale) =>
  (locale === 'tr-TR' ? TR_SPEECH_WINDOWS : SPEECH_WINDOWS)[kind].some(([from, to]) => seconds >= from && seconds < to);

const World: React.FC<{locale: StoryLocale; frame: number; fps: number; width: number; height: number}> = ({locale, frame, fps, width, height}) => {
  const seconds = frame / fps;
  const phoneWindows: readonly (readonly [number, number])[] = [
    COMMERCIAL_04_TR_TIMING.phoneCard,
    [COMMERCIAL_04_TR_TIMING.joinQr[0], COMMERCIAL_04_TR_TIMING.joinForm[1]],
    COMMERCIAL_04_TR_TIMING.remainingStamp,
    COMMERCIAL_04_TR_TIMING.personalQr,
    COMMERCIAL_04_TR_TIMING.reward,
  ];
  const phoneStage = locale === 'tr-TR' ? Math.max(0, ...phoneWindows.map(([start, end]) => {
    const enter = interpolate(frame, [(start - 0.18) * fps, (start + 0.25) * fps], [0, 1], clamp);
    const exit = interpolate(frame, [(end - 0.25) * fps, (end + 0.18) * fps], [1, 0], clamp);
    return Math.min(enter, exit);
  })) : 0;
  const friendSpeaking = isSpeakingAt(seconds, 'friend', locale);
  const abuSpeaking = isSpeakingAt(seconds, 'abu', locale);
  const workerWindow = locale === 'tr-TR' ? COMMERCIAL_04_TR_TIMING.worker : [34.4, 36.95];
  const workerEnter = interpolate(frame, [workerWindow[0] * fps, (workerWindow[0] + 0.62) * fps], [0, 1], clamp);
  const workerExit = interpolate(frame, [workerWindow[1] * fps, (workerWindow[1] + (locale === 'tr-TR' ? 0.45 : 0.5)) * fps], [1, 0], clamp);
  const workerProgress = Math.min(workerEnter, workerExit);
  const end = seconds >= endAt(locale);
  return <ThreeCanvas width={width} height={height} camera={{position: [0, 0.45, 13.7], fov: 46}} style={{position: 'absolute', inset: 0}} shadows>
    <CameraDirector frame={frame} fps={fps} locale={locale} />
    <CafeSet locale={locale} frame={frame} seconds={seconds} />
    <Character kind="friend" frame={frame} speaking={friendSpeaking} visible={1} glance={friendSpeaking ? 0.18 : -0.26} xOffset={-1.2 * phoneStage} />
    <Character kind="abu" frame={frame} speaking={abuSpeaking} visible={1} glance={abuSpeaking ? -0.16 : 0.2} />
    <Character kind="worker" frame={frame} speaking={isSpeakingAt(seconds, 'worker', locale)} visible={workerProgress} glance={-0.2} xOffset={locale === 'tr-TR' ? -0.5 : 0} />
    {seconds < endAt(locale) && <OfficialCat frame={frame} locale={locale} />}
    {end && <SteamReveal frame={frame} start={endAt(locale) + 0.1} />}
  </ThreeCanvas>;
};

const Caption: React.FC<{text: string; locale: StoryLocale}> = ({text, locale}) => (
  <div style={{position: 'absolute', left: '50%', bottom: 316, transform: 'translateX(-50%)', maxWidth: 860, width: 'max-content', padding: '20px 32px 23px', borderRadius: 24, background: 'rgba(19,19,19,.96)', color: '#FFF', borderRight: `7px solid ${RED}`, boxShadow: '0 14px 40px rgba(0,0,0,.22)', fontFamily: BRAND.fontFamily, fontSize: 43, fontWeight: 750, lineHeight: 1.45, textAlign: 'center', direction: locale === 'ar-IQ' ? 'rtl' : 'ltr', opacity: 1}}>{text}</div>
);

const PhoneFrame: React.FC<{children: React.ReactNode; frame: number; fps: number; from: number; to: number; zIndex?: number; fadeSeconds?: number}> = ({children, frame, fps, from, to, zIndex = 3, fadeSeconds = 0.24}) => {
  const entrance = spring({frame: frame - from * fps, fps, config: {damping: 18, stiffness: 100}});
  const opacity = interpolate(frame, [from * fps, (from + fadeSeconds) * fps, (to - fadeSeconds) * fps, to * fps], [0, 1, 1, 0], clamp);
  return <div style={{position: 'absolute', top: 370, left: '50%', width: 320, height: 650, boxSizing: 'border-box', padding: 9, borderRadius: 44, background: INK, boxShadow: '0 26px 60px rgba(0,0,0,.3)', transform: `translateX(-50%) scale(${0.96 + entrance * 0.04})`, opacity, zIndex}}>
    {children}
  </div>;
};

const CardOverlay: React.FC<{locale: StoryLocale; frame: number; fps: number}> = ({locale, frame, fps}) => {
  const sec = frame / fps;
  const tr = locale === 'tr-TR';
  const openingWindow = tr ? COMMERCIAL_04_TR_TIMING.phoneCard : [14.7, 23.4];
  const stampWindow = tr ? COMMERCIAL_04_TR_TIMING.remainingStamp : [32.5, 34.4];
  const qrWindow = tr ? COMMERCIAL_04_TR_TIMING.personalQr : [36.95, 37.45];
  const rewardWindow = tr ? COMMERCIAL_04_TR_TIMING.reward : [37.45, 41.2];
  const opening = sec >= openingWindow[0] && sec < openingWindow[1];
  const oneStamp = sec >= stampWindow[0] && sec < stampWindow[1];
  const personalQr = sec >= qrWindow[0] && sec < qrWindow[1];
  const reward = sec >= rewardWindow[0] && sec < rewardWindow[1];
  if (!(opening || oneStamp || personalQr || reward)) return null;
  const from = opening ? openingWindow[0] : oneStamp ? stampWindow[0] : personalQr ? qrWindow[0] : rewardWindow[0];
  const to = opening ? openingWindow[1] : oneStamp ? stampWindow[1] : personalQr ? qrWindow[1] : rewardWindow[1];
  const suffix = locale === 'ar-IQ' ? 'ar' : locale === 'tr-TR' ? 'tr' : 'en';
  if (personalQr) {
    const scan = interpolate(frame, [36.95 * fps, 37.45 * fps], [0, 1], clamp);
    return <PhoneFrame frame={frame} fps={fps} from={from} to={to} fadeSeconds={0.04}>
      <div style={{height: '100%', boxSizing: 'border-box', padding: '24px 14px 20px', borderRadius: 36, background: '#FCFBF8', color: INK, fontFamily: BRAND.fontFamily, textAlign: 'center', position: 'relative'}}>
        <div style={{width: 82, height: 8, borderRadius: 10, background: INK, margin: '0 auto 20px'}} />
        <Img src={staticFile(BRAND.logoDark)} style={{width: 96, height: 30, objectFit: 'contain', margin: '0 auto 12px'}} />
        <Img src={staticFile(`commercial-04/personal-${suffix}.svg`)} style={{width: '100%', height: 166, objectFit: 'contain'}} />
        <div style={{position: 'absolute', left: 17, right: 17, top: 213 + scan * 88, height: 3, background: 'rgba(230,61,58,.86)', boxShadow: '0 0 8px rgba(230,61,58,.38)'}} />
        <div style={{marginTop: 12, color: '#77736D', fontSize: 13, fontWeight: 700}}>{locale === 'ar-IQ' ? 'رمز تجريبي غير قابل للمسح' : locale === 'tr-TR' ? 'Taranamayan demo kodu' : 'Non-scannable demo code'}</div>
      </div>
    </PhoneFrame>;
  }
  const copy = COMMERCIAL_04_COPY[locale];
  const completeAt = tr ? COMMERCIAL_04_TR_TIMING.rewardProgress[1] : 39.05;
  const progressWindow = tr ? COMMERCIAL_04_TR_TIMING.rewardProgress : [38.05, 39.05];
  const complete = sec >= completeAt;
  const progress = interpolate(frame, [progressWindow[0] * fps, progressWindow[1] * fps], [0, 1], clamp);
  return <PhoneFrame frame={frame} fps={fps} from={from} to={to}>
    <div style={{height: '100%', boxSizing: 'border-box', padding: '22px 15px 16px', borderRadius: 36, background: '#F6F4EF', color: INK, fontFamily: BRAND.fontFamily, textAlign: 'center'}}>
      <div style={{width: 82, height: 8, borderRadius: 10, background: '#191919', margin: '0 auto 16px'}} />
      <Img src={staticFile(BRAND.logoDark)} style={{width: 98, height: 30, objectFit: 'contain', margin: '0 auto 10px'}} />
      <div style={{position: 'relative', overflow: 'hidden', height: 82, borderRadius: 16, background: INK}}>
        <Img src={staticFile('commercial-04/real-card-header-ar.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        <div style={{position: 'absolute', inset: '0 0 0 auto', width: 122, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-end', boxSizing: 'border-box', padding: '5px 9px', borderRadius: '0 16px 16px 0', background: 'linear-gradient(90deg,rgba(36,36,35,.45),#292827 24%)', color: '#F8F7F3', fontSize: 12, fontWeight: 700, textAlign: 'right'}}><span>{copy.cafeName}</span><span style={{fontSize: 10, color: '#DAD9D4', marginTop: 3}}>{copy.cardTitle}</span></div>
      </div>
      <div style={{fontSize: 14, color: '#6C6964', marginTop: 10}}>{copy.cafeName}</div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 7, marginTop: 23, direction: locale === 'ar-IQ' ? 'rtl' : 'ltr'}}>
        {[0, 1, 2, 3, 4].map((i) => {
          const filled = i < 4 || (i === 4 && complete);
          const reward = i === 4;
          return <div key={i} style={{width: 42, height: 42, borderRadius: 50, flex: '0 0 42px', display: 'grid', placeItems: 'center', color: filled ? INK : '#DAD9D4', background: filled ? RED : 'transparent', border: filled ? '0' : '1.5px dashed #8B8984', transform: `scale(${reward && progress > 0 ? 0.82 + progress * 0.18 : 1})`, boxShadow: reward && progress > 0.7 ? `0 0 18px ${RED}75` : 'none'}}>{filled && reward ? <GiftIcon size={21} color={INK} /> : filled ? <CoffeeCupIcon size={21} color={INK} /> : reward ? <GiftIcon size={19} color="#AAA7A0" /> : <CoffeeCupIcon size={19} color="#AAA7A0" />}</div>;
        })}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 13, fontSize: 17, fontWeight: 800}}><span style={{direction: 'ltr'}}>{complete ? '5 / 5' : copy.progress}</span><span style={{fontSize: 13, color: complete ? '#A93230' : '#625F5A'}}>{complete ? copy.rewardReady : locale === 'ar-IQ' ? 'باقي ختم واحد' : locale === 'tr-TR' ? 'Bir damga kaldı' : 'One stamp left'}</span></div>
      <div style={{height: 4, marginTop: 10, borderRadius: 99, background: '#DAD9D4', overflow: 'hidden'}}><div style={{width: `${complete ? 100 : 80 + progress * 20}%`, height: '100%', background: RED}} /></div>
      <div style={{marginTop: 19, textAlign: 'center', color: '#6C6964', fontSize: 12}}>{copy.cardSubtitle}</div>
    </div>
  </PhoneFrame>;
};

const JOIN_FORM_COPY: Record<StoryLocale, {heading: string; intro: string; name: string; nameHint: string; phone: string; phoneHint: string; action: string; step: string}> = {
  'ar-IQ': {heading: 'قهوة المرسى', intro: 'أنشئ بطاقة الولاء', name: 'اسمك', nameHint: 'اكتب اسمك', phone: 'رقم الهاتف', phoneHint: 'اختياري', action: 'احصل على بطاقتك', step: 'إنشاء البطاقة · ٢ من ٣'},
  'tr-TR': {heading: 'Kıyı Kahve', intro: 'Sadakat kartını oluştur', name: 'Adın', nameHint: 'Adını yaz', phone: 'Telefon numarası', phoneHint: 'İsteğe bağlı', action: 'Kartını al', step: 'Kart oluşturma · 2/3'},
  'en-US': {heading: 'Harbor Coffee', intro: 'Create your loyalty card', name: 'Your name', nameHint: 'Enter your name', phone: 'Phone number', phoneHint: 'Optional', action: 'Get your card', step: 'Create card · 2 of 3'},
};

const JoinFormOverlay: React.FC<{locale: StoryLocale; frame: number; fps: number}> = ({locale, frame, fps}) => {
  const seconds = frame / fps;
  const tr = locale === 'tr-TR';
  const start = tr ? COMMERCIAL_04_TR_TIMING.joinQr[0] : 26.7;
  const qrEnd = tr ? COMMERCIAL_04_TR_TIMING.joinQr[1] : 30.1;
  const end = tr ? COMMERCIAL_04_TR_TIMING.joinForm[1] : 32.5;
  if (seconds < start || seconds >= end) return null;
  const copy = JOIN_FORM_COPY[locale];
  const rtl = locale === 'ar-IQ';
  const showQr = seconds < qrEnd;
  const suffix = locale === 'ar-IQ' ? 'ar' : locale === 'tr-TR' ? 'tr' : 'en';
  return <PhoneFrame frame={frame} fps={fps} from={start} to={end}>
    <div style={{height: '100%', padding: showQr ? '18px 13px 16px' : '24px 22px 20px', boxSizing: 'border-box', borderRadius: 36, background: '#FCFBF8', color: INK, fontFamily: BRAND.fontFamily, direction: rtl ? 'rtl' : 'ltr', textAlign: rtl ? 'right' : 'left', position: 'relative', overflow: 'hidden'}}>
      {showQr ? <>
        <div style={{width: 82, height: 8, borderRadius: 10, background: INK, margin: '0 auto 14px'}} />
        <Img src={staticFile(BRAND.logoDark)} style={{width: 92, height: 28, objectFit: 'contain', objectPosition: rtl ? 'right center' : 'left center', margin: '0 auto 6px'}} />
        <Img src={staticFile(`commercial-04/join-${suffix}.svg`)} style={{width: '100%', height: 386, objectFit: 'contain'}} />
      </> : <>
      <div style={{width: 82, height: 8, borderRadius: 10, background: INK, margin: '0 auto 24px'}} />
      <Img src={staticFile(BRAND.logoDark)} style={{width: 104, height: 32, objectFit: 'contain', objectPosition: rtl ? 'right center' : 'left center'}} />
      <div style={{fontSize: 18, color: '#6C6964', marginTop: 24}}>{copy.heading}</div>
      <div style={{fontSize: 25, fontWeight: 800, marginTop: 7, lineHeight: 1.3}}>{copy.intro}</div>
      <div style={{marginTop: 24, fontSize: 16, fontWeight: 700}}>{copy.name}<span style={{color: RED}}> *</span></div>
      <div style={{height: 53, marginTop: 7, borderRadius: 14, border: '1.5px solid #DAD9D4', background: '#FFFFFF', display: 'flex', alignItems: 'center', padding: '0 14px', color: '#77736D', fontSize: 16}}>{copy.nameHint}</div>
      <div style={{marginTop: 17, fontSize: 15, fontWeight: 700}}>{copy.phone}<span style={{color: '#85817A', fontWeight: 500}}> · {copy.phoneHint}</span></div>
      <div style={{height: 52, marginTop: 7, borderRadius: 14, border: '1.5px solid #DAD9D4', background: '#FFFFFF'}} />
      <div style={{height: 58, marginTop: 24, borderRadius: 15, background: RED, display: 'grid', placeItems: 'center', color: '#FFFFFF', fontSize: 18, fontWeight: 800}}>{copy.action}</div>
      <div style={{position: 'absolute', bottom: 20, left: 0, right: 0, textAlign: 'center', color: '#77736D', fontSize: 12}}>{copy.step}</div>
      </>}
    </div>
  </PhoneFrame>;
};

const finalTagline: Record<StoryLocale, [string, string]> = {
  'ar-IQ': ['كل فنجان، خطوة أقرب للولاء.', 'وفا — خلي زبونك يرجعلك.'],
  'tr-TR': ['Her fincan, sadakate bir adım daha.', 'Wafa — yeniden gelmek için bir neden.'],
  'en-US': ['Every cup, one step closer to loyalty.', 'Wafa — Give your customers a reason to return.'],
};

const AR_DIALOGUE_TRACKS = [
  {name: 'Curious friend — opening', file: '01-friend-opening.mp3', from: 0, playbackRate: 1.18},
  {name: 'Abu Ali — reward hook', file: '02-abu-reward.mp3', from: 5.2, playbackRate: 1},
  {name: 'Curious friend — reaction', file: '03-friend-reaction.mp3', from: 10.4, playbackRate: 1},
  {name: 'Abu Ali — loyalty card', file: '04-abu-explains-card.mp3', from: 14.7, playbackRate: 1.18},
  {name: 'Curious friend — app question', file: '05-friend-app-question.mp3', from: 23.4, playbackRate: 1},
  {name: 'Abu Ali — join flow', file: '06-abu-join-flow.mp3', from: 26.7, playbackRate: 1.07},
  {name: 'Café worker', file: '07-cafe-worker.mp3', from: 34.4, playbackRate: 1},
  {name: 'Abu Ali — reward ready', file: '08-abu-reward-ready.mp3', from: 37.45, playbackRate: 1},
  {name: 'Curious friend — final question', file: '09-friend-final-question.mp3', from: 41.2, playbackRate: 1},
  {name: 'Abu Ali — Wafa punchline', file: '10-abu-wafa-punchline.mp3', from: 44.25, playbackRate: 1},
  {name: 'Wafa narrator', file: '11-narrator-close.mp3', from: 46.35, playbackRate: 1},
] as const;

const TR_DIALOGUE_TRACKS = [
  {name: 'Curious friend — opening', file: '01-friend-opening.mp3', from: 0},
  {name: 'Abu Ali — reward hook', file: '02-abu-reason.mp3', from: 4.24},
  {name: 'Curious friend — reaction', file: '03-friend-reaction.mp3', from: 10.66},
  {name: 'Abu Ali — loyalty card', file: '04-abu-card.mp3', from: 13.83},
  {name: 'Curious friend — app question', file: '05-friend-app-question.mp3', from: 24.66},
  {name: 'Abu Ali — join flow', file: '06-abu-join-flow.mp3', from: 27.46},
  {name: 'Café worker', file: '07-cafe-worker.mp3', from: 37.83},
  {name: 'Abu Ali — reward ready', file: '08-abu-reward-ready.mp3', from: 40.7},
  {name: 'Curious friend — final question', file: '09-friend-final-question.mp3', from: 42.9},
  {name: 'Abu Ali — Wafa punchline', file: '10-abu-wafa-punchline.mp3', from: 45.56},
  {name: 'Wafa narrator', file: '11-narrator-close.mp3', from: 47.01},
] as const;

export const WafaCommercial04: React.FC<{locale?: StoryLocale; showCaptions?: boolean}> = ({locale = 'ar-IQ', showCaptions = true}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const seconds = frame / fps;
  const copy = COMMERCIAL_04_COPY[locale];
  const activeCaption = copy.captions.find((cue) => seconds >= cue.from && seconds < cue.to);
  const endStart = endAt(locale);
  const end = seconds >= endStart;
  const logoIn = interpolate(frame, [(endStart + 0.4) * fps, (endStart + 1.2) * fps], [0, 1], clamp);
  const dialogueTracks = locale === 'ar-IQ' ? AR_DIALOGUE_TRACKS : locale === 'tr-TR' ? TR_DIALOGUE_TRACKS : [];
  return <AbsoluteFill style={{backgroundColor: CREAM, overflow: 'hidden', fontFamily: BRAND.fontFamily}}>
    <World locale={locale} frame={frame} fps={fps} width={width} height={height} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(15,15,15,.18) 0%,transparent 17%,transparent 72%,rgba(15,15,15,.24) 100%)', pointerEvents: 'none'}} />
    <div style={{position: 'absolute', top: 135, left: 82, color: '#F6F2EB', textShadow: '0 2px 16px rgba(0,0,0,.48)', fontFamily: BRAND.fontFamily, fontSize: 19, fontWeight: 700, letterSpacing: 1.2, opacity: seconds < 4.5 ? 0.9 : 0}}>
      WAFA STORIES <span style={{color: RED}}>·</span> {locale === 'ar-IQ' ? 'حكايات وفا · الحلقة ١' : locale === 'tr-TR' ? 'WAFA HİKÂYELERİ · BÖLÜM 1' : 'EPISODE 01'}
    </div>
    <JoinFormOverlay locale={locale} frame={frame} fps={fps} />
    <CardOverlay locale={locale} frame={frame} fps={fps} />
    {showCaptions && !end && activeCaption && <Caption text={activeCaption.text} locale={locale} />}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 420, boxSizing: 'border-box', padding: '26px 64px 32px', textAlign: 'center', opacity: end ? logoIn : 0, transform: `translateY(${end ? (1 - logoIn) * 24 : 24}px)`, color: INK, background: 'rgba(242,240,235,.97)', borderTop: '1px solid rgba(19,19,19,.12)', boxShadow: '0 -18px 45px rgba(19,19,19,.12)'}}>
      <Img src={staticFile(BRAND.logoDark)} style={{width: 280, height: 80, objectFit: 'contain', margin: '0 auto 12px'}} />
      <div style={{fontFamily: BRAND.fontFamily, fontSize: 33, fontWeight: 750, lineHeight: 1.35}}>{finalTagline[locale][0]}</div>
      <div style={{fontFamily: BRAND.fontFamily, fontSize: 24, fontWeight: 600, color: '#55544F', marginTop: 5}}>{finalTagline[locale][1]}</div>
      <div style={{fontFamily: BRAND.fontFamily, fontSize: 15, letterSpacing: 2.6, fontWeight: 800, color: RED, marginTop: 13}}>WAFA STORIES · {locale === 'ar-IQ' ? 'الحلقة ١' : locale === 'tr-TR' ? 'BÖLÜM 01' : 'EPISODE 01'}</div>
    </div>
    {dialogueTracks.map((track) => (
      <Sequence key={track.file} from={Math.round(track.from * fps)} name={track.name} layout="none">
        <Audio src={staticFile(`audio/commercial-04/${locale === 'ar-IQ' ? 'ar' : 'tr'}/${track.file}`)} volume={0.92} playbackRate={'playbackRate' in track ? track.playbackRate : 1} preservePitch />
      </Sequence>
    ))}
    <Audio name="Licensed music bed" src={staticFile('audio/tears-of-joy-michael-ramir-c.mp3')} volume={(f) => interpolate(f, [0, 60, COMMERCIAL_04_DURATION_SECONDS * fps - 30, COMMERCIAL_04_DURATION_SECONDS * fps], [0, 0.055, 0.055, 0], clamp)} durationInFrames={COMMERCIAL_04_DURATION_SECONDS * fps} />
    <Sequence from={Math.round((locale === 'tr-TR' ? COMMERCIAL_04_TR_TIMING.personalQr[0] : 36.95) * fps)} durationInFrames={Math.round(0.45 * fps)} name="Customer QR scan" layout="none"><Audio src={staticFile('audio/sfx/original/03-UI-Clicks/ui-click-02-sfx-ui-button-click.mp3')} volume={0.22} /></Sequence>
    <Sequence from={Math.round((locale === 'tr-TR' ? COMMERCIAL_04_TR_TIMING.rewardProgress[0] : 38.45) * fps)} durationInFrames={Math.round(0.7 * fps)} name="Final coffee stamp" layout="none"><Audio src={staticFile('audio/sfx/original/04-Pops/pop-02-pop-aif.mp3')} volume={0.16} /></Sequence>
    <Sequence from={Math.round((locale === 'tr-TR' ? COMMERCIAL_04_TR_TIMING.rewardProgress[1] : 39.05) * fps)} durationInFrames={Math.round(1.3 * fps)} name="Reward ready cue" layout="none"><Audio src={staticFile('audio/sfx/original/08-Sparkles/sparkle-05-sparkle.mp3')} volume={0.12} /></Sequence>
    <Sequence from={Math.round((endStart + 0.4) * fps)} durationInFrames={Math.round(1.4 * fps)} name="Wafa end reveal" layout="none"><Audio src={staticFile('audio/sfx/original/01-Whoosh/whoosh-02-swosh-swoosh-whoosh-air-sound-free-high-.mp3')} volume={0.09} /></Sequence>
  </AbsoluteFill>;
};

export const COMMERCIAL_04_FPS = 60;
