import type { Palette } from '../shared.ts';

const surfaces = {
  bg0: '#0e1117',
  bg1: '#131720',
  bg2: '#181d28',
  bg3: '#1a1f2b',
  bg4: '#1e2533',
  border: '#212836',
  selection: '#25364d',
  selectionInactive: '#1f2b3d',
} satisfies Partial<Palette>;

const text = {
  fg0: '#d6dee9',
  fg1: '#aebacb',
  fg2: '#8693a6',
  fg3: '#6e7b90',
  fg4: '#3a4456',
} satisfies Partial<Palette>;

const fubuki = '#6fd3ec';
const sky = '#86aefc';
const sukonbu = '#a3dbb0';
const fox = '#f7a062';
const gold = '#e9cc71';
const sakura = '#ecabd5';
const aurora = '#b7a3f3';
const kurokami = '#e49597';
const ice = '#acc8e4';

export const shirakamiNight: Palette = {
  ...surfaces,
  ...text,
  accent: fubuki,
  accentHover: ice,
  red: kurokami,
  yellow: gold,
  green: sukonbu,
  cyan: fubuki,
  blue: sky,
  magenta: sakura,
  purple: aurora,
  modified: sky,
  syntax: {
    keyword: fubuki,
    function: sky,
    string: sukonbu,
    constant: fox,
    type: gold,
    special: sakura,
    property: ice,
  },
  onAccent: surfaces.bg0,
  shadow: '#00000066',
  ansi: {
    black: text.fg4,
    red: kurokami,
    green: sukonbu,
    yellow: gold,
    blue: sky,
    magenta: sakura,
    cyan: fubuki,
    white: text.fg1,
    brightBlack: text.fg3,
    brightRed: '#f6aeaf',
    brightGreen: '#c0e8c8',
    brightYellow: '#f9e596',
    brightBlue: '#a9c6ff',
    brightMagenta: '#f8c6e6',
    brightCyan: '#a3e4f4',
    brightWhite: '#eef2f7',
  },
};
