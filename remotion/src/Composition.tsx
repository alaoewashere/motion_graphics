import {
  AbsoluteFill,
  Audio,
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
import './brandFont';

export type WafaReelProps = {
  locale: 'ar-IQ' | 'tr-TR';
  headline: string;
  supportingLine: string;
  category: string;
  callToAction: string;
};

const rtlLocales = new Set(['ar-IQ']);

const WafaLogo: React.FC<{locale: WafaReelProps['locale']; dark?: boolean}> = ({
  locale,
  dark = false,
}) => (
  <Img
    name="Wafa wordmark"
    src={staticFile(
      dark ? 'brand/wafa-cat-logo-light.svg' : 'brand/wafa-cat-logo-dark.svg',
    )}
    style={{
      position: 'absolute',
      top: 140,
      right: rtlLocales.has(locale) ? 96 : undefined,
      left: rtlLocales.has(locale) ? undefined : 96,
      width: 220,
      height: 64,
      objectFit: 'contain',
    }}
  />
);

const OpeningScene: React.FC<WafaReelProps> = ({
  locale,
  headline,
  supportingLine,
  category,
}) => {
  const frame = useCurrentFrame();
  const rtl = rtlLocales.has(locale);
  const edge = rtl ? {right: 96, textAlign: 'right' as const} : {left: 96, textAlign: 'left' as const};

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F2F2F2',
        color: '#131313',
        fontFamily: 'Noto Sans Arabic',
        overflow: 'hidden',
      }}
    >
      <WafaLogo locale={locale} />
      <Interactive.Div
        name="Industry label"
        style={{
          position: 'absolute',
          top: 270,
          ...edge,
          maxWidth: 888,
          padding: '14px 24px',
          borderRadius: 999,
          backgroundColor: '#DAD9D4',
          color: '#131313',
          fontSize: 30,
          fontWeight: 650,
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 12], ['0px 16px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {category}
      </Interactive.Div>
      <Interactive.Div
        name="Opening headline"
        style={{
          position: 'absolute',
          top: 390,
          ...edge,
          width: 888,
          color: '#131313',
          fontSize: 104,
          lineHeight: 1.16,
          fontWeight: 750,
          opacity: interpolate(frame, [4, 18], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [4, 18], ['0px 20px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
        dir={rtl ? 'rtl' : 'ltr'}
        lang={rtl ? 'ar' : 'tr'}
      >
        {headline}
      </Interactive.Div>
      <Interactive.Div
        name="Opening supporting line"
        style={{
          position: 'absolute',
          top: 700,
          ...edge,
          width: 840,
          color: '#55544F',
          fontSize: 44,
          lineHeight: 1.35,
          fontWeight: 500,
          opacity: interpolate(frame, [12, 26], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
        dir={rtl ? 'rtl' : 'ltr'}
        lang={rtl ? 'ar' : 'tr'}
      >
        {supportingLine}
      </Interactive.Div>
      <Img
        name="Wafa cat mascot"
        src={staticFile('brand/wafa-cat.webp')}
        style={{
          position: 'absolute',
          width: 640,
          height: 370,
          objectFit: 'contain',
          left: rtl ? 30 : undefined,
          right: rtl ? undefined : 30,
          bottom: 280,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 178,
          left: 96,
          width: 112,
          height: 12,
          borderRadius: 999,
          backgroundColor: '#E63D3A',
        }}
      />
    </AbsoluteFill>
  );
};

const DemoLoyaltyCard: React.FC<{locale: WafaReelProps['locale']}> = ({locale}) => {
  const rtl = rtlLocales.has(locale);
  const copy = rtl
    ? {
        label: 'بطاقة ولاء تجريبية',
        headline: 'كل زيارة تقرّبك من المكافأة',
        reward: 'باقي ختم واحد على المكافأة',
        note: 'واجهة توضيحية دون بيانات زبائن',
      }
    : {
        label: 'Sadakat kartı demosu',
        headline: 'Her ziyaret ödüle yaklaştırır',
        reward: 'Ödüle bir damga kaldı',
        note: 'Gerçek müşteri verisi içermeyen demo arayüz',
      };

  return (
    <div style={{width: '100%', height: '100%', padding: 24, boxSizing: 'border-box', backgroundColor: '#F2F2F2'}}>
      <div style={{height: 54, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18}}>
        <Img
          name="Wafa card wordmark"
          src={staticFile('brand/wafa-cat-logo-dark.svg')}
          style={{width: 160, height: 48, objectFit: 'contain'}}
        />
        <div style={{padding: '8px 14px', borderRadius: 999, backgroundColor: '#E63D3A', color: '#131313', fontFamily: 'Noto Sans Arabic', fontSize: 18, fontWeight: 750}}>
          DEMO
        </div>
      </div>
      <div style={{height: 618, borderRadius: 26, padding: 28, boxSizing: 'border-box', backgroundColor: '#131313', color: '#F2F2F2', fontFamily: 'Noto Sans Arabic', direction: rtl ? 'rtl' : 'ltr'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontSize: 23, fontWeight: 700}} dir={rtl ? 'rtl' : 'ltr'} lang={rtl ? 'ar' : 'tr'}>{copy.label}</div>
          <Img src={staticFile('brand/wafa-cat-icon.svg')} style={{width: 48, height: 48, objectFit: 'contain'}} />
        </div>
        <div style={{marginTop: 52, fontSize: 34, fontWeight: 700, lineHeight: 1.3, textAlign: 'center'}} dir={rtl ? 'rtl' : 'ltr'} lang={rtl ? 'ar' : 'tr'}>{copy.headline}</div>
        <div style={{marginTop: 38, fontSize: 76, fontWeight: 750, lineHeight: 1, textAlign: 'center', direction: 'ltr'}}>4 / 5</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 26, direction: 'ltr'}}>
          {Array.from({length: 5}, (_, index) => (
            <div key={index} style={{width: 62, height: 62, borderRadius: 999, display: 'grid', placeItems: 'center', boxSizing: 'border-box', border: index < 4 ? 'none' : '2px dashed #9D9C98', backgroundColor: index < 4 ? '#E63D3A' : 'transparent', color: '#131313', fontSize: 30, fontWeight: 750}}>
              {index < 4 ? '✓' : ''}
            </div>
          ))}
        </div>
        <div style={{marginTop: 42, fontSize: 28, fontWeight: 600, lineHeight: 1.35, textAlign: 'center'}} dir={rtl ? 'rtl' : 'ltr'} lang={rtl ? 'ar' : 'tr'}>{copy.reward}</div>
      </div>
      <div style={{marginTop: 16, fontFamily: 'Noto Sans Arabic', fontSize: 17, fontWeight: 600, color: '#55544F', textAlign: 'center'}} dir={rtl ? 'rtl' : 'ltr'} lang={rtl ? 'ar' : 'tr'}>{copy.note}</div>
    </div>
  );
};

const ProductScene: React.FC<WafaReelProps> = ({locale, supportingLine, category}) => {
  const frame = useCurrentFrame();
  const rtl = rtlLocales.has(locale);
  const edge = rtl ? {right: 96, textAlign: 'right' as const} : {left: 96, textAlign: 'left' as const};

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#131313',
        color: '#F2F2F2',
        fontFamily: 'Noto Sans Arabic',
        overflow: 'hidden',
      }}
    >
      <WafaLogo locale={locale} dark />
      <Interactive.Div
        name="Product benefit headline"
        style={{
          position: 'absolute',
          top: 270,
          ...edge,
          width: 888,
          fontSize: 76,
          lineHeight: 1.2,
          fontWeight: 700,
          color: '#F2F2F2',
          opacity: interpolate(frame, [0, 14], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 14], ['0px 18px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
        dir={rtl ? 'rtl' : 'ltr'}
        lang={rtl ? 'ar' : 'tr'}
      >
        {supportingLine}
      </Interactive.Div>
      <Interactive.Div
        name="Product example category"
        style={{
          position: 'absolute',
          top: 470,
          ...edge,
          padding: '12px 20px',
          borderRadius: 999,
          backgroundColor: '#DAD9D4',
          color: '#131313',
          fontSize: 28,
          fontWeight: 650,
        }}
      >
        {category}
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          top: 570,
          left: '50%',
          width: 526,
          height: 820,
          transform: 'translateX(-50%)',
          border: '2px solid #E2E1DE',
          borderRadius: 34,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 22px 60px rgba(0,0,0,0.28)',
          overflow: 'hidden',
        }}
      >
        <DemoLoyaltyCard locale={locale} />
      </div>
      <Interactive.Div
        name="Demo asset label"
        style={{
          position: 'absolute',
          bottom: 200,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '12px 22px',
          borderRadius: 999,
          backgroundColor: '#E63D3A',
          color: '#131313',
          fontSize: 26,
          fontWeight: 700,
        }}
      >
        DEMO · واجهة توضيحية
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const ClosingScene: React.FC<WafaReelProps> = ({locale, headline, callToAction}) => {
  const frame = useCurrentFrame();
  const rtl = rtlLocales.has(locale);
  const edge = rtl ? {right: 96, textAlign: 'right' as const} : {left: 96, textAlign: 'left' as const};

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F2F2F2',
        color: '#131313',
        fontFamily: 'Noto Sans Arabic',
        overflow: 'hidden',
      }}
    >
      <WafaLogo locale={locale} />
      <Interactive.Div
        name="Closing promise"
        style={{
          position: 'absolute',
          top: 400,
          ...edge,
          width: 888,
          fontSize: 100,
          lineHeight: 1.18,
          fontWeight: 750,
          color: '#131313',
          opacity: interpolate(frame, [0, 14], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 14], ['0px 18px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
        dir={rtl ? 'rtl' : 'ltr'}
        lang={rtl ? 'ar' : 'tr'}
      >
        {headline}
      </Interactive.Div>
      <Interactive.Div
        name="Closing call to action"
        style={{
          position: 'absolute',
          top: 900,
          ...edge,
          maxWidth: 760,
          padding: '28px 36px',
          borderRadius: 24,
          backgroundColor: '#131313',
          color: '#FFFFFF',
          fontSize: 44,
          fontWeight: 700,
          textAlign: rtl ? 'right' : 'left',
          opacity: interpolate(frame, [10, 24], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
        dir={rtl ? 'rtl' : 'ltr'}
        lang={rtl ? 'ar' : 'tr'}
      >
        {callToAction}
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          bottom: 220,
          left: rtl ? undefined : 96,
          right: rtl ? 96 : undefined,
          width: 136,
          height: 12,
          borderRadius: 999,
          backgroundColor: '#E63D3A',
        }}
      />
    </AbsoluteFill>
  );
};

export const WafaReel: React.FC<WafaReelProps> = (props) => {
  const {fps} = useVideoConfig();

  return (
    <>
      <Track name="Wafa scenes">
        <Sequence durationInFrames={3 * fps}>
          <OpeningScene {...props} />
        </Sequence>
        <Sequence from={3 * fps} durationInFrames={7 * fps}>
          <ProductScene {...props} />
        </Sequence>
        <Sequence from={10 * fps} durationInFrames={5 * fps}>
          <ClosingScene {...props} />
        </Sequence>
      </Track>
      <Track name="Music bed">
        <Sequence durationInFrames={15 * fps}>
          <Audio
            src={staticFile('audio/tears-of-joy-michael-ramir-c.mp3')}
            volume={(frame) =>
              interpolate(frame, [0, 24, 426, 449], [0, 0.2, 0.2, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      </Track>
    </>
  );
};
