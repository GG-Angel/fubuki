export type HexColor = `#${string}`;

export const transparent: HexColor = '#00000000';

export interface Palette {
  bg0: HexColor;
  bg1: HexColor;
  bg2: HexColor;
  bg3: HexColor;
  bg4: HexColor;
  border: HexColor;
  selection: HexColor;
  selectionInactive: HexColor;

  fg0: HexColor;
  fg1: HexColor;
  fg2: HexColor;
  fg3: HexColor;
  fg4: HexColor;

  accent: HexColor;
  accentHover: HexColor;

  red: HexColor;
  yellow: HexColor;
  green: HexColor;
  cyan: HexColor;
  blue: HexColor;
  magenta: HexColor;
  purple: HexColor;
  modified: HexColor;

  syntax: {
    keyword: HexColor;
    function: HexColor;
    string: HexColor;
    constant: HexColor;
    type: HexColor;
    special: HexColor;
    property: HexColor;
  };

  onAccent: HexColor;
  shadow: HexColor;

  ansi: {
    black: HexColor;
    red: HexColor;
    green: HexColor;
    yellow: HexColor;
    blue: HexColor;
    magenta: HexColor;
    cyan: HexColor;
    white: HexColor;
    brightBlack: HexColor;
    brightRed: HexColor;
    brightGreen: HexColor;
    brightYellow: HexColor;
    brightBlue: HexColor;
    brightMagenta: HexColor;
    brightCyan: HexColor;
    brightWhite: HexColor;
  };
}

export type ColorKey = Exclude<keyof Palette, 'syntax' | 'ansi'>;

export type SyntaxRole = keyof Palette['syntax'];

export const withAlpha = (color: HexColor, opacity: number): HexColor =>
  `${color}${Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0')}`;
