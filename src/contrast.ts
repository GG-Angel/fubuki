import type { ColorKey, HexColor, Palette } from './shared.ts';

interface ContrastCheck {
  foreground: string;
  background: string;
  ratio: number;
  minimum: number;
}

const relativeLuminance = (color: HexColor) => {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(color.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrastRatio = (a: HexColor, b: HexColor) => {
  const luminanceA = relativeLuminance(a);
  const luminanceB = relativeLuminance(b);
  return (Math.max(luminanceA, luminanceB) + 0.05) / (Math.min(luminanceA, luminanceB) + 0.05);
};

const textMinimums: [ColorKey, number][] = [
  ['fg0', 7],
  ['fg1', 4.5],
  ['fg2', 4.5],
  ['fg3', 3.5],
];

const hueKeys: ColorKey[] = [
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

const backgroundLeniency: [ColorKey, number][] = [
  ['bg0', 1],
  ['bg1', 1],
  ['bg2', 0.9],
  ['bg3', 0.9],
  ['selection', 0.65],
];

const onAccentBackgrounds: ColorKey[] = ['accent', 'accentHover', 'red', 'yellow'];

export const findContrastFailures = (palette: Palette, colorMinimum: number) => {
  const check = (name: string, color: HexColor, background: ColorKey, minimum: number): ContrastCheck => ({
    foreground: name,
    background,
    minimum,
    ratio: contrastRatio(color, palette[background]),
  });

  const foregrounds = [
    ...textMinimums.map(([key, minimum]) => ({ name: key, color: palette[key], minimum })),
    ...hueKeys.map((key) => ({ name: key, color: palette[key], minimum: colorMinimum })),
    ...Object.entries(palette.syntax).map(([role, color]) => ({
      name: `syntax.${role}`,
      color,
      minimum: colorMinimum,
    })),
  ];
  const textChecks = backgroundLeniency.flatMap(([background, leniency]) =>
    foregrounds.map(({ name, color, minimum }) => check(name, color, background, minimum * leniency)),
  );
  const onAccentChecks = onAccentBackgrounds.map((background) => check('onAccent', palette.onAccent, background, 4.5));
  return [...textChecks, ...onAccentChecks].filter(({ ratio, minimum }) => ratio < minimum);
};
