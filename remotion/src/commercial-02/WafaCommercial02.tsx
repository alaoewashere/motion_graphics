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
import {Person, PhoneFrame, ScissorsIcon, Shopfront, WafaPass} from '../commercial/Illustration';
import arabicCaptionData from '../locales/caption-timing-02-ar.json';
import turkishCaptionData from '../locales/caption-timing-02-tr.json';
import {
  COMMERCIAL_02_DURATION_SECONDS,
  COMMERCIAL_02_SCENES,
  COMMERCIAL_02_TURKISH_DURATION_SECONDS,
  COMMERCIAL_02_TURKISH_SCENES,
} from './timeline';

type CommercialLocale = 'ar-IQ' | 'tr-TR';
const LABELS: Record<CommercialLocale, {
  illustration: string; qrDemo: string; qrTitle: string; cardExample: string; wallet: string;
  barberCard: string; inWallet: string; afterTwoWeeks: string; today: string; barberShop: string;
  stampProgress: string; customerType: string; demoData: string; dashboard: string; customers: string;
  allCustomers: string; visitHistory: string; lastVisit: string; visitDate: string; stamped: string; footnote: string;
}> = {
  'ar-IQ': {
    illustration: 'مشهد توضيحي', qrDemo: 'مثال توضيحي · رمز غير قابل للمسح', qrTitle: 'بطاقة الصالون', cardExample: 'بطاقة تجريبية', wallet: 'المحفظة', barberCard: 'بطاقة الصالون', inWallet: 'موجودة بمحفظة الجوال', afterTwoWeeks: 'بعد أسبوعين', today: 'اليوم', barberShop: 'صالون الحلاقة', stampProgress: '٤ من ٥ أختام', customerType: 'عميل بطاقة الولاء', demoData: 'بيانات تجريبية', dashboard: 'لوحة المحل', customers: 'الزبائن', allCustomers: 'كل الزبائن', visitHistory: 'سجل الزيارات', lastVisit: 'آخر زيارة مسجلة', visitDate: '٣ كانون الأول', stamped: 'ختم ولاء مسجّل', footnote: 'الزيارات الظاهرة هي الزيارات المسجّلة في وفا.',
  },
  'tr-TR': {
    illustration: 'Temsili anlatım', qrDemo: 'Demo · QR kodu taranamaz', qrTitle: 'Berber sadakat kartı', cardExample: 'Kart örneği', wallet: 'Cüzdan', barberCard: 'Berber kartı', inWallet: 'Dijital cüzdanda', afterTwoWeeks: 'İki hafta sonra', today: 'Gün', barberShop: 'BERBER', stampProgress: '4 / 5 damga', customerType: 'Sadakat kartı üyesi', demoData: 'Demo veriler', dashboard: 'İşletme paneli', customers: 'Müşteriler', allCustomers: 'Tüm müşteriler', visitHistory: 'Ziyaret geçmişi', lastVisit: 'Son kaydedilen ziyaret', visitDate: '3 Aralık', stamped: 'Damga işlemi kaydedildi', footnote: "Gösterilen ziyaretler, Wafa'da kaydedilen ziyaretlerdir.",
  },
};
const KNOWN_CUSTOMER_IDS = new Set([4, 18, 37, 56, 74, 96, 119, 143, 166, 191]);
const demoTag = {position: 'absolute' as const, top: 156, left: 76, padding: '10px 17px', borderRadius: 99, background: 'rgba(255,255,255,0.76)', border: `1px solid ${BRAND.colors.border}`, color: BRAND.colors.secondaryText, fontSize: 20, fontWeight: 650};

const rise = (frame: number, frames = 24) => interpolate(frame, [0, frames], [26, 0], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: Easing.bezier(0.16, 1, 0.3, 1),
});

const SceneFrame: React.FC<{children: React.ReactNode; dark?: boolean; seconds: number}> = ({children, dark = false, seconds}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const frames = seconds * fps;
  return (
    <AbsoluteFill style={{
      overflow: 'hidden',
      background: dark
        ? `radial-gradient(ellipse at 50% 44%, #343330 0%, ${BRAND.colors.charcoal} 68%)`
        : `radial-gradient(ellipse at 54% 38%, #FFFFFF 0%, ${BRAND.colors.lightGray} 72%)`,
      color: dark ? BRAND.colors.lightGray : BRAND.colors.charcoal,
      fontFamily: BRAND.fontFamily,
      opacity: Math.min(
        interpolate(frame, [0, 14], [0, 1], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}),
        interpolate(frame, [frames - 10, frames], [1, 0], {extrapolateLeft: 'clamp'}),
      ),
    }}>
      <div style={{position: 'absolute', inset: 0, opacity: dark ? 0.08 : 0.2, backgroundImage: 'radial-gradient(#9D9C98 0.7px, transparent 0.7px)', backgroundSize: '24px 24px'}} />
      <div style={{position: 'absolute', width: 760, height: 760, borderRadius: '50%', border: `1px solid ${dark ? '#FFFFFF' : BRAND.colors.charcoal}`, opacity: 0.04, top: 330, left: 160}} />
      {children}
      <Img src={staticFile(dark ? BRAND.logoLight : BRAND.logoDark)} style={{position: 'absolute', top: 64, right: 72, width: 128, height: 52, objectFit: 'contain', opacity: 0.9}} />
    </AbsoluteFill>
  );
};

const Scene01Chair: React.FC<{seconds: number; locale: CommercialLocale}> = ({seconds, locale}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const count = Math.round(interpolate(frame, [0, 0.78 * fps], [0, 200], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));
  const chairLift = rise(frame - 5, 40);
  return (
    <SceneFrame seconds={seconds}>
      <div style={demoTag}>{LABELS[locale].illustration}</div>
      <div style={{position: 'absolute', top: 244, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{fontFamily: 'Arial, sans-serif', fontSize: 134, fontWeight: 800, lineHeight: 1, letterSpacing: -5, color: BRAND.colors.charcoal}}>{count}</div>
      </div>
      <svg viewBox="0 0 900 1050" style={{position: 'absolute', top: 590, left: 90, width: 900, height: 990, translate: `0px ${chairLift}px`}}>
        <defs>
          <linearGradient id="chair-leather" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3D3D3B"/><stop offset="0.6" stopColor="#171717"/><stop offset="1" stopColor="#0C0C0C"/></linearGradient>
          <linearGradient id="chair-chrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6E6D69"/><stop offset="0.4" stopColor="#FFFFFF"/><stop offset="1" stopColor="#85847F"/></linearGradient>
          <filter id="chair-shadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="23"/></filter>
        </defs>
        <ellipse cx="456" cy="895" rx="280" ry="56" fill="#131313" opacity="0.15" filter="url(#chair-shadow)" />
        <ellipse cx="456" cy="899" rx="250" ry="32" fill="#131313" opacity="0.12" />
        <path d="M435 706h47l31 130H405z" fill="url(#chair-chrome)" />
        <path d="M344 836h229l47 43H299z" fill="#232321" />
        <path d="M376 875h160v28H376z" fill="url(#chair-chrome)" />
        <path d="M338 497q12-68 85-68h70q73 0 85 68l25 214H313z" fill="url(#chair-leather)" stroke="#55544F" strokeWidth="8" />
        <path d="M369 529h181l20 139H347z" fill="#252523" />
        <path d="M392 469q0-85 65-85t65 85v31H392z" fill="#171717" stroke="#55544F" strokeWidth="7" />
        <path d="M409 470h96" stroke="#E63D3A" strokeWidth="8" strokeLinecap="round" />
        <path d="M269 568q-34 1-44 41v124q0 32 40 36l63-10 13-51-47-4 9-74 30-1-8-54z" fill="#1A1A19" stroke="#55544F" strokeWidth="8" />
        <path d="M617 568q34 1 44 41v124q0 32-40 36l-63-10-13-51 47-4-9-74-30-1 8-54z" fill="#1A1A19" stroke="#55544F" strokeWidth="8" />
        <path d="M306 644h31v82h-31m261-82h31v82h-31" fill="none" stroke="url(#chair-chrome)" strokeWidth="13" />
        <circle cx="661" cy="742" r="27" fill="#2C2C2A" stroke="#9D9C98" strokeWidth="7" />
        <path d="M660 742h73l35 60h-27l-37-35h-44" fill="none" stroke="url(#chair-chrome)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 175, right: 175, top: 1485, height: 5, borderRadius: 9, background: '#DAD9D4'}}>
        <div style={{width: `${interpolate(frame, [0, 110], [0, 100], {extrapolateRight: 'clamp'})}%`, height: '100%', background: BRAND.colors.red, borderRadius: 9}} />
      </div>
    </SceneFrame>
  );
};

const CustomerGrid: React.FC<{active?: boolean; frame: number}> = ({active = true, frame}) => (
  <div style={{position: 'absolute', top: 445, left: 74, right: 74, display: 'grid', gridTemplateColumns: 'repeat(20, 1fr)', gap: '23px 15px'}}>
    {Array.from({length: 200}, (_, index) => {
      const known = KNOWN_CUSTOMER_IDS.has(index);
      return <div key={index} style={{display: 'grid', placeItems: 'center', height: 39, opacity: active ? 1 : 0.38, scale: known ? interpolate(frame - index % 13, [0, 18], [0.62, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.35))}) : 1}}>
        <div style={{width: known ? 26 : 20, height: known ? 26 : 20, borderRadius: '50%', background: known ? BRAND.colors.red : '#BDBCB8', boxShadow: known ? '0 0 0 7px rgba(230,61,58,0.12)' : 'none'}} />
      </div>;
    })}
  </div>
);

const Scene02Customers: React.FC<{seconds: number; locale: CommercialLocale}> = ({seconds, locale}) => {
  const frame = useCurrentFrame();
  return (
    <SceneFrame seconds={seconds}>
      <div style={demoTag}>{LABELS[locale].illustration}</div>
      <div style={{position: 'absolute', top: 244, left: 72, right: 72, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 28, color: BRAND.colors.secondaryText, fontWeight: 650}}>{locale === 'ar-IQ' ? '٢٠٠ زبون' : '200 müşteri'}</div>
        <div style={{fontFamily: 'Arial, sans-serif', fontSize: 98, fontWeight: 800, color: BRAND.colors.red, lineHeight: 1}}>10</div>
      </div>
      <div style={{position: 'absolute', top: 345, left: 76, right: 76, height: 1, background: BRAND.colors.border}} />
      <CustomerGrid frame={frame} />
      <div style={{position: 'absolute', bottom: 430, left: 95, right: 95, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 26}}>
        {[0, 1, 2].map((item) => <div key={item} style={{height: 150, width: 150, position: 'relative', opacity: interpolate(frame - item * 14, [0, 28], [0.2, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}><Person color={item === 2 ? BRAND.colors.red : '#55544F'} style={{position: 'absolute', inset: 0}} /></div>)}
        <div style={{width: 95, height: 4, background: BRAND.colors.warmGray, borderRadius: 8}} />
        <div style={{width: 115, height: 134, borderRadius: '60px 60px 0 0', border: '6px solid #55544F', borderBottom: 0, opacity: 0.55}} />
      </div>
    </SceneFrame>
  );
};

const Scene03Exit: React.FC<{seconds: number; locale: CommercialLocale}> = ({seconds, locale}) => {
  const frame = useCurrentFrame();
  const stride = interpolate(frame, [20, 220], [-65, 150], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  return (
    <SceneFrame seconds={seconds}>
      <div style={demoTag}>{LABELS[locale].illustration}</div>
      <div style={{position: 'absolute', top: 435, left: 130, width: 820, height: 920, filter: 'drop-shadow(0 25px 45px rgba(19,19,19,0.12))'}}>
        <Shopfront locale={locale} label={LABELS[locale].barberShop} doorOpen />
      </div>
      <div style={{position: 'absolute', top: 795, left: 230, width: 190, height: 400, opacity: 0.96}}><Person kind="barber" color={BRAND.colors.charcoal} /></div>
      <div style={{position: 'absolute', top: 790, left: 585, width: 205, height: 420, translate: `${stride}px 0px`, scale: interpolate(frame, [0, 60, 250], [0.94, 1, 0.96], {extrapolateRight: 'clamp'})}}><Person color={BRAND.colors.red} /></div>
      <div style={{position: 'absolute', top: 1290, left: 170, width: 164, height: 105, borderRadius: 22, background: '#FFFFFF', border: `1px solid ${BRAND.colors.border}`, boxShadow: '0 16px 34px rgba(19,19,19,0.13)', display: 'grid', placeItems: 'center'}}>
        <div style={{width: 95, height: 58, borderRadius: 12, background: '#292927', display: 'grid', placeItems: 'center'}}><div style={{width: 23, height: 23, borderRadius: '50%', background: BRAND.colors.red}} /></div>
      </div>
      <div style={{position: 'absolute', top: 1320, right: 190, width: 90, height: 90, borderRadius: '50%', background: BRAND.colors.red, display: 'grid', placeItems: 'center', scale: interpolate(frame - 62, [0, 20], [0.5, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.5))})}}>
        <svg width="45" height="45" viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4L19 6" stroke="#131313" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
    </SceneFrame>
  );
};

const DemoQr: React.FC<{size: number}> = ({size}) => {
  const blocks = Array.from({length: 29 * 29}, (_, index) => {
    const x = index % 29;
    const y = Math.floor(index / 29);
    const origin = [[1, 1], [21, 1], [1, 21]].find(([ox, oy]) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7);
    const finderFilled = origin ? (() => {
      const localX = x - origin[0];
      const localY = y - origin[1];
      return localX === 0 || localX === 6 || localY === 0 || localY === 6 || (localX >= 2 && localX <= 4 && localY >= 2 && localY <= 4);
    })() : false;
    const filled = origin ? finderFilled : ((x * 17 + y * 23 + x * y * 7) % 11 < 5);
    return filled ? <rect key={index} x={x} y={y} width="1" height="1" fill="#131313" /> : null;
  });
  return <svg viewBox="0 0 29 29" width={size} height={size} style={{display: 'block', background: '#FFFFFF', padding: 12, boxSizing: 'content-box', borderRadius: 8}}>{blocks}</svg>;
};

const Scene03QrMirror: React.FC<{seconds: number; locale: CommercialLocale}> = ({seconds, locale}) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [10, 100], [-130, 660], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  return (
    <SceneFrame seconds={seconds}>
      <div style={demoTag}>{LABELS[locale].qrDemo}</div>
      <div style={{position: 'absolute', top: 310, left: 108, width: 640, height: 830, borderRadius: '48% 48% 18px 18px', background: 'linear-gradient(145deg,#FFFFFF,#DAD9D4)', boxShadow: '0 34px 70px rgba(19,19,19,0.14)', border: '12px solid #FFFFFF'}}>
        <div style={{position: 'absolute', inset: 20, borderRadius: '48% 48% 10px 10px', border: '2px solid rgba(19,19,19,0.12)', background: 'linear-gradient(135deg,rgba(255,255,255,0.92),rgba(218,217,212,0.34))'}} />
        <div style={{position: 'absolute', left: 175, top: 150, width: 290, height: 5, background: 'rgba(255,255,255,0.88)', rotate: '-34deg', filter: 'blur(2px)'}} />
      </div>
      <div style={{position: 'absolute', top: 720, left: 617, width: 265, padding: 24, background: '#FFFFFF', borderRadius: 26, boxShadow: '0 28px 60px rgba(19,19,19,0.22)', border: `1px solid ${BRAND.colors.border}`, display: 'grid', justifyItems: 'center', gap: 18, rotate: '-2deg'}}>
        <div style={{fontSize: 21, color: BRAND.colors.secondaryText, fontWeight: 650}}>{LABELS[locale].qrTitle}</div>
        <DemoQr size={166} />
        <div style={{fontFamily: 'Arial,sans-serif', fontSize: 15, fontWeight: 700, letterSpacing: 1, color: BRAND.colors.red}}>WAFA · DEMO</div>
      </div>
      <div style={{position: 'absolute', top: 590, left: 104, width: 390, height: 550, opacity: 0.88}}><Person color="#55544F" /></div>
      <div style={{position: 'absolute', top: 743, left: 597, width: 305, height: 4, background: BRAND.colors.red, opacity: interpolate(frame, [8, 20, 90, 110], [0, 0.8, 0.8, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: `0px ${sweep}px`, boxShadow: '0 0 18px rgba(230,61,58,0.65)'}} />
      <div style={{position: 'absolute', top: 1210, left: 165, width: 730, height: 290, borderRadius: 32, background: 'linear-gradient(140deg,#292927,#131313)', boxShadow: '0 35px 70px rgba(19,19,19,0.28)', transform: 'perspective(1000px) rotateY(-13deg) rotateX(3deg)'}}>
        <div style={{position: 'absolute', top: 38, left: 48, right: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Img src={staticFile(BRAND.logoLight)} style={{width: 146, height: 45, objectFit: 'contain'}} />
          <div style={{width: 84, height: 84, borderRadius: '50%', border: '2px dashed #9D9C98', display: 'grid', placeItems: 'center'}}><ScissorsIcon size={42} color="#9D9C98" /></div>
        </div>
        <div style={{position: 'absolute', bottom: 40, left: 48, height: 9, width: 180, borderRadius: 8, background: BRAND.colors.red, opacity: 0.9}} />
      </div>
      <div style={{position: 'absolute', top: 310, right: 100, height: 390, width: 14, borderRadius: 99, background: BRAND.colors.red, opacity: 0.72}} />
    </SceneFrame>
  );
};

const Scene04Wallet: React.FC<{seconds: number; locale: CommercialLocale; stampAtSeconds?: number}> = ({seconds, locale, stampAtSeconds = 280 / 60}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const stampFrame = stampAtSeconds * fps;
  const stamps = frame < stampFrame ? 3 : 4;
  const cardScale = interpolate(frame, [0, 26], [0.86, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.12))});
  const phoneFloat = Math.sin(frame / 37) * 6;
  return (
    <SceneFrame seconds={seconds}>
      <div style={demoTag}>{LABELS[locale].cardExample}</div>
      <div style={{position: 'absolute', top: 276, left: '50%', translate: '-50% 0', width: 610, height: 1150, rotate: `${interpolate(frame, [0, 30], [2, 0], {extrapolateRight: 'clamp'})}deg`, transform: 'perspective(1300px) rotateY(-7deg)'}}>
        <PhoneFrame width={610} height={1150} style={{translate: `0px ${phoneFloat}px`}}>
          <div style={{height: '100%', padding: '64px 22px 22px', boxSizing: 'border-box', background: '#F8F8F7'}}>
            <div style={{textAlign: 'center', fontSize: 20, fontWeight: 700, marginBottom: 24}}>{LABELS[locale].wallet}</div>
            <div style={{scale: cardScale}}><WafaPass stamps={stamps} locale={locale} /></div>
            <div style={{marginTop: 26, padding: 18, borderRadius: 22, background: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 10px 28px rgba(19,19,19,0.07)'}}>
              <div style={{width: 52, height: 52, borderRadius: 16, background: '#F2F2F2', display: 'grid', placeItems: 'center'}}><ScissorsIcon size={30} /></div>
              <div><div style={{fontSize: 20, fontWeight: 700}}>{LABELS[locale].barberCard}</div><div style={{fontSize: 16, color: BRAND.colors.secondaryText, marginTop: 5}}>{LABELS[locale].inWallet}</div></div>
            </div>
          </div>
        </PhoneFrame>
      </div>
      <div style={{position: 'absolute', top: 735, right: 65, width: 110, height: 110, borderRadius: '50%', background: BRAND.colors.red, display: 'grid', placeItems: 'center', boxShadow: '0 18px 40px rgba(230,61,58,0.28)', scale: interpolate(frame - stampFrame, [0, 22], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.5))})}}><ScissorsIcon color="#131313" size={48} /></div>
      <div style={{position: 'absolute', bottom: 380, left: 160, right: 160, display: 'flex', justifyContent: 'space-between', gap: 14}}>
        {[0, 1, 2, 3, 4].map((n) => <div key={n} style={{flex: 1, height: 11, borderRadius: 99, background: n < 4 && frame > stampFrame ? BRAND.colors.red : BRAND.colors.warmGray, opacity: 0.92}} />)}
      </div>
    </SceneFrame>
  );
};

const Scene05Return: React.FC<{seconds: number; locale: CommercialLocale}> = ({seconds, locale}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const day = Math.min(14, Math.floor(interpolate(frame, [0, 0.78 * fps], [0, 14], {extrapolateRight: 'clamp'})));
  const walk = interpolate(frame, [55, 280], [120, -15], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  return (
    <SceneFrame seconds={seconds}>
      <div style={demoTag}>{LABELS[locale].afterTwoWeeks}</div>
      <div style={{position: 'absolute', top: 264, left: 112, width: 178, height: 178, borderRadius: '50%', background: '#FFFFFF', display: 'grid', placeItems: 'center', boxShadow: '0 22px 54px rgba(19,19,19,0.12)', border: `1px solid ${BRAND.colors.border}`}}>
        <div style={{textAlign: 'center'}}><div style={{fontSize: 15, color: BRAND.colors.secondaryText}}>{LABELS[locale].today}</div><div style={{fontFamily: 'Arial,sans-serif', fontSize: 60, fontWeight: 750, color: BRAND.colors.red}}>{day}</div></div>
      </div>
      <svg viewBox="0 0 1000 780" style={{position: 'absolute', top: 420, left: 40, width: 1000, height: 780}}>
        <defs><linearGradient id="return-shop" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#FFFFFF"/><stop offset="1" stopColor="#DAD9D4"/></linearGradient></defs>
        <ellipse cx="520" cy="695" rx="450" ry="38" fill="#131313" opacity="0.08" />
        <path d="M74 200 480 74l417 126v473H74z" fill="url(#return-shop)" stroke="#DAD9D4" strokeWidth="8" />
        <rect x="165" y="185" width="655" height="96" rx="20" fill="#131313" />
        <text x="492" y="249" textAnchor="middle" fontFamily="Noto Sans Arabic" fontWeight="700" fontSize="38" fill="#F2F2F2">{LABELS[locale].barberShop}</text>
        <rect x="128" y="312" width="410" height="323" rx="16" fill="#55544F" />
        <rect x="148" y="332" width="370" height="280" rx="8" fill="#E7E6E2" />
        <rect x="572" y="312" width="246" height="323" rx="12" fill="#DAD9D4" stroke="#55544F" strokeWidth="5" />
        <path d="M602 342h188v270H602z" fill="#353533" />
        <path d="M615 385h160v75H615z" fill="#131313" />
        <path d="M625 474h130M625 497h104" stroke="#9D9C98" strokeWidth="10" strokeLinecap="round" />
        <path d="M320 281v355" stroke="#FFFFFF" strokeWidth="5" opacity="0.75" />
      </svg>
      <div style={{position: 'absolute', top: 673, left: 322, width: 235, height: 520, translate: `${walk}px 0px`, scale: interpolate(frame, [0, 80, 240, 360], [0.92, 1, 1, 0.97], {extrapolateRight: 'clamp'}), transform: 'perspective(900px) rotateY(9deg)'}}>
        <Person color={BRAND.colors.red} />
      </div>
      <div style={{position: 'absolute', top: 1120, left: 170, width: 210, height: 365, rotate: `${interpolate(frame - 200, [0, 35], [14, 4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}deg`, scale: interpolate(frame - 200, [0, 26], [0.9, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <PhoneFrame width={210} height={365} style={{padding: 8, borderRadius: 30}}><div style={{padding: '38px 10px 10px', background: '#F8F8F7', height: '100%', boxSizing: 'border-box'}}><WafaPass stamps={4} locale={locale} compact /></div></PhoneFrame>
      </div>
      <div style={{position: 'absolute', top: 1330, left: 415, padding: '14px 20px', borderRadius: 18, background: '#FFFFFF', border: `1px solid ${BRAND.colors.border}`, color: BRAND.colors.secondaryText, fontSize: 21, fontWeight: 700, boxShadow: '0 15px 32px rgba(19,19,19,0.1)', opacity: interpolate(frame - 200, [0, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{LABELS[locale].stampProgress}</div>
    </SceneFrame>
  );
};

const Scene06Reveal: React.FC<{seconds: number}> = ({seconds}) => {
  const frame = useCurrentFrame();
  const card = interpolate(frame, [0, 30], [0.9, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const nodes = [[210, 430], [385, 320], [610, 380], [795, 300], [290, 690], [505, 640], [740, 720], [465, 930], [670, 1020], [240, 1060]];
  const links = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 2], [5, 6], [5, 7], [7, 8], [7, 9], [9, 4], [6, 8]];
  return (
    <SceneFrame seconds={seconds} dark>
      <div style={{position: 'absolute', top: 550, left: 270, width: 540, height: 360, borderRadius: 34, background: 'linear-gradient(145deg,#30302E,#191918)', border: '1px solid #55544F', boxShadow: '0 35px 85px rgba(0,0,0,0.3)', scale: card, opacity: interpolate(frame, [0, 45, 115, 160], [1, 1, 0.55, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <div style={{position: 'absolute', top: 36, left: 38, right: 38, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><Img src={staticFile(BRAND.logoLight)} style={{width: 148, height: 48, objectFit: 'contain'}} /><ScissorsIcon size={47} color={BRAND.colors.red} /></div>
        <div style={{position: 'absolute', bottom: 40, left: 40, width: 160, height: 11, borderRadius: 99, background: BRAND.colors.red}} />
        <div style={{position: 'absolute', bottom: 40, right: 40, width: 86, height: 86, borderRadius: '50%', border: '2px solid #9D9C98', display: 'grid', placeItems: 'center'}}><div style={{width: 12, height: 12, borderRadius: '50%', background: BRAND.colors.red}} /></div>
      </div>
      <svg viewBox="0 0 1000 1300" style={{position: 'absolute', top: 210, left: 40, width: 1000, height: 1300, opacity: interpolate(frame - 25, [0, 80], [0, 0.94], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        {links.map(([a, b], index) => <line key={index} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#9D9C98" strokeOpacity="0.42" strokeWidth="2" />)}
        {nodes.map(([x, y], index) => <g key={index}><circle cx={x} cy={y} r="23" fill={index % 4 === 0 ? BRAND.colors.red : '#F2F2F2'} opacity="0.95" /><circle cx={x} cy={y} r="38" fill="none" stroke={index % 4 === 0 ? BRAND.colors.red : '#FFFFFF'} strokeOpacity="0.14" strokeWidth="2" /></g>)}
      </svg>
    </SceneFrame>
  );
};

const CustomerRow: React.FC<{name: string; stamps: string; index: number; locale: CommercialLocale}> = ({name, stamps, index, locale}) => (
  <div style={{height: 116, padding: '0 26px', borderRadius: 22, background: index === 0 ? '#FFF8F7' : '#FFFFFF', border: `1px solid ${index === 0 ? '#F0D2D0' : BRAND.colors.border}`, display: 'flex', alignItems: 'center', gap: 17, direction: locale === 'ar-IQ' ? 'rtl' : 'ltr', marginBottom: 15}}>
    <div style={{width: 61, height: 61, borderRadius: '50%', background: index === 0 ? '#EADDD8' : '#E2E1DE', display: 'grid', placeItems: 'center', color: '#55544F', fontSize: 24, fontWeight: 700}}>{name.slice(0, 1)}</div>
    <div style={{flex: 1, textAlign: locale === 'ar-IQ' ? 'right' : 'left'}}><div style={{fontSize: 22, fontWeight: 700}}>{name}</div><div style={{fontSize: 16, color: BRAND.colors.secondaryText, marginTop: 5}}>{LABELS[locale].customerType}</div></div>
    <div style={{fontFamily: 'Arial,sans-serif', fontSize: 25, fontWeight: 750, direction: 'ltr', color: BRAND.colors.charcoal}}>{stamps}</div>
  </div>
);

const Scene07Dashboard: React.FC<{seconds: number; locale: CommercialLocale}> = ({seconds, locale}) => {
  const frame = useCurrentFrame();
  const listLift = rise(frame - 6, 30);
  const labels = LABELS[locale];
  const customerNames = locale === 'ar-IQ' ? ['علي الهاشمي', 'عمر كريم'] : ['Ali Yılmaz', 'Emre Kaya'];
  return (
    <SceneFrame seconds={seconds}>
      <div style={{position: 'absolute', top: 152, left: 76, padding: '10px 17px', borderRadius: 99, background: 'rgba(230,61,58,0.1)', color: '#B82F2D', fontSize: 18, fontWeight: 700}}>{labels.demoData}</div>
      <div style={{position: 'absolute', top: 254, left: 68, right: 68, height: 1280, padding: 32, borderRadius: 38, background: '#FFFFFF', border: `1px solid ${BRAND.colors.border}`, boxShadow: '0 36px 90px rgba(19,19,19,0.14)', boxSizing: 'border-box', translate: `0px ${listLift}px`}}>
        <div style={{height: 82, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${BRAND.colors.border}`, direction: locale === 'ar-IQ' ? 'rtl' : 'ltr'}}>
          <Img src={staticFile(BRAND.logoDark)} style={{width: 110, height: 45, objectFit: 'contain'}} />
          <div style={{fontSize: 19, color: BRAND.colors.secondaryText}}>{labels.dashboard}</div>
        </div>
        <div style={{marginTop: 30, padding: '0 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', direction: locale === 'ar-IQ' ? 'rtl' : 'ltr'}}>
          <div style={{fontSize: 30, fontWeight: 750}}>{labels.customers}</div>
          <div style={{padding: '10px 16px', borderRadius: 14, background: '#F2F2F2', color: BRAND.colors.secondaryText, fontSize: 16}}>{labels.allCustomers}</div>
        </div>
        <div style={{marginTop: 22, translate: `0px ${rise(frame - 16, 38)}px`}}>
          <CustomerRow name={customerNames[0]} stamps="3 / 5" index={0} locale={locale} />
          <CustomerRow name={customerNames[1]} stamps="2 / 5" index={1} locale={locale} />
        </div>
        <div style={{marginTop: 18, padding: 24, borderRadius: 26, background: '#F8F8F7', border: `1px solid ${BRAND.colors.border}`, direction: locale === 'ar-IQ' ? 'rtl' : 'ltr', opacity: interpolate(frame - 38, [0, 28], [0.5, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 23, fontWeight: 750}}><div style={{width: 10, height: 31, background: BRAND.colors.red, borderRadius: 8}} />{labels.visitHistory}</div>
          <div style={{marginTop: 21, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 18}}><span style={{color: BRAND.colors.secondaryText}}>{labels.lastVisit}</span><strong>{labels.visitDate}</strong></div>
          <div style={{marginTop: 18, height: 1, background: BRAND.colors.border}} />
          <div style={{marginTop: 17, display: 'flex', alignItems: 'center', gap: 11, fontSize: 17, color: BRAND.colors.secondaryText}}><span style={{width: 10, height: 10, borderRadius: '50%', background: BRAND.colors.red}} />{labels.stamped}</div>
        </div>
        <div style={{marginTop: 25, padding: '17px 20px', borderRadius: 20, background: '#F3F2F0', color: BRAND.colors.secondaryText, fontSize: 16, lineHeight: 1.6, direction: locale === 'ar-IQ' ? 'rtl' : 'ltr'}}>{labels.footnote}</div>
      </div>
    </SceneFrame>
  );
};

const Scene08Question: React.FC<{seconds: number; locale: CommercialLocale}> = ({seconds, locale}) => {
  const frame = useCurrentFrame();
  return (
    <SceneFrame seconds={seconds} dark>
      <div style={demoTag}>{LABELS[locale].illustration}</div>
      <div style={{position: 'absolute', top: 298, left: 72, right: 72, fontFamily: 'Arial,sans-serif', fontSize: 88, lineHeight: 1, fontWeight: 800, textAlign: 'center', color: BRAND.colors.lightGray}}>200</div>
      <CustomerGrid active frame={frame} />
      <div style={{position: 'absolute', top: 1245, left: 130, right: 130, height: 2, background: 'linear-gradient(90deg, transparent, #9D9C98, transparent)', opacity: 0.68}} />
    </SceneFrame>
  );
};

const Scene09Brand: React.FC<{seconds: number; locale: CommercialLocale}> = ({seconds, locale}) => {
  const frame = useCurrentFrame();
  const logo = interpolate(frame - 10, [0, 28], [0.82, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.1))});
  const cat = interpolate(frame - 36, [0, 48], [90, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)});
  return (
    <SceneFrame seconds={seconds} dark>
      <div style={{position: 'absolute', top: 410, left: 110, right: 110, height: 190, display: 'grid', placeItems: 'center', scale: logo}}><Img src={staticFile(BRAND.logoLight)} style={{width: 500, height: 160, objectFit: 'contain'}} /></div>
      <div style={{position: 'absolute', top: 660, left: '50%', width: 410, height: 370, translate: `-50% ${cat}px`}}><Img src={staticFile(BRAND.mascot)} style={{width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 26px 34px rgba(0,0,0,0.32))'}} /></div>
      <div style={{position: 'absolute', top: 1100, left: '50%', width: 430, translate: '-50% 0', rotate: `${interpolate(frame, [0, 56], [4, -2], {extrapolateRight: 'clamp'})}deg`, scale: interpolate(frame - 58, [0, 24], [0.8, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.2))})}}><WafaPass stamps={3} locale={locale} compact /></div>
    </SceneFrame>
  );
};

const CaptionCard: React.FC<{caption: Caption; locale: CommercialLocale}> = ({caption, locale}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duration = ((caption.endMs - caption.startMs) / 1000) * fps;
  const fadeIn = interpolate(frame, [0, 9], [0, 1], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const fadeOut = interpolate(frame, [duration - 7, duration], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 64, right: 64, bottom: 265, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <Interactive.Div name={`${locale} caption · ${caption.text}`} dir={locale === 'ar-IQ' ? 'rtl' : 'ltr'} lang={locale === 'ar-IQ' ? 'ar' : 'tr'} style={{position: 'relative', width: 'fit-content', maxWidth: 'calc(100vw - 128px)', minHeight: 82, display: 'grid', placeItems: 'center', padding: '16px 30px', boxSizing: 'border-box', borderRadius: 27, background: 'rgba(19,19,19,0.95)', border: '1px solid rgba(255,255,255,0.12)', borderInlineStart: `7px solid ${BRAND.colors.red}`, boxShadow: '0 20px 48px rgba(0,0,0,0.24)', color: '#FFFFFF', fontFamily: BRAND.fontFamily, fontSize: locale === 'ar-IQ' ? 43 : 40, lineHeight: 1.3, fontWeight: 700, textAlign: 'center', opacity: Math.min(fadeIn, fadeOut), translate: `0px ${interpolate(frame, [0, 9], [13, 0], {extrapolateRight: 'clamp'})}px`}}>
        {caption.text}
      </Interactive.Div>
    </div>
  );
};

const AudioAndCaptions: React.FC<{showCaptions: boolean; locale: CommercialLocale}> = ({showCaptions, locale}) => {
  const {fps} = useVideoConfig();
  const durationSeconds = locale === 'ar-IQ' ? COMMERCIAL_02_DURATION_SECONDS : COMMERCIAL_02_TURKISH_DURATION_SECONDS;
  const duration = durationSeconds * fps;
  const voiceEndSeconds = locale === 'ar-IQ' ? 49.44 : 61.07425;
  const voiceEndFrame = Math.ceil(voiceEndSeconds * fps);
  const captions = (locale === 'ar-IQ' ? arabicCaptionData : turkishCaptionData) as Caption[];
  const cues = locale === 'ar-IQ'
    ? [
        {name: 'QR scan', from: 10.25, src: 'audio/sfx/scan-sweep.wav', duration: 0.48, volume: 0.28},
        {name: 'Loyalty stamp', from: 17.35, src: 'audio/sfx/stamp-confirm.wav', duration: 0.42, volume: 0.24},
        {name: 'Brand transition', from: 31.35, src: 'audio/sfx/soft-transition.wav', duration: 0.52, volume: 0.16},
        {name: 'Wafa reveal', from: 46.7, src: 'audio/sfx/wafa-reveal.wav', duration: 1.25, volume: 0.18},
      ]
    : [
        {name: 'QR scan', from: 14.1, src: 'audio/sfx/scan-sweep.wav', duration: 0.48, volume: 0.28},
        {name: 'Loyalty stamp', from: 22.9, src: 'audio/sfx/stamp-confirm.wav', duration: 0.42, volume: 0.24},
        {name: 'Brand transition', from: 39.995, src: 'audio/sfx/soft-transition.wav', duration: 0.52, volume: 0.16},
        {name: 'Wafa reveal', from: 58.0, src: 'audio/sfx/wafa-reveal.wav', duration: 1.25, volume: 0.18},
      ];
  return <>
    <Track name={locale === 'ar-IQ' ? 'Iraqi Arabic voiceover' : 'Native Turkish voiceover'}>
      <Audio name={locale === 'ar-IQ' ? 'Voiceover · Iraqi Arabic' : 'Voiceover · Turkish'} src={staticFile(locale === 'ar-IQ' ? 'audio/ar/commercial-02-voiceover.mp3' : 'audio/tr/commercial-02-voiceover.mp3')} durationInFrames={voiceEndFrame} volume={(frame) => interpolate(frame, [0, 10, voiceEndFrame - 24, voiceEndFrame - 1], [0, 0.88, 0.88, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
    </Track>
    <Track name="Licensed background music">
      <Audio name="Tears of Joy · Mixkit" src={staticFile('audio/tears-of-joy-michael-ramir-c.mp3')} durationInFrames={duration} volume={(frame) => interpolate(frame, [0, 42, duration - 80, duration], [0, 0.038, 0.038, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
    </Track>
    <Track name="Sound effects">
      {cues.map((cue) => <Sequence key={cue.name} name={cue.name} from={Math.round(cue.from * fps)} durationInFrames={Math.round(cue.duration * fps)}><Audio src={staticFile(cue.src)} volume={cue.volume} /></Sequence>)}
    </Track>
    {showCaptions && (
      <Track name={locale === 'ar-IQ' ? 'Short Iraqi Arabic captions' : 'Short Turkish captions'}>
        {captions.map((caption, index) => (
          <Sequence
            key={`${caption.startMs}-${index}`}
            name={`Caption ${String(index + 1).padStart(2, '0')}`}
            from={Math.round((caption.startMs / 1000) * fps)}
            durationInFrames={Math.round(((caption.endMs - caption.startMs) / 1000) * fps)}
          >
            <CaptionCard caption={caption} locale={locale} />
          </Sequence>
        ))}
      </Track>
    )}
  </>;
};

export const WafaCommercial02: React.FC<{locale?: CommercialLocale; showCaptions?: boolean}> = ({locale = 'ar-IQ', showCaptions = true}) => {
  const {fps} = useVideoConfig();
  const isTurkish = locale === 'tr-TR';
  const timing = isTurkish ? COMMERCIAL_02_TURKISH_SCENES : COMMERCIAL_02_SCENES;
  const span = (index: number) => timing[index].to - timing[index].from;
  const scenes: React.ReactNode[] = isTurkish
    ? [
        <Scene01Chair seconds={span(0)} locale={locale} />,
        <Scene02Customers seconds={span(1)} locale={locale} />,
        <Scene03Exit seconds={span(2)} locale={locale} />,
        <Scene03QrMirror seconds={span(3)} locale={locale} />,
        <Scene04Wallet seconds={span(4)} locale={locale} stampAtSeconds={6.28} />,
        <Scene05Return seconds={span(5)} locale={locale} />,
        <Scene06Reveal seconds={span(6)} />,
        <Scene07Dashboard seconds={span(7)} locale={locale} />,
        <Scene08Question seconds={span(8)} locale={locale} />,
        <Scene09Brand seconds={span(9)} locale={locale} />,
      ]
    : [
        <Scene01Chair seconds={span(0)} locale={locale} />,
        <Scene02Customers seconds={span(1)} locale={locale} />,
        <Scene03QrMirror seconds={span(2)} locale={locale} />,
        <Scene04Wallet seconds={span(3)} locale={locale} />,
        <Scene05Return seconds={span(4)} locale={locale} />,
        <Scene06Reveal seconds={span(5)} />,
        <Scene07Dashboard seconds={span(6)} locale={locale} />,
        <Scene08Question seconds={span(7)} locale={locale} />,
        <Scene09Brand seconds={span(8)} locale={locale} />,
      ];
  return <AbsoluteFill style={{backgroundColor: BRAND.colors.charcoal, fontFamily: BRAND.fontFamily}}>
    <Track name={isTurkish ? 'Commercial 02 · Turkish story' : 'Commercial 02 · Iraqi Arabic story'}>
      {timing.map((scene, index) => <Sequence key={scene.id} name={scene.id} from={Math.round(scene.from * fps)} durationInFrames={Math.round((scene.to - scene.from) * fps)}>{scenes[index]}</Sequence>)}
    </Track>
    <AudioAndCaptions showCaptions={showCaptions} locale={locale} />
  </AbsoluteFill>;
};
