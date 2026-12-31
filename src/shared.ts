export type HexColor = `#${string}`;

export const colors = {
  bg0: '#0e1117',
  bg1: '#131720',
  bg2: '#181d28',
  bg3: '#1a1f2b',
  bg4: '#1e2533',
  border: '#212836',
  selection: '#25364d',
  selectionInactive: '#1f2b3d',

  snow: '#d6dee9',
  frost: '#aebacb',
  muted: '#8693a6',
  comment: '#6e7b90',
  faint: '#3a4456',

  fubuki: '#6fd3ec',
  sky: '#86aefc',
  sukonbu: '#a3dbb0',
  fox: '#f2bd7f',
  sakura: '#f4a9c4',
  aurora: '#b7a3f3',
  kurokami: '#f2838f',
  ice: '#acc8e4',

  fubukiBright: '#a3e4f4',
  skyBright: '#a9c6ff',
  sukonbuBright: '#c0e8c8',
  foxBright: '#f7d3a6',
  sakuraBright: '#f8c6d8',
  kurokamiBright: '#f7a1aa',
  snowBright: '#eef2f7',

  transparent: '#00000000',
  shadow: '#00000066',
} as const satisfies Record<string, HexColor>;

export type ColorKey = keyof typeof colors;

export const withAlpha = (color: HexColor, opacity: number): HexColor =>
  `${color}${Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0')}`;
