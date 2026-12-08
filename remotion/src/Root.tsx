import {AbsoluteFill, Composition, Folder, Sequence, Still} from 'remotion';
import {WafaReel} from './Composition';
import {BrandBookPage} from './BrandBook';
import {WafaCommercial} from './commercial/WafaCommercial';
import {WafaCommercial02} from './commercial-02/WafaCommercial02';
import {WafaCommercial03Arabic} from './commercial-03/WafaCommercial03Arabic';
import {WafaCommercial03Turkish} from './commercial-03/WafaCommercial03Turkish';
import {COMMERCIAL_03_TR_DURATION_SECONDS} from './commercial-03/timeline-tr';
import {COMMERCIAL, TURKISH_COMMERCIAL_DURATION_SECONDS} from './config/brand';
import {COMMERCIAL_02_DURATION_SECONDS, COMMERCIAL_02_TURKISH_DURATION_SECONDS} from './commercial-02/timeline';
import {COMMERCIAL_03_AR_DURATION_SECONDS} from './commercial-03/timeline';
import {WafaCommercial04, COMMERCIAL_04_FPS} from './commercial-04/Commercial04';
import {COMMERCIAL_04_DURATION_SECONDS} from './commercial-04/timeline';
import {WafaCommercial05} from './commercial-05/Commercial05';
import {COMMERCIAL_05_AR_DURATION_SECONDS, COMMERCIAL_05_FPS, COMMERCIAL_05_TR_DURATION_SECONDS} from './commercial-05/timeline';
import {WafaCommercial06, commercial06DurationFrames, COMMERCIAL_06_FPS, COMMERCIAL_06_WIDTH, COMMERCIAL_06_HEIGHT} from './commercial-06/Commercial06';

const brandBookPages = [
  {id: 'Cover', page: 'cover'},
  {id: 'Foundation', page: 'foundation'},
  {id: 'Colors', page: 'colors'},
  {id: 'Typography', page: 'type'},
  {id: 'Logo', page: 'logo'},
  {id: 'Photography', page: 'photos'},
  {id: 'Canva', page: 'canva'},
  {id: 'Remotion', page: 'remotion'},
];

const BrandBookPrint: React.FC = () => (
  <AbsoluteFill>
    {brandBookPages.map(({id, page}, index) => (
      <Sequence key={id} name={id} from={index} durationInFrames={1}>
        <BrandBookPage page={page} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Brand-System">
      <Composition
        id="Wafa-BrandBook-Print"
        component={BrandBookPrint}
        durationInFrames={brandBookPages.length}
        fps={1}
        width={1920}
        height={1080}
      />
      {brandBookPages.map(({id, page}) => (
        <Still
          key={id}
          id={`Wafa-${id}`}
          component={BrandBookPage}
          width={1920}
          height={1080}
          defaultProps={{page}}
        />
      ))}
    </Folder>
    <Folder name="Wafa">
      <Composition
        id="WafaReelStarter"
        component={WafaReel}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          locale: 'ar-IQ',
          headline: 'خلّ زباينك يرجعون أكثر',
          supportingLine: 'بطاقة ولاء رقمية سهلة لمحلّك',
          category: 'مثال: مقهى أو محل ورد',
          callToAction: 'راسل @getwafa على إنستغرام',
        }}
      />
      <Composition
        id="WafaReelStarterTR"
        component={WafaReel}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          locale: 'tr-TR',
          headline: 'Müşterileriniz daha sık gelsin',
          supportingLine: 'İşletmeniz için pratik dijital sadakat kartı',
          category: 'Örnek: kafe veya çiçekçi',
          callToAction: 'Instagram’da @getwafa’ya yazın',
        }}
      />
    </Folder>
    <Folder name="Wafa-Commercial">
      <Composition
        id="WafaCommercialAR"
        component={WafaCommercial}
        durationInFrames={COMMERCIAL.durationSeconds * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{locale: 'ar-IQ'}}
      />
      <Composition
        id="WafaCommercialTR"
        component={WafaCommercial}
        durationInFrames={TURKISH_COMMERCIAL_DURATION_SECONDS * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{locale: 'tr-TR'}}
      />
      <Composition
        id="WafaCommercialEN"
        component={WafaCommercial}
        durationInFrames={COMMERCIAL.durationSeconds * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{locale: 'en-US'}}
      />
      <Composition
        id="WafaCommercialARClean"
        component={WafaCommercial}
        durationInFrames={COMMERCIAL.durationSeconds * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{locale: 'ar-IQ', showCaptions: false}}
      />
      <Composition
        id="WafaCommercialTRClean"
        component={WafaCommercial}
        durationInFrames={TURKISH_COMMERCIAL_DURATION_SECONDS * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{locale: 'tr-TR', showCaptions: false}}
      />
      <Composition
        id="WafaCommercialENClean"
        component={WafaCommercial}
        durationInFrames={COMMERCIAL.durationSeconds * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{locale: 'en-US', showCaptions: false}}
      />
      <Composition
        id="WafaCommercial02Arabic"
        component={WafaCommercial02}
        durationInFrames={COMMERCIAL_02_DURATION_SECONDS * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{showCaptions: true}}
      />
      <Composition
        id="WafaCommercial02ArabicClean"
        component={WafaCommercial02}
        durationInFrames={COMMERCIAL_02_DURATION_SECONDS * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{showCaptions: false}}
      />
      <Composition
        id="WafaCommercial02Turkish"
        component={WafaCommercial02}
        durationInFrames={COMMERCIAL_02_TURKISH_DURATION_SECONDS * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{locale: 'tr-TR', showCaptions: true}}
      />
      <Composition
        id="WafaCommercial02TurkishClean"
        component={WafaCommercial02}
        durationInFrames={COMMERCIAL_02_TURKISH_DURATION_SECONDS * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{locale: 'tr-TR', showCaptions: false}}
      />
      <Composition
        id="WafaCommercial03Arabic"
        component={WafaCommercial03Arabic}
        durationInFrames={COMMERCIAL_03_AR_DURATION_SECONDS * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{showCaptions: true}}
      />
      <Composition
        id="WafaCommercial03ArabicClean"
        component={WafaCommercial03Arabic}
        durationInFrames={COMMERCIAL_03_AR_DURATION_SECONDS * COMMERCIAL.fps}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{showCaptions: false}}
      />
      <Composition
        id="WafaCommercial03Turkish"
        component={WafaCommercial03Turkish}
        durationInFrames={Math.ceil(COMMERCIAL_03_TR_DURATION_SECONDS * COMMERCIAL.fps)}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{showCaptions: true}}
      />
      <Composition
        id="WafaCommercial03TurkishClean"
        component={WafaCommercial03Turkish}
        durationInFrames={Math.ceil(COMMERCIAL_03_TR_DURATION_SECONDS * COMMERCIAL.fps)}
        fps={COMMERCIAL.fps}
        width={COMMERCIAL.width}
        height={COMMERCIAL.height}
        defaultProps={{showCaptions: false}}
      />
      <Folder name="WAFA-Stories">
        <Composition
          id="WafaStoriesEpisode01Arabic"
          component={WafaCommercial04}
          durationInFrames={COMMERCIAL_04_DURATION_SECONDS * COMMERCIAL_04_FPS}
          fps={COMMERCIAL_04_FPS}
          width={COMMERCIAL.width}
          height={COMMERCIAL.height}
          defaultProps={{locale: 'ar-IQ', showCaptions: true}}
        />
        <Composition
          id="WafaStoriesEpisode01ArabicClean"
          component={WafaCommercial04}
          durationInFrames={COMMERCIAL_04_DURATION_SECONDS * COMMERCIAL_04_FPS}
          fps={COMMERCIAL_04_FPS}
          width={COMMERCIAL.width}
          height={COMMERCIAL.height}
          defaultProps={{locale: 'ar-IQ', showCaptions: false}}
        />
        <Composition
          id="WafaStoriesEpisode01Turkish"
          component={WafaCommercial04}
          durationInFrames={COMMERCIAL_04_DURATION_SECONDS * COMMERCIAL_04_FPS}
          fps={COMMERCIAL_04_FPS}
          width={COMMERCIAL.width}
          height={COMMERCIAL.height}
          defaultProps={{locale: 'tr-TR', showCaptions: true}}
        />
        <Composition
          id="WafaStoriesEpisode01English"
          component={WafaCommercial04}
          durationInFrames={COMMERCIAL_04_DURATION_SECONDS * COMMERCIAL_04_FPS}
          fps={COMMERCIAL_04_FPS}
          width={COMMERCIAL.width}
          height={COMMERCIAL.height}
          defaultProps={{locale: 'en-US', showCaptions: true}}
        />
      </Folder>
    </Folder>
    <Folder name="Commercial-05">
      <Composition
        id="WafaCommercial05Arabic"
        component={WafaCommercial05}
        durationInFrames={COMMERCIAL_05_AR_DURATION_SECONDS * COMMERCIAL_05_FPS}
        fps={COMMERCIAL_05_FPS}
        width={1080}
        height={1920}
        defaultProps={{locale: 'ar-IQ', showCaptions: true, enableAudio: true}}
      />
      <Composition
        id="WafaCommercial05Turkish"
        component={WafaCommercial05}
        durationInFrames={COMMERCIAL_05_TR_DURATION_SECONDS * COMMERCIAL_05_FPS}
        fps={COMMERCIAL_05_FPS}
        width={1080}
        height={1920}
        defaultProps={{locale: 'tr-TR', showCaptions: true, enableAudio: true}}
      />
      <Composition
        id="WafaCommercial05RouteArabic"
        component={WafaCommercial05}
        durationInFrames={COMMERCIAL_05_AR_DURATION_SECONDS * COMMERCIAL_05_FPS}
        fps={COMMERCIAL_05_FPS}
        width={1080}
        height={1920}
        defaultProps={{locale: 'ar-IQ', showCaptions: true, enableAudio: true, routeEdition: true}}
      />
      <Composition
        id="WafaCommercial05RouteTurkish"
        component={WafaCommercial05}
        durationInFrames={COMMERCIAL_05_TR_DURATION_SECONDS * COMMERCIAL_05_FPS}
        fps={COMMERCIAL_05_FPS}
        width={1080}
        height={1920}
        defaultProps={{locale: 'tr-TR', showCaptions: true, enableAudio: true, routeEdition: true}}
      />
    </Folder>
    <Folder name="Commercial-06-Carwash">
      <Composition
        id="WafaCommercial06Arabic"
        component={WafaCommercial06}
        durationInFrames={commercial06DurationFrames('ar-IQ')}
        fps={COMMERCIAL_06_FPS}
        width={COMMERCIAL_06_WIDTH}
        height={COMMERCIAL_06_HEIGHT}
        defaultProps={{locale: 'ar-IQ', showCaptions: true, enableAudio: true}}
      />
      <Composition
        id="WafaCommercial06Turkish"
        component={WafaCommercial06}
        durationInFrames={commercial06DurationFrames('tr-TR')}
        fps={COMMERCIAL_06_FPS}
        width={COMMERCIAL_06_WIDTH}
        height={COMMERCIAL_06_HEIGHT}
        defaultProps={{locale: 'tr-TR', showCaptions: true, enableAudio: true}}
      />
    </Folder>
  </>
);
