import React, {useLayoutEffect, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {CanvasTexture, CatmullRomCurve3, SRGBColorSpace, Vector3} from 'three';
import {Audio} from '@remotion/media';
import {
  AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import type {Caption as CaptionData} from '@remotion/captions';
import captionsAr from './captions-ar.json';
import captionsTr from './captions-tr.json';
import {COMMERCIAL_05_BEATS, type Commercial05Locale} from './timeline';
import {BRAND} from '../config/brand';
import '../brandFont';

const INK = BRAND.colors.charcoal;
const RED = BRAND.colors.red;
const CREAM = '#F5F2EC';
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const captionData: Record<Commercial05Locale, CaptionData[]> = {
  'ar-IQ': captionsAr as CaptionData[],
  'tr-TR': captionsTr as CaptionData[],
};

const AUDIO_CUES: Record<Commercial05Locale, {at: number; file: string; volume: number; duration: number; label: string}[]> = {
  'ar-IQ': [
    {at: 9.25, file: 'soft-transition.wav', volume: 0.12, duration: 0.52, label: 'story turn'},
    {at: 16.85, file: 'scan-sweep.wav', volume: 0.22, duration: 0.52, label: 'join QR scan'},
    {at: 18.0, file: 'soft-transition.wav', volume: 0.11, duration: 0.52, label: 'card reveal'},
    {at: 24.0, file: 'stamp-confirm.wav', volume: 0.16, duration: 0.42, label: 'fourth stamp'},
    {at: 25.3, file: 'soft-transition.wav', volume: 0.10, duration: 0.52, label: 'calendar transition'},
    {at: 31.25, file: 'soft-transition.wav', volume: 0.12, duration: 0.52, label: 'return choice'},
    {at: 35.05, file: 'stamp-confirm.wav', volume: 0.14, duration: 0.42, label: 'reward stamp'},
    {at: 37.15, file: 'wafa-reveal.wav', volume: 0.10, duration: 1.22, label: 'Wafa end card'},
  ],
  'tr-TR': [
    {at: 9.55, file: 'soft-transition.wav', volume: 0.12, duration: 0.52, label: 'story turn'},
    {at: 18.35, file: 'scan-sweep.wav', volume: 0.22, duration: 0.52, label: 'join QR scan'},
    {at: 19.35, file: 'soft-transition.wav', volume: 0.11, duration: 0.52, label: 'card reveal'},
    {at: 24.1, file: 'stamp-confirm.wav', volume: 0.16, duration: 0.42, label: 'fourth stamp'},
    {at: 25.4, file: 'soft-transition.wav', volume: 0.10, duration: 0.52, label: 'calendar transition'},
    {at: 31.35, file: 'soft-transition.wav', volume: 0.12, duration: 0.52, label: 'return choice'},
    {at: 35.05, file: 'stamp-confirm.wav', volume: 0.14, duration: 0.42, label: 'reward stamp'},
    {at: 37.25, file: 'wafa-reveal.wav', volume: 0.10, duration: 1.22, label: 'Wafa end card'},
  ],
};

const ease = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const Block: React.FC<{
  position: [number, number, number]; size: [number, number, number]; color: string;
  radius?: number; rotation?: [number, number, number]; roughness?: number;
}> = ({position, size, color, rotation = [0, 0, 0], roughness = 0.82}) => (
  <mesh position={position} rotation={rotation} castShadow receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={roughness} />
  </mesh>
);

const Window: React.FC<{x: number; y: number; width: number; height: number; light: string}> = ({x, y, width, height, light}) => (
  <group position={[x, y, -1.58]}>
    <Block position={[0, 0, 0]} size={[width + 0.18, height + 0.18, 0.13]} color="#251F22" />
    <Block position={[0, 0, 0.09]} size={[width, height, 0.07]} color={light} />
    <Block position={[0, 0, 0.14]} size={[0.055, height, 0.04]} color="#4C4642" />
    <Block position={[0, 0, 0.15]} size={[width, 0.05, 0.04]} color="#4C4642" />
  </group>
);

const Planter: React.FC<{x: number}> = ({x}) => (
  <group position={[x, 0.15, -0.2]}>
    <mesh position={[0, 0.15, 0]} castShadow><cylinderGeometry args={[0.45, 0.52, 0.34, 9]} /><meshStandardMaterial color="#4C3731" /></mesh>
    {Array.from({length: 7}, (_, i) => {
      const a = i * Math.PI * 2 / 7;
      return <group key={i} position={[Math.cos(a) * 0.23, 0.54 + (i % 2) * 0.12, Math.sin(a) * 0.2]}>
        <mesh castShadow><sphereGeometry args={[0.22, 10, 8]} /><meshStandardMaterial color={i % 3 === 0 ? '#E8C8B7' : '#446456'} roughness={0.9} /></mesh>
        {i % 3 === 0 && <mesh position={[0, 0.08, 0.12]}><sphereGeometry args={[0.07, 10, 8]} /><meshBasicMaterial color={RED} /></mesh>}
      </group>;
    })}
  </group>
);

const StoreSign: React.FC<{label: string; wafa: boolean}> = ({label, wafa}) => {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 180;
    const context = canvas.getContext('2d');
    if (!context) return null;
    context.fillStyle = wafa ? INK : '#F3E9D8';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = wafa ? RED : '#718782';
    context.fillRect(0, 163, canvas.width, 17);
    context.fillStyle = wafa ? '#FFFFFF' : INK;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.direction = /[\u0600-\u06ff]/.test(label) ? 'rtl' : 'ltr';
    context.font = '800 88px "Noto Sans Arabic", sans-serif';
    context.fillText(label, canvas.width / 2, 79, 1110);
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    return map;
  }, [label, wafa]);
  if (!texture) return null;
  return <mesh position={[0, 6.3, -1.48]}>
    <planeGeometry args={[4.78, 0.59]} />
    <meshBasicMaterial map={texture} toneMapped={false} />
  </mesh>;
};

const Store: React.FC<{x: number; wafa: boolean; locale: Commercial05Locale}> = ({x, wafa, locale}) => {
  const wall = wafa ? '#D5C8B6' : '#9BAEAA';
  const glow = wafa ? '#F5D9A7' : '#DAE4DE';
  const trim = wafa ? '#4A3933' : '#314244';
  const label = wafa
    ? locale === 'ar-IQ' ? 'مشتل الندى' : 'Çiçek Evi'
    : locale === 'ar-IQ' ? 'زهرة المدينة' : 'Şehir Çiçekçisi';
  return <group position={[x, 0, 0]}>
    <Block position={[0, 3.05, -2.15]} size={[5.5, 7.1, 0.6]} color={wall} />
    <Block position={[0, 6.73, -1.76]} size={[5.9, 0.24, 0.76]} color={trim} />
    <Block position={[0, 6.3, -1.65]} size={[4.95, 0.72, 0.3]} color={INK} />
    <StoreSign label={label} wafa={wafa} />
    <Block position={[0, 5.86, -1.46]} size={[5.12, 0.22, 0.28]} color={wafa ? RED : '#4E6A65'} />
    <Window x={-1.24} y={3.12} width={1.45} height={2.34} light={glow} />
    <Window x={1.24} y={3.12} width={1.45} height={2.34} light={glow} />
    <Block position={[0, 2.0, -1.64]} size={[1.12, 3.08, 0.2]} color={wafa ? '#584236' : '#314244'} />
    <Block position={[0, 2.0, -1.51]} size={[0.84, 2.8, 0.08]} color={glow} />
    <Block position={[0.3, 2.0, -1.42]} size={[0.07, 2.77, 0.05]} color={trim} />
    <Block position={[0, 4.45, -1.48]} size={[3.0, 0.08, 0.05]} color={trim} />
    <Planter x={-2.03} />
    <Planter x={2.03} />
    <mesh position={[0, 0.3, -1.16]}><boxGeometry args={[3.2, 0.06, 0.7]} /><meshStandardMaterial color={wafa ? '#745B48' : '#435658'} /></mesh>
  </group>;
};

const Lamp: React.FC<{x: number}> = ({x}) => (
  <group position={[x, 0, -0.5]}>
    <mesh position={[0, 3.7, 0]}><cylinderGeometry args={[0.055, 0.09, 7.3, 10]} /><meshStandardMaterial color="#34383A" metalness={0.25} roughness={0.55} /></mesh>
    <Block position={[0.25, 7.32, 0]} size={[0.72, 0.12, 0.18]} color="#34383A" />
    <mesh position={[0.54, 7.15, 0]}><sphereGeometry args={[0.19, 16, 12]} /><meshBasicMaterial color="#F7D6A1" /></mesh>
    <pointLight position={[0.54, 7.1, 0.1]} color="#F4BD76" intensity={1.5} distance={8} />
  </group>
);

const Street: React.FC<{seconds: number; locale: Commercial05Locale; routeEdition?: boolean}> = ({seconds, locale}) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.14, 0]} receiveShadow>
      <planeGeometry args={[34, 36]} /><meshStandardMaterial color="#313438" roughness={0.94} />
    </mesh>
    <mesh position={[0, 5, -6.4]}><planeGeometry args={[38, 18]} /><meshBasicMaterial color="#18232B" /></mesh>
    <Store x={-3.05} wafa locale={locale} />
    <Store x={3.05} wafa={false} locale={locale} />
    <Block position={[0, -0.02, 0.1]} size={[7.6, 0.08, 10]} color="#55504B" />
    {[-3.1, -1.9, -0.7, 0.7, 1.9, 3.1].map((x) => <Block key={x} position={[x, 0.035, 2.6]} size={[0.7, 0.03, 0.11]} color="#D6CCBA" />)}
    <Lamp x={-7.1} /><Lamp x={7.1} />
    {seconds < 5.4 && Array.from({length: 8}, (_, i) => <mesh key={`route-${i}`} position={[-1.15 + i * 0.45, 0.075, 2.75]}>
      <circleGeometry args={[0.055, 12]} /><meshBasicMaterial color="#E8D9C3" transparent opacity={0.35 + 0.35 * ease(i * 0.32, i * 0.32 + 0.45, seconds)} />
    </mesh>)}
  </group>
);

/** A night-lit route on the pavement: first past Wafa, then back to it. */
const RouteTrace: React.FC<{seconds: number}> = ({seconds}) => {
  const curve = useMemo(() => new CatmullRomCurve3([
    new Vector3(-3.72, 0.065, 3.55),
    new Vector3(-2.9, 0.065, 3.18),
    new Vector3(-1.4, 0.065, 3.42),
    new Vector3(0.2, 0.065, 3.2),
    new Vector3(1.7, 0.065, 3.43),
    new Vector3(3.72, 0.065, 3.15),
  ]), []);
  const returning = seconds >= 10.4 && seconds < 14.3 ? 1 : seconds >= 31.3 && seconds < 37 ? 2 : 0;
  const alpha = returning === 1
    ? ease(10.45, 10.9, seconds) * (1 - ease(13.85, 14.3, seconds))
    : returning === 2
      ? ease(31.35, 31.8, seconds) * (1 - ease(36.55, 37, seconds))
      : ease(0.15, 0.65, seconds) * (1 - ease(4.45, 4.9, seconds));
  const progress = returning === 1
    ? ease(10.55, 13.5, seconds)
    : returning === 2
      ? ease(31.45, 36.3, seconds)
      : ease(0.12, 4.15, seconds);
  const start = returning ? 0.91 : 0.04;
  const end = returning ? 0.04 : 0.96;
  const marker = curve.getPoint(start + (end - start) * progress);
  const points = Array.from({length: 32}, (_, i) => {
    const t = start + (end - start) * i / 31;
    return {position: curve.getPoint(t), visible: i / 31 <= progress};
  });
  const glow = seconds < 5 ? '#F2F2F2' : RED;
  return <group>
    <mesh position={marker}>
      <sphereGeometry args={[0.13, 16, 12]} />
      <meshBasicMaterial color={glow} />
    </mesh>
    <pointLight position={[marker.x, 0.45, marker.z]} color={glow} intensity={0.9} distance={2.2} />
    {points.map(({position, visible}, i) => <mesh key={i} position={position}>
      <sphereGeometry args={[i % 4 === 0 ? 0.075 : 0.05, 12, 10]} />
      <meshBasicMaterial color={glow} transparent opacity={alpha * (visible ? 0.82 : 0.09)} />
    </mesh>)}
    {[-3.05, 3.05].map((x, i) => <group key={x} position={[x, 0.09, 2.75]}>
      <mesh><torusGeometry args={[0.22, 0.035, 8, 24]} /><meshBasicMaterial color={i === 0 ? RED : '#F2F2F2'} transparent opacity={alpha * (i === 0 ? 0.95 : 0.48)} /></mesh>
      <mesh position={[0, 0, 0]}><sphereGeometry args={[0.065, 12, 10]} /><meshBasicMaterial color={i === 0 ? RED : '#F2F2F2'} transparent opacity={alpha} /></mesh>
    </group>)}
  </group>;
};

const HomeRoom: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.13, 0]} receiveShadow><planeGeometry args={[28, 28]} /><meshStandardMaterial color="#82796D" roughness={0.92} /></mesh>
    <Block position={[0, 5, -5.7]} size={[23, 12, 0.5]} color="#C9BBA8" />
    <Block position={[0, 0.62, -3.2]} size={[6.7, 0.42, 1.7]} color="#51463E" />
    <Block position={[0, 0.88, -3.04]} size={[6.4, 0.2, 1.62]} color="#716156" />
    <Block position={[0, 2.15, -4.0]} size={[6.5, 2.35, 0.3]} color="#51463E" />
    <Block position={[0, 2.2, -3.78]} size={[5.9, 1.75, 0.18]} color="#716156" />
    <Block position={[-2.6, 1.15, -2.3]} size={[0.26, 0.95, 0.16]} color="#382F2C" />
    <Block position={[2.6, 1.15, -2.3]} size={[0.26, 0.95, 0.16]} color="#382F2C" />
    <Block position={[5.2, 4.2, -5.2]} size={[3.4, 3.7, 0.2]} color="#30404A" />
    <Block position={[5.2, 4.2, -5.05]} size={[3.1, 3.4, 0.14]} color="#AEBBB6" />
    <Block position={[5.2, 4.2, -4.95]} size={[0.08, 3.3, 0.06]} color="#6A5749" />
    <Block position={[5.2, 4.2, -4.94]} size={[3.0, 0.08, 0.06]} color="#6A5749" />
    <mesh position={[-5.0, 2.35, -3.9]}><cylinderGeometry args={[0.11, 0.48, 1.1, 12]} /><meshStandardMaterial color="#4E433B" /></mesh>
    <mesh position={[-5.0, 3.25, -3.9]}><sphereGeometry args={[0.8, 16, 12]} /><meshStandardMaterial color="#667A68" /></mesh>
    <pointLight position={[-3.2, 5.5, 0]} color="#E7B47A" intensity={1.1} distance={11} />
  </group>
);

const HomeChair: React.FC = () => (
  <group position={[0.85, 0, 0.68]}>
    <Block position={[0, 0.72, 0]} size={[1.55, 0.16, 0.9]} color="#694B39" />
    <Block position={[0, 1.48, -0.39]} size={[1.55, 1.38, 0.16]} color="#7B5942" />
    {[-0.62, 0.62].flatMap((x) => [-0.32, 0.32].map((z) => <mesh key={`${x}-${z}`} position={[x, 0.35, z]} castShadow>
      <cylinderGeometry args={[0.055, 0.07, 0.72, 8]} /><meshStandardMaterial color="#48382F" roughness={0.75} />
    </mesh>))}
  </group>
);

const Customer: React.FC<{seconds: number; seated?: boolean}> = ({seconds, seated = false}) => {
  const walk = !seated && ((seconds < 5.1) || (seconds >= 10.4 && seconds < 14.3) || (seconds >= 31.3 && seconds < 36.9));
  const x = seconds < 5.1 ? interpolate(seconds, [0, 5.1], [-1.2, 2.35], clamp)
    : seconds < 10.4 ? 2.35
    : seconds < 14.3 ? interpolate(seconds, [10.4, 14.3], [2.35, -2.25], clamp)
    : seconds < 25.3 ? 1.05
    : seconds < 31.3 ? 0.85
    : seconds < 36.9 ? interpolate(seconds, [31.3, 36.9], [2.0, -2.35], clamp)
    : -2.35;
  const movingLeft = (seconds >= 10.4 && seconds < 14.3) || seconds >= 31.3;
  const steps = walk ? Math.sin(seconds * 30 * 0.23) * 0.33 : 0;
  const phoneGesture = seconds >= 5.0 && seconds < 10.4 ? 0.85 : seconds >= 20.6 && seconds < 25.3 ? 0.42 : 0;
  const sit = seated ? 1 : 0;
  const productDemo = seconds >= 14.3 && seconds < 25.3;
  const facingYaw = seated || productDemo ? 0 : movingLeft ? -0.42 : 0.42;
  return <group position={[x, seated ? 0.1 : 0.08, 0.95]} rotation={[0, facingYaw, 0]} scale={1.42}>
    {/* Customer: natural proportions, clear face, and no obstructive bag props. */}
    <group position={[0, 1.22 - sit * 0.3, 0]}>
      <mesh position={[0, 0, 0]} castShadow><capsuleGeometry args={[0.43, 0.88, 8, 14]} /><meshStandardMaterial color="#53695E" roughness={0.7} /></mesh>
      <mesh position={[0, 0.9, 0]}><cylinderGeometry args={[0.16, 0.17, 0.25, 14]} /><meshStandardMaterial color="#C88F68" /></mesh>
      <group position={[0, 0.95, 0.03]} scale={[0.8, 0.82, 0.82]}>
        <mesh scale={[0.95, 0.9, 0.92]} castShadow><sphereGeometry args={[0.64, 32, 26]} /><meshStandardMaterial color="#C88F68" roughness={0.64} /></mesh>
        {[-1, 1].map((side) => <mesh key={`ear-${side}`} position={[side * 0.57, -0.06, -0.01]} scale={[0.16, 0.21, 0.12]}>
          <sphereGeometry args={[1, 18, 14]} /><meshStandardMaterial color="#B97858" roughness={0.7} />
        </mesh>)}
        <mesh position={[0, 0.48, -0.06]} scale={[0.78, 0.35, 0.75]} castShadow><sphereGeometry args={[0.64, 24, 18]} /><meshStandardMaterial color="#2B2524" roughness={0.88} /></mesh>
        {[-0.38, -0.2, 0, 0.2, 0.38].map((cx, i) => <mesh key={cx} position={[cx, 0.60 + (i % 2) * 0.13, -0.015]}>
          <sphereGeometry args={[0.16, 16, 12]} /><meshStandardMaterial color="#2B2524" roughness={0.88} />
        </mesh>)}
        {[-0.22, 0.22].map((eye) => <group key={eye} position={[eye, 0.04, 0.555]}>
          <mesh scale={[0.105, 0.13, 0.07]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#FFF9F0" /></mesh>
          <mesh position={[0, -0.005, 0.061]} scale={[0.045, 0.065, 0.025]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color="#292321" /></mesh>
        </group>)}
        {[-0.22, 0.22].map((brow, i) => <mesh key={`brow-${brow}`} position={[brow, 0.2, 0.56]} rotation={[0, 0, i === 0 ? 0.06 : -0.06]}>
          <boxGeometry args={[0.22, 0.045, 0.045]} /><meshStandardMaterial color="#3A2A27" roughness={0.9} />
        </mesh>)}
        <mesh position={[0, -0.2, 0.585]} scale={[0.075, 0.05, 0.07]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#995C43" roughness={0.6} /></mesh>
        <mesh position={[0, -0.37, 0.55]} scale={[0.12, 0.025, 0.03]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#623A31" roughness={0.8} /></mesh>
      </group>
      <group position={[-0.49, 0.32, 0.08]} rotation={[0, 0, phoneGesture * -0.75]}>
        <mesh position={[-0.11, -0.36, 0.03]} rotation={[0, 0, steps * 0.14]}><capsuleGeometry args={[0.13, 0.67, 6, 12]} /><meshStandardMaterial color="#53695E" /></mesh>
        <mesh position={[-0.14, -0.75, 0.04]}><sphereGeometry args={[0.16, 14, 10]} /><meshStandardMaterial color="#C88F68" /></mesh>
      </group>
      <group position={[0.49, 0.32, 0.08]} rotation={[0, 0, phoneGesture * 1.05]}>
        <mesh position={[0.11, -0.36, 0.03]} rotation={[0, 0, -steps * 0.14]}><capsuleGeometry args={[0.13, 0.67, 6, 12]} /><meshStandardMaterial color="#53695E" /></mesh>
        <mesh position={[0.14, -0.75, 0.04]}><sphereGeometry args={[0.16, 14, 10]} /><meshStandardMaterial color="#C88F68" /></mesh>
      </group>
    </group>
    {[-0.23, 0.23].map((leg, i) => seated ? <group key={leg} position={[leg, 0.48, 0.02]}>
      <mesh position={[0, -0.04, 0.2]} rotation={[Math.PI / 2, 0, i === 0 ? -0.08 : 0.08]}>
        <capsuleGeometry args={[0.14, 0.42, 6, 12]} /><meshStandardMaterial color="#272D32" />
      </mesh>
      <mesh position={[0, -0.27, 0.48]}><capsuleGeometry args={[0.13, 0.38, 6, 12]} /><meshStandardMaterial color="#272D32" /></mesh>
      <mesh position={[0.03, -0.49, 0.55]}><boxGeometry args={[0.35, 0.16, 0.47]} /><meshStandardMaterial color="#242525" roughness={0.42} /></mesh>
    </group> : <group key={leg} position={[leg, 0.42, 0]} rotation={[0, 0, (i === 0 ? -steps : steps) * 0.52]}>
      <mesh position={[0, -0.4, 0]}><capsuleGeometry args={[0.15, 0.68, 6, 12]} /><meshStandardMaterial color="#272D32" /></mesh>
      <mesh position={[0.04, -0.78, 0.18]}><boxGeometry args={[0.37, 0.18, 0.55]} /><meshStandardMaterial color="#242525" roughness={0.42} /></mesh>
    </group>)}
  </group>;
};

const CameraDirector: React.FC<{seconds: number; routeEdition?: boolean}> = ({seconds, routeEdition = false}) => {
  const {camera} = useThree();
  const home = ease(25.25, 25.9, seconds) * (1 - ease(30.9, 31.55, seconds));
  const end = ease(37.0, 38.0, seconds);
  const push = seconds < 5 ? ease(0, 5, seconds) : 1 - end;
  const openingZoom = seconds < 2.6 ? interpolate(seconds, [0, 2.6], [0.69, 1], clamp) : 1;
  const routeEstablish = routeEdition ? 1 - ease(0.3, 3.1, seconds) : 0;
  const x = seconds < 5 ? interpolate(seconds, [0, 5], [-0.4, 0.7], clamp)
    : seconds < 10.5 ? 0.7
    : seconds < 14.2 ? interpolate(seconds, [10.5, 14.2], [0.7, -0.6], clamp)
    : seconds < 25.2 ? -0.3
    : seconds < 31.4 ? 0.2
    : interpolate(seconds, [31.4, 37.1], [0.65, -0.65], clamp);
  useLayoutEffect(() => {
    camera.position.set(x * (1 - end), 4.8 - home * 0.45 + routeEstablish * 7.3, 18 - push * 1.2 + home * 0.2 + routeEstablish * 4.6);
    camera.zoom = routeEdition && seconds < 3.1 ? interpolate(seconds, [0, 3.1], [0.76, 1], clamp) : openingZoom;
    camera.lookAt(x * (1 - end) * 0.35, 2.65 + home * 0.55 + routeEstablish * 0.45, -0.3);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
  }, [camera, x, home, end, push, openingZoom, routeEdition, routeEstablish, seconds]);
  return null;
};

const World: React.FC<{seconds: number; width: number; height: number; locale: Commercial05Locale; routeEdition?: boolean}> = ({seconds, width, height, locale, routeEdition = false}) => {
  const inHomeScene = seconds >= 25.68 && seconds < 31.28;
  const ending = ease(37.0, 38.4, seconds);
  return <ThreeCanvas width={width} height={height} camera={{position: [0, 4.8, 18], fov: 40}} style={{position: 'absolute', inset: 0}} shadows>
    <color attach="background" args={['#1A242B']} />
    <fog attach="fog" args={['#1A242B', 13, 31]} />
    <ambientLight intensity={0.75} />
    <directionalLight position={[-5, 11, 7]} intensity={2.1} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <pointLight position={[-4, 5, 1]} color="#F4B56B" intensity={1.7} distance={14} />
    <pointLight position={[4, 5, -2]} color="#94BEC0" intensity={1.05} distance={12} />
    <CameraDirector seconds={seconds} routeEdition={routeEdition} />
    {!inHomeScene && <group><Street seconds={seconds} locale={locale} /><Customer seconds={seconds} /></group>}
    {!inHomeScene && routeEdition && <RouteTrace seconds={seconds} />}
    {inHomeScene && <group>
      <HomeRoom />
      <HomeChair />
      <Customer seconds={seconds} seated />
    </group>}
    {ending > 0 && <mesh position={[0, 3.6, 4.2]}>
      <planeGeometry args={[24, 34]} />
      <meshBasicMaterial color={CREAM} transparent opacity={ending} depthWrite={false} />
    </mesh>}
  </ThreeCanvas>;
};

const Flower: React.FC<{size?: number; color: string}> = ({size = 34, color}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx="20" cy="10" rx="4.8" ry="7" fill={color} transform={`rotate(${i * 72} 20 20)`} />)}
    <circle cx="20" cy="20" r="3.5" fill={color === INK ? '#F2C75C' : INK} />
  </svg>
);

const DemoQr: React.FC<{size?: number}> = ({size = 220}) => {
  const pattern = ['111010111','101010101','111110111','000101000','110011011','001110100','111010111','101110101','111000111'];
  return <div style={{position: 'relative', width: size, height: size, background: '#fff', border: '10px solid #fff', display: 'grid', gridTemplateColumns: 'repeat(9,1fr)', gridTemplateRows: 'repeat(9,1fr)', boxSizing: 'border-box', boxShadow: '0 4px 18px #0002'}}>
    {pattern.join('').split('').map((v, i) => <div key={i} style={{background: v === '1' ? INK : '#fff'}} />)}
    <div style={{position: 'absolute', inset: '42% -4%', display: 'grid', placeItems: 'center', background: '#FFFFFFE8', transform: 'rotate(-17deg)', color: RED, fontSize: size * 0.15, fontWeight: 900, letterSpacing: 2}}>DEMO</div>
  </div>;
};

type ScreenState = 'join-qr' | 'form' | 'card-3' | 'personal-qr' | 'card-4' | 'card-5';
const PhoneScreen: React.FC<{locale: Commercial05Locale; state: ScreenState; progress: number}> = ({locale, state, progress}) => {
  const ar = locale === 'ar-IQ';
  const title = ar ? 'مشتل ورد' : 'Çiçek Evi';
  const label = state === 'join-qr' ? (ar ? 'امسح للانضمام' : 'Katılmak için okut')
    : state === 'form' ? (ar ? 'أنشئ بطاقة الولاء' : 'Sadakat kartını oluştur')
    : state === 'personal-qr' ? (ar ? 'رمز الزبون الشخصي' : 'Müşterinin kişisel kodu')
    : (ar ? 'بطاقة الولاء' : 'Sadakat kartı');
  const stampLanded = (state === 'card-4' || state === 'card-5') && progress >= 0.82;
  const filled = state === 'card-5' ? (stampLanded ? 5 : 4) : state === 'card-4' ? (stampLanded ? 4 : 3) : 3;
  return <div style={{position: 'absolute', inset: 0, background: '#FBFAF7', borderRadius: 34, padding: '22px 20px 18px', color: INK, boxSizing: 'border-box', fontFamily: BRAND.fontFamily, textAlign: 'center', overflow: 'hidden'}} dir={ar ? 'rtl' : 'ltr'}>
    <div style={{width: 72, height: 8, background: INK, borderRadius: 8, margin: '0 auto 14px'}} />
    <Img src={staticFile(BRAND.logoDark)} style={{width: 100, height: 30, objectFit: 'contain', margin: '0 auto 10px'}} />
    <div style={{fontSize: 16, color: '#77736D', fontWeight: 650}}>{title}</div>
    <div style={{fontSize: 24, lineHeight: 1.25, fontWeight: 800, margin: '14px auto 18px'}}>{label}</div>
    {state === 'join-qr' && <>
      <DemoQr size={235} />
      <div style={{marginTop: 15, color: RED, fontSize: 14, fontWeight: 800}}>DEMO · {ar ? 'رمز غير قابل للمسح' : 'TARANAMAZ DEMO KODU'}</div>
      <div style={{marginTop: 12, fontSize: 15, color: '#6F6C66'}}>{ar ? 'رمز انضمام المحل' : 'İşletmenin katılım kodu'}</div>
    </>}
    {state === 'form' && <>
      <div style={{textAlign: ar ? 'right' : 'left', fontSize: 15, fontWeight: 700, marginBottom: 7}}>{ar ? 'الاسم *' : 'Ad *'}</div>
      <div style={{height: 58, border: '1px solid #D9D7D1', borderRadius: 14, background: '#fff', display: 'grid', placeItems: 'center', color: '#9B9892', fontSize: 14}}>{ar ? 'اكتب اسمك' : 'Adınızı yazın'}</div>
      <div style={{textAlign: ar ? 'right' : 'left', fontSize: 15, fontWeight: 700, margin: '16px 0 7px'}}>{ar ? 'رقم الهاتف · اختياري' : 'Telefon · isteğe bağlı'}</div>
      <div style={{height: 58, border: '1px solid #D9D7D1', borderRadius: 14, background: '#fff'}} />
      <div style={{marginTop: 20, padding: '14px 10px', borderRadius: 14, background: RED, color: '#fff', fontSize: 17, fontWeight: 800}}>{ar ? 'احصل على بطاقتك' : 'Kartını al'}</div>
      <div style={{marginTop: 12, fontSize: 13, color: '#77736D'}}>{ar ? 'مثال توضيحي' : 'Örnek arayüz'}</div>
    </>}
    {state === 'personal-qr' && <>
      <DemoQr size={235} />
      <div style={{marginTop: 15, color: RED, fontSize: 14, fontWeight: 800}}>DEMO · {ar ? 'رمز غير قابل للمسح' : 'TARANAMAZ DEMO KODU'}</div>
      <div style={{marginTop: 12, fontSize: 15, color: '#6F6C66'}}>{ar ? 'التاجر يمسح هذا الرمز لإضافة ختم' : 'Damga için işletme bu kodu okutur'}</div>
    </>}
    {state.startsWith('card') && <>
      <div style={{background: 'linear-gradient(130deg,#242424,#44413D)', color: '#fff', borderRadius: 18, padding: '18px 17px', textAlign: ar ? 'right' : 'left', boxShadow: '0 12px 25px #0002'}}>
        <div style={{fontSize: 19, fontWeight: 800}}>{title}</div>
        <div style={{marginTop: 5, color: '#DAD9D4', fontSize: 13}}>{ar ? 'كل زيارة تقربك من المكافأة' : 'Her ziyaret ödüle yaklaştırır'}</div>
      </div>
      <div style={{display: 'flex', gap: 8, justifyContent: 'center', marginTop: 25, direction: ar ? 'rtl' : 'ltr'}}>
        {Array.from({length: 5}, (_, i) => {
          const newStamp = (state === 'card-4' && i === 3) || (state === 'card-5' && i === 4);
          const active = i < filled || (newStamp && progress > 0.12);
          return <div key={i} style={{width: 50, height: 50, borderRadius: 50, display: 'grid', placeItems: 'center', background: active ? RED : 'transparent', border: active ? 'none' : '2px dashed #A6A29A', transform: `scale(${newStamp ? 0.58 + 0.42 * progress : 1})`, boxShadow: active && newStamp && progress > 0.68 ? `0 0 20px ${RED}77` : 'none'}}>
            {active && <Flower size={30} color={INK} />}
          </div>;
        })}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 15, fontSize: 16, fontWeight: 800}} dir="ltr">
        <span>{filled} / 5</span>
        <span dir={ar ? 'rtl' : 'ltr'} style={{fontSize: 13, color: state === 'card-5' && progress > 0.75 ? RED : '#6F6C66'}}>
          {state === 'card-5' && progress > 0.82 ? (ar ? 'المكافأة جاهزة' : 'Ödül hazır') : ar ? (5 - filled === 2 ? 'باقي ختمين' : 'باقي ختم واحد') : `${5 - filled} damga kaldı`}
        </span>
      </div>
      <div style={{height: 5, marginTop: 10, background: '#E3E0D9', borderRadius: 6, overflow: 'hidden'}}><div style={{width: `${state === 'card-4' ? 60 + progress * 20 : state === 'card-5' ? 80 + progress * 20 : filled * 20}%`, height: '100%', background: RED}} /></div>
      <div style={{marginTop: 20, fontSize: 13, color: '#77736D'}}>{ar ? 'بطاقة تجريبية · مثال توضيحي' : 'Demo kart · örnek arayüz'}</div>
    </>}
  </div>;
};

const Phone: React.FC<{locale: Commercial05Locale; state: ScreenState; seconds: number; visible: number; x?: number; y?: number; scale?: number}> = ({locale, state, seconds, visible, x = 70, y = 300, scale = 1}) => {
  const progress = state === 'card-4' ? ease(23.3, 24.2, seconds) : state === 'card-5' ? ease(34.0, 35.3, seconds) : 0;
  return <div style={{position: 'absolute', left: x, top: y, width: 416 * scale, height: 750 * scale, padding: 11 * scale, boxSizing: 'border-box', borderRadius: 52 * scale, background: 'linear-gradient(145deg,#444,#111 35%,#050505)', border: '2px solid #68645E', boxShadow: '0 28px 75px #0008, inset 0 0 0 2px #ffffff18', opacity: visible, transform: `translateY(${(1 - visible) * 32}px) scale(${scale})`, transformOrigin: 'top left', zIndex: 4}}>
    <PhoneScreen locale={locale} state={state} progress={progress} />
  </div>;
};

const FlowerTrail: React.FC<{seconds: number; visible: number}> = ({seconds, visible}) => {
  const turn = ease(10.4, 13.7, seconds);
  const returnRun = ease(31.3, 36.8, seconds);
  const show = Math.max(turn * (1 - ease(14, 14.6, seconds)), returnRun * (1 - ease(36.4, 37.2, seconds)));
  return <div style={{position: 'absolute', left: '50%', top: '52%', width: 500, height: 260, transform: `translateX(-50%) rotate(${turn > 0.5 ? -12 : 4}deg)`, opacity: visible * show, pointerEvents: 'none'}}>
    <svg width="100%" height="100%" viewBox="0 0 500 260" fill="none">
      <path d="M440 32 C390 225 300 28 235 142 C190 222 98 60 45 211" stroke={RED} strokeWidth="7" strokeLinecap="round" strokeDasharray="11 18" opacity=".85" />
      <circle cx="45" cy="211" r="17" fill={RED} />
      <circle cx="440" cy="32" r="17" fill={RED} />
    </svg>
  </div>;
};

const Calendar: React.FC<{locale: Commercial05Locale; seconds: number; opacity: number}> = ({locale, seconds, opacity}) => {
  const step = seconds < 26.8 ? 0 : seconds < 27.7 ? 1 : seconds < 28.6 ? 2 : 3;
  const ar = locale === 'ar-IQ';
  const values = ar ? ['يوم واحد', 'أسبوع', 'أسبوعين', 'شهر'] : ['1 gün', '1 hafta', '2 hafta', '1 ay'];
  return <div style={{position: 'absolute', right: 76, top: 460, width: 430, height: 435, borderRadius: 28, background: '#F8F6F1', border: '1px solid #DAD7D0', boxShadow: '0 24px 55px #0004', overflow: 'hidden', opacity, transform: `translateY(${(1 - opacity) * 45}px) rotate(1deg)`, zIndex: 3}}>
    <div style={{height: 64, background: INK, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', fontFamily: BRAND.fontFamily, fontSize: 18, fontWeight: 750}}>
      <span>{ar ? 'مرور الوقت' : 'Zaman geçiyor'}</span><span style={{color: RED}}>●</span>
    </div>
    <div style={{padding: '20px 24px', display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 11}}>
      {values.map((value, i) => <div key={value} style={{height: 126, borderRadius: 17, border: `1px solid ${i === step ? RED : '#E3E0D8'}`, background: i === step ? '#FCE9E5' : '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: INK, transform: `scale(${i === step ? 1 : 0.96})`, opacity: i <= step ? 1 : 0.35, boxShadow: i === step ? '0 8px 22px #E63D3A24' : 'none'}}>
        <span style={{fontSize: 18, fontWeight: 800, fontFamily: BRAND.fontFamily}}>{value}</span>
        <span style={{fontSize: 13, color: '#716D66', marginTop: 7}}>{ar ? 'ما دام الكرت فعّال' : 'Kart aktif kaldığı sürece'}</span>
      </div>)}
    </div>
  </div>;
};

const MerchantScan: React.FC<{locale: Commercial05Locale; seconds: number}> = ({locale, seconds}) => {
  const ar = locale === 'ar-IQ';
  const active = ease(21.3, 21.55, seconds) * (1 - ease(22.7, 23.0, seconds));
  const line = 50 + ease(21.55, 22.35, seconds) * 130;
  if (active < 0.02) return null;
  return <div style={{position: 'absolute', zIndex: 5, right: 52, top: 350, width: 310, height: 265, padding: 18, boxSizing: 'border-box', borderRadius: 24, border: `1px solid #FFFFFF26`, borderTop: `4px solid ${RED}`, background: 'rgba(19,19,19,.96)', color: '#fff', boxShadow: '0 18px 45px #0006', opacity: active, fontFamily: BRAND.fontFamily, textAlign: 'center'}}>
    <div style={{fontSize: 17, fontWeight: 800}}>{ar ? 'التاجر يمسح رمز الزبون' : 'İşletme müşterinin kodunu okutur'}</div>
    <div style={{position: 'relative', width: 140, height: 132, margin: '13px auto 7px', border: '2px solid #DAD9D466', borderRadius: 18, display: 'grid', placeItems: 'center', color: RED, fontSize: 49, fontWeight: 300}}>
      <span style={{fontSize: 60, lineHeight: 1}}>⌗</span>
      <div style={{position: 'absolute', left: 5, right: 5, top: line, height: 3, background: RED, boxShadow: `0 0 15px ${RED}`}} />
    </div>
    <div style={{fontSize: 12, color: '#DAD9D4'}}>{ar ? 'رمز تجريبي · خطوة منح الختم' : 'Demo kodu · damga adımı'}</div>
  </div>;
};

const EndCard: React.FC<{locale: Commercial05Locale; seconds: number}> = ({locale, seconds}) => {
  const alpha = ease(37.1, 38.6, seconds);
  const ar = locale === 'ar-IQ';
  const start = 37.1;
  const catY = interpolate(seconds, [start, start + 1.3], [80, 0], clamp);
  return <div style={{position: 'absolute', inset: 0, opacity: alpha, background: CREAM, color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: BRAND.fontFamily, zIndex: 6, paddingBottom: 80, boxSizing: 'border-box'}}>
    <Img src={staticFile(BRAND.mascot)} style={{width: 178, height: 150, objectFit: 'contain', transform: `translateY(${catY}px) rotate(${interpolate(seconds, [38, 39], [-7, 0], clamp)}deg)`, filter: 'drop-shadow(0 12px 10px #0002)'}} />
    <Img src={staticFile(BRAND.logoDark)} style={{width: 410, height: 115, objectFit: 'contain', marginTop: 8}} />
    <div style={{width: 84, height: 7, borderRadius: 8, background: RED, margin: '14px 0 20px'}} />
    <div style={{fontSize: 42, lineHeight: 1.25, fontWeight: 800, textAlign: 'center', maxWidth: 900}} dir={ar ? 'rtl' : 'ltr'}>
      {ar ? 'خلي زبونك يرجعلك' : 'Müşterilerine geri dönmeleri için bir neden ver'}
    </div>
    <div style={{marginTop: 15, fontSize: 24, fontWeight: 700, color: '#62605B'}}>@getwafa</div>
    <div style={{position: 'absolute', bottom: 122, width: 560, height: 72, borderRadius: 20, background: INK, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', boxSizing: 'border-box', boxShadow: '0 13px 25px #0002'}}>
      <span style={{fontSize: 18, fontWeight: 800}}>{ar ? 'مشتل ورد · بطاقة الولاء' : 'Çiçek Evi · Sadakat kartı'}</span>
      <span style={{display: 'flex', gap: 5}}>{[0,1,2,3,4].map((i) => <Flower key={i} size={27} color={RED} />)}</span>
    </div>
  </div>;
};

const Caption: React.FC<{locale: Commercial05Locale; seconds: number; show: boolean}> = ({locale, seconds, show}) => {
  const cap = captionData[locale].find((item) => seconds * 1000 >= item.startMs && seconds * 1000 < item.endMs);
  if (!show || !cap) return null;
  const rtl = locale === 'ar-IQ';
  return <div style={{position: 'absolute', zIndex: 8, bottom: 286, left: '50%', transform: 'translateX(-50%)', maxWidth: '88%', width: 'max-content', padding: '15px 24px', boxSizing: 'border-box', borderRadius: 19, background: 'rgba(19,19,19,.94)', borderRight: `5px solid ${RED}`, boxShadow: '0 10px 32px #0005', color: '#fff', fontFamily: BRAND.fontFamily, fontSize: 35, lineHeight: 1.3, fontWeight: 750, textAlign: 'center', direction: rtl ? 'rtl' : 'ltr'}}>{cap.text}</div>;
};

const SoundMix: React.FC<{locale: Commercial05Locale; durationInFrames: number; fps: number; routeEdition?: boolean}> = ({locale, durationInFrames, fps, routeEdition = false}) => {
  const voiceFrames = Math.round((locale === 'ar-IQ' ? 42.48 : 43.52) * fps);
  const voiceAsset = locale === 'ar-IQ' ? 'commercial-05/ar/voiceover.mp3' : 'commercial-05/tr/voiceover-mix.mp3';
  return <>
    <Audio name="ElevenLabs narration" src={staticFile(voiceAsset)} durationInFrames={voiceFrames} volume={(frame) => interpolate(frame, [0, 12, voiceFrames - 18, voiceFrames], [0, 0.94, 0.94, 0], clamp)} />
    <Audio name="Licensed Mixkit music" src={staticFile('audio/tears-of-joy-michael-ramir-c.mp3')} durationInFrames={durationInFrames} volume={(frame) => interpolate(frame, [0, 24, durationInFrames - 24, durationInFrames], [0, 0.045, 0.045, 0], clamp)} />
    {AUDIO_CUES[locale].map((cue) => {
      const from = Math.round(cue.at * fps);
      const cueFrames = Math.round(cue.duration * fps);
      return <Sequence key={`${locale}-${cue.label}`} from={from} durationInFrames={cueFrames} name={`SFX · ${cue.label}`}>
        <Audio src={staticFile(`audio/sfx/${cue.file}`)} durationInFrames={cueFrames} volume={(frame) => interpolate(frame, [0, 3, cueFrames - 5, cueFrames], [0, cue.volume, cue.volume, 0], clamp)} />
      </Sequence>;
    })}
    {routeEdition && <Sequence from={Math.round(0.34 * fps)} durationInFrames={Math.round(0.8 * fps)} name="SFX · route trace reveal">
      <Audio src={staticFile('audio/sfx/soft-transition.wav')} durationInFrames={Math.round(0.8 * fps)} volume={(frame) => interpolate(frame, [0, 5, 42, 48], [0, 0.075, 0.075, 0], clamp)} />
    </Sequence>}
  </>;
};

const getPhone = (seconds: number, locale: Commercial05Locale): ScreenState => {
  const qrEnd = locale === 'ar-IQ' ? 17.4 : 17.7;
  const formEnd = locale === 'ar-IQ' ? 19.0 : 19.3;
  const scanStart = locale === 'ar-IQ' ? 21.4 : 21.5;
  if (seconds < 10.5) return 'card-3';
  if (seconds < 14.2) return 'card-3';
  if (seconds < qrEnd) return 'join-qr';
  if (seconds < formEnd) return 'form';
  if (seconds < scanStart) return 'card-3';
  if (seconds < 22.7) return 'personal-qr';
  if (seconds < 31.3) return seconds >= 23.3 ? 'card-4' : 'card-3';
  if (seconds < 35.4) return seconds >= 34.0 ? 'card-5' : 'card-4';
  return 'card-5';
};

export const WafaCommercial05: React.FC<{locale?: Commercial05Locale; showCaptions?: boolean; enableAudio?: boolean; routeEdition?: boolean}> = ({locale = 'ar-IQ', showCaptions = true, enableAudio = true, routeEdition = false}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const seconds = frame / fps;
  const beat = COMMERCIAL_05_BEATS[locale].find(({from, to}) => seconds >= from && seconds < to)?.id ?? 'brand';
  const home = ease(25.25, 25.9, seconds) * (1 - ease(30.9, 31.55, seconds));
  const sceneTransition = Math.max(
    ease(25.42, 25.68, seconds) * (1 - ease(25.68, 25.94, seconds)),
    ease(31.02, 31.28, seconds) * (1 - ease(31.28, 31.56, seconds)),
  );
  const end = ease(37.0, 38.5, seconds);
  const phoneVisible = Math.max(
    ease(4.75, 5.3, seconds) * (1 - ease(10.0, 10.55, seconds)),
    ease(14.0, 14.5, seconds) * (1 - ease(25.0, 25.5, seconds)),
    ease(27.0, 27.6, seconds) * (1 - ease(31.0, 31.55, seconds)),
    ease(31.0, 31.8, seconds) * (1 - ease(32.25, 32.8, seconds)),
    ease(33.25, 33.65, seconds) * (1 - ease(35.45, 36.0, seconds)),
  ) * (1 - end);
  const showPhone = beat === 'remember' || beat === 'join' || beat === 'stamps' || beat === 'time' || beat === 'return';
  const mode = getPhone(seconds, locale);
  const phoneX = routeEdition && beat === 'return' ? 690 : beat === 'remember' ? 76 : beat === 'time' ? 86 : 68;
  const phoneY = routeEdition && beat === 'return' ? 440 : beat === 'time' ? 540 : beat === 'remember' ? 400 : 365;
  const phoneScale = routeEdition && beat === 'return' ? 0.74 : beat === 'time' ? 0.66 : 0.82;
  const scanStart = locale === 'ar-IQ' ? 21.4 : 21.5;
  const scan = ease(scanStart, scanStart + 0.42, seconds) * (1 - ease(22.7, 23.0, seconds));
  const qa = locale === 'ar-IQ';

  return <AbsoluteFill style={{backgroundColor: '#1A242B', overflow: 'hidden', fontFamily: BRAND.fontFamily}}>
    <World seconds={seconds} width={width} height={height} locale={locale} routeEdition={routeEdition} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(9,13,16,.15) 0%,transparent 35%,rgba(8,9,10,.14) 100%)', pointerEvents: 'none'}} />
    <AbsoluteFill style={{zIndex: 2, opacity: sceneTransition, background: CREAM, pointerEvents: 'none'}} />
    {!routeEdition && <FlowerTrail seconds={seconds} visible={1 - end} />}
    {showPhone && <Phone locale={locale} state={mode} seconds={seconds} visible={phoneVisible} x={phoneX} y={phoneY} scale={phoneScale} />}
    {scan > 0.01 && <div style={{position: 'absolute', zIndex: 5, left: 70, top: 365 + scan * 300, width: 400, height: 4, background: `linear-gradient(90deg,transparent,${RED},#fff,${RED},transparent)`, boxShadow: `0 0 24px ${RED}`, opacity: scan}} />}
    {beat === 'stamps' && <MerchantScan locale={locale} seconds={seconds} />}
    {beat === 'time' && <Calendar locale={locale} seconds={seconds} opacity={home} />}
    {beat === 'turn' && <div style={{position: 'absolute', top: 500, left: '50%', transform: `translate(-50%,${(1 - ease(11, 12, seconds)) * 30}px)`, opacity: ease(11, 12, seconds) * (1 - ease(13.6, 14.2, seconds)), width: 116, height: 116, borderRadius: 100, border: `3px solid ${RED}88`, boxShadow: `0 0 48px ${RED}55`, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 72, fontWeight: 300}}>?</div>}
    {beat === 'join' && mode === 'join-qr' && <div style={{position: 'absolute', top: 610, right: 38, zIndex: 3, background: INK, color: '#fff', borderRadius: 11, padding: '9px 12px', borderRight: `4px solid ${RED}`, fontSize: 13, fontFamily: BRAND.fontFamily, fontWeight: 800}}>{qa ? 'QR الانضمام · توضيحي' : 'Katılım QR · ÖRNEK'}</div>}
    <Caption locale={locale} seconds={seconds} show={showCaptions} />
    <EndCard locale={locale} seconds={seconds} />
    {enableAudio && <SoundMix locale={locale} durationInFrames={COMMERCIAL_05_BEATS[locale].at(-1)!.to * fps} fps={fps} routeEdition={routeEdition} />}
  </AbsoluteFill>;
};
