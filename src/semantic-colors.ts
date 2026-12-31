import type { Palette } from './shared';

export const getSemanticColors = (palette: Palette) => {
  const { fg0, ice, sakura, aurora } = palette;

  return {
    'variable.readonly': fg0,
    'property.readonly': ice,
    typeParameter: { foreground: aurora, italic: true },
    decorator: { foreground: sakura, italic: true },
    macro: sakura,
    selfKeyword: { foreground: aurora, italic: true },
    '*.deprecated': { strikethrough: true },
  };
};
