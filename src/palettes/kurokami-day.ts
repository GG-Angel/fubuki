import type { Palette } from '../shared.ts';

const surfaces = {
  bg0: '#f5f1f1',
  bg1: '#fcfafa',
  bg2: '#ffffff',
  bg3: '#ede6e7',
  bg4: '#e5dcdd',
  border: '#dacfd1',
  selection: '#f2d4d8',
  selectionInactive: '#f3e6e8',
} satisfies Partial<Palette>;

const text = {
  fg0: '#2a2124',
  fg1: '#463b3f',
  fg2: '#67595d',
  fg3: '#85767a',
  fg4: '#bcb0b3',
} satisfies Partial<Palette>;

const crimson = '#b32035';
const garnet = '#901c2b';
const ember = '#ae520a';
const gold = '#8e6503';
const sukonbu = '#3b7a2c';
const wisteria = '#7d4dbe';
const jade = '#007777';
const emerald = '#047f52';
const rose = '#b44b69';
const rosewood = '#8a6469';
const cobalt = '#4066c2';
const peony = '#b2417f';

export const kurokamiDay: Palette = {
  ...surfaces,
  ...text,
  accent: crimson,
  accentHover: garnet,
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
    constant: rose,
    type: ember,
    special: peony,
    property: rosewood,
  },
  onAccent: surfaces.bg2,
  shadow: '#2a1d2126',
  ansi: {
    black: text.fg1,
    red: crimson,
    green: sukonbu,
    yellow: gold,
    blue: cobalt,
    magenta: peony,
    cyan: jade,
    white: text.fg3,
    brightBlack: text.fg2,
    brightRed: garnet,
    brightGreen: '#235f13',
    brightYellow: '#714c00',
    brightBlue: '#2b4ca0',
    brightMagenta: '#912864',
    brightCyan: '#005c5c',
    brightWhite: '#a89b9e',
  },
};
