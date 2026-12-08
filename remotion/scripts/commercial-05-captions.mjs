import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';

const locales = {
  ar: {
    source: 'public/commercial-05/ar/voiceover-alignment.json',
    json: 'src/commercial-05/captions-ar.json',
    srt: 'output/video/wafa-commercial-05-ar.srt',
    phrases: [
      'شوف هذا الزبون...',
      'كان راح يدخل للمحل اللي يمك.',
      'بس تذكّر إن عنده كرت ولاء بمحفظة تلفونه،',
      'وباقيله ختمين على مكافأته.',
      'غيّر طريقه... ورجعلك.',
      'ليش؟',
      'لأنك خليت عنده سبب يرجع.',
      'كل اللي يحتاجه، يمسح الـ QR',
      'الموجود بمحلك.',
      'ويصير عنده كرت ولاء بتلفونه،',
      'بدون ما ينزّل أي تطبيق.',
      'كل زيارة بختم،',
      'وكل ختم يقربه أكثر لمكافأته.',
      'وحتى لو غاب عنك أسبوع،',
      'أسبوعين، أو شهر...',
      'كرت الولاء يبقى بمحفظة تلفونه،',
      'ما دام فعّال وما حذفه.',
      'الزيارة الأولى ممكن تكون صدفة...',
      'بس خلي الزيارة الثانية تكون اختيار.',
      'وفا، خلي زبونك يرجعلك.',
    ],
  },
  tr: {
    source: 'public/commercial-05/tr/voiceover-alignment.json',
    json: 'src/commercial-05/captions-tr.json',
    srt: 'output/video/wafa-commercial-05-tr.srt',
    phrases: [
      'Şu müşteriye bak...',
      'Tam yanındaki işletmeye girecekti.',
      'Ama telefonunun dijital cüzdanındaki',
      'sadakat kartını hatırladı.',
      'Ödülüne sadece iki damga kalmıştı.',
      'Yönünü değiştirdi...',
      've sana geri döndü.',
      'Neden?',
      'Çünkü ona geri dönmesi için bir sebep verdin.',
      'Tek yapması gereken, işletmendeki QR kodu okutmak.',
      'Uygulama indirmeden sadakat kartını',
      'telefonuna ekleyebiliyor.',
      'Her ziyarette bir damga,',
      'her damgayla ödülüne bir adım daha.',
      'Bir hafta, iki hafta,',
      'hatta bir ay boyunca gelmese bile...',
      'Kartı silmediyse ve süresi dolmadıysa,',
      'dijital cüzdanında kalır.',
      'İlk ziyaret tesadüf olabilir.',
      'Ama bir sonraki ziyaret bilinçli bir',
      'tercih olsun.',
      'Wafa. Müşterilerine geri dönmeleri',
      'için bir neden ver.',
    ],
  },
};

const srtTime = (ms) => {
  const n = Math.max(0, Math.round(ms));
  const h = Math.floor(n / 3_600_000);
  const m = Math.floor((n % 3_600_000) / 60_000);
  const s = Math.floor((n % 60_000) / 1_000);
  const fraction = n % 1_000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(fraction).padStart(3, '0')}`;
};

for (const [locale, config] of Object.entries(locales)) {
  const data = JSON.parse(await readFile(config.source, 'utf8'));
  const {characters, characterStartTimesSeconds, characterEndTimesSeconds} = data.alignment;
  const alignedText = characters.join('');
  if (alignedText !== data.script) throw new Error(`${locale}: returned character alignment differs from the generated script`);

  let cursor = 0;
  const raw = config.phrases.map((text) => {
    const startIndex = data.script.indexOf(text, cursor);
    if (startIndex < 0) throw new Error(`${locale}: caption phrase not found in narration: ${text}`);
    const endIndex = startIndex + text.length - 1;
    cursor = endIndex + 1;
    return {
      text,
      startMs: Math.max(0, characterStartTimesSeconds[startIndex] * 1000 - 45),
      spokenEndMs: characterEndTimesSeconds[endIndex] * 1000,
    };
  });

  const captions = raw.map((item, index) => {
    const nextStart = raw[index + 1]?.startMs ?? Number.POSITIVE_INFINITY;
    const endMs = Math.min(item.spokenEndMs + 130, nextStart - 35);
    return {
      text: item.text,
      startMs: Math.round(item.startMs),
      endMs: Math.round(Math.max(item.startMs + 220, endMs)),
      timestampMs: Math.round((item.startMs + endMs) / 2),
      confidence: null,
    };
  });

  await mkdir(dirname(config.json), {recursive: true});
  await mkdir(dirname(config.srt), {recursive: true});
  await writeFile(config.json, `${JSON.stringify(captions, null, 2)}\n`);
  const srt = captions.map((caption, index) => `${index + 1}\n${srtTime(caption.startMs)} --> ${srtTime(caption.endMs)}\n${caption.text}\n`).join('\n');
  await writeFile(config.srt, srt);
  console.log(`${locale}: ${captions.length} alignment-timed captions → ${config.json} and ${config.srt}`);
}
