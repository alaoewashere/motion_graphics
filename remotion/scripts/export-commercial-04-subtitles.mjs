import {mkdirSync, writeFileSync} from 'node:fs';
import {COMMERCIAL_04_COPY} from '../src/commercial-04/locales.ts';

const outputDirectory = 'output/subtitles/commercial-04';
mkdirSync(outputDirectory, {recursive: true});

const toSrtTime = (seconds) => {
  const milliseconds = Math.round(seconds * 1000);
  const hours = Math.floor(milliseconds / 3_600_000);
  const minutes = Math.floor((milliseconds % 3_600_000) / 60_000);
  const wholeSeconds = Math.floor((milliseconds % 60_000) / 1000);
  const remainder = milliseconds % 1000;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(wholeSeconds).padStart(2, '0')},${String(remainder).padStart(3, '0')}`;
};

for (const [locale, language] of [['ar-IQ', 'ar'], ['tr-TR', 'tr'], ['en-US', 'en']]) {
  const cues = COMMERCIAL_04_COPY[locale].captions;
  const srt = cues.map((cue, index) => [
    String(index + 1),
    `${toSrtTime(cue.from)} --> ${toSrtTime(cue.to)}`,
    cue.text,
  ].join('\n')).join('\n\n') + '\n';
  const suffix = language === 'ar' ? '' : '-provisional';
  const path = `${outputDirectory}/wafa-stories-episode01-${language}${suffix}.srt`;
  writeFileSync(path, srt, 'utf8');
  process.stdout.write(`${path}: ${cues.length} ${language === 'ar' ? 'dialogue-paced' : 'provisional'} cues\n`);
}
