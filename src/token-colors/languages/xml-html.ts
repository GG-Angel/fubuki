import type { Getter } from '../types';

export const getXmlHtmlColors: Getter = (palette) => {
  const { syntax } = palette;

  return [
    {
      name: 'Tags',
      scope: ['entity.name.tag', 'meta.tag.sgml'],
      settings: { foreground: syntax.keyword },
    },
    {
      name: 'Components',
      scope: ['support.class.component', 'entity.name.tag.component'],
      settings: { foreground: syntax.type },
    },
    {
      name: 'Attributes',
      scope: ['entity.other.attribute-name'],
      settings: { foreground: syntax.constant, fontStyle: 'italic' },
    },
  ];
};
