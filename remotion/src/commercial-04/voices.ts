import config from './voice-config.json';

/** Owner-supplied public voice IDs; the API key remains outside the project. */
export const WAFA_STORY_VOICES = config.characters;
export const VOICE_MODEL = config.model;
export const VOICE_LANGUAGE_CODES = config.languageCodes;
