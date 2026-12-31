import type { Palette } from './shared.ts';

export const getSemanticColors = (palette: Palette) => {
  const { syntax } = palette;

  return {
    'property.readonly': syntax.property,
    typeParameter: { foreground: syntax.type, italic: true },
    decorator: { foreground: syntax.special, italic: true },
    selfKeyword: { foreground: syntax.type, italic: true },
    '*.deprecated': { strikethrough: true },
  };
};
