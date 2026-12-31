import type { Getter } from '../types';

export const getPythonColors: Getter = (palette) => {
  const { syntax } = palette;

  return [
    {
      name: 'Logical operators',
      scope: ['keyword.operator.logical.python'],
      settings: { foreground: syntax.keyword },
    },
  ];
};
