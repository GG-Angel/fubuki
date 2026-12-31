import type { TokenColorsGetter } from '../types.ts';

export const getCssColors: TokenColorsGetter = (palette) => {
  const { syntax } = palette;

  return [
    {
      name: 'CSS selectors',
      scope: [
        'entity.other.attribute-name.class.css',
        'entity.other.attribute-name.id.css',
        'entity.other.attribute-name.pseudo-class.css',
        'entity.other.attribute-name.pseudo-element.css',
        'entity.name.tag.css',
      ],
      settings: { foreground: syntax.function, fontStyle: '' },
    },
    {
      name: 'CSS units',
      scope: ['keyword.other.unit'],
      settings: { foreground: syntax.constant },
    },
  ];
};
