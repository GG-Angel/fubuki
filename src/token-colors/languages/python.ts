import { colors } from '../../shared';
import type { Getter } from '../types';

export const getPythonColors: Getter = () => {
  const { fubuki } = colors;

  return [
    {
      name: 'Logical operators',
      scope: ['keyword.operator.logical.python'],
      settings: { foreground: fubuki },
    },
  ];
};
