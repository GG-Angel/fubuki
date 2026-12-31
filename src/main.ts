import { writeFile } from 'node:fs/promises';
import { getBaseColors } from './colors/base.ts';
import { findContrastFailures } from './contrast.ts';
import { kurokamiDay } from './palettes/kurokami-day.ts';
import { kurokamiNight } from './palettes/kurokami-night.ts';
import { shirakamiDay } from './palettes/shirakami-day.ts';
import { shirakamiNight } from './palettes/shirakami-night.ts';
import { getSemanticColors } from './semantic-colors.ts';
import type { Palette } from './shared.ts';
import { getBaseTokenColors } from './token-colors/base.ts';
import { getCssColors } from './token-colors/languages/css.ts';
import { getDiffColors } from './token-colors/languages/diff.ts';
import { getMarkdownColors } from './token-colors/languages/markdown.ts';
import { getXmlHtmlColors } from './token-colors/languages/xml-html.ts';

interface Variant {
  name: string;
  type: 'dark' | 'light';
  path: string;
  palette: Palette;
  colorMinimum: number;
}

const variants: Variant[] = [
  {
    name: 'Shirakami Fubuki Night',
    type: 'dark',
    path: './themes/shirakami-night.json',
    palette: shirakamiNight,
    colorMinimum: 7,
  },
  {
    name: 'Shirakami Fubuki Day',
    type: 'light',
    path: './themes/shirakami-day.json',
    palette: shirakamiDay,
    colorMinimum: 4.5,
  },
  {
    name: 'Kurokami Fubuki Night',
    type: 'dark',
    path: './themes/kurokami-night.json',
    palette: kurokamiNight,
    colorMinimum: 7,
  },
  {
    name: 'Kurokami Fubuki Day',
    type: 'light',
    path: './themes/kurokami-day.json',
    palette: kurokamiDay,
    colorMinimum: 4.5,
  },
];

const buildTheme = ({ name, type, palette }: Variant) => ({
  $schema: 'vscode://schemas/color-theme',
  name,
  type,
  semanticHighlighting: true,
  colors: getBaseColors(palette),
  tokenColors: [
    ...getBaseTokenColors(palette),
    ...getCssColors(palette),
    ...getDiffColors(palette),
    ...getMarkdownColors(palette),
    ...getXmlHtmlColors(palette),
  ],
  semanticTokenColors: getSemanticColors(palette),
});

const failures = variants.flatMap(({ name, palette, colorMinimum }) =>
  findContrastFailures(palette, colorMinimum).map((failure) => ({ theme: name, ...failure })),
);
if (failures.length > 0) {
  for (const { theme, foreground, background, ratio, minimum } of failures) {
    console.error(`${theme}: ${foreground} on ${background}: ${ratio.toFixed(2)} (needs ${minimum.toFixed(2)})`);
  }
  process.exitCode = 1;
} else {
  await Promise.all(
    variants.map((variant) => writeFile(variant.path, `${JSON.stringify(buildTheme(variant), undefined, 2)}\n`)),
  );
  console.log('themes generated');
}
