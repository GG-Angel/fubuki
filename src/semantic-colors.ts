import type { Palette } from './shared';

export const getSemanticColors = (palette: Palette) => {
  const { fg0, syntax } = palette;

  return {
    'variable.readonly': fg0,
    'property.readonly': syntax.property,
    typeParameter: { foreground: syntax.type, italic: true },
    decorator: { foreground: syntax.special, italic: true },
    macro: syntax.special,
    selfKeyword: { foreground: syntax.type, italic: true },
    '*.deprecated': { strikethrough: true },
  };
};
