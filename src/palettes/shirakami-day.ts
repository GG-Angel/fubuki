import type { Palette } from '../shared.ts';

const surfaces = {
  bg0: '#f1f4f8',
  bg1: '#fafbfd',
  bg2: '#ffffff',
  bg3: '#e6ebf2',
  bg4: '#dce3ec',
  border: '#d0d8e3',
  selection: '#cde0f3',
  selectionInactive: '#e1e9f3',
} satisfies Partial<Palette>;

const text = {
  fg0: '#232c3a',
  fg1: '#3c4757',
  fg2: '#586579',
  fg3: '#6f7c90',
  fg4: '#aab4c3',
} satisfies Partial<Palette>;

const fubuki = '#03798f';
const sky = '#3267db';
const sukonbu = '#1c7e42';
const fox = '#b25603';
const gold = '#8a6b04';
const sakura = '#a3528b';
const aurora = '#7d57cd';
const kurokami = '#b8494f';
const ice = '#497198';

export const shirakamiDay: Palette = {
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
  onAccent: surfaces.bg2,
  shadow: '#1f2a3d26',
  ansi: {
    black: text.fg1,
    red: kurokami,
    green: sukonbu,
    yellow: gold,
    blue: sky,
    magenta: sakura,
    cyan: fubuki,
    white: text.fg3,
    brightBlack: text.fg2,
    brightRed: '#973038',
    brightGreen: '#00632b',
    brightYellow: '#745600',
    brightBlue: '#1d4cb7',
    brightMagenta: '#843a6f',
    brightCyan: '#005e72',
    brightWhite: '#8f9bad',
  },
};
