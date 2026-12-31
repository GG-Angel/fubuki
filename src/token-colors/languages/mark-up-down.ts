import { colors } from '../../shared';
import type { Getter } from '../types';

export const getMarkUpDownColors: Getter = () => {
  const { fox, fubuki, muted, sakura, sky, sukonbu } = colors;

  return [
    {
      name: 'Markdown headings',
      scope: ['markup.heading', 'markup.heading entity.name', 'entity.name.section'],
      settings: { foreground: fubuki, fontStyle: 'bold' },
    },
    {
      name: 'Markdown bold',
      scope: ['markup.bold'],
      settings: { foreground: fox, fontStyle: 'bold' },
    },
    {
      name: 'Markdown italic',
      scope: ['markup.italic'],
      settings: { foreground: sakura, fontStyle: 'italic' },
    },
    {
      name: 'Markdown strikethrough',
      scope: ['markup.strikethrough'],
      settings: { foreground: muted, fontStyle: 'strikethrough' },
    },
    {
      name: 'Markdown links',
      scope: ['markup.underline.link', 'string.other.link'],
      settings: { foreground: sky, fontStyle: 'underline' },
    },
    {
      name: 'Markdown code',
      scope: ['markup.inline.raw', 'markup.fenced_code', 'markup.raw'],
      settings: { foreground: sukonbu },
    },
    {
      name: 'Markdown quotes',
      scope: ['markup.quote'],
      settings: { foreground: muted, fontStyle: 'italic' },
    },
    {
      name: 'Markdown list markers',
      scope: ['markup.list punctuation.definition.list'],
      settings: { foreground: fubuki },
    },
  ];
};
