import { type ColorKey, colors, type HexColor } from './shared';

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

const minimumRatios: [ColorKey, number][] = [
  ['snow', 7],
  ['frost', 4.5],
  ['muted', 4.5],
  ['comment', 3.5],
  ['fubuki', 7],
  ['sky', 7],
  ['sukonbu', 7],
  ['fox', 7],
  ['sakura', 7],
  ['aurora', 7],
  ['kurokami', 7],
  ['ice', 7],
];

const surfaceLeniency: [ColorKey, number][] = [
  ['bg0', 1],
  ['bg1', 1],
  ['bg2', 0.9],
  ['bg3', 0.9],
  ['selection', 0.65],
];

const textOnAccent: [ColorKey, ColorKey][] = [
  ['bg0', 'fubuki'],
  ['bg0', 'fox'],
  ['bg0', 'kurokami'],
];

const check = (foreground: ColorKey, background: ColorKey, minimum: number): ContrastCheck => ({
  foreground,
  background,
  minimum,
  ratio: contrastRatio(colors[foreground], colors[background]),
});

export const findContrastFailures = () => {
  const textChecks = surfaceLeniency.flatMap(([background, leniency]) =>
    minimumRatios.map(([foreground, minimum]) => check(foreground, background, minimum * leniency)),
  );
  const accentChecks = textOnAccent.map(([foreground, background]) => check(foreground, background, 4.5));
  return [...textChecks, ...accentChecks].filter(({ ratio, minimum }) => ratio < minimum);
};
