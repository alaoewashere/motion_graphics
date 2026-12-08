import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND} from '../config/brand';

export const ScissorsIcon: React.FC<{size?: number; color?: string}> = ({
  size = 34,
  color = BRAND.colors.charcoal,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="6" cy="6" r="3" stroke={color} strokeWidth="2" />
    <circle cx="6" cy="18" r="3" stroke={color} strokeWidth="2" />
    <path d="m8.1 8.1 12 12M14.8 9.2 20 4M8.1 15.9 12 12m2.8-2.8L12 12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const GiftIcon: React.FC<{size?: number; color?: string}> = ({
  size = 34,
  color = BRAND.colors.charcoal,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3 10h18v11H3zM2 6h20v4H2zM12 6v15M12 6H7.5a2.5 2.5 0 1 1 2.3-3.5C10.6 3.8 12 6 12 6Zm0 0h4.5a2.5 2.5 0 1 0-2.3-3.5C13.4 3.8 12 6 12 6Z" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const QrTarget: React.FC<{size?: number; color?: string}> = ({
  size = 92,
  color = BRAND.colors.charcoal,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
    <path d="M8 34V12q0-4 4-4h22M66 8h22q4 0 4 4v22M92 66v22q0 4-4 4H66M34 92H12q-4 0-4-4V66" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <rect x="31" y="31" width="38" height="38" rx="7" stroke={color} strokeWidth="4" />
    <circle cx="50" cy="50" r="7" fill={BRAND.colors.red} />
  </svg>
);

export const WalletIcon: React.FC<{size?: number; color?: string}> = ({
  size = 42,
  color = BRAND.colors.charcoal,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <rect x="5" y="11" width="38" height="30" rx="8" stroke={color} strokeWidth="3" />
    <path d="M7 17h31a5 5 0 0 1 5 5v5H30a6 6 0 0 1 0-12h9M31 25h1" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 10 14 6h21l4 5" stroke={BRAND.colors.red} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const ArrowIcon: React.FC<{color?: string}> = ({color = BRAND.colors.charcoal}) => (
  <svg width="36" height="24" viewBox="0 0 36 24" fill="none" aria-hidden="true">
    <path d="M2 12h29M22 3l9 9-9 9" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Shopfront: React.FC<{
  active?: boolean;
  doorOpen?: boolean;
  label: string;
  locale: string;
  style?: React.CSSProperties;
}> = ({active = false, doorOpen = false, label, locale, style}) => {
  const c = BRAND.colors;
  const canopy = active ? c.red : c.warmGray;
  const sign = active ? c.charcoal : '#343330';
  const rtl = locale === 'ar-IQ';

  return (
    <svg
      viewBox="0 0 480 540"
      role="img"
      aria-label={label}
      style={{width: '100%', height: '100%', overflow: 'visible', ...style}}
    >
      <defs>
        <linearGradient id={active ? 'shop-wall-active' : 'shop-wall-muted'} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor={c.warmGray} />
        </linearGradient>
        <linearGradient id={active ? 'shop-glass-active' : 'shop-glass-muted'} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E2E1DE" />
        </linearGradient>
      </defs>
      <path d="M26 132 239 52l214 80v348H26z" fill="#131313" opacity="0.09" transform="translate(13 15)" />
      <path d="M26 132 239 52l214 80v348H26z" fill={`url(#${active ? 'shop-wall-active' : 'shop-wall-muted'})`} stroke="#131313" strokeOpacity="0.14" strokeWidth="3" />
      <path d="M26 132 239 52l214 80" fill="none" stroke="#FFFFFF" strokeWidth="8" opacity="0.7" />
      <rect x="77" y="103" width="326" height="67" rx="13" fill={sign} />
      <circle cx="112" cy="136" r="13" fill={c.red} />
      <text x={rtl ? (active ? 210 : 357) : 145} y="146" fill="#FFFFFF" fontFamily="Noto Sans Arabic" fontSize="32" fontWeight="700" textAnchor={rtl ? 'end' : 'start'}>{label}</text>
      {active && <text x="387" y="147" fill={c.red} fontFamily="Arial, sans-serif" fontSize="31" fontWeight="700" textAnchor="end">wafa.</text>}
      <path d="M41 184h413v62H41z" fill={c.charcoal} />
      {Array.from({length: 9}, (_, index) => {
        const x = 43 + index * 46;
        const shade = index % 2 === 0 ? canopy : '#F2F2F2';
        return <path key={index} d={`M${x} 184h46v38a18 18 0 0 1-18 18h-10a18 18 0 0 1-18-18z`} fill={shade} stroke="#131313" strokeOpacity="0.1" strokeWidth="2" />;
      })}
      <rect x="51" y="260" width="205" height="170" rx="11" fill={`url(#${active ? 'shop-glass-active' : 'shop-glass-muted'})`} stroke="#131313" strokeOpacity="0.35" strokeWidth="5" />
      <path d="M69 277h169v134H69z" fill="#FFFFFF" opacity="0.68" />
      <path d="M84 391V326q0-21 23-21h31q22 0 22 21v65" fill="#DAD9D4" />
      <path d="M102 391v-49q0-13 12-13t12 13v49" fill="#131313" opacity="0.85" />
      <circle cx="113" cy="320" r="19" fill="#55544F" />
      <path d="M175 371h49M175 385h49" stroke="#9D9C98" strokeWidth="5" strokeLinecap="round" />
      <path d="M62 284 240 410" stroke="#FFFFFF" strokeWidth="8" opacity="0.6" />
      <rect x="282" y="260" width="147" height="238" rx="8" fill="#DAD9D4" stroke="#131313" strokeOpacity="0.3" strokeWidth="5" />
      <rect x="294" y="273" width="123" height="213" rx="4" fill="#55544F" />
      {doorOpen ? (
        <g transform="translate(279 260) skewY(-8)">
          <rect x="0" y="0" width="119" height="228" rx="6" fill="#131313" />
          <circle cx="99" cy="119" r="5" fill="#E63D3A" />
        </g>
      ) : (
        <g>
          <path d="M303 303h105v118H303z" fill="#F2F2F2" />
          <path d="M303 362h105" stroke="#DAD9D4" strokeWidth="4" />
          <circle cx="391" cy="378" r="5" fill={c.red} />
        </g>
      )}
      <path d="M18 494h447" stroke="#131313" strokeOpacity="0.18" strokeWidth="8" strokeLinecap="round" />
      <path d="M38 509h405" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
};

export const Person: React.FC<{
  kind?: 'customer' | 'barber';
  color?: string;
  style?: React.CSSProperties;
}> = ({kind = 'customer', color = BRAND.colors.charcoal, style}) => {
  const barber = kind === 'barber';
  return (
    <svg viewBox="0 0 180 380" role="img" aria-label={barber ? 'Barber' : 'Customer'} style={{width: '100%', height: '100%', overflow: 'visible', ...style}}>
      <ellipse cx="90" cy="362" rx="57" ry="11" fill="#131313" opacity="0.14" />
      <path d="M43 173q5-47 47-47t47 47l19 108H24z" fill={barber ? '#343330' : color} />
      <path d="M58 157q32 22 64 0l14 86H44z" fill={barber ? BRAND.colors.warmGray : '#55544F'} />
      <path d="M71 113h38v44q-19 17-38 0z" fill="#DAD9D4" />
      <ellipse cx="90" cy="77" rx="38" ry="45" fill="#DAD9D4" />
      <path d="M52 78q-2-51 39-52 40 1 39 48-18-11-22-30-25 21-56 16z" fill="#131313" />
      <path d="M70 86h8m24 0h8" stroke="#131313" strokeWidth="5" strokeLinecap="round" />
      <path d="M78 105q12 8 24 0" stroke="#55544F" strokeWidth="3" strokeLinecap="round" />
      <path d="M34 182q-19 38-12 89M146 182q17 31 10 75" fill="none" stroke={color} strokeWidth="20" strokeLinecap="round" />
      {barber && <path d="M73 177h34v86H73z" fill="#131313" />}
      <path d="M49 278h35v79H49zM97 278h35v79H97z" fill="#343330" />
      <path d="M42 357h47v13H38q-6-8 4-13ZM94 357h47l6 13H94z" fill="#131313" />
      {barber && <path d="m152 232 15 12m-4-17 4 17-17-2" stroke={BRAND.colors.red} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
};

export const PhoneFrame: React.FC<{
  children: React.ReactNode;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  name?: string;
}> = ({children, width = 360, height = 720, style, name = 'Wafa phone preview'}) => (
  <div
    aria-label={name}
    style={{
      width,
      height,
      padding: 12,
      borderRadius: 46,
      background: 'linear-gradient(145deg, #41413F 0%, #131313 18%, #131313 82%, #55544F 100%)',
      boxShadow: '0 35px 90px rgba(19,19,19,0.24), inset 0 0 0 2px #777672',
      boxSizing: 'border-box',
      ...style,
    }}
  >
    <div style={{width: '100%', height: '100%', overflow: 'hidden', borderRadius: 35, background: BRAND.colors.lightGray, position: 'relative'}}>
      <div style={{position: 'absolute', top: 10, left: '50%', translate: '-50% 0', width: 82, height: 20, borderRadius: 99, background: BRAND.colors.charcoal, zIndex: 3}} />
      {children}
    </div>
  </div>
);

export const WafaPass: React.FC<{
  stamps: number;
  locale: string;
  scale?: number;
  compact?: boolean;
}> = ({stamps, locale, scale = 1, compact = false}) => {
  const arabic = locale === 'ar-IQ';
  const turkish = locale === 'tr-TR';
  const copy = arabic
    ? {shop: 'صالون مثال', member: 'بطاقة ولاء', reward: stamps >= 5 ? 'مكافأتك جاهزة' : 'بعد ٥ حلاقات، السادسة هدية', visits: 'زيارات حتى الحلاقة المجانية'}
    : turkish
      ? {shop: 'Örnek berber', member: 'Sadakat kartı', reward: stamps >= 5 ? 'Ödülünüz hazır' : '5 kesimden sonra 6. kesim hediye', visits: 'ücretsiz kesime kadar'}
      : {shop: 'Sample barbershop', member: 'Loyalty card', reward: stamps >= 5 ? 'Your reward is ready' : 'Five cuts, sixth one free', visits: 'visits until your free cut'};
  const unit = compact ? 28 : 42;
  const pad = compact ? 18 : 28;

  return (
    <div style={{
      width: '100%',
      scale,
      borderRadius: compact ? 22 : 30,
      padding: pad,
      boxSizing: 'border-box',
      background: 'linear-gradient(145deg, #242424 0%, #131313 75%)',
      color: BRAND.colors.lightGray,
      fontFamily: BRAND.fontFamily,
      boxShadow: '0 24px 50px rgba(19,19,19,0.28)',
      direction: arabic ? 'rtl' : 'ltr',
      border: '1px solid rgba(255,255,255,0.12)',
    }}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: compact ? 16 : 25}}>
        <Img src={staticFile(BRAND.logoLight)} style={{width: compact ? 118 : 178, height: compact ? 36 : 52, objectFit: 'contain', objectPosition: arabic ? 'right center' : 'left center'}} />
        <div style={{fontSize: compact ? 14 : 19, fontWeight: 650, color: BRAND.colors.warmGray}}>{copy.member}</div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: compact ? 12 : 17, padding: compact ? '12px 14px' : '18px 20px', borderRadius: 20, background: '#292927', marginBottom: compact ? 18 : 26}}>
        <Img src={staticFile(BRAND.mascot)} style={{width: compact ? 54 : 80, height: compact ? 48 : 68, objectFit: 'contain'}} />
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{fontSize: compact ? 18 : 25, fontWeight: 750, lineHeight: 1.25}}>{copy.shop}</div>
          <div style={{fontSize: compact ? 13 : 17, color: BRAND.colors.mediumGray, marginTop: 3}}>{arabic ? 'مثال توضيحي' : locale === 'tr-TR' ? 'Örnek kart' : 'Illustrative example'}</div>
        </div>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', gap: compact ? 6 : 10, direction: 'ltr'}}>
        {Array.from({length: 5}, (_, index) => {
          const filled = index < stamps;
          const isRewardSlot = index === 4;
          const size = compact ? 48 : 68;
          return (
            <div key={index} style={{
              width: size,
              height: size,
              flex: '0 0 auto',
              borderRadius: 999,
              display: 'grid',
              placeItems: 'center',
              border: filled ? '2px solid transparent' : '2px dashed #9D9C98',
              backgroundColor: filled ? BRAND.colors.red : 'transparent',
              boxSizing: 'border-box',
              opacity: filled ? 1 : 0.92,
            }}>
              {isRewardSlot && !filled ? <GiftIcon size={unit} color={BRAND.colors.lightGray} /> : <ScissorsIcon size={unit} />}
            </div>
          );
        })}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: compact ? 12 : 18, gap: 8}}>
        <strong style={{fontFamily: 'Arial, sans-serif', fontSize: compact ? 23 : 31, direction: 'ltr'}}>{stamps}/5</strong>
        <span style={{fontSize: compact ? 12 : 16, color: BRAND.colors.warmGray, textAlign: arabic ? 'right' : 'left'}}>{copy.visits}</span>
      </div>
      <div style={{marginTop: compact ? 12 : 18, paddingTop: compact ? 10 : 15, borderTop: '1px solid #41413F', color: stamps >= 5 ? BRAND.colors.red : BRAND.colors.lightGray, fontSize: compact ? 15 : 21, lineHeight: 1.35, fontWeight: 650, textAlign: 'center'}}>
        {copy.reward}
      </div>
    </div>
  );
};

