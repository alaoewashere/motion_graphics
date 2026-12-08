import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

const fontRangeArabic =
  'U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF';
const fontRangeLatin =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const fontRangeLatinExt =
  'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';
const fontRangeSymbols =
  'U+0370-03FF,U+2000-2BFF,U+FB00-FB4F,U+FE00-FE0F,U+FF00-FFEF';

export const wafaFonts = Promise.all([
  loadFont({
    family: 'Noto Sans Arabic',
    url: staticFile('brand/NotoSansArabic-Variable-arabic.woff2'),
    format: 'woff2',
    weight: '100 900',
    unicodeRange: fontRangeArabic,
  }),
  loadFont({
    family: 'Noto Sans Arabic',
    url: staticFile('brand/NotoSansArabic-Variable-latin.woff2'),
    format: 'woff2',
    weight: '100 900',
    unicodeRange: fontRangeLatin,
  }),
  loadFont({
    family: 'Noto Sans Arabic',
    url: staticFile('brand/NotoSansArabic-Variable-latin-ext.woff2'),
    format: 'woff2',
    weight: '100 900',
    unicodeRange: fontRangeLatinExt,
  }),
  loadFont({
    family: 'Noto Sans Arabic',
    url: staticFile('brand/NotoSansArabic-Variable-symbols.woff2'),
    format: 'woff2',
    weight: '100 900',
    unicodeRange: fontRangeSymbols,
  }),
]);

