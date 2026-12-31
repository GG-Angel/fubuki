import type { HexColor, Palette } from '../shared.ts';

export interface TokenColor {
  name?: string;
  scope: string | string[];
  settings: {
    foreground?: HexColor;
    background?: HexColor;
    fontStyle?: string;
  };
}

export type TokenColorsGetter = (palette: Palette) => TokenColor[];
