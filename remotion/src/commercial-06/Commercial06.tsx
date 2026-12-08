import React, {useLayoutEffect, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {Audio} from '@remotion/media';
import {CatmullRomCurve3, CanvasTexture, SRGBColorSpace, Vector3} from 'three';
import {
  AbsoluteFill, Img, interpolate, interpolateColors, Sequence, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import {BRAND} from '../config/brand';
import '../brandFont';
import {COMMERCIAL_06_FPS, COMMERCIAL_06_HEIGHT, COMMERCIAL_06_WIDTH, type Commercial06Locale} from './timeline';
import beatsAr from './beats-ar.json';
import beatsTr from './beats-tr.json';
import captionsAr from './captions-ar.json';
import captionsTr from './captions-tr.json';

const INK = BRAND.colors.charcoal;
const RED = BRAND.colors.red;
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
type SceneId = 'daily-route' | 'missed-passes' | 'first-wash-and-join' | 'digital-card' | 'return-journey' | 'owner-question' | 'wafa-signature';
type Cue = {text: string; startMs: number; endMs: number; timestampMs: number | null; confidence: number | null; scene: SceneId};
type BeatData = {locale: string; durationSeconds: number; sceneMarkers: Record<SceneId, {fromSeconds: number; toSeconds: number}>};
const BEATS: Record<Commercial06Locale, BeatData> = {'ar-IQ': beatsAr as BeatData, 'tr-TR': beatsTr as BeatData};
const CUES: Record<Commercial06Locale, Cue[]> = {'ar-IQ': captionsAr as Cue[], 'tr-TR': captionsTr as Cue[]};

const sCurve = (x: number) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};
const range = (s: number, a: number, b: number) => sCurve((s - a) / (b - a));
const sceneStart = (locale: Commercial06Locale, id: SceneId) => BEATS[locale].sceneMarkers[id].fromSeconds;
const sceneEnd = (locale: Commercial06Locale, id: SceneId) => BEATS[locale].sceneMarkers[id].toSeconds;
const captionStart = (locale: Commercial06Locale, arText: string, trText: string, fallback: number) => (
  CUES[locale].find((cue) => cue.text.includes(locale === 'ar-IQ' ? arText : trText))?.startMs ?? fallback * 1000
) / 1000;

const makeRoadPath = () => new CatmullRomCurve3([
  new Vector3(-4.45, 0.14, -9.1), new Vector3(-4.45, 0.14, -6.8),
  new Vector3(-4.45, 0.14, -3.6), new Vector3(-4.45, 0.14, -0.5),
  new Vector3(-2.7, 0.14, -0.5), new Vector3(0, 0.14, -0.5),
  new Vector3(3.9, 0.14, -0.5), new Vector3(4.35, 0.14, 1.1),
  new Vector3(4.35, 0.14, 4.2), new Vector3(4.35, 0.14, 8.8),
], false, 'centripetal');
const ROAD = makeRoadPath();
const WASH_TURN = new CatmullRomCurve3([
  new Vector3(4.35, 0.17, 0.8), new Vector3(4.35, 0.17, -0.5),
  new Vector3(2.5, 0.17, -0.5), new Vector3(0.8, 0.17, -0.5),
  new Vector3(-0.3, 0.17, -0.5), new Vector3(-1.25, 0.17, 0.3),
  new Vector3(-1.25, 0.17, 1.5),
], false, 'centripetal');
const RETURN_TURN = new CatmullRomCurve3([
  new Vector3(-4.45, 0.17, -9.1), new Vector3(-4.45, 0.17, -6.8),
  new Vector3(-4.45, 0.17, -3.6), new Vector3(-4.45, 0.17, -0.5),
  new Vector3(-2.7, 0.17, -0.5), new Vector3(0, 0.17, -0.5),
  new Vector3(0.9, 0.17, -0.5), new Vector3(-0.25, 0.17, -0.5),
  new Vector3(-1.25, 0.17, 0.3), new Vector3(-1.25, 0.17, 1.5),
], false, 'centripetal');

const Box: React.FC<{position: [number, number, number]; size: [number, number, number]; color: string; roughness?: number}> = ({position, size, color, roughness = 0.82}) => (
  <mesh position={position} castShadow receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={roughness} />
  </mesh>
);

const LandmarkLabel: React.FC<{text: string; x: number; z: number; tone?: 'dark' | 'red' | 'light'}> = ({text, x, z, tone = 'dark'}) => {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024; canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const bg = tone === 'red' ? '#E63D3A' : tone === 'light' ? '#F2F2F2' : '#131313';
    const fg = tone === 'light' ? '#131313' : '#FFFFFF';
    ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(24, 20, 976, 216, 96); ctx.fill();
    ctx.strokeStyle = tone === 'light' ? '#B5B4AF' : '#FFFFFF30'; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = fg; ctx.font = '700 104px "Noto Sans Arabic", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.direction = /[\u0600-\u06ff]/.test(text) ? 'rtl' : 'ltr';
    ctx.fillText(text, 512, 125, 900);
    const map = new CanvasTexture(canvas); map.colorSpace = SRGBColorSpace; return map;
  }, [text, tone]);
  if (!texture) return null;
  return <mesh position={[x, 0.18, z]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={8}>
    <planeGeometry args={[2.45, 0.62]} />
    <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
  </mesh>;
};

const LocationMarker: React.FC<{x: number; z: number; tone: string; size?: number}> = ({x, z, tone, size = 0.65}) => (
  <group position={[x, 0.12, z]}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[size * 0.8, 0.045, 8, 36]} />
      <meshBasicMaterial color={tone} transparent opacity={0.85} />
    </mesh>
    <mesh position={[0, 0.27, 0]} castShadow>
      <cylinderGeometry args={[0.13, 0.34, 0.5, 18]} />
      <meshStandardMaterial color={tone} roughness={0.48} />
    </mesh>
    <mesh position={[0, 0.56, 0]}>
      <sphereGeometry args={[0.18, 18, 14]} />
      <meshStandardMaterial color="#F2F2F2" roughness={0.36} />
    </mesh>
    <mesh position={[0, 0.68, 0.02]}>
      <sphereGeometry args={[0.065, 12, 10]} />
      <meshBasicMaterial color={tone} />
    </mesh>
  </group>
);

const House: React.FC<{x: number; z: number}> = ({x, z}) => (
  <group position={[x, 0, z]}>
    <Box position={[0, 0.54, 0]} size={[2.25, 1.08, 2.2]} color="#D9C9AE" />
    <Box position={[0, 1.12, 0]} size={[2.42, 0.18, 2.34]} color="#EDE6D9" />
    <Box position={[-0.42, 1.23, 0.16]} size={[0.28, 0.12, 0.36]} color="#96785E" />
    <Box position={[0.44, 1.23, -0.45]} size={[0.31, 0.12, 0.4]} color="#8DA5A4" />
    <Box position={[0.78, 1.26, 0.74]} size={[0.42, 0.13, 0.42]} color="#B17D5C" />
    <Box position={[-0.2, 1.24, -0.9]} size={[0.5, 0.18, 0.22]} color="#473B35" />
  </group>
);

const Office: React.FC<{x: number; z: number}> = ({x, z}) => (
  <group position={[x, 0, z]}>
    <Box position={[0, 1.25, 0]} size={[2.4, 2.5, 2.4]} color="#758582" />
    <Box position={[0, 2.55, 0]} size={[2.55, 0.16, 2.55]} color="#323A3A" />
    {[-0.68, 0, 0.68].flatMap((px) => [-0.7, 0, 0.7].map((pz) => (
      <Box key={`${px}-${pz}`} position={[px, 2.65, pz]} size={[0.38, 0.08, 0.38]} color={(px + pz) % 2 ? '#D8B988' : '#9EB9B7'} />
    )))}
    <Box position={[0.65, 2.7, -0.88]} size={[0.42, 0.14, 0.42]} color="#C3C2B7" />
    <Box position={[-0.72, 2.68, 0.85]} size={[0.43, 0.12, 0.34]} color="#454C49" />
  </group>
);

const CarWash: React.FC<{x: number; z: number; seconds: number; active: number; locale: Commercial06Locale}> = ({x, z, seconds, active, locale}) => {
  const foam = Array.from({length: 13}, (_, i) => {
    const a = i * 1.83;
    const radius = 1.3 + (i % 3) * 0.24;
    const lift = (Math.sin(seconds * 6 + i * 1.4) + 1) * 0.35;
    return {i, px: Math.cos(a) * radius, pz: Math.sin(a) * radius, lift};
  });
  return <group position={[x, 0, z]}>
    <Box position={[0, 0.06, 0]} size={[3.9, 0.12, 3.2]} color="#C9C2B7" />
    <Box position={[0, 1.18, -1.54]} size={[4.12, 0.18, 0.34]} color="#33302D" />
    <Box position={[-1.89, 1.18, 0]} size={[0.34, 0.18, 2.76]} color="#33302D" />
    <Box position={[1.89, 1.18, 0]} size={[0.34, 0.18, 2.76]} color="#33302D" />
    <Box position={[0, 1.18, 1.54]} size={[4.12, 0.18, 0.34]} color="#33302D" />
    <Box position={[0, 1.31, 1.54]} size={[4.0, 0.09, 0.3]} color={RED} />
    <Box position={[-1.72, 1.75, 0.46]} size={[0.38, 2.48, 0.42]} color="#393937" />
    <Box position={[1.72, 1.75, 0.46]} size={[0.38, 2.48, 0.42]} color="#393937" />
    <Box position={[0, 2.94, 0.46]} size={[3.8, 0.42, 0.45]} color="#242424" />
    <Box position={[0, 2.96, 0.22]} size={[3.38, 0.12, 0.07]} color={RED} />
    <Box position={[0, 2.14, -0.55]} size={[2.78, 0.12, 0.48]} color="#E3DDD1" />
    <Box position={[0, 1.25, 1.2]} size={[1.0, 0.08, 0.68]} color="#484744" />
    <LocationMarker x={-2.3} z={0.1} tone={RED} size={0.48} />
    <LandmarkLabel text={locale === 'ar-IQ' ? 'مغسلة النبع' : 'Pırıl Oto Yıkama'} x={0} z={-2.45} tone="red" />
    {active > 0 && foam.map(({i, px, pz, lift}) => <mesh key={i} position={[px, 0.62 + lift, pz]} scale={0.38 + (i % 3) * 0.09}>
      <sphereGeometry args={[0.34, 14, 10]} />
      <meshStandardMaterial color={i % 2 ? '#E7F0EF' : '#F5F2EC'} transparent opacity={active * (0.55 + 0.35 * Math.sin(seconds * 4 + i) ** 2)} roughness={0.3} />
    </mesh>)}
    {active > 0.08 && [-1.0, -0.35, 0.35, 1.0].map((px, i) => <mesh key={`spray-${i}`} position={[px, 1.65 + Math.sin(seconds * 7 + i) * 0.08, 0.25]} rotation={[0.08 * (i - 1.5), 0, 0.11 * (i - 1.5)]}>
      <cylinderGeometry args={[0.035, 0.065, 1.36, 8]} />
      <meshStandardMaterial color="#8FC8CD" transparent opacity={active * 0.42} roughness={0.2} />
    </mesh>)}
  </group>;
};

const Tree: React.FC<{x: number; z: number; tone?: string; scale?: number}> = ({x, z, tone = '#597367', scale = 1}) => (
  <group position={[x, 0, z]} scale={scale}>
    <mesh position={[0, 0.24, 0]} castShadow><cylinderGeometry args={[0.16, 0.22, 0.48, 10]} /><meshStandardMaterial color="#594437" /></mesh>
    {[[-0.22, 0.7, 0.1], [0.17, 0.82, -0.06], [0, 1.07, 0.18], [0.02, 0.72, -0.27]].map(([px, py, pz], i) => (
      <mesh key={i} position={[px, py, pz]} castShadow>
        <sphereGeometry args={[i === 2 ? 0.57 : 0.44, 14, 12]} />
        <meshStandardMaterial color={tone} roughness={0.95} />
      </mesh>
    ))}
  </group>
);

const Park: React.FC<{x: number; z: number; flip?: boolean}> = ({x, z, flip = false}) => (
  <group position={[x, 0, z]}>
    <Box position={[0, 0.03, 0]} size={[2.95, 0.08, 3.2]} color="#A3AD95" />
    <Box position={[0, 0.08, 0]} size={[1.18, 0.04, 2.95]} color="#D8D3C6" />
    <Tree x={flip ? -0.84 : 0.8} z={-0.92} scale={0.7} />
    <Tree x={flip ? 0.78 : -0.8} z={0.88} tone="#50695F" scale={0.78} />
  </group>
);

const MiniCar: React.FC<{position: [number, number, number]; rotation?: number; color: string; scale?: number}> = ({position, rotation = 0, color, scale = 1}) => (
  <group position={position} rotation={[0, rotation, 0]} scale={scale}>
    <Box position={[0, 0.25, 0]} size={[0.76, 0.36, 1.45]} color={color} roughness={0.4} />
    <Box position={[0, 0.46, -0.03]} size={[0.58, 0.2, 0.62]} color="#B2C3C2" roughness={0.28} />
    {[-0.39, 0.39].flatMap((x) => [-0.48, 0.48].map((z) => <Box key={`${x}-${z}`} position={[x, 0.14, z]} size={[0.12, 0.2, 0.28]} color="#242525" />))}
    <mesh position={[-0.22, 0.31, 0.72]}><sphereGeometry args={[0.065, 10, 8]} /><meshBasicMaterial color="#F7E7C2" /></mesh>
    <mesh position={[0.22, 0.31, 0.72]}><sphereGeometry args={[0.065, 10, 8]} /><meshBasicMaterial color="#F7E7C2" /></mesh>
  </group>
);

const CommuterCar: React.FC<{seconds: number; locale: Commercial06Locale}> = ({seconds, locale}) => {
  const missedFrom = sceneStart(locale, 'missed-passes');
  const missedTo = sceneEnd(locale, 'missed-passes');
  const washFrom = sceneStart(locale, 'first-wash-and-join');
  const cardFrom = sceneStart(locale, 'digital-card');
  const returnFrom = sceneStart(locale, 'return-journey');
  const returnTo = sceneEnd(locale, 'return-journey');
  const washFade = range(seconds, washFrom - 0.15, washFrom + 0.55);
  const returnFade = range(seconds, returnFrom - 0.15, returnFrom + 0.8);
  let pos: Vector3;
  let tangent: Vector3;
  if (seconds >= washFrom && seconds < cardFrom) {
    const p = range(seconds, washFrom + 0.7, washFrom + 2.4);
    pos = WASH_TURN.getPoint(p);
    tangent = WASH_TURN.getTangent(p);
    if (seconds > washFrom + 2.4) {
      pos = new Vector3(-1.2 + Math.sin(seconds * 1.6) * 0.03, 0.17, 1.5);
      if (seconds > washFrom + 3.7) pos.y += (Math.sin(seconds * 6) + 1) * 0.02;
      tangent = new Vector3(1, 0, 0);
    }
  } else if (seconds >= cardFrom && seconds < returnFrom) {
    const p = 1 - range(seconds, cardFrom, returnFrom);
    pos = RETURN_TURN.getPoint(p);
    tangent = RETURN_TURN.getTangent(p).multiplyScalar(-1);
  } else if (seconds >= returnFrom) {
    const p = range(seconds, returnFrom + 0.6, returnTo - 0.2);
    pos = RETURN_TURN.getPoint(p);
    tangent = RETURN_TURN.getTangent(p);
  } else {
    const firstFrom = sceneStart(locale, 'daily-route');
    const firstTo = sceneEnd(locale, 'daily-route');
    const travel = seconds < missedFrom ? range(seconds, firstFrom + 0.6, firstTo - 0.25) : 0;
    const loop = seconds >= missedFrom ? ((seconds - missedFrom) / Math.max(0.2, missedTo - missedFrom)) : 0;
    const p = seconds < missedFrom ? travel * 0.98 : (0.08 + loop * 2.6) % 0.96;
    pos = ROAD.getPoint(p);
    tangent = ROAD.getTangent(p);
  }
  const yaw = Math.atan2(tangent.x, tangent.z);
  const clean = range(seconds, washFrom + 2.8, washFrom + 4.8);
  const body = clean > 0.5 ? '#E8E4D8' : '#B45648';
  const glow = (1 - washFade) * (seconds < missedFrom ? 0.48 : 0.18) + (returnFade * 0.48);
  return <group position={[pos.x, pos.y + 0.07, pos.z]} rotation={[0, yaw, 0]}>
    <group scale={0.9}>
      <MiniCar position={[0, 0, 0]} color={body} />
      <mesh position={[0, 0.08, -0.82]}>
        <sphereGeometry args={[0.2 + glow * 0.12, 16, 12]} />
        <meshBasicMaterial color={RED} transparent opacity={glow} />
      </mesh>
      {seconds >= washFrom && seconds < returnFrom && Array.from({length: 7}, (_, i) => {
        const t = seconds * 3.2 + i * 1.8;
        return <mesh key={i} position={[Math.sin(t) * 1.04, 0.46 + Math.abs(Math.cos(t)) * 0.82, -0.45 + (i % 3) * 0.34]}>
          <sphereGeometry args={[0.1 + (i % 2) * 0.04, 10, 8]} />
          <meshStandardMaterial color="#F2F2F2" transparent opacity={0.75 * (1 - clean * 0.35)} roughness={0.28} />
        </mesh>;
      })}
    </group>
  </group>;
};

const RouteTrace: React.FC<{seconds: number; locale: Commercial06Locale}> = ({seconds, locale}) => {
  const routeFrom = sceneStart(locale, 'daily-route');
  const missedFrom = sceneStart(locale, 'missed-passes');
  const missedTo = sceneEnd(locale, 'missed-passes');
  const returnFrom = sceneStart(locale, 'return-journey');
  const returning = seconds >= returnFrom;
  const progress = returning
    ? range(seconds, returnFrom + 0.35, sceneEnd(locale, 'return-journey') - 0.25)
    : seconds < missedFrom
      ? range(seconds, routeFrom + 0.3, sceneEnd(locale, 'daily-route'))
      : (seconds - missedFrom) / Math.max(0.25, missedTo - missedFrom);
  const curve = returning ? RETURN_TURN : ROAD;
  const n = 54;
  const visibleUntil = Math.floor(Math.max(0, Math.min(1, progress)) * (n - 1));
  return <group>
    {Array.from({length: n}, (_, i) => {
      const p = i / (n - 1);
      const point = curve.getPoint(p);
      const active = i <= visibleUntil;
      return <mesh key={i} position={[point.x, 0.17, point.z]}>
        <sphereGeometry args={[i % 5 === 0 ? 0.085 : 0.052, 10, 8]} />
        <meshBasicMaterial color={active ? RED : '#E8E2D6'} transparent opacity={active ? 0.92 : 0.14} />
      </mesh>;
    })}
  </group>;
};

const CityGround: React.FC<{seconds: number; locale: Commercial06Locale}> = ({seconds, locale}) => {
  const washFrom = sceneStart(locale, 'first-wash-and-join');
  const washTo = sceneEnd(locale, 'first-wash-and-join');
  const washActive = range(seconds, washFrom + 1.0, washFrom + 2.6) * (1 - range(seconds, washTo - 1.6, washTo));
  const initialDark = range(seconds, sceneStart(locale, 'missed-passes'), sceneEnd(locale, 'missed-passes'));
  const night = 0.12 + initialDark * 0.62;
  const groundTone = interpolateColors(night, [0.12, 0.74], ['#A7A99D', '#747C79']);
  return <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]} receiveShadow>
      <planeGeometry args={[13.2, 24.5]} />
      <meshStandardMaterial color={groundTone} roughness={0.98} />
    </mesh>
    <mesh position={[0, -0.26, 0]}>
      <boxGeometry args={[13.35, 0.12, 24.65]} />
      <meshStandardMaterial color="#5D5A54" roughness={0.88} />
    </mesh>
    {/* Street grid: continuous lanes create a legible, true bird's-eye city plan. */}
    <Box position={[0, -0.17, -0.55]} size={[13.1, 0.08, 1.48]} color="#343838" />
    <Box position={[-4.42, -0.165, 0]} size={[1.46, 0.08, 24.5]} color="#343838" />
    <Box position={[4.34, -0.165, 1.9]} size={[1.42, 0.08, 20.4]} color="#343838" />
    <Box position={[0, -0.165, 6.1]} size={[13.0, 0.08, 1.32]} color="#414342" />
    {[-0.95, -0.38, 0.38, 0.95].map((z) => <Box key={`lane-${z}`} position={[0, -0.118, z - 0.55]} size={[0.52, 0.02, 0.045]} color="#C9C5BA" />)}
    {[-4.42, 4.34].flatMap((x) => [-7.4, -5.8, -4.2, -2.6, 1.3, 3.0, 4.7, 6.3, 7.9].map((z) => (
      <Box key={`${x}-${z}`} position={[x + (x < 0 ? 0.88 : -0.88), -0.112, z]} size={[0.04, 0.025, 0.56]} color="#DDD6C7" />
    )))}
    {/* City blocks and gardens provide texture at map scale without hiding the route. */}
    <Park x={-1.7} z={-8.7} />
    <Park x={1.25} z={6.65} flip />
    <Park x={-1.55} z={6.8} flip />
    <House x={-4.42} z={-9.0} />
    <Office x={4.34} z={8.85} />
    <CarWash x={-0.95} z={1.12} seconds={seconds} active={washActive} locale={locale} />
    {/* Mid-rise blocks, roof details and small courtyards make the town feel built. */}
    <group>
      <Box position={[-2.55, 0.67, -6.55]} size={[2.4, 1.34, 2.25]} color="#B6A791" />
      <Box position={[-2.55, 1.4, -6.55]} size={[2.5, 0.13, 2.35]} color="#574E47" />
      <Box position={[-2.2, 1.52, -6.9]} size={[0.56, 0.12, 0.48]} color="#899D9A" />
      <Box position={[1.75, 0.82, -7.5]} size={[2.0, 1.64, 2.2]} color="#87948A" />
      <Box position={[1.75, 1.7, -7.5]} size={[2.16, 0.14, 2.35]} color="#3D4240" />
      <Box position={[1.75, 1.83, -7.5]} size={[0.82, 0.1, 0.82]} color="#D4CDBD" />
      <Box position={[-2.55, 0.7, 4.1]} size={[2.35, 1.4, 2.4]} color="#887B6C" />
      <Box position={[-2.55, 1.46, 4.1]} size={[2.5, 0.14, 2.55]} color="#4B4540" />
      <Box position={[1.55, 0.65, 4.15]} size={[2.35, 1.3, 2.5]} color="#CEC2AC" />
      <Box position={[1.55, 1.36, 4.15]} size={[2.52, 0.14, 2.68]} color="#7B6959" />
      <Box position={[1.95, 1.49, 4.0]} size={[0.65, 0.08, 0.65]} color="#B2C3C2" />
      <Box position={[-2.55, 0.72, 9.0]} size={[2.32, 1.44, 2.4]} color="#938D80" />
      <Box position={[-2.55, 1.5, 9.0]} size={[2.5, 0.14, 2.55]} color="#474543" />
    </group>
    <Tree x={-0.95} z={-5.25} scale={0.75} />
    <Tree x={2.0} z={-3.5} tone="#667B66" scale={0.75} />
    <Tree x={-2.85} z={-1.75} scale={0.7} />
    <Tree x={2.3} z={2.0} tone="#4D6D63" scale={0.7} />
    <Tree x={-2.5} z={7.0} tone="#6F826A" scale={0.72} />
    <LocationMarker x={-4.42} z={-10.85} tone="#E7D3AD" />
    <LocationMarker x={4.34} z={10.3} tone="#9BB4AF" />
    <LandmarkLabel text={locale === 'ar-IQ' ? 'بيته' : 'Evi'} x={-4.42} z={-11.65} tone="light" />
    <LandmarkLabel text={locale === 'ar-IQ' ? 'دوامه' : 'İşi'} x={4.34} z={11.05} tone="light" />
    {/* Passing traffic adds life; commute car remains the only route protagonist. */}
    <MiniCar position={[-5.55, 0.02, 5.8]} rotation={Math.PI / 2} color="#778C89" scale={0.72} />
    <MiniCar position={[5.45, 0.02, -8.1]} rotation={Math.PI / 2} color="#D9B784" scale={0.68} />
    <MiniCar position={[2.3, 0.02, 6.1]} rotation={Math.PI / 2} color="#6F6B67" scale={0.64} />
    <RouteTrace seconds={seconds} locale={locale} />
    <CommuterCar seconds={seconds} locale={locale} />
  </group>;
};

const CameraDirector: React.FC<{seconds: number; locale: Commercial06Locale}> = ({seconds, locale}) => {
  const {camera} = useThree();
  const wash = range(seconds, sceneStart(locale, 'first-wash-and-join'), sceneStart(locale, 'first-wash-and-join') + 2.8) * (1 - range(seconds, sceneEnd(locale, 'first-wash-and-join') - 1.1, sceneEnd(locale, 'first-wash-and-join') + 0.4));
  const washClose = range(seconds, sceneStart(locale, 'first-wash-and-join') + 0.7, sceneStart(locale, 'first-wash-and-join') + 1.9) * (1 - range(seconds, sceneStart(locale, 'first-wash-and-join') + 2.5, sceneStart(locale, 'first-wash-and-join') + 3.3));
  const close = range(seconds, sceneStart(locale, 'digital-card'), sceneStart(locale, 'digital-card') + 0.7);
  const ending = range(seconds, sceneStart(locale, 'wafa-signature'), sceneStart(locale, 'wafa-signature') + 1.2);
  useLayoutEffect(() => {
    const targetX = wash * -0.95 + close * -0.25;
    const targetZ = wash * 1.0 - close * 0.6;
    const opening = range(seconds, 0, 2.1);
    const distance = 40.5 - opening * 4 - wash * 4.1 + close * 1.0 + ending * 1.8;
    camera.position.set(targetX, distance * 0.91, distance * 0.34);
    camera.zoom = 1.02 + opening * 0.06 + wash * 0.24 + washClose * 0.58 + close * 0.05 - ending * 0.03;
    camera.lookAt(targetX, 0, targetZ);
    camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
  }, [camera, seconds, wash, washClose, close, ending]);
  return null;
};

const CityScene: React.FC<{seconds: number; width: number; height: number; locale: Commercial06Locale; opacity: number}> = ({seconds, width, height, locale, opacity}) => {
  const dusk = range(seconds, sceneStart(locale, 'missed-passes') + 1.2, sceneEnd(locale, 'missed-passes') - 0.2);
  return <div style={{position: 'absolute', inset: 0, opacity}}>
    <ThreeCanvas width={width} height={height} camera={{position: [0, 33, 12], fov: 36}} style={{position: 'absolute', inset: 0}} shadows>
      <color attach="background" args={['#D7D8D1']} />
      <fog attach="fog" args={['#D7D8D1', 35, 64]} />
      <ambientLight intensity={0.82 - dusk * 0.22} />
      <directionalLight position={[-10, 18, 9]} intensity={1.8 - dusk * 0.45} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      <pointLight position={[-5, 5, -3]} color="#F2D2A4" intensity={0.72 + dusk * 0.65} distance={18} />
      <pointLight position={[5, 6, 3]} color="#C9D7D2" intensity={0.4 + dusk * 0.5} distance={17} />
      <CameraDirector seconds={seconds} locale={locale} />
      <CityGround seconds={seconds} locale={locale} />
    </ThreeCanvas>
  </div>;
};

const DemoQR: React.FC<{locale: Commercial06Locale}> = ({locale}) => {
  const cells = useMemo(() => Array.from({length: 21 * 21}, (_, i) => {
    const x = i % 21; const y = Math.floor(i / 21);
    const finder = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7;
    if (finder(0, 0) || finder(14, 0) || finder(0, 14)) {
      const ox = x >= 14 ? 14 : 0; const oy = y >= 14 ? 14 : 0;
      const dx = x - ox; const dy = y - oy;
      return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
    }
    return ((x * 5 + y * 3 + x * y) % 7 < 3) && !((x + y) % 4 === 0);
  }), []);
  return <div style={{width: 250, height: 250, display: 'grid', gridTemplateColumns: 'repeat(21, 1fr)', gap: 1, background: '#fff', padding: 12, borderRadius: 18, boxShadow: '0 10px 30px #0002'}}>
    {cells.map((dark, i) => <div key={i} style={{background: dark ? '#131313' : '#fff'}} />)}
    <div style={{position: 'absolute', transform: 'translate(27px,108px)', width: 196, borderRadius: 8, background: '#F2F2F2', color: INK, fontSize: 18, lineHeight: '34px', textAlign: 'center', fontWeight: 900, letterSpacing: 3, border: '1px solid #B9B8B2'}}>{locale === 'ar-IQ' ? 'تجريبي' : 'DEMO'}</div>
  </div>;
};

const WalletCard: React.FC<{locale: Commercial06Locale; progress: number}> = ({locale, progress}) => (
  <div style={{width: 490, borderRadius: 34, background: 'linear-gradient(145deg,#242424,#111)', color: '#fff', padding: 30, boxShadow: '0 30px 85px #0008', border: '1px solid #FFFFFF28'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24}}>
      <Img src={staticFile(BRAND.logoLight)} style={{width: 130, height: 44, objectFit: 'contain'}} />
      <div style={{fontSize: 18, color: '#C8C5BE', fontWeight: 600}}>{locale === 'ar-IQ' ? 'بطاقة ولاء رقمية' : 'Dijital sadakat kartı'}</div>
    </div>
    <div style={{borderRadius: 24, background: 'linear-gradient(115deg,#373736,#242424)', padding: '25px 26px', border: '1px solid #FFFFFF20', marginBottom: 28}}>
      <div style={{fontSize: 18, color: '#B9B6AF', marginBottom: 10}}>{locale === 'ar-IQ' ? 'مغسلة النبع · مثال' : 'Pırıl Oto Yıkama · Örnek'}</div>
      <div style={{fontSize: 31, fontWeight: 800}}>{locale === 'ar-IQ' ? 'بطاقة الولاء' : 'Sadakat kartı'}</div>
      <div style={{fontSize: 17, color: '#D8D4CB', marginTop: 5}}>{locale === 'ar-IQ' ? 'مكافأة تجريبية' : 'Örnek ödül'}</div>
    </div>
    <div style={{display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 22}}>
      {Array.from({length: 5}, (_, i) => {
        const filled = i < progress;
        return <div key={i} style={{width: 63, height: 63, borderRadius: 99, background: filled ? RED : '#262626', border: filled ? '2px solid #F36A60' : '2px dashed #77746F', display: 'grid', placeItems: 'center', color: filled ? INK : '#77746F', transform: `scale(${filled && i === progress - 1 ? 1.08 : 1})`, fontSize: 32, fontWeight: 900}}>{filled ? '★' : '·'}</div>;
      })}
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', color: '#F2F2F2', fontSize: 19, fontWeight: 700, marginBottom: 26}}>
      <span>{progress} / 5</span><span>{locale === 'ar-IQ' ? 'تقدّم توضيحي' : 'Örnek ilerleme'}</span>
    </div>
    <div style={{background: '#F2F2F2', borderRadius: 24, padding: 20, display: 'grid', placeItems: 'center', gap: 12}}>
      <DemoQR locale={locale} />
      <div style={{color: '#55544F', fontSize: 16, fontWeight: 700}}>{locale === 'ar-IQ' ? 'رمز تجريبي · غير قابل للمسح' : 'Örnek QR · Taranamaz'}</div>
    </div>
  </div>
);

const PhonePresentation: React.FC<{locale: Commercial06Locale; visible: number; progress: number; isJoin: boolean}> = ({locale, visible, progress, isJoin}) => {
  const lift = (1 - visible) * 95;
  return <div style={{position: 'absolute', zIndex: 5, top: 290, left: '50%', width: 580, transform: `translate(-50%,${lift}px) scale(${0.92 + visible * 0.08})`, opacity: visible, pointerEvents: 'none'}}>
    <div style={{padding: 16, borderRadius: 56, background: 'linear-gradient(135deg,#F2F2F2,#B9B8B2 34%,#171717 47%,#363636)', boxShadow: '0 38px 100px #0008', border: '3px solid #F2F2F2'}}>
      <div style={{height: 24, borderRadius: '35px 35px 0 0', width: 104, background: '#131313', margin: '0 auto 10px'}} />
      <div style={{padding: 22, borderRadius: 34, background: '#F2F2F2', display: 'flex', justifyContent: 'center'}}>
        {isJoin ? (
          <div style={{width: 490, minHeight: 650, display: 'flex', alignItems: 'center', flexDirection: 'column', justifyContent: 'center', gap: 22}}>
            <Img src={staticFile(BRAND.logoDark)} style={{width: 180, height: 62, objectFit: 'contain'}} />
            <div style={{fontSize: 26, fontWeight: 800, color: INK, textAlign: 'center'}}>{locale === 'ar-IQ' ? 'امسح للانضمام لبرنامج الولاء' : 'Sadakat programına katıl'}</div>
            <DemoQR locale={locale} />
            <div style={{background: INK, color: '#fff', padding: '14px 20px', borderRadius: 14, fontSize: 18, fontWeight: 800}}>{locale === 'ar-IQ' ? 'رمز انضمام توضيحي' : 'Örnek katılım QR kodu'}</div>
          </div>
        ) : <WalletCard locale={locale} progress={progress} />}
      </div>
      <div style={{height: 9, width: 125, borderRadius: 9, background: '#111', margin: '12px auto 1px'}} />
    </div>
  </div>;
};

const TopHud: React.FC<{seconds: number; locale: Commercial06Locale; opacity: number}> = ({seconds, locale, opacity}) => {
  const from = sceneStart(locale, 'missed-passes');
  const to = sceneEnd(locale, 'missed-passes');
  const p = Math.max(0, Math.min(1, (seconds - from) / Math.max(0.2, to - from)));
  const values = [1, 8, 16, 24, 32, 40];
  const index = Math.min(values.length - 1, Math.floor(p * values.length));
  const count = seconds < from ? 0 : values[index];
  const show = opacity * range(seconds, from - 0.5, from + 0.5) * (1 - range(seconds, to + 0.45, to + 1.0));
  return <div style={{position: 'absolute', zIndex: 4, top: 142, right: 68, opacity: show, display: 'flex', alignItems: 'center', gap: 20, padding: '19px 26px', borderRadius: 24, color: '#fff', background: 'rgba(19,19,19,.88)', border: '1px solid #FFFFFF30', boxShadow: '0 18px 48px #0004', direction: locale === 'ar-IQ' ? 'rtl' : 'ltr'}}>
    <div style={{minWidth: 115, textAlign: 'center'}}>
      <div style={{fontSize: 65, lineHeight: '69px', fontWeight: 900, color: '#F2F2F2', fontVariantNumeric: 'tabular-nums'}}>{count}</div>
      <div style={{fontSize: 18, fontWeight: 750, color: '#E63D3A'}}>{locale === 'ar-IQ' ? 'مرور بالشهر' : 'geçiş / ay'}</div>
    </div>
    <div style={{width: 2, height: 82, background: '#FFFFFF33'}} />
    <div style={{fontSize: 17, lineHeight: 1.45, fontWeight: 700, color: '#E4E0D7'}}>
      <div>{locale === 'ar-IQ' ? 'مثال توضيحي' : 'Temsili senaryo'}</div>
      <div style={{color: '#AAA69D'}}>{locale === 'ar-IQ' ? '20 يوم عمل × رحلتين' : '20 iş günü × 2 yolculuk'}</div>
    </div>
  </div>;
};

const CaptionOverlay: React.FC<{seconds: number; locale: Commercial06Locale; visible: boolean}> = ({seconds, locale, visible}) => {
  const cue = CUES[locale].find((c) => seconds * 1000 >= c.startMs && seconds * 1000 < c.endMs);
  if (!cue || !visible) return null;
  const fade = Math.min(1, range(seconds, cue.startMs / 1000, cue.startMs / 1000 + 0.08), 1 - range(seconds, cue.endMs / 1000 - 0.08, cue.endMs / 1000));
  return <div style={{position: 'absolute', zIndex: 8, left: '50%', bottom: 212, transform: `translate(-50%,${(1 - fade) * 14}px)`, opacity: fade, maxWidth: 900, width: 'max-content', padding: '17px 28px 20px', borderRadius: 24, color: '#fff', background: 'rgba(19,19,19,.91)', borderRight: locale === 'ar-IQ' ? `6px solid ${RED}` : undefined, borderLeft: locale === 'tr-TR' ? `6px solid ${RED}` : undefined, boxShadow: '0 18px 42px #0005', fontFamily: BRAND.fontFamily, fontSize: 43, lineHeight: 1.28, fontWeight: 760, textAlign: 'center', direction: locale === 'ar-IQ' ? 'rtl' : 'ltr', whiteSpace: 'normal'}}>{cue.text}</div>;
};

const BrandEndCard: React.FC<{locale: Commercial06Locale; seconds: number; opacity: number}> = ({locale, seconds, opacity}) => {
  const lift = interpolate(1 - opacity, [0, 1], [0, 55], clamp);
  return <div style={{position: 'absolute', zIndex: 7, inset: 0, opacity, background: 'radial-gradient(ellipse at 50% 42%,#F2F2F2 0%,#DAD9D4 55%,#BFC0BA 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${lift}px)`, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', border: '1px solid #13131312', boxShadow: '0 0 0 65px #13131307,0 0 0 130px #13131305'}} />
    <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 44}}>
      <Img src={staticFile(BRAND.logoDark)} style={{width: 270, height: 116, objectFit: 'contain'}} />
    </div>
    <div style={{height: 244, width: 520, position: 'relative', display: 'grid', placeItems: 'center', marginBottom: 22}}>
      <div style={{position: 'absolute', bottom: 36, left: 66, right: 66, height: 44, borderRadius: '50%', background: '#13131324', filter: 'blur(15px)'}} />
      <MiniCar position={[0, 0.1, 0]} rotation={0.2} color="#ECE9E1" scale={1.45} />
      <Img src={staticFile(BRAND.mascot)} style={{position: 'absolute', width: 122, height: 90, objectFit: 'contain', bottom: 44, right: 85, filter: 'drop-shadow(0 12px 12px #0003)'}} />
    </div>
    <div style={{width: 395, minHeight: 92, borderRadius: 23, background: INK, color: '#F2F2F2', padding: '14px 21px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 12px 36px #13131320', marginBottom: 24}}>
      <div style={{fontSize: 18, fontWeight: 750, direction: locale === 'ar-IQ' ? 'rtl' : 'ltr'}}>{locale === 'ar-IQ' ? 'بطاقة الولاء' : 'Sadakat kartı'}<div style={{fontSize: 13, marginTop: 4, color: '#AAA69D'}}>{locale === 'ar-IQ' ? 'مكافأة تجريبية' : 'Örnek ödül'}</div></div>
      <div style={{display: 'flex', gap: 5}}>{Array.from({length: 5}, (_, i) => <span key={i} style={{width: 34, height: 34, borderRadius: 30, display: 'grid', placeItems: 'center', background: i < 4 ? RED : '#292929', color: i < 4 ? INK : '#77746F', fontSize: 18, fontWeight: 900}}>★</span>)}</div>
    </div>
    <div style={{zIndex: 2, fontSize: 55, fontWeight: 850, color: INK, textAlign: 'center', marginBottom: 20, fontFamily: BRAND.fontFamily, direction: locale === 'ar-IQ' ? 'rtl' : 'ltr'}}>
      {locale === 'ar-IQ' ? 'مو بس يمر من يمك، خلي يرجعلك' : 'Sadece önünden geçmesin, sana geri gelsin'}
    </div>
    <div style={{fontSize: 23, fontWeight: 750, letterSpacing: 5, color: RED}}>WAFA · LOYALTY</div>
    <div style={{position: 'absolute', bottom: 182, left: '50%', transform: 'translateX(-50%)', fontSize: 18, color: '#55544F', fontWeight: 700, opacity: range(seconds, sceneStart(locale, 'wafa-signature') + 1.1, sceneStart(locale, 'wafa-signature') + 1.5)}}>{locale === 'ar-IQ' ? '@getwafa' : '@getwafa'}</div>
  </div>;
};

const SoundMix: React.FC<{locale: Commercial06Locale; durationInFrames: number; fps: number}> = ({locale, durationInFrames, fps}) => {
  const start = (id: SceneId) => sceneStart(locale, id);
  const findCue = (needle: string, fallback: number) => (CUES[locale].find((cue) => cue.text.includes(needle))?.startMs ?? fallback * 1000) / 1000;
  const cues = [
    {id: 'city-open', at: 0.24, file: 'audio/sfx/soft-transition.wav', volume: 0.08},
    {id: 'counter-cycle', at: start('missed-passes') + 0.35, file: 'audio/sfx/original/01-Whoosh/whoosh-02-swosh-swoosh-whoosh-air-sound-free-high-.mp3', volume: 0.055},
    {id: 'qr-scan', at: findCue(locale === 'ar-IQ' ? 'ومسح' : 'QR kodunu', start('first-wash-and-join') + 1.5), file: 'audio/sfx/scan-sweep.wav', volume: 0.12},
    {id: 'first-stamp', at: start('digital-card') + 0.9, file: 'audio/sfx/stamp-confirm.wav', volume: 0.13},
    {id: 'return-turn', at: start('return-journey') + 0.32, file: 'audio/sfx/original/01-Whoosh/whoosh-01-deep-whoosh-1.mp3', volume: 0.055},
    {id: 'brand-reveal', at: start('wafa-signature') + 0.1, file: 'audio/sfx/wafa-reveal.wav', volume: 0.09},
  ];
  return <>
    <Sequence name="Commercial 06 narration" durationInFrames={durationInFrames} layout="none">
      <Audio src={staticFile(locale === 'ar-IQ' ? 'commercial-06/ar/voiceover.mp3' : 'commercial-06/tr/voiceover.mp3')} volume={1} />
    </Sequence>
    <Sequence name="Licensed music bed" durationInFrames={durationInFrames} layout="none">
      <Audio src={staticFile('audio/tears-of-joy-michael-ramir-c.mp3')} volume={(f) => interpolate(f, [0, 36, durationInFrames - fps * 2, durationInFrames], [0, 0.075, 0.075, 0], clamp)} />
    </Sequence>
    {cues.map((cue) => {
      const from = Math.max(0, Math.floor(cue.at * fps));
      return <Sequence key={cue.id} name={`SFX: ${cue.id}`} from={from} durationInFrames={Math.max(1, durationInFrames - from)} layout="none">
        <Audio src={staticFile(cue.file)} volume={cue.volume} />
      </Sequence>;
    })}
  </>;
};

export const WafaCommercial06: React.FC<{locale?: Commercial06Locale; showCaptions?: boolean; enableAudio?: boolean}> = ({locale = 'ar-IQ', showCaptions = true, enableAudio = true}) => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();
  const seconds = frame / fps;
  const brandStart = sceneStart(locale, 'wafa-signature');
  const endOpacity = range(seconds, brandStart, brandStart + 1.25);
  const cardStart = sceneStart(locale, 'digital-card');
  const cardEnd = sceneEnd(locale, 'digital-card');
  const joinStart = sceneStart(locale, 'first-wash-and-join');
  const qrCueStart = captionStart(locale, 'ومسح رمز الانضمام', 'Wafa\'nın katılım QR', joinStart + 3.5);
  const cardCueStart = captionStart(locale, 'وصار كرت الولاء', 'sadakat kartını telefonuna', cardStart);
  const stampCueStart = captionStart(locale, 'كل غسلة مؤهلة', 'Her uygun yıkamada', cardStart);
  const qrPhoneIn = range(seconds, qrCueStart - 0.16, qrCueStart + 0.34) * (1 - range(seconds, cardCueStart - 0.42, cardCueStart - 0.12));
  const cardPhoneIn = range(seconds, cardCueStart - 0.12, cardCueStart + 0.18) * (1 - range(seconds, cardEnd + 0.1, cardEnd + 0.6));
  const phoneIn = Math.max(
    qrPhoneIn,
    cardPhoneIn,
    range(seconds, sceneStart(locale, 'return-journey') + 0.7, sceneStart(locale, 'return-journey') + 1.4) * (1 - range(seconds, sceneEnd(locale, 'return-journey') - 0.9, sceneEnd(locale, 'return-journey') - 0.2)),
  ) * (1 - endOpacity);
  const cardMode = seconds >= cardCueStart - 0.12 || seconds >= sceneStart(locale, 'return-journey') + 0.65;
  const progress = Math.max(0, Math.min(4, Math.floor(range(seconds, stampCueStart + 0.4, cardEnd + 0.1) * 4) + 1));
  const mapOpacity = 1 - endOpacity * 0.93;
  const hudOpacity = (1 - endOpacity) * (1 - range(seconds, sceneStart(locale, 'owner-question') + 0.2, sceneStart(locale, 'owner-question') + 0.9));
  return <AbsoluteFill style={{background: '#D7D8D1', overflow: 'hidden', fontFamily: BRAND.fontFamily}}>
    <CityScene seconds={seconds} width={width} height={height} locale={locale} opacity={mapOpacity} />
    <AbsoluteFill style={{zIndex: 2, background: `rgba(19,19,19,${phoneIn * 0.26})`, pointerEvents: 'none'}} />
    <TopHud seconds={seconds} locale={locale} opacity={hudOpacity} />
    <PhonePresentation locale={locale} visible={phoneIn} progress={progress} isJoin={!cardMode} />
    <CaptionOverlay seconds={seconds} locale={locale} visible={showCaptions && endOpacity < 0.35} />
    <BrandEndCard locale={locale} seconds={seconds} opacity={endOpacity} />
    {enableAudio && <SoundMix locale={locale} durationInFrames={durationInFrames} fps={fps} />}
  </AbsoluteFill>;
};

export const commercial06DurationFrames = (locale: Commercial06Locale) => Math.ceil((BEATS[locale].durationSeconds + 2.3) * COMMERCIAL_06_FPS);
export {COMMERCIAL_06_FPS, COMMERCIAL_06_WIDTH, COMMERCIAL_06_HEIGHT};
