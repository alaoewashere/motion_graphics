import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const captionsByLocale = {
  'ar-IQ': [
    ['هذا بيته...', 'daily-route'], ['وهذا دوامه.', 'daily-route'],
    ['وهاي مغسلتك،', 'daily-route'], ['بنص الطريق بينهم.', 'daily-route'],
    ['كل يوم يمر من يمك', 'missed-passes'], ['رايح وراجع.', 'missed-passes'],
    ['وبحساب توضيحي،', 'missed-passes'], ['ممكن يمر من قدامك', 'missed-passes'],
    ['أربعين مرة بالشهر.', 'missed-passes'], ['بس من يحتاج يغسل سيارته،', 'missed-passes'],
    ['مو شرط يختارك.', 'missed-passes'], ['لحد ما بيوم وقف عندك.', 'first-wash-and-join'],
    ['غسل سيارته،', 'first-wash-and-join'], ['ومسح رمز الانضمام مال وفا.', 'first-wash-and-join'],
    ['وصار كرت الولاء بتلفونه،', 'first-wash-and-join'], ['بدون ما ينزل تطبيق.', 'first-wash-and-join'],
    ['كل غسلة مؤهلة بختم،', 'digital-card'], ['وكل ختم يقربه للمكافأة.', 'digital-card'],
    ['بالمرة الجاية من يمر من يمك،', 'return-journey'], ['يقدر يفتح كرت الولاء بنفسه...', 'return-journey'],
    ['ويصير عنده سبب حتى يوقف.', 'return-journey'], ['هسه فكر بيها:', 'owner-question'],
    ['شكد سيارة تمر من يم مغسلتك؟', 'owner-question'], ['وشكد واحد عنده سبب يرجعلك؟', 'owner-question'],
    ['وفا...', 'wafa-signature'], ['مو بس يمر من يمك،', 'wafa-signature'], ['خلي يرجعلك.', 'wafa-signature'],
  ],
  'tr-TR': [
    ['İşte evi...', 'daily-route'], ['işte işi.', 'daily-route'],
    ['Oto yıkaman da', 'daily-route'], ['tam ikisinin arasında.', 'daily-route'],
    ['Her gün önünden geçiyor;', 'missed-passes'], ['giderken de dönerken de.', 'missed-passes'],
    ['Sadece temsili bir hesapla,', 'missed-passes'], ['ayda kırk kez', 'missed-passes'],
    ['yanından geçebilir.', 'missed-passes'], ['Ama arabasını yıkatacağı zaman', 'missed-passes'],
    ['seni seçmek zorunda değil.', 'missed-passes'], ['Ta ki bir gün', 'first-wash-and-join'],
    ['senin oto yıkamana uğrayana kadar.', 'first-wash-and-join'], ['Arabası yıkanırken', 'first-wash-and-join'],
    ["Wafa'nın katılım QR kodunu okutup", 'first-wash-and-join'], ['sadakat kartını telefonuna ekliyor.', 'first-wash-and-join'],
    ['Uygulama indirmesine gerek yok.', 'first-wash-and-join'], ['Her uygun yıkamada bir damga,', 'digital-card'],
    ['her damga da onu ödülüne yaklaştırıyor.', 'digital-card'], ['Bir sonraki geçişinde', 'return-journey'],
    ['kartını kendi açıp bakabilir...', 'return-journey'], ['Ve durmak için bir nedeni olur.', 'return-journey'],
    ['Şimdi düşün:', 'owner-question'], ['Her gün önünden kaç araba geçiyor?', 'owner-question'],
    ['Kaçının sana geri gelmek için bir nedeni var?', 'owner-question'], ['Wafa.', 'wafa-signature'],
    ['Sadece önünden geçmesin,', 'wafa-signature'], ['sana geri gelsin.', 'wafa-signature'],
  ],
};

const fmt = (seconds) => {
  const ms = Math.max(0, Math.round(seconds * 1000));
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`;
};

for (const locale of ['ar-IQ', 'tr-TR']) {
  const folder = path.join(project, 'public/commercial-06', locale === 'ar-IQ' ? 'ar' : 'tr');
  const metadata = JSON.parse(await readFile(path.join(folder, 'voiceover-alignment.json'), 'utf8'));
  const alignment = metadata.alignment;
  const spoken = alignment.characters.join('');
  const cues = [];
  let cursor = 0;
  for (const [text, scene] of captionsByLocale[locale]) {
    const index = spoken.indexOf(text, cursor);
    if (index < 0) throw new Error(`Caption not found in ${locale} alignment: ${text}`);
    const last = index + text.length - 1;
    cues.push({
      text,
      startMs: Math.max(0, Math.round(alignment.characterStartTimesSeconds[index] * 1000)),
      endMs: Math.round(alignment.characterEndTimesSeconds[last] * 1000),
      timestampMs: null,
      confidence: null,
      scene,
    });
    cursor = last + 1;
  }
  const sceneMarkers = {};
  for (const cue of cues) {
    sceneMarkers[cue.scene] ??= {fromSeconds: cue.startMs / 1000, toSeconds: cue.endMs / 1000};
    sceneMarkers[cue.scene].fromSeconds = Math.min(sceneMarkers[cue.scene].fromSeconds, cue.startMs / 1000);
    sceneMarkers[cue.scene].toSeconds = Math.max(sceneMarkers[cue.scene].toSeconds, cue.endMs / 1000);
  }
  await writeFile(path.join(project, `src/commercial-06/captions-${locale === 'ar-IQ' ? 'ar' : 'tr'}.json`), `${JSON.stringify(cues, null, 2)}\n`);
  const srt = cues.map((cue, i) => `${i + 1}\n${fmt(cue.startMs / 1000)} --> ${fmt(cue.endMs / 1000)}\n${cue.text}`).join('\n\n') + '\n';
  await mkdir(path.join(project, '../output/subtitles/commercial-06'), {recursive: true});
  await writeFile(path.join(project, `../output/subtitles/commercial-06/wafa-commercial-06-carwash-${locale === 'ar-IQ' ? 'ar' : 'tr'}.srt`), srt);
  await writeFile(path.join(project, `src/commercial-06/beats-${locale === 'ar-IQ' ? 'ar' : 'tr'}.json`), `${JSON.stringify({locale, durationSeconds: metadata.durationFromAlignmentSeconds, timingSource: 'ElevenLabs character alignment', sceneMarkers}, null, 2)}\n`);
  process.stdout.write(`${locale}: ${cues.length} caption cues; ${Object.keys(sceneMarkers).length} voice-aligned beats\n`);
}
