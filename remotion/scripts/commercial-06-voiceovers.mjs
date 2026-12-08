import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';
import {COMMERCIAL_06_SCRIPTS} from '../src/commercial-06/timeline.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(here, '..');
const config = JSON.parse(await readFile(path.join(project, 'src/commercial-06/voice-config.json'), 'utf8'));
if (!process.env.ELEVENLABS_API_KEY) {
  try { process.loadEnvFile(path.join(project, '.env')); }
  catch (error) { if (error?.code !== 'ENOENT') throw error; }
}
const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
if (!apiKey) throw new Error('ELEVENLABS_API_KEY is not configured.');
const client = new ElevenLabsClient({apiKey});
const sha = (value) => createHash('sha256').update(value).digest('hex');

for (const locale of ['ar-IQ', 'tr-TR']) {
  const voice = config.voiceIdsByLocale[locale];
  const text = COMMERCIAL_06_SCRIPTS[locale];
  const fingerprint = sha(JSON.stringify({locale, voice: voice.voiceId, model: config.model, text}));
  const langFolder = locale === 'ar-IQ' ? 'ar' : 'tr';
  const folder = path.join(project, 'public/commercial-06', langFolder);
  const metaFolder = path.join(project, '../voiceover/commercial-06', locale);
  const audioPath = path.join(folder, 'voiceover.mp3');
  const metadataPath = path.join(folder, 'voiceover-alignment.json');
  const fingerprintPath = path.join(folder, 'voiceover.fingerprint');
  await Promise.all([mkdir(folder, {recursive: true}), mkdir(metaFolder, {recursive: true})]);
  await writeFile(path.join(metaFolder, 'script.txt'), `${text}\n`);

  try {
    const previous = (await readFile(fingerprintPath, 'utf8')).trim();
    const existingAudio = await readFile(audioPath);
    const metadata = JSON.parse(await readFile(metadataPath, 'utf8'));
    if (previous === fingerprint && existingAudio.length > 0 && metadata.alignment) {
      process.stdout.write(`Cached ${locale}: ${metadata.durationFromAlignmentSeconds.toFixed(2)}s\n`);
      continue;
    }
  } catch {}

  process.stdout.write(`Generating approved narrator for ${locale}\n`);
  const result = await client.textToSpeech.convertWithTimestamps(voice.voiceId, {
    modelId: config.model,
    languageCode: voice.languageCode,
    outputFormat: config.outputFormat,
    text,
  });
  if (!result.audioBase64 || !result.alignment) throw new Error(`No audio/alignment returned for ${locale}.`);
  const audio = Buffer.from(result.audioBase64, 'base64');
  const duration = Math.max(0, ...(result.alignment.characterEndTimesSeconds ?? []));
  const {audioBase64, ...alignment} = result;
  await writeFile(audioPath, audio);
  await writeFile(metadataPath, `${JSON.stringify({
    locale, voice: voice.name, voiceId: voice.voiceId, model: config.model,
    outputFormat: config.outputFormat, durationFromAlignmentSeconds: duration,
    script: text, ...alignment,
  }, null, 2)}\n`);
  await writeFile(fingerprintPath, `${fingerprint}\n`);
  await writeFile(path.join(metaFolder, 'alignment.json'), `${JSON.stringify({
    locale, durationFromAlignmentSeconds: duration, ...alignment,
  }, null, 2)}\n`);
  process.stdout.write(`Saved ${path.relative(project, audioPath)} (${duration.toFixed(2)}s)\n`);
}
