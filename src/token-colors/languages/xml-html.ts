import type { Getter } from '../types';

export const getXmlHtmlColors: Getter = (palette) => {
  const { aurora, fox, fubuki } = palette;

  return [
    {
      name: 'Tags',
      scope: ['entity.name.tag', 'meta.tag.sgml'],
      settings: { foreground: fubuki },
    },
    {
      name: 'Components',
      scope: ['support.class.component', 'entity.name.tag.component'],
      settings: { foreground: aurora },
    },
    {
      name: 'Attributes',
      scope: ['entity.other.attribute-name'],
      settings: { foreground: fox, fontStyle: 'italic' },
    },
  ];
};
