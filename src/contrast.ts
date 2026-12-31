import type { ColorKey, HexColor, Palette, SyntaxRole } from './shared';

interface Swatch {
  name: string;
  color: HexColor;
}

interface ContrastCheck {
  foreground: string;
  background: string;
  ratio: number;
  minimum: number;
}

const relativeLuminance = (color: HexColor) => {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(color.slice(start, start + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrastRatio = (a: HexColor, b: HexColor) => {
  const [lighter, darker] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
};

const textMinimums: [ColorKey, number][] = [
  ['fg0', 7],
  ['fg1', 4.5],
  ['fg2', 4.5],
  ['fg3', 3.5],
];

const accents: ColorKey[] = [
  'accent',
  'accentHover',
  'red',
  'yellow',
  'green',
  'cyan',
  'blue',
  'magenta',
  'purple',
  'modified',
];

const syntaxRoles: SyntaxRole[] = ['keyword', 'function', 'string', 'constant', 'type', 'special', 'property'];

const surfaceLeniency: [ColorKey, number][] = [
  ['bg0', 1],
  ['bg1', 1],
  ['bg2', 0.9],
  ['bg3', 0.9],
  ['selection', 0.65],
];

const accentFills: ColorKey[] = ['accent', 'accentHover', 'red', 'yellow'];

export const findContrastFailures = (palette: Palette, accentMinimum: number) => {
  const colorSwatch = (key: ColorKey): Swatch => ({ name: key, color: palette[key] });
  const syntaxSwatch = (role: SyntaxRole): Swatch => ({ name: `syntax.${role}`, color: palette.syntax[role] });

  const check = (foreground: Swatch, background: Swatch, minimum: number): ContrastCheck => ({
    foreground: foreground.name,
    background: background.name,
    minimum,
    ratio: contrastRatio(foreground.color, background.color),
  });

  const foregrounds = [
    ...textMinimums.map(([key, minimum]) => ({ swatch: colorSwatch(key), minimum })),
    ...accents.map((key) => ({ swatch: colorSwatch(key), minimum: accentMinimum })),
    ...syntaxRoles.map((role) => ({ swatch: syntaxSwatch(role), minimum: accentMinimum })),
  ];
  const textChecks = surfaceLeniency.flatMap(([background, leniency]) =>
    foregrounds.map(({ swatch, minimum }) => check(swatch, colorSwatch(background), minimum * leniency)),
  );
  const accentChecks = accentFills.map((background) => check(colorSwatch('onAccent'), colorSwatch(background), 4.5));
  return [...textChecks, ...accentChecks].filter(({ ratio, minimum }) => ratio < minimum);
};
