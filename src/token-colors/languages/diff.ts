import type { Getter } from '../types';

export const getDiffColors: Getter = (palette) => {
  const { blue, green, purple, red } = palette;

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
      settings: { foreground: blue },
    },
    {
      name: 'Diff headers',
      scope: ['meta.diff.range', 'meta.diff.header'],
      settings: { foreground: purple },
    },
  ];
};
