import React from 'react';
import type {Caption} from '@remotion/captions';
import {Audio} from '@remotion/media';
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  Sequence,
  Track,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BRAND} from '../config/brand';
import '../brandFont';
import captionsData from '../locales/caption-timing-03-tr.json';
import {COMMERCIAL_03_AR_SCENES} from './timeline';
import {COMMERCIAL_03_TR_DURATION_SECONDS, COMMERCIAL_03_TR_SCENES, COMMERCIAL_03_TR_VOICE_SECONDS} from './timeline-tr';

type Locale = 'ar-IQ' | 'tr-TR';
type SceneProps = {seconds: number; locale: Locale};
type SceneDef = {id: string; from: number; to: number};
const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const CAPTIONS = captionsData as Caption[];
const SceneFrameScale = React.createContext(1);
const useSceneFrame = () => useCurrentFrame() / React.useContext(SceneFrameScale);
const RED = BRAND.colors.red;
const INK = BRAND.colors.charcoal;
const PAPER = BRAND.colors.lightGray;

const reveal = (frame: number, delay = 0, duration = 24) =>
  interpolate(frame - delay, [0, duration], [0, 1], {...clamp, easing: EASE});

const SceneShell: React.FC<{children: React.ReactNode; dark?: boolean}> = ({children, dark = false}) => (
  <AbsoluteFill style={{
    overflow: 'hidden',
    background: dark ? 'linear-gradient(155deg,#33322F 0%,#171716 62%,#101010 100%)' : 'linear-gradient(155deg,#F8F7F3 0%,#ECEAE5 100%)',
    color: dark ? '#F2F2F2' : INK,
    fontFamily: BRAND.fontFamily,
  }}>
    {children}
  </AbsoluteFill>
);

const SceneTransition: React.FC<{children: React.ReactNode; exitAt: number; overlapFrames: number; enterFrames: number; timeScale: number}> = ({children, exitAt, overlapFrames, enterFrames, timeScale}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = interpolate(frame, [0, enterFrames], [0, 1], {...clamp, easing: EASE});
  const leave = interpolate(frame, [exitAt * fps, exitAt * fps + overlapFrames], [1, 0], {...clamp, easing: EASE});
  return <AbsoluteFill style={{opacity: Math.min(enter, leave)}}><SceneFrameScale.Provider value={timeScale}>{children}</SceneFrameScale.Provider></AbsoluteFill>;
};

const Scissors: React.FC<{size?: number; color?: string; stroke?: number}> = ({size = 64, color = INK, stroke = 7}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
    <circle cx="25" cy="26" r="14" stroke={color} strokeWidth={stroke} />
    <circle cx="25" cy="74" r="14" stroke={color} strokeWidth={stroke} />
    <path d="M36 36 80 80M36 64 80 20M44 44 78 22M44 56 78 78" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type PersonKind = 'customer' | 'barber' | 'owner';
const Person: React.FC<{kind?: PersonKind; size?: number; coat?: string; tilt?: number}> = ({kind = 'customer', size = 260, coat = RED, tilt = 0}) => {
  const frame = useSceneFrame();
  const bob = Math.sin(frame / 11) * 3;
  const barber = kind === 'barber';
  const owner = kind === 'owner';
  return (
    <svg width={size} height={size * 1.36} viewBox="0 0 240 326" fill="none" aria-hidden="true" style={{overflow: 'visible', transform: 'rotate(' + tilt + 'deg) translateY(' + bob + 'px)'}}>
      <ellipse cx="121" cy="314" rx="79" ry="11" fill="#131313" opacity=".13" />
      <path d="M51 154Q63 124 118 124Q174 124 188 160L220 291H21z" fill={barber ? '#242423' : coat} />
      <path d="m91 145 27 30 29-30 20 143H72z" fill={barber ? '#373633' : '#F2F2F2'} opacity={barber ? '.92' : '.95'} />
      <path d="M48 183 23 237m166-54 27 54" stroke={barber ? '#242423' : coat} strokeWidth="24" strokeLinecap="round" />
      <path d="M79 281 67 307m91-26 14 26" stroke="#262625" strokeWidth="24" strokeLinecap="round" />
      <ellipse cx="120" cy="86" rx="54" ry="64" fill="#D8AD91" />
      {barber ? (
        <>
          <path d="M67 78Q59 20 117 20Q174 20 173 77L159 63 148 43Q117 67 78 51z" fill="#252423" />
          <path d="M91 100q11 9 22 0m16 0q11 9 22 0" stroke="#201F1E" strokeWidth="5" strokeLinecap="round" />
          <path d="M99 113q21 20 42 0" stroke="#30211D" strokeWidth="11" strokeLinecap="round" />
        </>
      ) : owner ? (
        <>
          <path d="M67 76Q59 18 120 20Q177 21 173 78L159 60 149 40Q116 58 78 46z" fill="#77736D" />
          <rect x="78" y="76" width="32" height="25" rx="10" stroke="#242423" strokeWidth="5" />
          <rect x="130" y="76" width="32" height="25" rx="10" stroke="#242423" strokeWidth="5" />
          <path d="M110 87h20m-31 33q20 14 41 0" stroke="#4A3931" strokeWidth="5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M64 75Q54 23 93 18Q113 4 137 17Q177 17 179 68L167 58Q161 35 149 36Q143 57 128 55Q122 39 114 36Q103 56 91 54Q82 44 75 39z" fill="#252321" />
          {[{x:70,y:42},{x:91,y:25},{x:115,y:20},{x:140,y:24},{x:162,y:43},{x:67,y:61},{x:169,y:63}].map((p) => <circle key={p.x + '-' + p.y} cx={p.x} cy={p.y} r="12" fill="#252321" />)}
          <path d="M88 88h5m51 0h5" stroke="#211F1D" strokeWidth="5" strokeLinecap="round" />
          <path d="M82 103Q92 136 120 135Q148 136 158 103Q150 146 120 149Q91 146 82 103z" fill="#312924" />
          <path d="M101 116q19 12 38 0" stroke="#D8AD91" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      <path d="M100 159h39" stroke={barber ? RED : '#DAD9D4'} strokeWidth="7" strokeLinecap="round" />
      {owner && <circle cx="120" cy="228" r="18" fill={RED} />}
    </svg>
  );
};

const Chair: React.FC<{width?: number; color?: string}> = ({width = 250, color = INK}) => (
  <svg width={width} height={width * 1.18} viewBox="0 0 260 306" fill="none" aria-hidden="true">
    <ellipse cx="131" cy="289" rx="91" ry="13" fill="#131313" opacity=".13" />
    <path d="M119 214h24l22 57h-68z" fill="#77736D" />
    <path d="M84 269h94l22 18H61z" fill="#242423" />
    <path d="M63 287h142" stroke="#77736D" strokeWidth="8" strokeLinecap="round" />
    <path d="M78 94Q85 43 130 43Q175 43 182 94L198 213H62z" fill={color} />
    <path d="M94 102h72l12 79H82z" fill="#3C3A37" />
    <path d="M96 82V54Q96 14 130 14Q164 14 164 54V82z" fill={color} />
    <path d="M108 60h44" stroke={RED} strokeWidth="7" strokeLinecap="round" />
    <path d="M64 120Q36 122 36 151v45q2 18 27 19l35-7-4-36-26 2 8-41 17-2-7-17zM196 120q28 2 28 31v45q-2 18-27 19l-35-7 4-36 26 2-8-41-17-2 7-17z" fill={color} />
  </svg>
);

const Shop: React.FC<{x?: number; y?: number; width?: number; accent?: string; tilt?: number; light?: boolean}> = ({x = 0, y = 0, width = 350, accent = RED, tilt = 0, light = true}) => (
  <svg width={width} height={width * .82} viewBox="0 0 380 310" fill="none" aria-hidden="true" style={{position: 'absolute', left: x, top: y, transform: 'rotate(' + tilt + 'deg)', filter: 'drop-shadow(0 24px 24px rgba(19,19,19,.13))'}}>
    <ellipse cx="190" cy="293" rx="164" ry="12" fill="#131313" opacity=".12" />
    <path d="M32 104 67 48h246l35 56v169H32z" fill={light ? '#FCFBF8' : '#262625'} stroke={light ? '#DAD9D4' : '#55544F'} strokeWidth="7" />
    <path d="M44 101h292v46H44z" fill={accent} />
    <path d="M47 107h46v38H47zm58 0h46v38h-46zm58 0h46v38h-46zm58 0h46v38h-46zm58 0h45v38h-45z" fill={light ? '#F7F5F0' : '#333230'} opacity=".94" />
    <path d="M45 149h290v14H45z" fill={accent} />
    <rect x="62" y="181" width="144" height="92" rx="7" fill={light ? '#EBE9E3' : '#343331'} />
    <path d="M78 266v-43q0-23 27-23t27 23v43" stroke={accent} strokeWidth="8" />
    <rect x="240" y="176" width="69" height="97" rx="7" fill={light ? '#DAD9D4' : '#3A3936'} />
    <path d="M271 273v-56q0-13 14-13t14 13v56" stroke={light ? INK : '#F2F2F2'} strokeWidth="6" />
    <rect x="107" y="67" width="166" height="23" rx="8" fill={light ? INK : '#F2F2F2'} />
    <circle cx="126" cy="78" r="6" fill={accent} />
    <path d="M144 78h107" stroke={light ? '#F2F2F2' : INK} strokeWidth="5" strokeLinecap="round" opacity=".8" />
  </svg>
);

const DemoQR: React.FC<{size: number; locale?: Locale}> = ({size, locale = 'ar-IQ'}) => {
  const cells = Array.from({length: 121}, (_, i) => ((i * 17 + Math.floor(i / 11) * 7 + 5) % 9) < 4 || (i % 11 < 3 && Math.floor(i / 11) < 3));
  return (
    <div style={{width: size, padding: size * .07, boxSizing: 'border-box', borderRadius: 18, background: '#FFFFFF', border: '1px solid #DAD9D4'}}>
      <div style={{position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(11,1fr)', aspectRatio: '1'}}>
        {cells.map((on, i) => <div key={i} style={{background: on ? INK : '#FFFFFF'}} />)}
        <div style={{position: 'absolute', inset: '42% 7%', display: 'grid', placeItems: 'center', borderRadius: 7, color: INK, background: '#FFFFFF', fontFamily: 'Arial,sans-serif', fontSize: size * .095, fontWeight: 800}}>{locale === 'tr-TR' ? 'ÖRNEK' : 'DEMO'}</div>
      </div>
    </div>
  );
};

const Phone: React.FC<{children: React.ReactNode; width?: number; rotate?: number}> = ({children, width = 500, rotate = 0}) => (
  <div style={{position: 'relative', width, height: width * 1.72, padding: 13, boxSizing: 'border-box', borderRadius: 56, background: '#141414', border: '3px solid #393836', boxShadow: '0 42px 72px rgba(19,19,19,.26)', rotate: rotate + 'deg'}}>
    <div style={{position: 'absolute', top: 22, left: '50%', width: 92, height: 17, translate: '-50% 0', borderRadius: 12, background: '#050505', zIndex: 2}} />
    <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: 44, background: '#F5F4F0'}}>{children}</div>
  </div>
);

const MiniCard: React.FC<{stamps: number; scale?: number; stampFrames?: number[]; locale?: Locale}> = ({stamps, scale = 1, stampFrames, locale = 'ar-IQ'}) => {
  const frame = useSceneFrame();
  const isTurkish = locale === 'tr-TR';
  const stampScale = (index: number) => {
    const stampFrame = stampFrames?.[index];
    if (stampFrame === undefined || index >= stamps) return 1;
    return interpolate(frame, [stampFrame, stampFrame + 10], [.55, 1], {...clamp, easing: Easing.out(Easing.back(1.35))});
  };
  return (
    <div dir={isTurkish ? 'ltr' : 'rtl'} style={{width: 570, padding: 30, boxSizing: 'border-box', borderRadius: 34, background: INK, color: '#F2F2F2', boxShadow: '0 24px 50px rgba(19,19,19,.2)', transform: 'scale(' + scale + ')', transformOrigin: 'center'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Img src={staticFile(BRAND.logoLight)} style={{width: 142, height: 42, objectFit: 'contain'}} />
        <span style={{fontSize: 21, color: '#DAD9D4'}}>{isTurkish ? 'Berber' : 'صالون حلاقة'}</span>
      </div>
      <div style={{marginTop: 20, padding: '22px 24px', borderRadius: 25, background: '#292927', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div><div style={{fontSize: 27, fontWeight: 750}}>{isTurkish ? 'Sadakat kartı' : 'بطاقة الولاء'}</div><div style={{fontSize: 20, color: '#DAD9D4', marginTop: 4}}>{isTurkish ? 'Her tıraşta bir damga' : 'حلاقة ورا حلاقة'}</div></div>
        <Img src={staticFile(BRAND.mascot)} style={{width: 120, height: 75, objectFit: 'contain'}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 13, marginTop: 24}}>
        {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{width: 77, height: 77, flex: '0 0 77px', borderRadius: '50%', display: 'grid', placeItems: 'center', background: i < stamps ? RED : 'transparent', border: i < stamps ? '0' : '2px dashed #777671', transform: 'scale(' + stampScale(i) + ')'}}>{i < stamps ? <Scissors size={43} color={INK} stroke={7} /> : i === 4 ? <span style={{fontSize: 35, color: '#DAD9D4'}}>◇</span> : null}</div>)}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 17, fontFamily: 'Arial,sans-serif', fontSize: 31, fontWeight: 800}}><span dir="ltr">{stamps} / 5</span><span dir={isTurkish ? 'ltr' : 'rtl'} style={{fontFamily: BRAND.fontFamily, fontSize: 19, color: '#DAD9D4'}}>{isTurkish ? '5 damga = ücretsiz tıraş' : '٥ أختام = حلاقة هدية'}</span></div>
    </div>
  );
};

const Scene01: React.FC<SceneProps> = ({locale}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const zoom = interpolate(f, [0, 4.6 * fps], [.96, 1.06], {...clamp, easing: EASE});
  const shopIn = interpolate(f, [.35 * fps, .68 * fps], [.55, 1], {...clamp, easing: Easing.out(Easing.back(1.15))});
  const chairIn = interpolate(f, [.78 * fps, 1.02 * fps], [.45, 1], {...clamp, easing: Easing.out(Easing.back(1.2))});
  const calendarIn = interpolate(f, [1.36 * fps, 1.5 * fps], [.55, 1], {...clamp, easing: Easing.out(Easing.back(1.25))});
  const dayProgress = interpolate(f, [1.42 * fps, 2.2 * fps], [0, 13], {...clamp, easing: Easing.linear});
  const day = Math.max(1, Math.min(14, Math.floor(dayProgress) + 1));
  const journey = interpolate(f, [2.2 * fps, 4.5 * fps], [0, 1], {...clamp, easing: EASE});
  const walk = interpolate(f, [2.2 * fps, 4.5 * fps], [0, 145], {...clamp, easing: EASE});
  const scissors = interpolate(f, [.82 * fps, 1.02 * fps], [.4, 1], {...clamp, easing: Easing.out(Easing.back(1.3))});
  const date = locale === 'tr-TR' ? String(day) : ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠', '١١', '١٢', '١٣', '١٤'][day - 1];
  return (
    <SceneShell>
      <div style={{position: 'absolute', inset: '0 0 440px', scale: zoom, transformOrigin: '50% 55%'}}>
        <div style={{position: 'absolute', top: 290, left: -70, width: 1220, height: 820, borderRadius: '50%', background: 'radial-gradient(ellipse,#F4EDE1 0%,#E6DED1 70%,transparent 71%)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 1190, height: 480, background: 'linear-gradient(180deg,#DAD6CE,#BBB7AE)'}} />
        <div style={{position: 'absolute', top: 550, left: 25, scale: shopIn, opacity: shopIn}}><Shop width={440} accent="#77736D" tilt={-2} /></div>
        <div style={{position: 'absolute', top: 600, right: 8, width: 280, height: 400, borderRadius: 150, background: '#D6CCC0', border: '18px solid #F8F7F3', boxShadow: '0 25px 45px rgba(19,19,19,.13)', opacity: interpolate(f, [1.1 * fps, 1.42 * fps], [0, .8], {...clamp})}} />
        <svg viewBox="0 0 1080 420" style={{position: 'absolute', top: 930, left: 0, width: 1080, height: 420, opacity: journey}}>
          <path d="M240 260 C405 130 520 315 665 210 S840 100 995 178" fill="none" stroke="#F8F7F3" strokeWidth="10" strokeDasharray="4 22" strokeLinecap="round" />
          <path d="M240 260 C405 130 520 315 665 210 S840 100 995 178" fill="none" stroke={RED} strokeWidth="8" strokeDasharray={900 * journey + ' 1200'} strokeLinecap="round" />
          {[0, 1, 2].map((i) => <circle key={i} cx={[240, 665, 995][i]} cy={[260, 210, 178][i]} r="17" fill={i === 0 ? RED : '#F8F7F3'} stroke={RED} strokeWidth="5" opacity={journey} />)}
        </svg>
        <div style={{position: 'absolute', left: 390 + walk, top: 875, scale: interpolate(f, [0, 18], [.8, 1], {...clamp, easing: Easing.out(Easing.back(1.08))})}}><Person size={330} /></div>
        <div style={{position: 'absolute', left: 160, top: 1175, scale: chairIn, opacity: chairIn}}><Chair width={260} /></div>
        <div style={{position: 'absolute', right: 148, top: 365, width: 210, height: 230, borderRadius: 25, background: '#FCFBF8', boxShadow: '0 22px 42px rgba(19,19,19,.14)', rotate: Math.sin(f / 5) * 2 + 'deg', scale: calendarIn, opacity: calendarIn}}>
          <div style={{height: 43, background: RED, borderRadius: '25px 25px 0 0'}} />
          <div style={{fontFamily: 'Arial,sans-serif', fontSize: 95, fontWeight: 800, textAlign: 'center', marginTop: 18, color: INK}}>{date}</div>
          <div dir={locale === 'tr-TR' ? 'ltr' : 'rtl'} style={{textAlign: 'center', marginTop: -2, color: '#77736D', fontSize: 20}}>{locale === 'tr-TR' ? 'gün' : 'يوم'}</div>
          <div style={{display: 'flex', justifyContent: 'center', gap: 4, marginTop: 8}}>{Array.from({length: 14}, (_, n) => <i key={n} style={{width: 8, height: 8, borderRadius: '50%', background: n < day ? RED : '#DAD9D4'}} />)}</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 330, left: 70, width: 130, height: 130, display: 'grid', placeItems: 'center', borderRadius: '50%', background: '#FFFFFF', boxShadow: '0 20px 42px rgba(19,19,19,.13)', scale: scissors, opacity: scissors}}><Scissors size={76} color={RED} /></div>
    </SceneShell>
  );
};

const Scene02: React.FC<SceneProps> = ({seconds}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const secondAt = 2.26 * fps;
  const thirdAt = 3.64 * fps;
  const first = interpolate(f, [.38 * fps, .62 * fps], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.15))});
  const second = interpolate(f, [secondAt, secondAt + 16], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.2))});
  const third = interpolate(f, [thirdAt, thirdAt + 16], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.2))});
  const x = interpolate(f, [0, secondAt, thirdAt, seconds * fps], [65, 410, 760, 800], {...clamp, easing: EASE});
  const route = interpolate(f, [0, secondAt, thirdAt, seconds * fps], [0, .34, .68, 1], {...clamp});
  return (
    <SceneShell>
      <div style={{position: 'absolute', top: 430, left: -15, right: -15, height: 1020, borderRadius: 60, background: 'linear-gradient(180deg,#E6E0D7 0%,#E8E5DF 60%,#C7C2BA 60%,#BDB8AF 100%)'}} />
      <div style={{position: 'absolute', top: 505, left: 26, width: 300, height: 246, scale: first, opacity: first, translate: '0px ' + (72 * (1 - first)) + 'px'}}><Shop width={300} accent={RED} tilt={-2} /></div>
      <div style={{position: 'absolute', top: 485, left: 390, width: 300, height: 246, scale: second, opacity: second, translate: '0px ' + (72 * (1 - second)) + 'px'}}><Shop width={300} accent="#77736D" tilt={1} /></div>
      <div style={{position: 'absolute', top: 505, left: 754, width: 300, height: 246, scale: third, opacity: third, translate: '0px ' + (72 * (1 - third)) + 'px'}}><Shop width={300} accent="#252423" tilt={-1} /></div>
      <svg viewBox="0 0 1080 580" style={{position: 'absolute', top: 830, left: 0, width: 1080, height: 580}}>
        <path d="M135 460 C265 310 386 472 512 386 S740 326 947 440" fill="none" stroke="#A6A199" strokeWidth="10" strokeDasharray="4 24" strokeLinecap="round" />
        <path d="M135 460 C265 310 386 472 512 386 S740 326 947 440" fill="none" stroke={RED} strokeWidth="9" strokeDasharray={1100 * route + ' 1300'} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: x, top: 1010 + Math.sin(f / 8) * 5, zIndex: 2, filter: 'drop-shadow(0 17px 18px rgba(19,19,19,.16))'}}><Person size={220} tilt={-3} /></div>
      <div style={{position: 'absolute', top: 1000, left: 500, scale: interpolate(f, [secondAt, secondAt + 18], [.55, 1], {...clamp, easing: Easing.out(Easing.back(1.3))}), opacity: second}}><Chair width={150} /></div>
      {[first, second, third].map((progress, i) => <div key={i} style={{position: 'absolute', top: 464, left: [143, 509, 873][i], width: 38, height: 38, borderRadius: '50%', background: RED, border: '5px solid #FFFFFF', boxShadow: '0 10px 24px rgba(19,19,19,.18)', scale: progress, opacity: progress}} />)}
    </SceneShell>
  );
};

const Scene03: React.FC<SceneProps> = ({locale}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const scan = interpolate(f, [7 * fps, 7.42 * fps], [0, 1], {...clamp, easing: EASE});
  const mirror = interpolate(f, [3.42 * fps, 3.88 * fps], [0, 1], {...clamp, easing: EASE});
  const moveIn = interpolate(f, [1.7 * fps, 3.42 * fps], [120, 520], {...clamp, easing: EASE});
  const shopScale = interpolate(f, [0, 3.88 * fps], [1, 1.08], {...clamp, easing: EASE});
  const qr = interpolate(f, [6.18 * fps, 6.38 * fps], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.25))});
  const phone = interpolate(f, [6.38 * fps, 6.62 * fps], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.2))});
  const pointer = interpolate(f, [5.04 * fps, 5.22 * fps, 6.45 * fps, 6.7 * fps], [0, 1, 1, 0], {...clamp, easing: EASE});
  return (
    <SceneShell>
      <div style={{position: 'absolute', inset: '330px 0 370px', background: 'linear-gradient(135deg,#D8D3CA 0%,#EBE8E1 55%,#C5BEB4 100%)'}} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - mirror, scale: shopScale, transformOrigin: '50% 55%'}}>
        <div style={{position: 'absolute', top: 430, left: 0, right: 0, height: 980, borderRadius: '0 0 70px 70px', background: 'linear-gradient(180deg,#D9D4CB 0%,#ECE9E2 61%,#C8C2B8 62%)'}} />
        <div style={{position: 'absolute', top: 530, left: 278}}><Shop width={530} accent={RED} tilt={-1} /></div>
        <div style={{position: 'absolute', top: 438, left: 405, width: 270, height: 82, display: 'grid', placeItems: 'center', scale: interpolate(f, [2.78 * fps, 3.02 * fps], [.65, 1], {...clamp, easing: Easing.out(Easing.back(1.2))}), opacity: interpolate(f, [2.78 * fps, 2.98 * fps], [0, 1], {...clamp})}}>
          <Img src={staticFile(BRAND.logoDark)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
        </div>
        <div style={{position: 'absolute', left: moveIn, top: 1000, scale: reveal(f, .05 * fps, 20), filter: 'drop-shadow(0 18px 20px rgba(19,19,19,.16))'}}><Person size={250} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1350, height: 220, background: 'linear-gradient(180deg,rgba(190,185,176,.2),#BDB8AF)'}} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: mirror, scale: interpolate(f, [3.42 * fps, 7.45 * fps], [.88, 1.05], {...clamp, easing: EASE}), transformOrigin: '53% 52%'}}>
        <div style={{position: 'absolute', inset: '330px 0 370px', background: 'linear-gradient(135deg,#D8D3CA 0%,#EBE8E1 55%,#C5BEB4 100%)'}} />
        <div style={{position: 'absolute', top: 430, left: 72, width: 640, height: 820, borderRadius: 320, background: '#F8F7F3', border: '22px solid #DAD9D4', boxShadow: '0 32px 70px rgba(19,19,19,.16)'}} />
        <div style={{position: 'absolute', top: 530, left: 130, width: 525, height: 660, borderRadius: 275, overflow: 'hidden', background: 'linear-gradient(180deg,#B9C0BF,#EFECE6 58%,#D7D1C8 59%)'}}>
          <div style={{position: 'absolute', left: 46, bottom: 35}}><Person kind="customer" size={280} /></div>
          <div style={{position: 'absolute', right: -18, bottom: 34}}><Person kind="barber" size={240} coat={INK} /></div>
          <div style={{position: 'absolute', top: 65, left: 88, width: 260, height: 285, borderRadius: 24, background: 'rgba(250,249,245,.62)', border: '3px solid rgba(255,255,255,.9)'}} />
        </div>
        <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, width: 1080, height: 1920, opacity: pointer}}>
          <path d="M555 966Q488 822 350 635" fill="none" stroke={RED} strokeWidth="7" strokeDasharray={420 * pointer + ' 500'} strokeLinecap="round" />
          <path d="m366 652-20-32-7 37" fill="none" stroke={RED} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{position: 'absolute', top: 550, left: 207, rotate: '-6deg', scale: .55 + qr * .45, opacity: qr}}><DemoQR size={150} locale={locale} /></div>
        <div style={{position: 'absolute', left: 207, width: 150, top: 550 + scan * 100, height: 5, background: RED, boxShadow: '0 0 24px rgba(230,61,58,.8)', opacity: scan > 0 && scan < .98 ? 1 : 0}} />
        <div style={{position: 'absolute', top: 1055, right: 72, zIndex: 3, rotate: '-22deg', scale: .45 + phone * .55, opacity: phone, translate: '0px ' + (60 * (1 - phone)) + 'px'}}><Phone width={210} rotate={0}><div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center'}}><DemoQR size={120} locale={locale} /></div></Phone></div>
      </div>
    </SceneShell>
  );
};

const Scene04: React.FC<SceneProps> = ({locale}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const arrive = interpolate(f - 8, [0, 36], [85, 0], {...clamp, easing: EASE});
  const card = interpolate(f - 37, [0, 28], [.78, 1], {...clamp, easing: Easing.out(Easing.back(1.12))});
  const stampTimes = [4.97, 5.8, 6.26, 6.72, 7.19];
  const stampFrames = stampTimes.map((time) => time * fps);
  const stamps = stampFrames.filter((stampFrame) => f >= stampFrame).length;
  const reward = interpolate(f, [7.62 * fps, 7.94 * fps], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.3))});
  const barber = reveal(f, 3.38 * fps, 22);
  return (
    <SceneShell>
      <div style={{position: 'absolute', top: 330, left: 0, right: 0, height: 1250, background: 'radial-gradient(ellipse at 50% 43%,#FFFFFF 0%,#EFEEE9 63%,transparent 64%)'}} />
      <div style={{position: 'absolute', top: 405 + arrive, left: 274, transform: 'scale(' + card + ')', filter: 'drop-shadow(0 44px 65px rgba(19,19,19,.22))'}}>
        <Phone width={530} rotate={-2}>
          <div dir={locale === 'tr-TR' ? 'ltr' : 'rtl'} style={{position: 'absolute', top: 44, left: locale === 'tr-TR' ? 32 : undefined, right: locale === 'tr-TR' ? undefined : 32, color: '#77736D', fontSize: 21}}>{locale === 'tr-TR' ? 'Cüzdan' : 'المحفظة'}</div>
          <div style={{position: 'absolute', left: '50%', top: 148, translate: '-50% 0', transform: 'scale(.84)'}}><MiniCard stamps={stamps} stampFrames={stampFrames} locale={locale} /></div>
        </Phone>
      </div>
      <div style={{position: 'absolute', top: 650, right: 76, width: 250, height: 250, borderRadius: '50%', background: '#FFFFFF', border: '3px solid ' + RED, display: 'grid', placeItems: 'center', boxShadow: '0 28px 55px rgba(19,19,19,.15)', scale: .7 + reward * .3, opacity: reward}}><Scissors size={134} color={RED} /></div>
      <div dir={locale === 'tr-TR' ? 'ltr' : 'rtl'} style={{position: 'absolute', top: 924, right: 78, width: 250, padding: '12px 10px', boxSizing: 'border-box', borderRadius: 18, color: '#FFFFFF', background: RED, boxShadow: '0 14px 32px rgba(19,19,19,.18)', textAlign: 'center', fontSize: 29, fontWeight: 750, scale: .8 + reward * .2, opacity: reward}}>{locale === 'tr-TR' ? 'Ücretsiz tıraş' : 'حلاقة هدية'}</div>
      <div style={{position: 'absolute', left: 75, bottom: 465, rotate: '9deg', opacity: barber * .8, scale: .75 + barber * .25}}><Person kind="barber" size={210} /></div>
    </SceneShell>
  );
};

const Scene05: React.FC<SceneProps> = ({locale}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const dayProgress = interpolate(f, [.08 * fps, .96 * fps], [0, 13], {...clamp, easing: Easing.linear});
  const day = Math.min(14, Math.floor(dayProgress) + 1);
  const dayLabel = locale === 'tr-TR' ? String(day) : ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠', '١١', '١٢', '١٣', '١٤'][day - 1];
  const calendarIn = reveal(f, 3, 18);
  const calendarOut = interpolate(f, [1.02 * fps, 1.32 * fps], [1, 0], {...clamp, easing: EASE});
  const customerIn = interpolate(f, [1.2 * fps, 1.52 * fps], [0, 1], {...clamp, easing: EASE});
  const customerX = interpolate(f, [1.2 * fps, 2.84 * fps, 5.42 * fps], [78, 148, 410], {...clamp, easing: EASE});
  const walk = interpolate(f, [2.84 * fps, 5.42 * fps], [0, 1], {...clamp, easing: EASE});
  const haircutCue = interpolate(f, [1.78 * fps, 2.05 * fps, 2.56 * fps, 2.84 * fps], [0, 1, 1, 0], {...clamp, easing: EASE});
  const shop = interpolate(f, [3.96 * fps, 4.2 * fps, 5.06 * fps, 5.42 * fps], [0, 1, 1, 0], {...clamp, easing: EASE});
  const remember = interpolate(f, [5.42 * fps, 5.68 * fps, 6.42 * fps], [0, 1, 0], {...clamp, easing: EASE});
  const phone = interpolate(f, [6.5 * fps, 6.86 * fps], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.2))});
  const route = interpolate(f, [2.84 * fps, 5.42 * fps], [0, 1], {...clamp, easing: EASE});
  const pulse = .5 + .5 * Math.sin(f / 4.5);
  return (
    <SceneShell>
      <div style={{position: 'absolute', inset: '370px 0 380px', background: 'linear-gradient(180deg,#F0EEE9 0%,#E1DDD5 59%,#C9C4BB 60%,#BDB8AF 100%)'}} />
      <div style={{position: 'absolute', top: 1260, left: 0, right: 0, height: 3, background: 'rgba(255,255,255,.56)'}} />
      <div style={{position: 'absolute', top: 410, right: 125, width: 205, height: 238, borderRadius: 26, overflow: 'hidden', background: '#FCFBF8', boxShadow: '0 22px 42px rgba(19,19,19,.14)', rotate: '3deg', scale: .8 + calendarIn * .2, opacity: calendarIn * calendarOut}}>
        <div style={{height: 40, background: RED, borderRadius: '26px 26px 0 0'}} />
        <div style={{fontFamily: 'Arial,sans-serif', fontSize: 88, fontWeight: 800, textAlign: 'center', marginTop: 18, color: INK}}>{dayLabel}</div>
        <div dir={locale === 'tr-TR' ? 'ltr' : 'rtl'} style={{textAlign: 'center', marginTop: -2, color: '#77736D', fontSize: 19}}>{locale === 'tr-TR' ? 'gün' : 'يوم'}</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 4, marginTop: 9}}>{Array.from({length: 14}, (_, n) => <i key={n} style={{width: 7, height: 7, borderRadius: '50%', background: n < day ? RED : '#DAD9D4'}} />)}</div>
      </div>
      <svg viewBox="0 0 1080 430" style={{position: 'absolute', left: 0, top: 880, width: 1080, height: 430}}>
        <path d="M90 300 C255 180 395 380 565 270 S810 210 1000 250" fill="none" stroke="#AAA69F" strokeWidth="9" strokeDasharray="4 22" strokeLinecap="round" opacity={route > 0 ? .7 : 0} />
        <path d="M90 300 C255 180 395 380 565 270 S810 210 1000 250" fill="none" stroke={RED} strokeWidth="8" strokeDasharray={1050 * route + ' 1200'} strokeLinecap="round" opacity={route} />
      </svg>
      <div style={{position: 'absolute', left: customerX, top: 815, zIndex: 2, opacity: customerIn, scale: .88 + customerIn * .12, filter: 'drop-shadow(0 18px 20px rgba(19,19,19,.15))'}}><Person size={320} tilt={-3 - walk * 3} /></div>
      <div style={{position: 'absolute', top: 600, left: 720, scale: .68 + shop * .32, opacity: shop, translate: '0px ' + (36 * (1 - shop)) + 'px'}}><Shop width={270} accent="#77736D" tilt={-1} /></div>
      <div style={{position: 'absolute', top: 730, left: customerX + 250, width: 104, height: 104, borderRadius: '50%', background: '#FFFFFF', border: '2px solid #DAD9D4', display: 'grid', placeItems: 'center', boxShadow: '0 18px 36px rgba(19,19,19,.13)', scale: .65 + haircutCue * .35, opacity: haircutCue}}><Scissors size={58} color={RED} /></div>
      <div style={{position: 'absolute', top: 850, left: customerX + 106, width: 350, height: 350, borderRadius: '50%', border: '3px solid rgba(230,61,58,.55)', boxShadow: '0 0 0 ' + (12 + pulse * 14) + 'px rgba(230,61,58,' + (.04 + remember * .08) + ')', scale: .75 + remember * .25, opacity: remember * .8}} />
      <div style={{position: 'absolute', top: 645, right: 72, zIndex: 3, rotate: '-5deg', scale: .78 + phone * .22, opacity: phone, translate: '0px ' + (50 * (1 - phone)) + 'px', filter: 'drop-shadow(0 30px 42px rgba(19,19,19,.22))'}}>
        <Phone width={300} rotate={0}>
          <div dir={locale === 'tr-TR' ? 'ltr' : 'rtl'} style={{position: 'absolute', top: 42, left: locale === 'tr-TR' ? 22 : undefined, right: locale === 'tr-TR' ? undefined : 22, color: '#77736D', fontSize: 18}}>{locale === 'tr-TR' ? 'Cüzdan' : 'المحفظة'}</div>
          <div style={{position: 'absolute', top: 128, left: '50%', translate: '-50% 0', transform: 'scale(.46)'}}><MiniCard stamps={1} locale={locale} /></div>
        </Phone>
      </div>
    </SceneShell>
  );
};

const Scene06: React.FC<SceneProps> = ({seconds}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const turn = interpolate(f, [0, seconds * fps], [0, 1], {...clamp, easing: EASE});
  const slide = interpolate(f - 40, [0, 45], [170, 0], {...clamp, easing: EASE});
  return (
    <SceneShell dark>
      <div style={{position: 'absolute', inset: '400px 0 390px', display: 'grid', gridTemplateColumns: '1fr 1fr'}}>
        <div style={{background: '#252422', borderRight: '1px solid #4A4945'}} />
        <div style={{background: 'linear-gradient(150deg,#32312E,#181817)'}} />
      </div>
      <div style={{position: 'absolute', top: 525, left: 75, width: 390, height: 670, borderRadius: 38, background: '#2B2A28', border: '1px solid #55534F', display: 'grid', placeItems: 'center', opacity: 1 - turn * .3}}>
        <Shop width={270} accent="#77736D" light={false} />
        <div style={{position: 'absolute', bottom: 38, display: 'flex', gap: 13}}>{[0,1,2,3,4].map((n) => <div key={n} style={{width: 42, height: 42, border: '2px dashed #77736D', borderRadius: '50%'}} />)}</div>
      </div>
      <div style={{position: 'absolute', top: 525, right: 75, width: 390, height: 670, borderRadius: 38, background: '#F2F2F2', display: 'grid', placeItems: 'center', transform: 'translateY(' + slide + 'px)', boxShadow: '0 30px 70px rgba(0,0,0,.25)'}}>
        <div style={{transform: 'scale(.58)', marginTop: -85}}><MiniCard stamps={2} /></div>
        <div style={{position: 'absolute', bottom: 36, display: 'flex', gap: 14}}>{[0,1,2,3,4].map((n) => <div key={n} style={{width: 45, height: 45, border: n < 2 ? '0' : '2px dashed #77736D', borderRadius: '50%', background: n < 2 ? RED : 'transparent', display: 'grid', placeItems: 'center'}}>{n < 2 && <Scissors size={26} color={INK} stroke={8} />}</div>)}</div>
      </div>
      <div style={{position: 'absolute', left: 390, top: 1040, zIndex: 2, scale: reveal(f, 45, 25)}}><Person size={320} /></div>
      <div style={{position: 'absolute', left: 430, top: 800, width: 220, height: 220, borderRadius: '50%', border: '5px solid ' + RED, background: 'rgba(230,61,58,.13)', scale: reveal(f, 76, 20)}}><div style={{position: 'absolute', left: 90, top: 85, width: 80, height: 10, background: RED, rotate: '45deg'}} /><div style={{position: 'absolute', left: 90, top: 85, width: 80, height: 10, background: RED, rotate: '-45deg'}} /></div>
    </SceneShell>
  );
};

const Scene07: React.FC<SceneProps> = ({seconds}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const pulse = interpolate(f, [0, seconds * fps], [0, 1], {...clamp, easing: EASE});
  const steps = [0,1,2].map((n) => reveal(f, 10 + n * 44, 22));
  return (
    <SceneShell>
      <div style={{position: 'absolute', inset: '390px 0 420px', background: 'linear-gradient(180deg,#D9D4CB 0%,#F0EEE9 49%,#C6C0B6 50%)'}} />
      <div style={{position: 'absolute', top: 445, left: 82, width: 360, height: 780, borderRadius: 34, background: '#F6F4EF', border: '16px solid #C9C3B9', boxShadow: '0 30px 58px rgba(19,19,19,.15)'}} />
      <div style={{position: 'absolute', top: 525, left: 128, width: 270, height: 390, borderRadius: 150, background: 'linear-gradient(180deg,#B8C1C0 0%,#EEECE6 60%,#D4CEC5 61%)'}} />
      <div style={{position: 'absolute', top: 905, left: 150, zIndex: 2}}><Person size={260} /></div>
      <div style={{position: 'absolute', top: 1090, left: 384, zIndex: 2}}><Person kind="barber" size={235} /></div>
      <div style={{position: 'absolute', top: 520, right: 56, width: 520, height: 620, padding: 22, boxSizing: 'border-box', borderRadius: 42, background: '#FFFFFF', boxShadow: '0 30px 62px rgba(19,19,19,.16)', rotate: '2deg'}}>
        <div style={{position: 'absolute', inset: 22, borderRadius: 28, border: '2px solid #ECEAE5'}} />
        <div style={{position: 'absolute', top: 85, left: 80, width: 350, height: 350, borderRadius: '50%', background: '#F3F1EC', display: 'grid', placeItems: 'center'}}><Img src={staticFile(BRAND.mascot)} style={{width: 300, height: 225, objectFit: 'contain'}} /></div>
        <div style={{position: 'absolute', bottom: 58, left: 78, right: 78, display: 'flex', justifyContent: 'space-between'}}>{steps.map((scale,n) => <div key={n} style={{width: 55, height: 55, borderRadius: '50%', display: 'grid', placeItems: 'center', background: RED, scale}}><Scissors size={31} color={INK} /></div>)}</div>
      </div>
      <svg viewBox="0 0 1080 530" style={{position: 'absolute', left: 0, bottom: 390, width: 1080, height: 530}}>
        <path d="M85 260 C260 120 394 360 544 252 S800 135 1000 254" fill="none" stroke="#C4BFB7" strokeWidth="8" strokeDasharray="3 18" strokeLinecap="round" />
        <path d="M85 260 C260 120 394 360 544 252 S800 135 1000 254" fill="none" stroke={RED} strokeWidth="8" strokeDasharray="34 1400" strokeDashoffset={interpolate(f,[0,seconds*fps],[0,-1800],{...clamp})} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', right: 260, top: 1135, width: 44, height: 44, borderRadius: '50%', background: RED, boxShadow: '0 0 0 16px rgba(230,61,58,.15)', scale: .7 + pulse * .35}} />
    </SceneShell>
  );
};

const Scene08: React.FC<SceneProps> = ({locale}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const count = interpolate(f, [0, 1.6 * fps], [4, 5], {...clamp});
  const reward = interpolate(f - 1.7 * fps, [0, .5 * fps], [.7, 1], {...clamp, easing: EASE});
  const stamped = interpolate(f - 3.8 * fps, [0, 16], [.2, 1], {...clamp, easing: Easing.out(Easing.back(1.7))});
  return (
    <SceneShell>
      <div style={{position: 'absolute', inset: '400px 0 390px', background: 'linear-gradient(145deg,#E7E4DE,#D0CBC2)'}} />
      <div style={{position: 'absolute', top: 940, left: 55, zIndex: 2}}><Person kind="owner" size={320} coat={INK} /></div>
      <div style={{position: 'absolute', top: 470, left: 70, width: 400, height: 270, borderRadius: 36, background: '#FFFFFF', boxShadow: '0 27px 52px rgba(19,19,19,.15)', padding: 27, boxSizing: 'border-box', rotate: '-2deg'}}>
        <div dir="ltr" style={{fontSize: 24, fontWeight: 750}}>Sadakat programı</div>
        <div style={{marginTop: 25, padding: '18px 20px', borderRadius: 24, background: '#F2F2F2', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}><div style={{fontFamily: 'Arial,sans-serif', fontWeight: 800, fontSize: 48}}>{Math.round(count)}</div><div style={{width: 43, height: 43, background: INK, color: '#FFFFFF', borderRadius: 14, display: 'grid', placeItems: 'center', fontSize: 28}}>+</div></div>
          <div style={{width: 63, height: 63, borderRadius: 20, background: '#FFFFFF', display: 'grid', placeItems: 'center'}}><Scissors size={43} color={RED} /></div>
        </div>
        <div dir="ltr" style={{marginTop: 18, height: 13, width: '70%', borderRadius: 9, background: '#DAD9D4'}}><div style={{width: '75%', height: '100%', borderRadius: 9, background: RED, transform: 'scaleX(' + reward + ')', transformOrigin: 'left'}} /></div>
      </div>
      <div style={{position: 'absolute', top: 790, right: 57, width: 490, height: 810, rotate: '2deg', filter: 'drop-shadow(0 35px 55px rgba(19,19,19,.22))'}}>
        <Phone width={485} rotate={0}>
          <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center'}}><MiniCard stamps={stamped > .85 ? 5 : 4} stampFrames={[0, 0, 0, 0, 3.8 * fps]} scale={.54} locale={locale} /></div>
        </Phone>
      </div>
      <div style={{position: 'absolute', top: 1140, left: 305, width: 142, height: 142, borderRadius: '50%', background: '#FFFFFF', display: 'grid', placeItems: 'center', boxShadow: '0 24px 45px rgba(19,19,19,.18)', scale: reveal(f, 55, 20)}}><Scissors size={82} color={RED} /></div>
    </SceneShell>
  );
};

const Scene09: React.FC<SceneProps> = ({seconds}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const choice = interpolate(f, [0, seconds * fps], [0, 1], {...clamp, easing: EASE});
  const approach = interpolate(f - 112, [0, 48], [180, 0], {...clamp, easing: EASE});
  return (
    <SceneShell>
      <div style={{position: 'absolute', inset: '410px 0 400px', background: 'linear-gradient(180deg,#DDD9D1 0%,#F2F0EB 55%,#C8C3BA 56%)'}} />
      <div style={{position: 'absolute', top: 545, left: 28, width: 480, height: 780, borderRadius: 38, background: '#E8E6E0', border: '13px solid #F8F7F3', boxShadow: '0 22px 46px rgba(19,19,19,.12)', opacity: .78}}>
        <Shop width={400} x={27} y={85} accent="#77736D" tilt={0} />
      </div>
      <div style={{position: 'absolute', top: 545, right: 28, width: 480, height: 780, borderRadius: 38, background: '#F8F7F3', border: '13px solid #FFFFFF', boxShadow: '0 26px 58px rgba(19,19,19,.17)', transform: 'translateY(' + (100 - choice * 100) + 'px)'}}>
        <Shop width={400} x={27} y={85} accent={RED} tilt={0} />
        <div style={{position: 'absolute', right: 58, top: 455, width: 120, height: 120, borderRadius: '50%', display: 'grid', placeItems: 'center', background: '#FFFFFF', boxShadow: '0 15px 35px rgba(19,19,19,.12)'}}><Img src={staticFile(BRAND.mascot)} style={{width: 103, height: 77, objectFit: 'contain'}} /></div>
      </div>
      <div style={{position: 'absolute', top: 1000, left: 390 + approach, zIndex: 3, filter: 'drop-shadow(0 20px 18px rgba(19,19,19,.17))'}}><Person size={290} /></div>
      <svg viewBox="0 0 1080 560" style={{position: 'absolute', left: 0, top: 1060, width: 1080, height: 560}}>
        <path d="M540 350 C435 210 280 180 150 115M540 350 C650 205 800 170 930 112" fill="none" stroke="#AAA69F" strokeWidth="7" strokeDasharray="5 20" strokeLinecap="round" />
        <path d="M540 350 C690 205 835 165 950 106" fill="none" stroke={RED} strokeWidth="8" strokeDasharray="35 1100" strokeDashoffset={interpolate(f,[0,seconds*fps],[0,-1200],{...clamp})} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', top: 470, left: '50%', width: 120, height: 120, borderRadius: '50%', translate: '-50% 0', display: 'grid', placeItems: 'center', background: '#FFFFFF', boxShadow: '0 18px 40px rgba(19,19,19,.12)', scale: reveal(f, 10, 18)}}><span style={{fontFamily: 'Arial,sans-serif', fontWeight: 800, color: RED, fontSize: 58}}>?</span></div>
    </SceneShell>
  );
};

const Scene10: React.FC<SceneProps> = ({locale}) => {
  const f = useSceneFrame();
  const logo = interpolate(f - 6, [0, 35], [.78, 1], {...clamp, easing: Easing.out(Easing.back(1.1))});
  const cat = interpolate(f - 36, [0, 35], [.45, 1], {...clamp, easing: Easing.out(Easing.back(1.15))});
  const card = interpolate(f - 78, [0, 35], [.65, 1], {...clamp, easing: Easing.out(Easing.back(1.08))});
  return (
    <SceneShell dark>
      <div style={{position: 'absolute', left: -220, top: 450, width: 1520, height: 1520, borderRadius: '50%', border: '1px solid rgba(255,255,255,.09)'}} />
      <div style={{position: 'absolute', left: -90, top: 575, width: 1260, height: 1260, borderRadius: '50%', border: '1px solid rgba(255,255,255,.06)'}} />
      <div style={{position: 'absolute', top: 425, left: '50%', width: 635, height: 190, translate: '-50% 0', scale: logo}}><Img src={staticFile(BRAND.logoLight)} style={{width: '100%', height: '100%', objectFit: 'contain'}} /></div>
      <div style={{position: 'absolute', top: 735, left: '50%', width: 440, height: 290, translate: '-50% 0', scale: cat, filter: 'drop-shadow(0 30px 38px rgba(0,0,0,.4))'}}><Img src={staticFile(BRAND.mascot)} style={{width: '100%', height: '100%', objectFit: 'contain'}} /></div>
      <div style={{position: 'absolute', top: 1165, left: '50%', width: 485, height: 370, translate: '-50% 0', overflow: 'hidden', borderRadius: 32, rotate: '-4deg', scale: card, filter: 'drop-shadow(0 28px 44px rgba(0,0,0,.32))'}}>
        <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center'}}><MiniCard stamps={4} scale={.72} locale={locale} /></div>
      </div>
      <div style={{position: 'absolute', top: 1140, left: 119, width: 76, height: 76, borderRadius: '50%', background: RED, opacity: interpolate(f, [0, 18, 150], [0, .8, .25], {...clamp})}} />
    </SceneShell>
  );
};

const SCENE_COMPONENTS: React.FC<SceneProps>[] = [Scene01, Scene02, Scene03, Scene04, Scene05, Scene06, Scene07, Scene08, Scene09, Scene10];

const CaptionCard: React.FC<{caption: Caption}> = ({caption}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duration = ((caption.endMs - caption.startMs) / 1000) * fps;
  const inOpacity = interpolate(frame, [0, 3], [0, 1], {...clamp, easing: EASE});
  const outOpacity = interpolate(frame, [duration - 3, duration], [1, 0], {extrapolateLeft: 'clamp'});
  const lift = interpolate(frame, [0, 4], [5, 0], {...clamp, easing: EASE});
  return (
    <div style={{position: 'absolute', left: 52, right: 52, bottom: 252, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <Interactive.Div name={'Caption · ' + caption.text} dir="ltr" lang="tr" style={{
        width: 'fit-content', maxWidth: '100%', display: 'inline-flex', justifyContent: 'center', alignItems: 'center',
        padding: '9px 17px', boxSizing: 'border-box', borderRadius: 19,
        background: 'rgba(19,19,19,.95)', border: '1px solid rgba(255,255,255,.13)',
        borderInlineStart: '5px solid ' + RED, boxShadow: '0 13px 30px rgba(0,0,0,.2)',
        color: '#FFFFFF', fontFamily: BRAND.fontFamily, fontSize: 42, lineHeight: 1.16,
        fontWeight: 700, textAlign: 'center', opacity: Math.min(inOpacity, outOpacity),
        translate: '0px ' + lift + 'px',
      }}>{caption.text}</Interactive.Div>
    </div>
  );
};

const SoundBed: React.FC = () => {
  const {fps} = useVideoConfig();
  const musicFrames = COMMERCIAL_03_TR_DURATION_SECONDS * fps;
  const voiceFrames = Math.ceil(COMMERCIAL_03_TR_VOICE_SECONDS * fps);
  const cues = [
    {name: 'Story shift · subtle sweep', src: 'audio/sfx/soft-transition.wav', from: 11.58, duration: .52, volume: .18},
    {name: 'Inside the salon · gentle transition', src: 'audio/sfx/soft-transition.wav', from: 15.14, duration: .42, volume: .12},
    {name: 'QR scan · sweep', src: 'audio/sfx/scan-sweep.wav', from: 18.98, duration: .48, volume: .52},
    {name: 'Card enters wallet · soft transition', src: 'audio/sfx/soft-transition.wav', from: 19.54, duration: .52, volume: .12},
    {name: 'First loyalty stamp', src: 'audio/sfx/stamp-confirm.wav', from: 24.9, duration: .34, volume: .38},
    {name: 'Progress stamp 2', src: 'audio/sfx/stamp-confirm.wav', from: 25.8, duration: .34, volume: .24},
    {name: 'Progress stamp 3', src: 'audio/sfx/stamp-confirm.wav', from: 26.3, duration: .34, volume: .24},
    {name: 'Progress stamp 4', src: 'audio/sfx/stamp-confirm.wav', from: 26.8, duration: .34, volume: .24},
    {name: 'Final stamp · reward reached', src: 'audio/sfx/stamp-confirm.wav', from: 27.3, duration: .4, volume: .34},
    {name: 'Reward reveal', src: 'audio/sfx/wafa-reveal.wav', from: 27.9, duration: .7, volume: .2},
    {name: 'Two weeks later · transition', src: 'audio/sfx/soft-transition.wav', from: 28.6, duration: .52, volume: .16},
    {name: 'Return decision · gentle sweep', src: 'audio/sfx/soft-transition.wav', from: 36.72, duration: .52, volume: .16},
    {name: 'Eligible visit · stamp confirmation', src: 'audio/sfx/stamp-confirm.wav', from: 53.9, duration: .42, volume: .42},
    {name: 'Wafa logo reveal', src: 'audio/sfx/wafa-reveal.wav', from: 63.36, duration: 1.25, volume: .32},
  ];
  return (
    <Track name="Turkish voice, music and action-synced effects">
      <Audio name="Turkish voiceover · original speed" src={staticFile('audio/tr/commercial-03-voiceover.mp3')} durationInFrames={voiceFrames} volume={(frame) => interpolate(frame, [0, 12, voiceFrames - 20, voiceFrames], [0, .94, .94, 0], {...clamp})} />
      <Audio name="Licensed music bed" src={staticFile('audio/tears-of-joy-michael-ramir-c.mp3')} durationInFrames={musicFrames} volume={(frame) => interpolate(frame, [0, 90, musicFrames - 150, musicFrames], [0, .055, .055, 0], {...clamp})} />
      {cues.map((cue) => <Sequence key={cue.name} name={cue.name} from={Math.round(cue.from * fps)} durationInFrames={Math.round(cue.duration * fps)}><Audio src={staticFile(cue.src)} volume={cue.volume} /></Sequence>)}
    </Track>
  );
};

export const WafaCommercial03Turkish: React.FC<{showCaptions?: boolean}> = ({showCaptions = true}) => {
  const {fps} = useVideoConfig();
  const scenes = COMMERCIAL_03_TR_SCENES.map((scene, index) => {
    const sourceScene = COMMERCIAL_03_AR_SCENES[index];
    const timeScale = (scene.to - scene.from) / (sourceScene.to - sourceScene.from);
    return {...scene, timeScale};
  }) as readonly (SceneDef & {timeScale: number})[];
  const overlapFrames = 12;
  return (
    <AbsoluteFill style={{background: PAPER, fontFamily: BRAND.fontFamily}}>
      <Track name="Illustrated story · 12-frame dissolves">
        {scenes.map((scene, index) => {
          const Component = SCENE_COMPONENTS[index];
          const frames = Math.round((scene.to - scene.from) * fps);
          const exitAt = scene.to - scene.from;
          const duration = frames + (index === scenes.length - 1 ? 0 : overlapFrames);
          return (
            <Sequence key={scene.id} name={scene.id} from={Math.round(scene.from * fps)} durationInFrames={duration}>
              <SceneTransition exitAt={exitAt} overlapFrames={overlapFrames} enterFrames={index === 0 ? 1 : overlapFrames} timeScale={scene.timeScale}>
                <Component seconds={exitAt / scene.timeScale} locale="tr-TR" />
              </SceneTransition>
            </Sequence>
          );
        })}
      </Track>
      <SoundBed />
      {showCaptions && <Track name="Voice-timed short Turkish captions">
        {CAPTIONS.map((caption, index) => <Sequence key={caption.startMs + '-' + index} name={'Caption ' + String(index + 1).padStart(2, '0')} from={Math.round(caption.startMs / 1000 * fps)} durationInFrames={Math.max(1, Math.round((caption.endMs - caption.startMs) / 1000 * fps))}><CaptionCard caption={caption} /></Sequence>)}
      </Track>}
    </AbsoluteFill>
  );
};
