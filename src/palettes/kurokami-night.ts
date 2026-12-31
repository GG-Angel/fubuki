import type { Palette } from '../shared.ts';

const surfaces = {
  bg0: '#0e0c0d',
  bg1: '#141113',
  bg2: '#1a1618',
  bg3: '#1d181b',
  bg4: '#231d20',
  border: '#2b2427',
  selection: '#3a2329',
  selectionInactive: '#2c1e23',
} satisfies Partial<Palette>;

const text = {
  fg0: '#e8dfe0',
  fg1: '#c0b4b6',
  fg2: '#998b8e',
  fg3: '#7f7174',
  fg4: '#463c40',
} satisfies Partial<Palette>;

const crimson = '#fa7b7f';
const blush = '#f8a4a3';
const ember = '#f5ab77';
const gold = '#ebc573';
const sukonbu = '#aed09c';
const wisteria = '#c2a7f4';
const jade = '#73d1ca';
const emerald = '#37b880';
const rosewood = '#cfa5aa';
const periwinkle = '#95b0eb';
const peony = '#efa3c7';

export const kurokamiNight: Palette = {
  ...surfaces,
  ...text,
  accent: crimson,
  accentHover: blush,
  red: crimson,
  yellow: gold,
  green: sukonbu,
  cyan: emerald,
  blue: emerald,
  magenta: peony,
  purple: wisteria,
  modified: gold,
  syntax: {
    keyword: crimson,
    function: gold,
    string: sukonbu,
    constant: blush,
    type: ember,
    special: peony,
    property: rosewood,
  },
  onAccent: surfaces.bg0,
  shadow: '#00000066',
  ansi: {
    black: text.fg4,
    red: crimson,
    green: sukonbu,
    yellow: gold,
    blue: periwinkle,
    magenta: peony,
    cyan: jade,
    white: text.fg1,
    brightBlack: text.fg3,
    brightRed: blush,
    brightGreen: '#c9e5ba',
    brightYellow: '#fcdd9d',
    brightBlue: '#b0c7f7',
    brightMagenta: '#febfdc',
    brightCyan: '#9ce4de',
    brightWhite: '#f6f0f1',
  },
};
