import type { Getter } from '../types';

export const getJsonYamlTomlColors: Getter = (palette) => {
  const { syntax } = palette;

  return [
    {
      name: 'Config file keys',
      scope: [
        'support.type.property-name.json',
        'support.type.property-name.toml',
        'entity.name.tag.yaml',
        'keyword.key.toml',
      ],
      settings: { foreground: syntax.keyword },
    },
  ];
};
