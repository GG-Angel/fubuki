import type { Palette } from '../shared';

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

const accents = {
  fubuki: '#03798f',
  sky: '#3267db',
  sukonbu: '#1c7e42',
  fox: '#a35a0b',
  sakura: '#a3528b',
  aurora: '#7d57cd',
  kurokami: '#b8494f',
  ice: '#497198',
} satisfies Partial<Palette>;

export const day: Palette = {
  ...surfaces,
  ...text,
  ...accents,
  onAccent: surfaces.bg2,
  shadow: '#1f2a3d26',
  ansi: {
    black: text.fg1,
    red: accents.kurokami,
    green: accents.sukonbu,
    yellow: accents.fox,
    blue: accents.sky,
    magenta: accents.sakura,
    cyan: accents.fubuki,
    white: text.fg3,
    brightBlack: text.fg2,
    brightRed: '#973038',
    brightGreen: '#00632b',
    brightYellow: '#844100',
    brightBlue: '#1d4cb7',
    brightMagenta: '#843a6f',
    brightCyan: '#005e72',
    brightWhite: '#8f9bad',
  },
};
