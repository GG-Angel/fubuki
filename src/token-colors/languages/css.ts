import type { Getter } from '../types';

export const getCssColors: Getter = (palette) => {
  const { syntax } = palette;

  return [
    {
      name: 'CSS selectors',
      scope: [
        'entity.other.attribute-name.class.css',
        'entity.other.attribute-name.id.css',
        'entity.other.attribute-name.pseudo-class.css',
        'entity.name.tag.css',
      ],
      settings: { foreground: syntax.function, fontStyle: '' },
    },
    {
      name: 'CSS units and colors',
      scope: ['keyword.other.unit', 'constant.other.color'],
      settings: { foreground: syntax.constant },
    },
  ];
};
