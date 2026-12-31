import type { Getter } from '../types';

export const getMarkUpDownColors: Getter = (palette) => {
  const { fg2, syntax } = palette;

  return [
    {
      name: 'Markdown headings',
      scope: ['markup.heading', 'markup.heading entity.name', 'entity.name.section'],
      settings: { foreground: syntax.keyword, fontStyle: 'bold' },
    },
    {
      name: 'Markdown bold',
      scope: ['markup.bold'],
      settings: { foreground: syntax.constant, fontStyle: 'bold' },
    },
    {
      name: 'Markdown italic',
      scope: ['markup.italic'],
      settings: { foreground: syntax.special, fontStyle: 'italic' },
    },
    {
      name: 'Markdown strikethrough',
      scope: ['markup.strikethrough'],
      settings: { foreground: fg2, fontStyle: 'strikethrough' },
    },
    {
      name: 'Markdown links',
      scope: ['markup.underline.link', 'string.other.link'],
      settings: { foreground: syntax.function, fontStyle: 'underline' },
    },
    {
      name: 'Markdown code',
      scope: ['markup.inline.raw', 'markup.fenced_code', 'markup.raw'],
      settings: { foreground: syntax.string },
    },
    {
      name: 'Markdown quotes',
      scope: ['markup.quote'],
      settings: { foreground: fg2, fontStyle: 'italic' },
    },
    {
      name: 'Markdown list markers',
      scope: ['markup.list punctuation.definition.list'],
      settings: { foreground: syntax.keyword },
    },
  ];
};
