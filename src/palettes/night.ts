import type { Palette } from '../shared';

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

const accents = {
  fubuki: '#6fd3ec',
  sky: '#86aefc',
  sukonbu: '#a3dbb0',
  fox: '#f2bd7f',
  sakura: '#ecabd5',
  aurora: '#b7a3f3',
  kurokami: '#e49597',
  ice: '#acc8e4',
} satisfies Partial<Palette>;

export const night: Palette = {
  ...surfaces,
  ...text,
  ...accents,
  onAccent: surfaces.bg0,
  shadow: '#00000066',
  ansi: {
    black: text.fg4,
    red: accents.kurokami,
    green: accents.sukonbu,
    yellow: accents.fox,
    blue: accents.sky,
    magenta: accents.sakura,
    cyan: accents.fubuki,
    white: text.fg1,
    brightBlack: text.fg3,
    brightRed: '#f6aeaf',
    brightGreen: '#c0e8c8',
    brightYellow: '#f7d3a6',
    brightBlue: '#a9c6ff',
    brightMagenta: '#f8c6e6',
    brightCyan: '#a3e4f4',
    brightWhite: '#eef2f7',
  },
};
