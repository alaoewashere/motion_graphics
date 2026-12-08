import {readFile, writeFile} from 'node:fs/promises';

const input = new URL('../src/locales/caption-timing-02-tr.json', import.meta.url);
const output = new URL('../../output/subtitles/wafa-commercial-02-tr.srt', import.meta.url);
const captions = JSON.parse(await readFile(input, 'utf8'));
const stamp = (ms) => {
  const hours = Math.floor(ms / 3_600_000);
  const minutes = Math.floor((ms % 3_600_000) / 60_000);
  const seconds = Math.floor((ms % 60_000) / 1000);
  const millis = ms % 1000;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')},${String(millis).padStart(3, '0')}`;
};
const srt = captions.map((caption, index) => `${index + 1}\n${stamp(caption.startMs)} --> ${stamp(caption.endMs)}\n${caption.text}`).join('\n\n');
await writeFile(output, `${srt}\n`);
console.log(`Wrote ${captions.length} Turkish captions to ${output.pathname}`);
