import type { Palette } from '../shared';

export interface TokenColor {
  name?: string;
  scope: string | string[];
  settings: {
    foreground?: string;
    background?: string;
    fontStyle?: string;
  };
}

export type Getter = (palette: Palette) => TokenColor[];
