import type { ColorKey, HexColor, Palette } from './shared';

interface ContrastCheck {
  foreground: ColorKey;
  background: ColorKey;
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

const accents: ColorKey[] = ['fubuki', 'sky', 'sukonbu', 'fox', 'sakura', 'aurora', 'kurokami', 'ice'];

const surfaceLeniency: [ColorKey, number][] = [
  ['bg0', 1],
  ['bg1', 1],
  ['bg2', 0.9],
  ['bg3', 0.9],
  ['selection', 0.65],
];

const accentFills: ColorKey[] = ['fubuki', 'fox', 'kurokami', 'ice'];

export const findContrastFailures = (palette: Palette, accentMinimum: number) => {
  const check = (foreground: ColorKey, background: ColorKey, minimum: number): ContrastCheck => ({
    foreground,
    background,
    minimum,
    ratio: contrastRatio(palette[foreground], palette[background]),
  });

  const minimumRatios: [ColorKey, number][] = [
    ...textMinimums,
    ...accents.map((accent): [ColorKey, number] => [accent, accentMinimum]),
  ];
  const textChecks = surfaceLeniency.flatMap(([background, leniency]) =>
    minimumRatios.map(([foreground, minimum]) => check(foreground, background, minimum * leniency)),
  );
  const accentChecks = accentFills.map((background) => check('onAccent', background, 4.5));
  return [...textChecks, ...accentChecks].filter(({ ratio, minimum }) => ratio < minimum);
};
