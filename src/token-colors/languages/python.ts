import type { Getter } from '../types';

export const getPythonColors: Getter = (palette) => {
  const { fubuki } = palette;

  return [
    {
      name: 'Logical operators',
      scope: ['keyword.operator.logical.python'],
      settings: { foreground: fubuki },
    },
  ];
};
