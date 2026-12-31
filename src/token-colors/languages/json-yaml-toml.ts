import { colors } from '../../shared';
import type { Getter } from '../types';

export const getJsonYamlTomlColors: Getter = () => {
  const { fubuki } = colors;

  return [
    {
      name: 'Config file keys',
      scope: [
        'support.type.property-name.json',
        'support.type.property-name.toml',
        'entity.name.tag.yaml',
        'keyword.key.toml',
      ],
      settings: { foreground: fubuki },
    },
  ];
};
