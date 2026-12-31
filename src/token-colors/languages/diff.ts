import type { TokenColorsGetter } from '../types.ts';

export const getDiffColors: TokenColorsGetter = (palette) => {
  const { green, modified, purple, red } = palette;

  return [
    {
      name: 'Diff inserted',
      scope: ['markup.inserted', 'punctuation.definition.inserted'],
      settings: { foreground: green },
    },
    {
      name: 'Diff deleted',
      scope: ['markup.deleted', 'punctuation.definition.deleted'],
      settings: { foreground: red },
    },
    {
      name: 'Diff changed',
      scope: ['markup.changed'],
      settings: { foreground: modified },
    },
    {
      name: 'Diff headers',
      scope: ['meta.diff.range', 'meta.diff.header'],
      settings: { foreground: purple },
    },
  ];
};
