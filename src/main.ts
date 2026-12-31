import { writeFile } from 'node:fs/promises';
import { getBaseColors } from './colors/base';
import { findContrastFailures } from './contrast';
import { kurokamiDay } from './palettes/kurokami-day';
import { kurokamiNight } from './palettes/kurokami-night';
import { shirakamiDay } from './palettes/shirakami-day';
import { shirakamiNight } from './palettes/shirakami-night';
import { getSemanticColors } from './semantic-colors';
import type { Palette } from './shared';
import { getBaseTokenColors } from './token-colors/base';
import { getCssColors } from './token-colors/languages/css';
import { getDiffColors } from './token-colors/languages/diff';
import { getJsonYamlTomlColors } from './token-colors/languages/json-yaml-toml';
import { getMarkUpDownColors } from './token-colors/languages/mark-up-down';
import { getPythonColors } from './token-colors/languages/python';
import { getXmlHtmlColors } from './token-colors/languages/xml-html';

interface Variant {
  name: string;
  type: 'dark' | 'light';
  path: string;
  palette: Palette;
  accentMinimum: number;
}

const variants: Variant[] = [
  {
    name: 'Shirakami Night',
    type: 'dark',
    path: './themes/shirakami-night.json',
    palette: shirakamiNight,
    accentMinimum: 7,
  },
  {
    name: 'Shirakami Day',
    type: 'light',
    path: './themes/shirakami-day.json',
    palette: shirakamiDay,
    accentMinimum: 4.5,
  },
  {
    name: 'Kurokami Night',
    type: 'dark',
    path: './themes/kurokami-night.json',
    palette: kurokamiNight,
    accentMinimum: 7,
  },
  {
    name: 'Kurokami Day',
    type: 'light',
    path: './themes/kurokami-day.json',
    palette: kurokamiDay,
    accentMinimum: 4.5,
  },
];

const generateJson = ({ name, type, palette }: Variant) => ({
  $schema: 'vscode://schemas/color-theme',
  name,
  type,
  semanticHighlighting: true,
  colors: getBaseColors(palette),
  tokenColors: [
    ...getBaseTokenColors(palette),
    ...getCssColors(palette),
    ...getDiffColors(palette),
    ...getJsonYamlTomlColors(palette),
    ...getMarkUpDownColors(palette),
    ...getPythonColors(palette),
    ...getXmlHtmlColors(palette),
  ],
  semanticTokenColors: getSemanticColors(palette),
});

const failures = variants.flatMap(({ name, palette, accentMinimum }) =>
  findContrastFailures(palette, accentMinimum).map((failure) => ({ theme: name, ...failure })),
);
if (failures.length > 0) {
  for (const { theme, foreground, background, ratio, minimum } of failures) {
    console.error(`${theme}: ${foreground} on ${background}: ${ratio.toFixed(2)} (needs ${minimum.toFixed(2)})`);
  }
  process.exit(1);
}

await Promise.all(
  variants.map((variant) => writeFile(variant.path, `${JSON.stringify(generateJson(variant), undefined, 2)}\n`)),
);
console.log('themes generated');
