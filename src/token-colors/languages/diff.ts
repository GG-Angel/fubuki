import { colors } from '../../shared';
import type { Getter } from '../types';

export const getDiffColors: Getter = () => {
  const { aurora, kurokami, sky, sukonbu } = colors;

  return [
    {
      name: 'Diff inserted',
      scope: ['markup.inserted', 'punctuation.definition.inserted'],
      settings: { foreground: sukonbu },
    },
    {
      name: 'Diff deleted',
      scope: ['markup.deleted', 'punctuation.definition.deleted'],
      settings: { foreground: kurokami },
    },
    {
      name: 'Diff changed',
      scope: ['markup.changed'],
      settings: { foreground: sky },
    },
    {
      name: 'Diff headers',
      scope: ['meta.diff.range', 'meta.diff.header'],
      settings: { foreground: aurora },
    },
  ];
};
