import {readFile, writeFile} from 'node:fs/promises';

const source = new URL('../src/locales/caption-timing-03-ar.json', import.meta.url);
const output = new URL('../../output/subtitles/wafa-commercial-03-ar.srt', import.meta.url);
const captions = JSON.parse(await readFile(source, 'utf8'));
const timecode = (ms) => {
  const value = Math.max(0, Math.round(ms));
  const hours = Math.floor(value / 3600000);
  const minutes = Math.floor((value % 3600000) / 60000);
  const seconds = Math.floor((value % 60000) / 1000);
  const millis = value % 1000;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':') + ',' + String(millis).padStart(3, '0');
};

const srt = captions.map((caption, index) => `${index + 1}\n${timecode(caption.startMs)} --> ${timecode(caption.endMs)}\n${caption.text}`).join('\n\n') + '\n';
await writeFile(output, srt);
console.log(`Wrote ${captions.length} Iraqi Arabic captions to ${output.pathname}`);
