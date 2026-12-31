import type { Palette } from '../shared';

export type Getter = (palette: Palette) => Record<string, string>;
