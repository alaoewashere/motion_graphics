import {AbsoluteFill, Img, staticFile} from 'remotion';
import './brandFont';

type BrandBookPageProps = {page: string};

const palette = [
  {name: 'فحمي', token: 'Charcoal', hex: '#131313', role: 'النص والأسطح الداكنة', text: '#FFFFFF'},
  {name: 'أحمر Wafa', token: 'Red', hex: '#E63D3A', role: 'إشارة أو إجراء واحد', text: '#131313'},
  {name: 'رمادي متوسط', token: 'Medium Gray', hex: '#9D9C98', role: 'زخرفة وحدود', text: '#131313'},
  {name: 'رمادي دافئ', token: 'Warm Gray', hex: '#DAD9D4', role: 'بطاقات ثانوية', text: '#131313'},
  {name: 'رمادي فاتح', token: 'Light Gray', hex: '#F2F2F2', role: 'خلفية فاتحة', text: '#131313'},
  {name: 'أبيض', token: 'White', hex: '#FFFFFF', role: 'بطاقات ومساحات واضحة', text: '#131313'},
  {name: 'حدود', token: 'Border', hex: '#E2E1DE', role: 'فواصل رفيعة', text: '#131313'},
  {name: 'نص ثانوي', token: 'Secondary Text', hex: '#55544F', role: 'شرح على خلفية فاتحة', text: '#FFFFFF'},
];

const textStyle = (size: number, weight = 600, color = '#131313'): React.CSSProperties => ({
  margin: 0,
  fontFamily: 'Noto Sans Arabic',
  fontSize: size,
  fontWeight: weight,
  color,
  lineHeight: 1.28,
});

const Logo: React.FC<{light?: boolean; style?: React.CSSProperties}> = ({light, style}) => (
  <Img
    src={staticFile(light ? 'brand/wafa-cat-logo-light.svg' : 'brand/wafa-cat-logo-dark.svg')}
    style={{width: 250, height: 74, objectFit: 'contain', ...style}}
  />
);

const Header: React.FC<{title: string; page: string}> = ({title, page}) => (
  <>
    <div style={{position: 'absolute', left: 112, top: 70, width: 56, height: 10, borderRadius: 99, background: '#E63D3A'}} />
    <h1 style={{...textStyle(54, 750), position: 'absolute', right: 112, top: 52, textAlign: 'right'}} dir="rtl" lang="ar">
      {title}
    </h1>
    <div style={{position: 'absolute', left: 112, bottom: 52, ...textStyle(20, 650, '#55544F')}}>
      WAFA · BRAND SYSTEM · {page}
    </div>
    <Logo style={{position: 'absolute', right: 112, bottom: 40, width: 155, height: 46}} />
  </>
);

const Pill: React.FC<{children: React.ReactNode; red?: boolean}> = ({children, red}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', padding: '12px 22px', borderRadius: 999, background: red ? '#E63D3A' : '#DAD9D4', color: '#131313', fontFamily: 'Noto Sans Arabic', fontSize: 24, fontWeight: 700}}>
    {children}
  </div>
);

export const BrandBookPage: React.FC<BrandBookPageProps> = ({page}) => {
  if (page === 'cover') {
    return (
      <AbsoluteFill style={{background: '#131313', color: '#F2F2F2', fontFamily: 'Noto Sans Arabic', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 72, right: 112}}><Logo light /></div>
        <div style={{position: 'absolute', top: 250, right: 112, width: 1040, textAlign: 'right'}} dir="rtl" lang="ar">
          <div style={{...textStyle(28, 700, '#DAD9D4'), marginBottom: 28}}>دليل ثابت للمصمم والمحرر</div>
          <h1 style={{...textStyle(108, 750, '#FFFFFF'), marginBottom: 26}}>نظام هوية Wafa</h1>
          <p style={{...textStyle(42, 500, '#DAD9D4')}}>الألوان · الخطوط · الصور · الشعار · الفيديو والسوشيال</p>
        </div>
        <div style={{position: 'absolute', right: 112, bottom: 142, display: 'flex', gap: 18, direction: 'rtl'}}>
          <Pill>العراق</Pill><Pill>تركيا</Pill><Pill red>نسخة 1.0</Pill>
        </div>
        <Img src={staticFile('brand/wafa-cat.webp')} style={{position: 'absolute', left: 100, bottom: 90, width: 520, height: 310, objectFit: 'contain'}} />
        <div style={{position: 'absolute', right: 112, bottom: 54, ...textStyle(20, 500, '#9D9C98')}}>أساس موحّد، أمثلة تتكيّف مع كل محل</div>
      </AbsoluteFill>
    );
  }

  if (page === 'foundation') {
    return (
      <AbsoluteFill style={{background: '#F2F2F2', overflow: 'hidden'}}>
        <Header title="أساس العلامة" page="01" />
        <div style={{position: 'absolute', right: 112, top: 178, width: 1050, textAlign: 'right'}} dir="rtl" lang="ar">
          <div style={{...textStyle(26, 700, '#55544F'), marginBottom: 20}}>الوعد الأساسي</div>
          <div style={{...textStyle(72, 750), lineHeight: 1.2}}>خلّي زباينك يرجعون أكثر</div>
          <div style={{...textStyle(36, 500, '#55544F'), marginTop: 22}}>ببطاقة ولاء رقمية سهلة لمحلّك</div>
        </div>
        <div style={{position: 'absolute', left: 112, top: 214, width: 460, height: 430, padding: 42, background: '#FFFFFF', border: '2px solid #E2E1DE', borderRadius: 30, boxSizing: 'border-box'}}>
          <div style={{...textStyle(24, 700, '#55544F'), marginBottom: 24}}>الجمهور الأول</div>
          <div style={{...textStyle(42, 750), marginBottom: 16}}>صاحب المحل</div>
          <div style={{...textStyle(29, 500, '#55544F')}}>والزبون شريك في التجربة من خلال البطاقة والمكافأة.</div>
        </div>
        <div style={{position: 'absolute', right: 112, bottom: 148, width: 580, display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'flex-start', direction: 'rtl'}}>
          <Pill>ودودة</Pill><Pill>واثقة</Pill><Pill>عملية</Pill><Pill red>مرحة بلمسة خفيفة</Pill>
        </div>
        <div style={{position: 'absolute', left: 112, bottom: 148, width: 460, textAlign: 'right'}} dir="rtl" lang="ar">
          <div style={{...textStyle(24, 700, '#55544F'), marginBottom: 12}}>الأسواق واللغة</div>
          <div style={{...textStyle(30, 650)}}>العراق: عربية عراقية</div>
          <div style={{...textStyle(30, 650, '#55544F'), marginTop: 8}}>تركيا: تركية محلية</div>
        </div>
      </AbsoluteFill>
    );
  }

  if (page === 'colors') {
    return (
      <AbsoluteFill style={{background: '#F2F2F2', overflow: 'hidden'}}>
        <Header title="نظام الألوان" page="02" />
        <div style={{position: 'absolute', top: 160, left: 112, right: 112, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18}}>
          {palette.map((color) => (
            <div key={color.hex} style={{height: 254, background: '#FFFFFF', border: '1px solid #E2E1DE', borderRadius: 24, padding: 14, boxSizing: 'border-box'}}>
              <div style={{height: 128, background: color.hex, borderRadius: 16, border: color.hex === '#FFFFFF' ? '1px solid #E2E1DE' : 'none'}} />
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12}}>
                <div style={{...textStyle(22, 700)}} dir="rtl" lang="ar">{color.name}</div>
                <div style={{...textStyle(20, 700, '#55544F'), fontFamily: 'monospace'}}>{color.hex}</div>
              </div>
              <div style={{...textStyle(17, 500, '#55544F'), marginTop: 4}} dir="rtl" lang="ar">{color.role}</div>
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 112, right: 112, bottom: 130, display: 'flex', alignItems: 'center', gap: 28, direction: 'rtl'}}>
          <div style={{...textStyle(23, 700)}}>توزيع المحتوى</div>
          <div style={{display: 'flex', height: 42, flex: 1, borderRadius: 999, overflow: 'hidden'}}>
            <div style={{width: '70%', background: '#DAD9D4', display: 'grid', placeItems: 'center', ...textStyle(20, 700)}}>70% محايد</div>
            <div style={{width: '20%', background: '#131313', display: 'grid', placeItems: 'center', ...textStyle(20, 700, '#FFFFFF')}}>20% فحمي</div>
            <div style={{width: '10%', background: '#E63D3A', display: 'grid', placeItems: 'center', ...textStyle(18, 700)}}>10%</div>
          </div>
          <div style={{...textStyle(18, 500, '#55544F'), width: 430, textAlign: 'right'}} dir="rtl" lang="ar">الأحمر لمسة تركيز؛ استخدم النص الفحمي فوقه.</div>
        </div>
      </AbsoluteFill>
    );
  }

  if (page === 'type') {
    return (
      <AbsoluteFill style={{background: '#F2F2F2', overflow: 'hidden'}}>
        <Header title="الخطوط والمقاسات" page="03" />
        <div style={{position: 'absolute', right: 112, top: 170, width: 770, textAlign: 'right'}} dir="rtl" lang="ar">
          <div style={{...textStyle(28, 700, '#55544F'), marginBottom: 22}}>Noto Sans Arabic Variable · خط واحد لكل الأسواق</div>
          <div style={{...textStyle(76, 750), marginBottom: 20}}>خلّي زباينك يرجعون أكثر</div>
          <div style={{...textStyle(42, 500, '#55544F'), marginBottom: 28}}>بطاقة ولاء رقمية سهلة لمحلّك</div>
          <div style={{...textStyle(30, 600)}}>العربية RTL  ·  Türkçe LTR</div>
          <div style={{...textStyle(26, 600, '#55544F'), marginTop: 18, fontFamily: 'Noto Sans Arabic'}} dir="ltr" lang="tr">İ ı Ş ş Ğ ğ Ü ü Ö ö Ç ç</div>
        </div>
        <div style={{position: 'absolute', left: 112, top: 184, width: 760, padding: 32, background: '#FFFFFF', border: '1px solid #E2E1DE', borderRadius: 26, boxSizing: 'border-box'}}>
          <div style={{...textStyle(22, 700, '#55544F'), marginBottom: 20}}>سُلّم 1080px للريل</div>
          {[
            ['العنوان الرئيسي', '104 px', 104, 750],
            ['عنوان قسم', '64 px', 64, 700],
            ['النص الأساسي', '44 px', 44, 500],
            ['الشرح والترجمة', '32 px', 32, 500],
          ].map(([label, size, fontSize, weight]) => (
            <div key={label as string} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid #E2E1DE'}}>
              <div style={{...textStyle(Number(fontSize), Number(weight))}} dir="rtl" lang="ar">{String(label)}</div>
              <div style={{...textStyle(20, 700, '#55544F'), fontFamily: 'monospace'}}>{String(size)}</div>
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 112, bottom: 142, width: 760, ...textStyle(21, 500, '#55544F'), textAlign: 'right'}} dir="rtl" lang="ar">لا تباعد حروف العربية. حرّك الكلمة أو السطر مع الحفاظ على اتصال الحروف.</div>
      </AbsoluteFill>
    );
  }

  if (page === 'logo') {
    return (
      <AbsoluteFill style={{background: '#F2F2F2', overflow: 'hidden'}}>
        <Header title="الشعار والقطة" page="04" />
        <div style={{position: 'absolute', right: 112, top: 160, width: 760, height: 258, borderRadius: 26, background: '#FFFFFF', border: '1px solid #E2E1DE', display: 'grid', placeItems: 'center'}}>
          <Logo />
        </div>
        <div style={{position: 'absolute', right: 112, top: 440, width: 760, height: 258, borderRadius: 26, background: '#131313', display: 'grid', placeItems: 'center'}}>
          <Logo light />
        </div>
        <div style={{position: 'absolute', left: 112, top: 160, width: 560, height: 538, padding: 34, borderRadius: 26, background: '#FFFFFF', border: '1px solid #E2E1DE', boxSizing: 'border-box'}}>
          <div style={{...textStyle(26, 700, '#55544F'), textAlign: 'right', marginBottom: 18}} dir="rtl" lang="ar">مساحة الحماية</div>
          <div style={{position: 'relative', width: 440, height: 160, margin: '10px auto 20px', border: '2px dashed #9D9C98', display: 'grid', placeItems: 'center'}}>
            <Logo style={{width: 250, height: 74}} />
            <div style={{position: 'absolute', top: -2, right: -2, width: 16, height: 16, background: '#E63D3A', borderRadius: 99}} />
          </div>
          <div style={{...textStyle(24, 650), textAlign: 'right', marginTop: 10}} dir="rtl" lang="ar">فراغ لا يقل عن ربع ارتفاع الشعار</div>
          <div style={{display: 'flex', gap: 22, alignItems: 'center', justifyContent: 'flex-end', marginTop: 22}}>
            <div style={{...textStyle(19, 600, '#55544F')}} dir="rtl" lang="ar">الأيقونة للحجم الصغير</div>
            <Img src={staticFile('brand/wafa-cat-icon.svg')} style={{width: 70, height: 66, objectFit: 'contain'}} />
          </div>
        </div>
        <div style={{position: 'absolute', left: 112, bottom: 126, width: 560, ...textStyle(21, 500, '#55544F'), textAlign: 'right'}} dir="rtl" lang="ar">استعمل SVG الأصلي. لا تعِد كتابة الاسم أو تغيّر ألوانه أو نسبته.</div>
      </AbsoluteFill>
    );
  }

  if (page === 'photos') {
    return (
      <AbsoluteFill style={{background: '#F2F2F2', overflow: 'hidden'}}>
        <Header title="الصور وتخصيص القطاعات" page="05" />
        <div style={{position: 'absolute', right: 112, top: 172, width: 780, textAlign: 'right'}} dir="rtl" lang="ar">
          <div style={{...textStyle(62, 750), marginBottom: 18}}>نشاط حقيقي، وتفاصيل قريبة</div>
          <div style={{...textStyle(32, 500, '#55544F'), lineHeight: 1.5}}>صوّر المكان واليدين ولحظة الخدمة بإضاءة المحل الطبيعية. اترك مساحة نظيفة للعنوان، وحافظ على لون الصورة قريباً من الواقع.</div>
          <div style={{display: 'flex', gap: 14, marginTop: 26, justifyContent: 'flex-start', direction: 'rtl'}}>
            <Pill>مقهى</Pill><Pill red>محل ورد</Pill><Pill>قطاعات أخرى</Pill>
          </div>
        </div>
        <div style={{position: 'absolute', left: 112, top: 176, width: 760, height: 420, display: 'flex', gap: 20}}>
          <div style={{flex: 1, background: '#DAD9D4', border: '2px dashed #9D9C98', borderRadius: 28, display: 'grid', placeItems: 'center', padding: 24, boxSizing: 'border-box', textAlign: 'center'}}>
            <div><div style={{...textStyle(26, 700), marginBottom: 12}}>مكان صورة المقهى</div><div style={{...textStyle(19, 500, '#55544F')}}>أضف تصويراً حقيقياً للمقهى</div></div>
          </div>
          <div style={{flex: 1, background: '#DAD9D4', border: '2px dashed #9D9C98', borderRadius: 28, display: 'grid', placeItems: 'center', padding: 24, boxSizing: 'border-box', textAlign: 'center'}}>
            <div><div style={{...textStyle(26, 700), marginBottom: 12}}>مكان صورة محل الورد</div><div style={{...textStyle(19, 500, '#55544F')}}>أضف تصويراً حقيقياً للزهور والمحل</div></div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 112, right: 112, bottom: 142, display: 'flex', alignItems: 'center', gap: 30, direction: 'rtl'}}>
          <Img src={staticFile('brand/wafa-cat.webp')} style={{width: 250, height: 150, objectFit: 'contain'}} />
          <div style={{...textStyle(25, 650), textAlign: 'right'}} dir="rtl" lang="ar">هوية Wafa ثابتة؛ صور ورموز المثال تتغير حسب نشاط المحل.</div>
          <div style={{...textStyle(20, 500, '#55544F'), textAlign: 'right'}} dir="rtl" lang="ar">لا تستخدم لقطة QR تجريبية كأنها رمز حي.</div>
        </div>
      </AbsoluteFill>
    );
  }

  if (page === 'canva') {
    return (
      <AbsoluteFill style={{background: '#F2F2F2', overflow: 'hidden'}}>
        <Header title="قوالب Canva للسوشيال" page="06" />
        <div style={{position: 'absolute', top: 172, left: 112, right: 112, display: 'flex', gap: 24, direction: 'rtl'}}>
          {[
            {name: 'مربع', size: '1080×1080', w: 250, h: 250},
            {name: 'منشور عمودي', size: '1080×1350', w: 235, h: 294},
            {name: 'قصة', size: '1080×1920', w: 174, h: 310},
          ].map((item) => (
            <div key={item.name} style={{flex: 1, height: 468, background: '#FFFFFF', border: '1px solid #E2E1DE', borderRadius: 26, padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{...textStyle(23, 700)}} dir="rtl" lang="ar">{item.name}</div>
              <div style={{width: item.w, height: item.h, background: '#DAD9D4', border: '1px solid #9D9C98', borderRadius: 18, padding: 14, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                <div style={{height: 22, width: 64, alignSelf: 'flex-start', borderRadius: 99, background: '#131313'}} />
                <div style={{height: '35%', display: 'grid', placeItems: 'center', background: '#F2F2F2', borderRadius: 12, ...textStyle(13, 600, '#55544F')}} dir="rtl" lang="ar">صورة المحل</div>
                <div style={{height: 18, width: '70%', alignSelf: 'flex-end', background: '#131313', borderRadius: 8}} />
                <div style={{height: 12, width: 42, alignSelf: 'flex-end', background: '#E63D3A', borderRadius: 99}} />
              </div>
              <div style={{...textStyle(18, 600, '#55544F'), fontFamily: 'monospace'}}>{item.size}</div>
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 112, right: 112, bottom: 132, display: 'flex', alignItems: 'center', justifyContent: 'space-between', direction: 'rtl'}}>
          <div style={{...textStyle(23, 700)}}>التسلسل: فكرة واحدة → صورة → إجراء</div>
          <div style={{...textStyle(20, 500, '#55544F'), textAlign: 'right'}} dir="rtl" lang="ar">هامش 64px للمنشورات · 96px جانبياً للقصص</div>
          <div style={{padding: '18px 28px', background: '#131313', borderRadius: 18, ...textStyle(21, 700, '#FFFFFF')}} dir="rtl" lang="ar">زر الإجراء</div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{background: '#131313', color: '#F2F2F2', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 112, top: 72, width: 56, height: 10, borderRadius: 99, background: '#E63D3A'}} />
      <h1 style={{...textStyle(54, 750, '#FFFFFF'), position: 'absolute', right: 112, top: 52, textAlign: 'right'}} dir="rtl" lang="ar">ريلز Remotion وحركة Wafa</h1>
      <div style={{position: 'absolute', right: 112, top: 178, width: 580, textAlign: 'right'}} dir="rtl" lang="ar">
        <div style={{...textStyle(40, 700, '#FFFFFF'), marginBottom: 20}}>15 ثانية · 30 إطاراً/ثانية</div>
        <div style={{...textStyle(28, 500, '#DAD9D4'), lineHeight: 1.5}}>حركة هادئة، قصّات نظيفة، وكل عنوان أو CTA طبقة قابلة للتعديل في Studio.</div>
      </div>
      <div style={{position: 'absolute', left: 112, right: 112, top: 430, height: 136, display: 'flex', direction: 'rtl', borderRadius: 28, overflow: 'hidden'}}>
        {[
          {time: '0–3s', title: 'جذب الانتباه', width: '20%', color: '#F2F2F2', text: '#131313'},
          {time: '3–10s', title: 'الفائدة/المنتج', width: '46.7%', color: '#DAD9D4', text: '#131313'},
          {time: '10–15s', title: 'النتيجة والإجراء', width: '33.3%', color: '#E63D3A', text: '#131313'},
        ].map((item) => (
          <div key={item.time} style={{width: item.width, background: item.color, color: item.text, padding: 24, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8}}>
            <div style={{...textStyle(20, 700, item.text)}}>{item.time}</div>
            <div style={{...textStyle(25, 700, item.text)}} dir="rtl" lang="ar">{item.title}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', right: 112, bottom: 142, width: 760, textAlign: 'right'}} dir="rtl" lang="ar">
        <div style={{...textStyle(27, 700, '#FFFFFF'), marginBottom: 16}}>قواعد الحركة</div>
        <div style={{...textStyle(22, 500, '#DAD9D4'), lineHeight: 1.6}}>دخول العنوان 10–14 إطاراً · انتقال بسيط بالشفافية والإزاحة · لا تستخدم bounce افتراضياً.</div>
        <div style={{...textStyle(22, 500, '#DAD9D4'), marginTop: 12}}>الهامش الآمن: 96px جانبياً · 140px أعلى · 300px أسفل.</div>
      </div>
      <div style={{position: 'absolute', left: 112, bottom: 160, width: 560, height: 300, border: '2px dashed #9D9C98', borderRadius: 24, display: 'grid', placeItems: 'center', textAlign: 'center', padding: 30, boxSizing: 'border-box'}}>
        <div dir="rtl" lang="ar">
          <div style={{...textStyle(24, 700, '#FFFFFF'), marginBottom: 12}}>منطقة آمنة للنص</div>
          <div style={{...textStyle(18, 500, '#DAD9D4')}}>تجنّب واجهة إنستغرام أعلى وأسفل الفيديو</div>
        </div>
      </div>
      <Logo light style={{position: 'absolute', right: 112, bottom: 40, width: 155, height: 46}} />
      <div style={{position: 'absolute', left: 112, bottom: 52, ...textStyle(20, 650, '#9D9C98')}}>WAFA · BRAND SYSTEM · 07</div>
    </AbsoluteFill>
  );
};
