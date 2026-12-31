import type { Getter } from '../types';

export const getCssColors: Getter = (palette) => {
  const { fox, sky } = palette;

  return [
    {
      name: 'CSS selectors',
      scope: [
        'entity.other.attribute-name.class.css',
        'entity.other.attribute-name.id.css',
        'entity.other.attribute-name.pseudo-class.css',
        'entity.name.tag.css',
      ],
      settings: { foreground: sky, fontStyle: '' },
    },
    {
      name: 'CSS units and colors',
      scope: ['keyword.other.unit', 'constant.other.color'],
      settings: { foreground: fox },
    },
  ];
};
