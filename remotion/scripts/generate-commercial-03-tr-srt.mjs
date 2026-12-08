import {readFile, writeFile} from 'node:fs/promises';

const source = new URL('../src/locales/caption-timing-03-tr.json', import.meta.url);
const output = new URL('../../output/subtitles/wafa-commercial-03-tr.srt', import.meta.url);
const captions = JSON.parse(await readFile(source, 'utf8'));
const timecode = (milliseconds) => {
  const value = Math.max(0, Math.round(milliseconds));
  const hours = Math.floor(value / 3_600_000);
  const minutes = Math.floor((value % 3_600_000) / 60_000);
  const seconds = Math.floor((value % 60_000) / 1000);
  const millis = value % 1000;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')},${String(millis).padStart(3, '0')}`;
};

const srt = captions.map((caption, index) => `${index + 1}\n${timecode(caption.startMs)} --> ${timecode(caption.endMs)}\n${caption.text}`).join('\n\n') + '\n';
await writeFile(output, srt);
console.log(`Wrote ${captions.length} Turkish captions to ${output.pathname}`);
