import { colors } from './shared';

export const getSemanticColors = () => {
  const { snow, ice, sakura, aurora } = colors;

  return {
    'variable.readonly': snow,
    'property.readonly': ice,
    typeParameter: { foreground: sakura, italic: true },
    decorator: { foreground: aurora, italic: true },
    macro: aurora,
    selfKeyword: { foreground: sakura, italic: true },
    '*.deprecated': { strikethrough: true },
  };
};
