import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';
import {COMMERCIAL_04_COPY} from '../src/commercial-04/locales.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(here, '..');
const configPath = path.join(project, 'src/commercial-04/voice-config.json');
const outputRoot = path.join(project, 'voiceovers/commercial-04');
const config = JSON.parse(await readFile(configPath, 'utf8'));
const roles = config.characters;
const bySpeaker = Object.fromEntries(Object.values(roles).map((entry) => [entry.speaker, entry.voiceId]));

if (!process.env.ELEVENLABS_API_KEY) {
  try {
    process.loadEnvFile(path.join(project, '.env'));
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }
}

const readApiKey = () => {
  const envKey = process.env.ELEVENLABS_API_KEY;
  if (envKey?.trim()) return envKey.trim();
  const result = spawnSync('security', ['find-generic-password', '-s', config.service, '-a', config.account, '-w'], {encoding: 'utf8'});
  if (result.status === 0 && result.stdout.trim()) return result.stdout.trim();
  throw new Error('No ElevenLabs key found. Store a new key in macOS Keychain with `swift scripts/store-elevenlabs-key.swift`; the key is never written to this project.');
};

const sha = (value) => createHash('sha256').update(value).digest('hex');
const safeName = (value) => value.toLowerCase().replaceAll(/[^a-z0-9-]/g, '-');

async function callDialogue(name, locale, inputs, seed) {
  const payload = {model_id: config.model, language_code: config.languageCodes[locale], seed, inputs};
  const fingerprint = sha(JSON.stringify(payload));
  const folder = path.join(outputRoot, locale);
  const audioPath = path.join(folder, `${name}.mp3`);
  const metadataPath = path.join(folder, `${name}.alignment.json`);
  const cachePath = path.join(folder, `${name}.fingerprint`);
  await mkdir(folder, {recursive: true});
  try {
    const previous = (await readFile(cachePath, 'utf8')).trim();
    const metadata = JSON.parse(await readFile(metadataPath, 'utf8'));
    if (previous === fingerprint && metadata && (await readFile(audioPath)).length > 0) {
      process.stdout.write(`Cached ${locale}/${name}\n`);
      return;
    }
  } catch {}

  const client = new ElevenLabsClient({apiKey: readApiKey()});
  const data = await client.textToDialogue.convertWithTimestamps({
    modelId: payload.model_id,
    languageCode: payload.language_code,
    seed: payload.seed,
    inputs: payload.inputs.map(({text, voice_id}) => ({text, voiceId: voice_id})),
  });
  if (!data.audioBase64 || !data.alignment) throw new Error(`ElevenLabs returned incomplete audio/alignment for ${name}.`);
  await writeFile(audioPath, Buffer.from(data.audioBase64, 'base64'));
  const {audioBase64, ...metadata} = data;
  await writeFile(metadataPath, `${JSON.stringify({locale, name, model: config.model, input: inputs, ...metadata}, null, 2)}\n`);
  await writeFile(cachePath, `${fingerprint}\n`);
  process.stdout.write(`Generated ${locale}/${name}\n`);
}

const mode = process.argv[2];
if (mode === 'audition') {
  for (const [role, text] of Object.entries(config.auditions)) {
    const character = roles[role];
    await callDialogue(`audition-${safeName(role)}`, 'ar-IQ', [{text, voice_id: character.voiceId}], 402701 + Object.keys(config.auditions).indexOf(role));
  }
  process.stdout.write(`Auditions saved in ${path.relative(project, path.join(outputRoot, 'ar-IQ'))}\n`);
} else if (mode === 'full') {
  const locale = process.argv[3];
  if (!Object.hasOwn(config.languageCodes, locale)) {
    throw new Error('Usage: node --experimental-strip-types scripts/wafa-stories-voices.mjs full <ar-IQ|tr-TR|en-US>');
  }
  const approvalFile = locale === 'ar-IQ' ? 'owner-voice-approval.json' : `owner-voice-approval-${locale}.json`;
  const approvalPath = path.join(outputRoot, approvalFile);
  let approval;
  try { approval = JSON.parse(await readFile(approvalPath, 'utf8')); } catch {}
  if (approval?.approved !== true || approval.locale !== locale) {
    throw new Error(`Full ${locale} dialogue is locked until the owner listens to that locale's auditions and approves its voice set in voiceovers/commercial-04/${approvalFile}.`);
  }
  const localeVoices = config.voiceIdsByLocale?.[locale];
  if (!localeVoices) throw new Error(`No role voices are configured for ${locale}.`);
  const inputs = COMMERCIAL_04_COPY[locale].dialogue.map((turn) => ({
    text: `${turn.delivery ? `${turn.delivery} ` : ''}${turn.text}`,
    voice_id: localeVoices[turn.speaker],
  }));
  if (inputs.some((turn) => !turn.voice_id)) throw new Error(`No approved role voice is configured for every dialogue speaker in ${locale}.`);
  await callDialogue('episode-01-dialogue', locale, inputs, 404001 + Object.keys(config.languageCodes).indexOf(locale));
} else {
  process.stderr.write('Usage: node --experimental-strip-types scripts/wafa-stories-voices.mjs audition | full <ar-IQ|tr-TR|en-US>\n');
  process.exitCode = 2;
}
