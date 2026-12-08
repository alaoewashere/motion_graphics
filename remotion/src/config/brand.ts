import tokens from '../../../brand/design-tokens.json';

export const BRAND = {
  name: tokens.brand.name,
  wordmark: tokens.brand.wordmark,
  colors: {
    charcoal: tokens.color.charcoal,
    red: tokens.color.red,
    mediumGray: tokens.color.mediumGray,
    warmGray: tokens.color.warmGray,
    lightGray: tokens.color.lightGray,
    white: tokens.color.white,
    border: tokens.color.border,
    secondaryText: tokens.color.secondaryText,
  },
  fontFamily: tokens.typography.family,
  logoDark: 'brand/wafa-cat-logo-dark.svg',
  logoLight: 'brand/wafa-cat-logo-light.svg',
  mascot: 'brand/wafa-cat.webp',
} as const;

export const COMMERCIAL = {
  width: 1080,
  height: 1920,
  fps: 60,
  durationSeconds: 55,
  safe: {top: 140, sides: 96, bottom: 340},
} as const;

export const TURKISH_COMMERCIAL_DURATION_SECONDS = 67.5;
