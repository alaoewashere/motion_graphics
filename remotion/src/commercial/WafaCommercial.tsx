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
import ar from '../locales/ar-IQ.json';
import tr from '../locales/tr-TR.json';
import en from '../locales/en-US.json';
import captionTiming from '../locales/caption-timing.json';
import arabicCaptionTiming from '../locales/caption-timing-ar.json';
import turkishCaptionTiming from '../locales/caption-timing-tr.json';
import {BRAND, COMMERCIAL, TURKISH_COMMERCIAL_DURATION_SECONDS} from '../config/brand';
import {ArrowIcon, GiftIcon, Person, PhoneFrame, QrTarget, ScissorsIcon, Shopfront, WafaPass} from './Illustration';
import '../brandFont';

type LocaleId = 'ar-IQ' | 'tr-TR' | 'en-US';
type Localized = typeof ar;
type CommercialProps = {locale: LocaleId; showCaptions?: boolean};

const copies: Record<LocaleId, Localized> = {
  'ar-IQ': ar,
  'tr-TR': tr as Localized,
  'en-US': en as Localized,
};

const SCENES = [
  {id: '01 · The hook', from: 0, to: 5},
  {id: '02 · The first shop', from: 5, to: 8.8},
  {id: '03 · Join Wafa', from: 8.8, to: 14.5},
  {id: '04 · Earn stamps', from: 14.5, to: 18},
  {id: '05 · Two weeks later', from: 18, to: 25.5},
  {id: '06 · Wallet suggestion', from: 25.5, to: 32.7},
  {id: '07 · Six-month contrast', from: 32.7, to: 39.7},
  {id: '08 · One-time setup', from: 39.7, to: 49.7},
  {id: '09 · Wafa reveal', from: 49.7, to: 55},
] as const;

const TURKISH_SCENE_BOUNDARIES = [0, 5.756, 9.676, 17.609, 23.129, 35.983, 44.775, 56.875, 61.927, TURKISH_COMMERCIAL_DURATION_SECONDS] as const;
const TURKISH_VOICEOVER_SECONDS = 66.925688;

const sceneStart = (locale: LocaleId, index: number) =>
  locale === 'tr-TR' ? TURKISH_SCENE_BOUNDARIES[index] : SCENES[index].from;

const sceneDuration = (locale: LocaleId, index: number) =>
  locale === 'tr-TR'
    ? TURKISH_SCENE_BOUNDARIES[index + 1] - TURKISH_SCENE_BOUNDARIES[index]
    : SCENES[index].to - SCENES[index].from;

const AMBIENT_GAPS = [
  [7.55, 8.68],
  [17.0, 17.84],
  [27.64, 28.16],
  [39.14, 39.65],
] as const;

const fx = (frame: number, frames: number, output: [number, number]) =>
  interpolate(frame, [0, frames], output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

const SceneShell: React.FC<{
  children: React.ReactNode;
  dark?: boolean;
  durationSeconds: number;
  warm?: boolean;
}> = ({children, dark = false, durationSeconds, warm = false}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = fx(frame, 22, [0, 1]);
  const outStart = Math.max(0, durationSeconds * fps - 18);
  const leave = interpolate(frame, [outStart, durationSeconds * fps], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.65, 0, 0.84, 0),
  });
  return (
    <AbsoluteFill
      style={{
        overflow: 'hidden',
        backgroundColor: dark ? BRAND.colors.charcoal : BRAND.colors.lightGray,
        color: dark ? BRAND.colors.lightGray : BRAND.colors.charcoal,
        fontFamily: BRAND.fontFamily,
        opacity: Math.min(enter, leave),
      }}
    >
      {warm && <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 48%, rgba(218,217,212,0.5), rgba(242,242,242,0) 62%)'}} />}
      {dark && <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(85,84,79,0.42), rgba(19,19,19,0) 66%)'}} />}
      {children}
    </AbsoluteFill>
  );
};

const BrandBug: React.FC<{dark?: boolean; locale: LocaleId}> = ({dark = false, locale}) => {
  const rtl = locale === 'ar-IQ';
  return (
    <Img
      name="Official Wafa wordmark"
      src={staticFile(dark ? BRAND.logoLight : BRAND.logoDark)}
      style={{position: 'absolute', top: 112, right: rtl ? 94 : undefined, left: rtl ? undefined : 94, width: 176, height: 54, objectFit: 'contain', objectPosition: rtl ? 'right center' : 'left center'}}
    />
  );
};

const Heading: React.FC<{
  children: React.ReactNode;
  locale: LocaleId;
  top?: number;
  size?: number;
  align?: 'left' | 'right' | 'center';
  color?: string;
}> = ({children, locale, top = 255, size = 56, align, color}) => {
  const frame = useCurrentFrame();
  if (locale !== 'en-US') return null;
  return (
    <Interactive.Div
      name="Scene headline"
      dir="ltr"
      lang="en"
      style={{position: 'absolute', top, left: 96, right: 96, fontSize: size, lineHeight: 1.22, fontWeight: 750, textAlign: align ?? 'left', color: color ?? 'inherit', opacity: fx(frame, 20, [0, 1]), translate: `0px ${interpolate(frame, [0, 20], [18, 0], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}px`}}
    >
      {children}
    </Interactive.Div>
  );
};

const SceneNumber: React.FC<{index: string; title: string; locale: LocaleId; dark?: boolean}> = ({index, title, locale, dark = false}) => {
  if (locale !== 'en-US') return null;
  return (
    <div style={{position: 'absolute', top: 196, left: 96, display: 'flex', alignItems: 'center', gap: 12, color: dark ? BRAND.colors.warmGray : BRAND.colors.secondaryText, fontSize: 20, fontWeight: 650, direction: 'ltr'}}>
      <span style={{fontFamily: 'Arial, sans-serif', color: BRAND.colors.red, fontSize: 18, fontWeight: 700}}>{index}</span>
      <span>{title}</span>
    </div>
  );
};

const Floor: React.FC<{top?: number; dark?: boolean}> = ({top = 1340, dark = false}) => (
  <div style={{position: 'absolute', top, left: -80, right: -80, height: 380, background: dark ? 'linear-gradient(180deg, rgba(85,84,79,0.08), rgba(85,84,79,0.4))' : 'linear-gradient(180deg, rgba(218,217,212,0.08), rgba(218,217,212,0.74))', borderTop: `1px solid ${dark ? '#55544F' : '#DAD9D4'}`, borderRadius: '50% 50% 0 0 / 14% 14% 0 0'}} />
);

const IntroScene: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const frame = useCurrentFrame();
  const pulse = interpolate(frame, [0, 100, 250], [0.98, 1, 1.015], {extrapolateRight: 'clamp'});
  const rtl = locale === 'ar-IQ';
  return (
    <SceneShell durationSeconds={sceneDuration(locale, 0)} warm>
      <BrandBug locale={locale} />
      <SceneNumber index="01" title={locale === 'ar-IQ' ? 'نفس الشارع' : locale === 'tr-TR' ? 'Aynı sokak' : 'Same street'} locale={locale} />
      <Heading locale={locale} size={64} top={268} align="center">{c.captions[0]}</Heading>
      {locale === 'en-US' && <div style={{position: 'absolute', top: 385, left: 112, right: 112, textAlign: 'center', fontSize: 32, color: BRAND.colors.secondaryText, fontWeight: 600, opacity: fx(frame, 24, [0, 1])}} lang="en">{c.captions[1]}</div>}
      <div style={{position: 'absolute', top: 505, left: 52, right: 52, height: 690, display: 'flex', alignItems: 'center', justifyContent: 'space-between', scale: pulse}}>
        <div style={{position: 'absolute', left: '50%', top: 80, width: 2, height: 420, background: 'linear-gradient(180deg, transparent, #9D9C98, transparent)', opacity: 0.7}} />
        <div style={{width: 454, height: 560, position: 'relative', translate: `${interpolate(frame, [0, 70], [rtl ? 50 : -50, 0], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}px 0px`}}>
          <div style={{position: 'absolute', top: -24, left: '50%', translate: '-50% 0', padding: '9px 22px', borderRadius: 999, background: BRAND.colors.warmGray, fontSize: 21, fontWeight: 700, whiteSpace: 'nowrap'}}>{c.labels.shopOne}</div>
          <Shopfront locale={locale} label={locale === 'ar-IQ' ? 'حلاق' : locale === 'tr-TR' ? 'BERBER' : 'BARBER'} style={{width: '100%', height: '100%', filter: 'drop-shadow(0 20px 30px rgba(19,19,19,0.12))'}} />
        </div>
        <div style={{width: 454, height: 560, position: 'relative', translate: `${interpolate(frame, [0, 70], [rtl ? -50 : 50, 0], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}px 0px`}}>
          <div style={{position: 'absolute', top: -24, left: '50%', translate: '-50% 0', padding: '9px 22px', borderRadius: 999, background: BRAND.colors.red, color: BRAND.colors.charcoal, fontSize: 21, fontWeight: 750, whiteSpace: 'nowrap'}}>{c.labels.shopTwo}</div>
          <Shopfront active locale={locale} label={locale === 'ar-IQ' ? 'حلاق' : locale === 'tr-TR' ? 'BERBER' : 'BARBER'} style={{width: '100%', height: '100%', filter: 'drop-shadow(0 24px 36px rgba(19,19,19,0.18))'}} />
        </div>
      </div>
      <Floor top={1180} />
      <div style={{position: 'absolute', top: 1260, left: 96, right: 96, height: 76, borderRadius: 24, border: `1px solid ${BRAND.colors.border}`, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, color: BRAND.colors.secondaryText, fontSize: 25, fontWeight: 650}}>
        <span>{locale === 'ar-IQ' ? 'صالونين' : locale === 'tr-TR' ? 'İki berber' : 'Two shops'}</span><span style={{color: BRAND.colors.red}}>•</span><span>{locale === 'ar-IQ' ? 'فرصة واحدة للاختيار' : locale === 'tr-TR' ? 'Bir seçim' : 'One choice'}</span>
      </div>
    </SceneShell>
  );
};

const TraditionalScene: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const frame = useCurrentFrame();
  const walk = interpolate(frame, [42, 206], [-10, 880], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0, 0.55, 1)});
  return (
    <SceneShell durationSeconds={sceneDuration(locale, 1)}>
      <BrandBug locale={locale} />
      <SceneNumber index="02" title={locale === 'ar-IQ' ? 'الصالون الأول' : locale === 'tr-TR' ? 'İlk berber' : 'The first shop'} locale={locale} />
      <Heading locale={locale} size={49} top={264}>{c.captions[2]}</Heading>
      <div style={{position: 'absolute', top: 470, left: 92, width: 565, height: 640, scale: fx(frame, 46, [0.94, 1]), transformOrigin: '50% 100%'}}>
        <Shopfront locale={locale} label={locale === 'ar-IQ' ? 'حلاق' : locale === 'tr-TR' ? 'BERBER' : 'BARBER'} />
      </div>
      <div style={{position: 'absolute', top: 686, left: 120 + walk, width: 150, height: 315}}>
        <Person color={BRAND.colors.secondaryText} />
      </div>
      <div style={{position: 'absolute', top: 980, left: 274, width: 104, height: 72, borderRadius: 18, background: '#FFFFFF', border: `1px solid ${BRAND.colors.border}`, display: 'grid', placeItems: 'center', boxShadow: '0 12px 30px #13131317', opacity: interpolate(frame, [46, 70, 112, 138], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <span style={{fontSize: 23, color: BRAND.colors.secondaryText, fontWeight: 700}}>{locale === 'ar-IQ' ? 'حساب' : locale === 'tr-TR' ? 'ÖDE' : 'PAID'}</span>
      </div>
      <div style={{position: 'absolute', top: 1194, left: 150, right: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, color: BRAND.colors.secondaryText, fontSize: 26, fontWeight: 650}}>
        <span>{locale === 'ar-IQ' ? 'يحلق' : locale === 'tr-TR' ? 'Kesim' : 'Cut'}</span><ArrowIcon color={BRAND.colors.mediumGray} /><span>{locale === 'ar-IQ' ? 'يحاسب' : locale === 'tr-TR' ? 'Ödeme' : 'Pays'}</span><ArrowIcon color={BRAND.colors.mediumGray} /><span>{locale === 'ar-IQ' ? 'يمشي' : locale === 'tr-TR' ? 'Çıkar' : 'Leaves'}</span>
      </div>
      <Floor top={1200} />
    </SceneShell>
  );
};

const JoinScene: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const frame = useCurrentFrame();
  const scanY = interpolate(frame, [35, 145], [0, 545], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.ease)});
  const reveal = fx(frame - 112, 28, [0, 1]);
  const rtl = locale === 'ar-IQ';
  return (
    <SceneShell durationSeconds={sceneDuration(locale, 2)} warm>
      <BrandBug locale={locale} />
      <SceneNumber index="03" title={locale === 'ar-IQ' ? 'انضم ببساطة' : locale === 'tr-TR' ? 'Kolayca katıl' : 'Join in a scan'} locale={locale} />
      <Heading locale={locale} size={49} top={264}>{c.captions[3]}</Heading>
      <div style={{position: 'absolute', top: 480, left: 82, width: 360, height: 510, borderRadius: 28, background: '#FFFFFF', border: `1px solid ${BRAND.colors.border}`, boxShadow: '0 28px 55px rgba(19,19,19,0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, padding: 32, boxSizing: 'border-box'}}>
        <Img src={staticFile(BRAND.logoDark)} style={{width: 205, height: 64, objectFit: 'contain'}} />
        <QrTarget size={138} />
        <div style={{fontSize: 23, fontWeight: 700, textAlign: 'center', direction: rtl ? 'rtl' : 'ltr'}}>{c.labels.join}</div>
        <div style={{fontSize: 16, color: BRAND.colors.secondaryText, textAlign: 'center'}}>{c.labels.example}</div>
      </div>
      <div style={{position: 'absolute', top: 1070, left: 108, width: 298, height: 104, borderRadius: 24, background: BRAND.colors.charcoal, color: BRAND.colors.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, boxShadow: '0 18px 36px rgba(19,19,19,0.2)'}}>
        <QrTarget size={52} color={BRAND.colors.lightGray} /><span style={{fontSize: 20, fontWeight: 650}}>{locale === 'ar-IQ' ? 'انضم الآن' : locale === 'tr-TR' ? 'Kartı aç' : 'Join the card'}</span>
      </div>
      <div style={{position: 'absolute', top: 452, right: 112, width: 430, height: 850, perspective: 1200, rotate: 'y -5deg'}}>
        <PhoneFrame width={430} height={850} style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', inset: 0, padding: '64px 22px 24px', background: '#F2F2F2', boxSizing: 'border-box'}}>
            <div style={{fontSize: 20, fontWeight: 700, margin: '10px 0 30px', textAlign: 'center'}} dir={rtl ? 'rtl' : 'ltr'}>{locale === 'ar-IQ' ? 'امسح للانضمام' : locale === 'tr-TR' ? 'Katılmak için okut' : 'Scan to join'}</div>
            <div style={{height: 458, border: `3px solid ${BRAND.colors.red}`, borderRadius: 34, position: 'relative', display: 'grid', placeItems: 'center', overflow: 'hidden'}}>
              <div style={{width: 180, height: 180, border: `3px solid ${BRAND.colors.charcoal}`, borderRadius: 24, display: 'grid', placeItems: 'center', background: '#FFFFFF'}}><QrTarget size={118} /></div>
              <div style={{position: 'absolute', left: 18, right: 18, top: scanY, height: 4, background: BRAND.colors.red, boxShadow: '0 0 22px rgba(230,61,58,0.75)'}} />
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(230,61,58,0.03), transparent 35%, rgba(230,61,58,0.04))'}} />
            </div>
            <div style={{marginTop: 25, fontSize: 18, color: BRAND.colors.secondaryText, textAlign: 'center'}} dir={rtl ? 'rtl' : 'ltr'}>{c.labels.example}</div>
            <div style={{position: 'absolute', left: 22, right: 22, bottom: 28, opacity: reveal, scale: reveal, transformOrigin: 'center bottom'}}><WafaPass stamps={0} locale={locale} compact /></div>
          </div>
        </PhoneFrame>
      </div>
      <div style={{position: 'absolute', top: 1310, left: 144, right: 144, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, color: BRAND.colors.secondaryText, fontSize: 22, fontWeight: 650}}>
        <span>{locale === 'ar-IQ' ? 'مسح واحد' : locale === 'tr-TR' ? 'Tek okutma' : 'One scan'}</span><ArrowIcon color={BRAND.colors.red} /><span>{locale === 'ar-IQ' ? 'بطاقة على الجوال' : locale === 'tr-TR' ? 'Kart telefonda' : 'Card on the phone'}</span>
      </div>
    </SceneShell>
  );
};

const StampScene: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const frame = useCurrentFrame();
  const stamps = Math.min(5, Math.max(0, Math.floor((frame - 26) / 21) + 1));
  const pop = interpolate(frame % 21, [0, 5, 13, 21], [0.84, 1.13, 1, 0.95], {extrapolateRight: 'clamp', easing: Easing.bezier(0.2, 0.8, 0.2, 1)});
  const rtl = locale === 'ar-IQ';
  return (
    <SceneShell dark durationSeconds={sceneDuration(locale, 3)}>
      <BrandBug dark locale={locale} />
      <SceneNumber index="04" title={locale === 'ar-IQ' ? 'كل زيارة تقرّب للمكافأة' : locale === 'tr-TR' ? 'Her kesim ödüle yaklaştırır' : 'Every visit moves closer'} locale={locale} dark />
      <Heading locale={locale} size={44} top={265} align="center">{c.labels.stamps}</Heading>
      <div style={{position: 'absolute', top: 390, left: '50%', translate: '-50% 0', width: 620, height: 1040, perspective: 1400}}>
        <PhoneFrame width={620} height={1040} style={{position: 'absolute', inset: 0, rotate: 'y -3deg'}}>
          <div style={{position: 'absolute', inset: 0, padding: '60px 28px 28px', display: 'flex', alignItems: 'center', background: '#F2F2F2', boxSizing: 'border-box'}}>
            <div style={{width: '100%', scale: 1.04}}>
              <WafaPass stamps={stamps} locale={locale} />
              <div style={{marginTop: 28, textAlign: 'center', fontSize: 18, color: BRAND.colors.secondaryText, direction: rtl ? 'rtl' : 'ltr'}}>{c.labels.example}</div>
            </div>
          </div>
        </PhoneFrame>
      </div>
      <div style={{position: 'absolute', top: 755, right: 90, width: 122, height: 122, borderRadius: 999, background: BRAND.colors.red, display: 'grid', placeItems: 'center', scale: pop, boxShadow: '0 16px 35px rgba(230,61,58,0.35)', opacity: frame > 35 ? 1 : 0}}><ScissorsIcon size={58} /></div>
      <div style={{position: 'absolute', top: 1120, left: 72, width: 220, height: 220, borderRadius: 40, background: '#252525', border: '1px solid #55544F', display: 'grid', placeItems: 'center', rotate: `${interpolate(frame, [0, 120], [-8, 0], {extrapolateRight: 'clamp'})}deg`, opacity: fx(frame, 42, [0, 1])}}>
        <GiftIcon size={104} color={stamps >= 5 ? BRAND.colors.red : BRAND.colors.lightGray} />
      </div>
      <div style={{position: 'absolute', top: 1216, right: 94, padding: '16px 26px', borderRadius: 999, background: '#252525', color: BRAND.colors.lightGray, fontSize: 25, fontWeight: 700, direction: rtl ? 'rtl' : 'ltr'}}>
        {stamps}/5 <span style={{color: BRAND.colors.red, marginInlineStart: 12}}>{stamps >= 5 ? (locale === 'ar-IQ' ? 'المكافأة جاهزة' : locale === 'tr-TR' ? 'Ödül hazır' : 'Reward ready') : (locale === 'ar-IQ' ? 'أختام' : locale === 'tr-TR' ? 'damga' : 'stamps')}</span>
      </div>
    </SceneShell>
  );
};

const TwoWeeksScene: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const frame = useCurrentFrame();
  const walk = interpolate(frame, [0, 390], [-180, 920], {extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0, 0.55, 1)});
  return (
    <SceneShell durationSeconds={sceneDuration(locale, 4)} warm>
      <BrandBug locale={locale} />
      <SceneNumber index="05" title={locale === 'ar-IQ' ? 'بعد أسبوعين' : locale === 'tr-TR' ? 'İki hafta sonra' : 'Two weeks later'} locale={locale} />
      <Heading locale={locale} size={46} top={260}>{c.captions[6]}</Heading>
      <div style={{position: 'absolute', top: 524, left: -25, width: 520, height: 602, opacity: 0.65, scale: 0.94}}><Shopfront locale={locale} label={locale === 'ar-IQ' ? 'حلاق' : locale === 'tr-TR' ? 'BERBER' : 'BARBER'} /></div>
      <div style={{position: 'absolute', top: 524, right: -25, width: 520, height: 602}}><Shopfront active locale={locale} label={locale === 'ar-IQ' ? 'حلاق' : locale === 'tr-TR' ? 'BERBER' : 'BARBER'} /></div>
      <div style={{position: 'absolute', top: 810, left: walk, width: 165, height: 335}}><Person color={BRAND.colors.charcoal} /></div>
      <div style={{position: 'absolute', top: 690, right: 88, width: 235, padding: 18, borderRadius: 24, background: '#FFFFFF', border: `1px solid ${BRAND.colors.border}`, boxShadow: '0 20px 48px rgba(19,19,19,0.14)', rotate: 'y -7deg', opacity: fx(frame, 60, [0, 1])}}>
        <WafaPass stamps={4} locale={locale} compact />
      </div>
      <div style={{position: 'absolute', top: 1212, left: 96, right: 96, display: 'flex', justifyContent: 'center', gap: 20}}>
        <div style={{padding: '12px 22px', background: BRAND.colors.warmGray, borderRadius: 999, fontSize: 23, fontWeight: 650}}>{locale === 'ar-IQ' ? 'جرّب الاثنين' : locale === 'tr-TR' ? 'İkisini de denedi' : 'Tried both'}</div>
        <div style={{padding: '12px 22px', background: BRAND.colors.charcoal, color: '#FFFFFF', borderRadius: 999, fontSize: 23, fontWeight: 650}}>{locale === 'ar-IQ' ? 'رجع لنفس الشارع' : locale === 'tr-TR' ? 'Aynı sokağa döndü' : 'Back on the same street'}</div>
      </div>
      <Floor top={1200} />
    </SceneShell>
  );
};

const WalletSuggestionScene: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const frame = useCurrentFrame();
  const glow = interpolate(frame, [6, 30, 80], [0, 0.38, 0.16], {extrapolateRight: 'clamp'});
  const rtl = locale === 'ar-IQ';
  if (locale === 'tr-TR') {
    return (
      <SceneShell dark durationSeconds={sceneDuration(locale, 5)}>
        <BrandBug dark locale={locale} />
        <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 68% 53%, rgba(230,61,58,${glow}), transparent 34%)`}} />
        <div style={{position: 'absolute', top: 710, left: 22, width: 520, height: 510, opacity: 0.45, scale: 0.82}}>
          <Shopfront active locale={locale} label="BERBER" />
        </div>
        <div style={{position: 'absolute', top: 375, right: 92, width: 480, height: 980, rotate: 'y -4deg', scale: fx(frame, 44, [0.94, 1])}}>
          <PhoneFrame width={480} height={980} style={{position: 'absolute', inset: 0, background: 'linear-gradient(145deg, #494946, #131313 25%, #131313 85%, #73726D)'}}>
            <div style={{position: 'absolute', inset: 0, padding: '82px 24px 26px', boxSizing: 'border-box', background: 'linear-gradient(180deg, #F2F2F2, #DAD9D4)', display: 'flex', alignItems: 'center'}}>
              <div style={{width: '100%', opacity: fx(frame - 15, 28, [0, 1]), scale: fx(frame - 15, 28, [0.94, 1])}}>
                <WafaPass stamps={3} locale={locale} />
              </div>
            </div>
          </PhoneFrame>
        </div>
      </SceneShell>
    );
  }
  const message = locale === 'ar-IQ' ? 'مرّيت من عدنا؟' : 'Been by lately?';
  const chair = locale === 'ar-IQ' ? 'الكرسي ينتظرك.' : 'Your chair is waiting.';
  return (
    <SceneShell dark durationSeconds={sceneDuration(locale, 5)}>
      <BrandBug dark locale={locale} />
      <SceneNumber index="06" title={locale === 'ar-IQ' ? 'البطاقة تظهر قرب المحل' : 'A pass appears nearby'} locale={locale} dark />
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 68% 53%, rgba(230,61,58,${glow}), transparent 34%)`}} />
      <div style={{position: 'absolute', top: 610, left: 70, width: 490, height: 590, opacity: 0.58, scale: 0.9}}><Shopfront active locale={locale} label={locale === 'ar-IQ' ? 'حلاق' : 'BARBER'} /></div>
      <div style={{position: 'absolute', top: 408, right: 102, width: 430, height: 880, rotate: 'y -4deg', scale: fx(frame, 44, [0.96, 1])}}>
        <PhoneFrame width={430} height={880} style={{position: 'absolute', inset: 0, background: 'linear-gradient(145deg, #494946, #131313 25%, #131313 85%, #73726D)'}}>
          <div style={{position: 'absolute', inset: 0, padding: '67px 24px 24px', boxSizing: 'border-box', background: 'linear-gradient(180deg, #2A2927 0%, #4B3028 55%, #131313 100%)', color: '#FFFFFF'}}>
            <div style={{textAlign: 'center', marginTop: 39, fontFamily: 'Arial, sans-serif', fontSize: 25, color: '#E9E7E2'}}>18:42</div>
            <div style={{textAlign: 'center', marginTop: 44, fontFamily: 'Arial, sans-serif', fontSize: 94, letterSpacing: -5, fontWeight: 300}}>18:42</div>
            <div style={{height: 1, background: '#FFFFFF33', margin: '34px 4px 20px'}} />
            <div style={{padding: '22px 21px', borderRadius: 26, background: 'rgba(242,242,242,0.95)', color: BRAND.colors.charcoal, boxShadow: '0 22px 48px rgba(0,0,0,0.25)', opacity: fx(frame - 12, 24, [0, 1]), translate: `0px ${interpolate(frame, [12, 38], [24, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}px`}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 13}}>
                <Img src={staticFile(BRAND.logoDark)} style={{width: 106, height: 30, objectFit: 'contain', objectPosition: rtl ? 'right center' : 'left center'}} />
                <span style={{fontSize: 13, color: BRAND.colors.secondaryText}}>{locale === 'ar-IQ' ? 'اقتراح المحفظة' : 'WALLET SUGGESTION'}</span>
              </div>
              <div style={{fontSize: 25, fontWeight: 750, lineHeight: 1.3, direction: rtl ? 'rtl' : 'ltr'}}>{message}</div>
              <div style={{marginTop: 6, fontSize: 21, lineHeight: 1.3, color: BRAND.colors.secondaryText, direction: rtl ? 'rtl' : 'ltr'}}>{chair}</div>
            </div>
          </div>
        </PhoneFrame>
      </div>
      <div style={{position: 'absolute', top: 1330, left: 96, right: 96, textAlign: 'center', padding: '15px 18px', border: '1px solid #55544F', borderRadius: 18, background: '#1D1D1D', color: BRAND.colors.warmGray, fontSize: 20, fontWeight: 550, direction: rtl ? 'rtl' : 'ltr'}}>{c.labels.suggestion}</div>
    </SceneShell>
  );
};

const SixMonthScene: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const frame = useCurrentFrame();
  const rtl = locale === 'ar-IQ';
  const incoming = fx(frame - 48, 55, [0, 1]);
  return (
    <SceneShell durationSeconds={sceneDuration(locale, 6)} warm>
      <BrandBug locale={locale} />
      <SceneNumber index="07" title={c.labels.sixMonths} locale={locale} />
      <Heading locale={locale} size={53} top={264} align="center">{c.labels.sixMonths}</Heading>
      <div style={{position: 'absolute', top: 435, left: 75, right: 75, height: 665, display: 'flex', gap: 18}}>
        <div style={{flex: 1, borderRadius: 30, background: '#E5E4E0', overflow: 'hidden', position: 'relative', border: `1px solid ${BRAND.colors.border}`}}>
          <div style={{position: 'absolute', top: 18, left: 25, right: 25, textAlign: 'center', fontSize: 20, fontWeight: 700, color: BRAND.colors.secondaryText}}>{c.labels.shopOne}</div>
          <div style={{position: 'absolute', left: -35, right: -35, top: 100, height: 390, opacity: 0.55}}><Shopfront locale={locale} label={locale === 'ar-IQ' ? 'حلاق' : locale === 'tr-TR' ? 'BERBER' : 'BARBER'} /></div>
          <div style={{position: 'absolute', left: '50%', bottom: 45, translate: '-50% 0', width: 150, height: 270, opacity: interpolate(frame, [0, 115], [0.45, 0.16], {extrapolateRight: 'clamp'})}}><Person color={BRAND.colors.mediumGray} /></div>
          <div style={{position: 'absolute', left: 18, right: 18, bottom: 16, padding: '10px 8px', borderRadius: 15, background: '#FFFFFFD9', color: BRAND.colors.secondaryText, textAlign: 'center', fontSize: 19, fontWeight: 650}}>{locale === 'ar-IQ' ? 'ينتظر الصدفة' : locale === 'tr-TR' ? 'Tesadüfü bekler' : 'Waits for chance visits'}</div>
        </div>
        <div style={{flex: 1, borderRadius: 30, background: BRAND.colors.charcoal, overflow: 'hidden', position: 'relative', border: '1px solid #454441'}}>
          <div style={{position: 'absolute', top: 18, left: 25, right: 25, textAlign: 'center', fontSize: 20, fontWeight: 700, color: BRAND.colors.warmGray}}>{c.labels.shopTwo}</div>
          <div style={{position: 'absolute', left: -35, right: -35, top: 100, height: 390, opacity: 0.88}}><Shopfront active locale={locale} label={locale === 'ar-IQ' ? 'حلاق' : locale === 'tr-TR' ? 'BERBER' : 'BARBER'} /></div>
          <div style={{position: 'absolute', left: 15, right: 15, bottom: 72, height: 266, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 2, opacity: incoming}}>
            <div style={{width: 118, height: 245, opacity: 0.38}}><Person color={BRAND.colors.warmGray} /></div>
            <div style={{width: 140, height: 285}}><Person color={BRAND.colors.red} /></div>
            <div style={{width: 118, height: 245, opacity: 0.63}}><Person color={BRAND.colors.warmGray} /></div>
          </div>
          <div style={{position: 'absolute', left: 18, right: 18, bottom: 16, padding: '10px 8px', borderRadius: 15, background: BRAND.colors.red, color: BRAND.colors.charcoal, textAlign: 'center', fontSize: 19, fontWeight: 750}}>{locale === 'ar-IQ' ? 'زبائنه يرجعون' : locale === 'tr-TR' ? 'Müşterileri geri gelir' : 'Customers come back'}</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1145, left: 96, right: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, color: BRAND.colors.secondaryText, fontSize: 25, fontWeight: 650}}>
        <span>{locale === 'ar-IQ' ? 'حلاقة ورا حلاقة' : locale === 'tr-TR' ? 'Kesim üstüne kesim' : 'Haircut after haircut'}</span><span style={{width: 48, height: 4, borderRadius: 99, background: BRAND.colors.red}} />
        <span>{rtl ? 'سبب يرجعله' : locale === 'tr-TR' ? 'Geri dönmek için bir neden' : 'A reason to return'}</span>
      </div>
      <Floor top={1196} />
    </SceneShell>
  );
};

const SetupScene: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const frame = useCurrentFrame();
  const rtl = locale === 'ar-IQ';
  const tap = interpolate(frame, [62, 72, 82], [1, 0.92, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (locale === 'tr-TR') {
    const cardReveal = fx(frame - 45, 55, [0, 1]);
    return (
      <SceneShell dark durationSeconds={sceneDuration(locale, 7)}>
        <BrandBug dark locale={locale} />
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 65% 55%, rgba(230,61,58,0.2), transparent 42%)'}} />
        <div style={{position: 'absolute', top: 548, left: 78, width: 388, height: 530, padding: 30, borderRadius: 32, background: '#F8F6F0', color: BRAND.colors.charcoal, boxShadow: '0 28px 60px rgba(0,0,0,0.28)', transform: `perspective(1000px) rotateY(9deg) rotateZ(-4deg)`, opacity: 1 - cardReveal, translate: `${interpolate(frame, [45, 115], [0, -80], {extrapolateRight: 'clamp'})}px 0px`, boxSizing: 'border-box'}}>
          <Img src={staticFile(BRAND.logoDark)} style={{width: 150, height: 48, objectFit: 'contain'}} />
          <div style={{marginTop: 35, fontSize: 25, fontWeight: 750, letterSpacing: 1}}>SADAKAT KARTI</div>
          <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 42}}>
            {Array.from({length: 5}, (_, index) => <div key={index} style={{width: 48, height: 48, borderRadius: 99, border: `2px solid ${BRAND.colors.mediumGray}`, background: index < 3 ? BRAND.colors.red : 'transparent'}} />)}
          </div>
          <div style={{position: 'absolute', left: 30, right: 30, bottom: 30, height: 5, borderRadius: 99, background: BRAND.colors.warmGray}} />
        </div>
        <div style={{position: 'absolute', top: 385, right: 76, width: 490, height: 990, perspective: 1200, rotate: 'y -4deg', opacity: cardReveal, scale: interpolate(frame, [45, 100], [0.92, 1], {extrapolateRight: 'clamp'})}}>
          <PhoneFrame width={490} height={990} style={{position: 'absolute', inset: 0}}>
            <div style={{position: 'absolute', inset: 0, padding: '80px 24px 28px', background: '#F2F2F2', display: 'flex', alignItems: 'center', boxSizing: 'border-box'}}>
              <WafaPass stamps={3} locale={locale} />
            </div>
          </PhoneFrame>
        </div>
        <div style={{position: 'absolute', top: 820, left: 468, width: 140, height: 4, borderRadius: 99, background: BRAND.colors.red, opacity: cardReveal, scale: cardReveal}} />
      </SceneShell>
    );
  }
  return (
    <SceneShell dark durationSeconds={sceneDuration(locale, 7)}>
      <BrandBug dark locale={locale} />
      <SceneNumber index="08" title={locale === 'ar-IQ' ? 'تكتبها مرة وحدة' : 'Set it up once'} locale={locale} dark />
      <Heading locale={locale} size={48} top={266} align="center">{c.labels.oneTime}</Heading>
      <div style={{position: 'absolute', top: 475, left: 88, width: 430, height: 600, padding: 29, borderRadius: 30, background: '#F2F2F2', color: BRAND.colors.charcoal, boxShadow: '0 28px 66px rgba(0,0,0,0.32)', boxSizing: 'border-box', translate: `${interpolate(frame, [0, 60], [-48, 0], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}px 0px`}}>
        <div style={{fontSize: 18, color: BRAND.colors.secondaryText, fontWeight: 600}}>{locale === 'ar-IQ' ? 'إعدادات الفرع' : 'Branch settings'}</div>
        <div style={{marginTop: 20, fontSize: 28, fontWeight: 750, lineHeight: 1.25}}>{locale === 'ar-IQ' ? 'اقتراح بطاقة Wallet' : 'Wallet pass suggestion'}</div>
        <div style={{marginTop: 22, fontSize: 16, color: BRAND.colors.secondaryText}}>{locale === 'ar-IQ' ? 'النص عند الاقتراب' : 'Message to show nearby'}</div>
        <div style={{marginTop: 8, minHeight: 136, padding: '19px 18px', border: `2px solid ${BRAND.colors.red}`, borderRadius: 18, background: '#FFFFFF', fontSize: 22, lineHeight: 1.35, fontWeight: 600, direction: rtl ? 'rtl' : 'ltr'}}>{locale === 'ar-IQ' ? 'مرّيت من عدنا؟\nالكرسي ينتظرك.' : 'Been by lately?\nYour chair is waiting.'}</div>
        <div style={{marginTop: 20, display: 'flex', alignItems: 'center', gap: 11, color: BRAND.colors.secondaryText, fontSize: 16}}>
          <div style={{width: 50, height: 28, borderRadius: 99, background: BRAND.colors.red, padding: 3, boxSizing: 'border-box', display: 'flex', justifyContent: 'flex-end', scale: tap}}><div style={{width: 22, height: 22, borderRadius: 99, background: BRAND.colors.charcoal}} /></div>
          <span>{locale === 'ar-IQ' ? 'اختياري لكل فرع' : 'Optional for each branch'}</span>
        </div>
        <div style={{position: 'absolute', left: 29, right: 29, bottom: 27, height: 58, borderRadius: 18, background: BRAND.colors.charcoal, color: '#FFFFFF', display: 'grid', placeItems: 'center', fontSize: 18, fontWeight: 700}}>{locale === 'ar-IQ' ? 'حفظ الإعداد' : 'Save setting'}</div>
      </div>
      <div style={{position: 'absolute', top: 495, right: 94, width: 440, height: 815, perspective: 1200, rotate: 'y -6deg'}}>
        <PhoneFrame width={440} height={815} style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', inset: 0, padding: '74px 24px 24px', background: 'linear-gradient(180deg, #282725, #493027 55%, #131313)', color: '#FFFFFF', boxSizing: 'border-box'}}>
            <div style={{textAlign: 'center', marginTop: 46, fontFamily: 'Arial, sans-serif', fontSize: 84, fontWeight: 300}}>18:42</div>
            <div style={{marginTop: 42, padding: 21, borderRadius: 22, background: BRAND.colors.lightGray, color: BRAND.colors.charcoal, boxShadow: '0 22px 45px rgba(0,0,0,0.25)', direction: rtl ? 'rtl' : 'ltr'}}>
              <Img src={staticFile(BRAND.logoDark)} style={{width: 108, height: 34, objectFit: 'contain', objectPosition: rtl ? 'right center' : 'left center'}} />
              <div style={{marginTop: 15, fontSize: 20, fontWeight: 750}}>{locale === 'ar-IQ' ? 'مرّيت من عدنا؟' : 'Been by lately?'}</div>
              <div style={{marginTop: 5, fontSize: 17, color: BRAND.colors.secondaryText}}>{locale === 'ar-IQ' ? 'الكرسي ينتظرك.' : 'Your chair is waiting.'}</div>
            </div>
            <div style={{position: 'absolute', left: 21, right: 21, bottom: 22, padding: '11px 13px', borderRadius: 14, background: '#131313D9', color: BRAND.colors.warmGray, fontSize: 15, lineHeight: 1.3, textAlign: 'center'}}>{c.labels.suggestion}</div>
          </div>
        </PhoneFrame>
      </div>
      <div style={{position: 'absolute', top: 1318, left: 120, right: 120, padding: '13px 18px', borderRadius: 18, background: '#252525', border: '1px solid #55544F', color: BRAND.colors.lightGray, fontSize: 18, lineHeight: 1.3, fontWeight: 650, textAlign: 'center'}}>
        {c.labels.noSms} <span style={{color: BRAND.colors.red}}>·</span> {c.labels.oneTime}
      </div>
    </SceneShell>
  );
};

const RevealScene: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const frame = useCurrentFrame();
  const rtl = locale === 'ar-IQ';
  const logoScale = fx(frame - 38, 30, [0.88, 1]);
  const catLift = interpolate(frame, [56, 112], [70, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)});
  return (
    <SceneShell durationSeconds={sceneDuration(locale, 8)} warm>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 700, background: 'linear-gradient(180deg, #FFFFFF, rgba(242,242,242,0))'}} />
      <div style={{position: 'absolute', top: 262, left: 96, right: 96, display: 'flex', justifyContent: 'center', alignItems: 'center', scale: logoScale}}>
        <Img name="Official Wafa logo reveal" src={staticFile(BRAND.logoDark)} style={{width: 396, height: 125, objectFit: 'contain'}} />
      </div>
      <div style={{position: 'absolute', top: 442, left: '50%', translate: `-50% ${catLift}px`, width: 388, height: 242}}>
        <Img name="Approved Wafa black cat mascot" src={staticFile(BRAND.mascot)} style={{width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 24px 26px rgba(19,19,19,0.15))'}} />
      </div>
      {locale === 'en-US' && <div style={{position: 'absolute', top: 744, left: 128, right: 128, textAlign: 'center', fontSize: 58, fontWeight: 750, lineHeight: 1.25, opacity: fx(frame - 78, 24, [0, 1])}}>Wafa. Be the second shop.</div>}
      <div style={{position: 'absolute', top: 890, left: '50%', translate: '-50% 0', width: 400, padding: '18px 22px', borderRadius: 20, background: BRAND.colors.charcoal, boxShadow: '0 20px 42px rgba(19,19,19,0.2)', rotate: `${interpolate(frame, [110, 190], [-5, 0], {extrapolateRight: 'clamp'})}deg`, scale: fx(frame - 104, 32, [0.8, 1])}}>
        <WafaPass stamps={5} locale={locale} compact />
      </div>
      <div style={{position: 'absolute', top: 1220, left: '50%', translate: '-50% 0', minWidth: 610, textAlign: 'center', padding: '19px 28px', borderRadius: 999, background: BRAND.colors.red, color: BRAND.colors.charcoal, fontSize: 29, fontWeight: 750, boxShadow: '0 15px 34px rgba(230,61,58,0.2)', opacity: fx(frame - 154, 26, [0, 1]), direction: rtl ? 'rtl' : 'ltr'}}>{c.labels.cta}</div>
      <div style={{position: 'absolute', top: 1364, left: 96, right: 96, textAlign: 'center', fontSize: 17, color: BRAND.colors.secondaryText, opacity: fx(frame - 175, 30, [0, 1])}}>Instagram · @getwafa</div>
    </SceneShell>
  );
};

const CUE_AUDIO = [
  {name: 'QR scan', src: 'audio/sfx/scan-sweep.wav', from: 12.5, duration: 0.48, volume: 0.42},
  {name: 'Stamp 1', src: 'audio/sfx/stamp-confirm.wav', from: 14.72, duration: 0.42, volume: 0.33},
  {name: 'Stamp 2', src: 'audio/sfx/stamp-confirm.wav', from: 15.18, duration: 0.42, volume: 0.33},
  {name: 'Stamp 3', src: 'audio/sfx/stamp-confirm.wav', from: 15.64, duration: 0.42, volume: 0.33},
  {name: 'Stamp 4', src: 'audio/sfx/stamp-confirm.wav', from: 16.1, duration: 0.42, volume: 0.33},
  {name: 'Stamp 5', src: 'audio/sfx/stamp-confirm.wav', from: 16.56, duration: 0.42, volume: 0.33},
  {name: 'Wallet suggestion tone', src: 'audio/sfx/wallet-suggestion.wav', from: 28.25, duration: 0.78, volume: 0.24},
  {name: 'Return transition', src: 'audio/sfx/soft-transition.wav', from: 30.72, duration: 0.52, volume: 0.2},
  {name: 'Six-month transition', src: 'audio/sfx/soft-transition.wav', from: 32.72, duration: 0.52, volume: 0.18},
  {name: 'Wafa logo resolve', src: 'audio/sfx/wafa-reveal.wav', from: 52.5, duration: 1.25, volume: 0.2},
] as const;

const TURKISH_CUE_AUDIO = [
  {name: 'QR scan', src: 'audio/sfx/scan-sweep.wav', from: 12.05, duration: 0.48, volume: 0.42},
  {name: 'Stamp 1', src: 'audio/sfx/stamp-confirm.wav', from: 17.82, duration: 0.42, volume: 0.33},
  {name: 'Stamp 2', src: 'audio/sfx/stamp-confirm.wav', from: 18.28, duration: 0.42, volume: 0.33},
  {name: 'Stamp 3', src: 'audio/sfx/stamp-confirm.wav', from: 18.74, duration: 0.42, volume: 0.33},
  {name: 'Stamp 4', src: 'audio/sfx/stamp-confirm.wav', from: 19.2, duration: 0.42, volume: 0.33},
  {name: 'Stamp 5', src: 'audio/sfx/stamp-confirm.wav', from: 19.66, duration: 0.42, volume: 0.33},
  {name: 'Return transition', src: 'audio/sfx/soft-transition.wav', from: 23.13, duration: 0.52, volume: 0.2},
  {name: 'Six-month transition', src: 'audio/sfx/soft-transition.wav', from: 44.78, duration: 0.52, volume: 0.18},
  {name: 'Wafa logo resolve', src: 'audio/sfx/wafa-reveal.wav', from: 63.2, duration: 1.25, volume: 0.2},
] as const;

const Captions: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const {fps} = useVideoConfig();
  const timing = locale === 'ar-IQ' ? arabicCaptionTiming : captionTiming;
  const beats: Caption[] = locale === 'tr-TR'
    ? (turkishCaptionTiming as Caption[])
    : timing.map(([start, end], index) => ({
        text: c.captions[index] ?? '',
        startMs: Math.round(start * 1000),
        endMs: Math.round(end * 1000),
        timestampMs: Math.round(((start + end) / 2) * 1000),
        confidence: null,
      }));
  return (
    <Track name="Localized animated captions">
      {beats.map((caption, index) => (
        <Sequence key={`caption-${index}`} name={`Caption ${String(index + 1).padStart(2, '0')}`} from={Math.round((caption.startMs / 1000) * fps)} durationInFrames={Math.round(((caption.endMs - caption.startMs) / 1000) * fps)}>
          <CaptionText locale={locale} text={caption.text} />
        </Sequence>
      ))}
    </Track>
  );
};

const CaptionText: React.FC<{locale: LocaleId; text: string}> = ({locale, text}) => {
  const frame = useCurrentFrame();
  const rtl = locale === 'ar-IQ';
  const entranceFrames = locale === 'en-US' ? 13 : 9;
  const exitFrames = locale === 'en-US' ? 9 : 6;
  const entrance = fx(frame, entranceFrames, [0, 1]);
  const duration = useVideoConfig().durationInFrames;
  const exit = interpolate(frame, [duration - exitFrames, duration], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Interactive.Div
      name="Caption line"
      dir={rtl ? 'rtl' : 'ltr'}
      lang={rtl ? 'ar' : locale === 'tr-TR' ? 'tr' : 'en'}
      style={{position: 'absolute', left: 96, right: 96, bottom: COMMERCIAL.safe.bottom, minHeight: 104, display: 'grid', placeItems: 'center', padding: '18px 29px', borderRadius: 23, background: 'rgba(19,19,19,0.94)', color: '#FFFFFF', textAlign: 'center', fontFamily: BRAND.fontFamily, fontSize: locale === 'ar-IQ' ? 40 : 36, lineHeight: 1.34, fontWeight: 650, boxShadow: '0 18px 42px rgba(19,19,19,0.2)', borderInlineStart: `6px solid ${BRAND.colors.red}`, opacity: Math.min(entrance, exit), translate: `0px ${interpolate(frame, [0, entranceFrames], [12, 0], {extrapolateRight: 'clamp'})}px`}}
    >
      <span>{text}</span>
    </Interactive.Div>
  );
};

const AudioTracks: React.FC<CommercialProps> = ({locale}) => {
  const c = copies[locale];
  const {fps} = useVideoConfig();
  const durationSeconds = locale === 'tr-TR' ? TURKISH_COMMERCIAL_DURATION_SECONDS : COMMERCIAL.durationSeconds;
  const voiceEndFrame = Math.round((locale === 'tr-TR' ? TURKISH_VOICEOVER_SECONDS : COMMERCIAL.durationSeconds) * fps);
  const voiceFadeStartFrame = locale === 'tr-TR' ? voiceEndFrame - 18 : 3210;
  const voiceFadeEndFrame = locale === 'tr-TR' ? voiceEndFrame : 3270;
  const cues = locale === 'tr-TR' ? TURKISH_CUE_AUDIO : CUE_AUDIO;
  return (
    <>
      <Track name="Narration">
        <Audio
          name={`Voiceover · ${locale}`}
          src={staticFile(c.voiceover)}
          durationInFrames={Math.round(durationSeconds * fps)}
          volume={(frame) => interpolate(frame, [0, 12, voiceFadeStartFrame, voiceFadeEndFrame], [0, 0.86, 0.86, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        />
      </Track>
      <Track name="Music bed">
        <Audio
          name="Soft acoustic music"
          src={staticFile('audio/tears-of-joy-michael-ramir-c.mp3')}
          durationInFrames={Math.round(durationSeconds * fps)}
          volume={(frame) => {
            const seconds = frame / fps;
            const pauseLift = locale === 'tr-TR' ? 0 : AMBIENT_GAPS.reduce((best, [start, end]) => Math.max(best, interpolate(seconds, [start - 0.22, start, end, end + 0.22], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})), 0);
            const fade = interpolate(seconds, [0, 0.8, durationSeconds - 1.3, durationSeconds], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            return (0.052 + pauseLift * 0.035) * fade;
          }}
        />
      </Track>
      <Track name="Sound cues">
        {cues.map((cue) => (
          <Sequence key={cue.name} name={cue.name} from={Math.round(cue.from * fps)} durationInFrames={Math.round(cue.duration * fps)}>
            <Audio src={staticFile(cue.src)} volume={cue.volume} />
          </Sequence>
        ))}
      </Track>
    </>
  );
};

export const WafaCommercial: React.FC<CommercialProps> = ({locale, showCaptions = true}) => {
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: BRAND.colors.charcoal, fontFamily: BRAND.fontFamily}}>
      <Track name="Story scenes">
        <Sequence name={SCENES[0].id} from={Math.round(sceneStart(locale, 0) * fps)} durationInFrames={Math.round(sceneDuration(locale, 0) * fps)}><IntroScene locale={locale} /></Sequence>
        <Sequence name={SCENES[1].id} from={Math.round(sceneStart(locale, 1) * fps)} durationInFrames={Math.round(sceneDuration(locale, 1) * fps)}><TraditionalScene locale={locale} /></Sequence>
        <Sequence name={SCENES[2].id} from={Math.round(sceneStart(locale, 2) * fps)} durationInFrames={Math.round(sceneDuration(locale, 2) * fps)}><JoinScene locale={locale} /></Sequence>
        <Sequence name={SCENES[3].id} from={Math.round(sceneStart(locale, 3) * fps)} durationInFrames={Math.round(sceneDuration(locale, 3) * fps)}><StampScene locale={locale} /></Sequence>
        <Sequence name={SCENES[4].id} from={Math.round(sceneStart(locale, 4) * fps)} durationInFrames={Math.round(sceneDuration(locale, 4) * fps)}><TwoWeeksScene locale={locale} /></Sequence>
        <Sequence name={SCENES[5].id} from={Math.round(sceneStart(locale, 5) * fps)} durationInFrames={Math.round(sceneDuration(locale, 5) * fps)}><WalletSuggestionScene locale={locale} /></Sequence>
        <Sequence name={SCENES[6].id} from={Math.round(sceneStart(locale, 6) * fps)} durationInFrames={Math.round(sceneDuration(locale, 6) * fps)}><SixMonthScene locale={locale} /></Sequence>
        <Sequence name={SCENES[7].id} from={Math.round(sceneStart(locale, 7) * fps)} durationInFrames={Math.round(sceneDuration(locale, 7) * fps)}><SetupScene locale={locale} /></Sequence>
        <Sequence name={SCENES[8].id} from={Math.round(sceneStart(locale, 8) * fps)} durationInFrames={Math.round(sceneDuration(locale, 8) * fps)}><RevealScene locale={locale} /></Sequence>
      </Track>
      <AudioTracks locale={locale} />
      {showCaptions && <Captions locale={locale} />}
    </AbsoluteFill>
  );
};

