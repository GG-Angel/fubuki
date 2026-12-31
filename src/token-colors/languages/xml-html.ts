import { colors } from '../../shared';
import type { Getter } from '../types';

export const getXmlHtmlColors: Getter = () => {
  const { fox, fubuki, sakura } = colors;

  return [
    {
      name: 'Tags',
      scope: ['entity.name.tag', 'meta.tag.sgml'],
      settings: { foreground: fubuki },
    },
    {
      name: 'Components',
      scope: ['support.class.component', 'entity.name.tag.component'],
      settings: { foreground: sakura },
    },
    {
      name: 'Attributes',
      scope: ['entity.other.attribute-name'],
      settings: { foreground: fox, fontStyle: 'italic' },
    },
  ];
};
