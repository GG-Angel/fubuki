import { writeFile } from 'node:fs/promises';
import { getBaseColors } from './colors/base';
import { findContrastFailures } from './contrast';
import { getSemanticColors } from './semantic-colors';
import { getBaseTokenColors } from './token-colors/base';
import { getCssColors } from './token-colors/languages/css';
import { getDiffColors } from './token-colors/languages/diff';
import { getJsonYamlTomlColors } from './token-colors/languages/json-yaml-toml';
import { getMarkUpDownColors } from './token-colors/languages/mark-up-down';
import { getPythonColors } from './token-colors/languages/python';
import { getXmlHtmlColors } from './token-colors/languages/xml-html';

const themeName = 'Fubuki Night';
const themePath = './themes/fubuki-night.json';

const generateJson = () => ({
  $schema: 'vscode://schemas/color-theme',
  name: themeName,
  type: 'dark',
  semanticHighlighting: true,
  colors: getBaseColors(),
  tokenColors: [
    ...getBaseTokenColors(),
    ...getCssColors(),
    ...getDiffColors(),
    ...getJsonYamlTomlColors(),
    ...getMarkUpDownColors(),
    ...getPythonColors(),
    ...getXmlHtmlColors(),
  ],
  semanticTokenColors: getSemanticColors(),
});

const failures = findContrastFailures();
if (failures.length > 0) {
  for (const { foreground, background, ratio, minimum } of failures) {
    console.error(`${foreground} on ${background}: ${ratio.toFixed(2)} (needs ${minimum.toFixed(2)})`);
  }
  process.exit(1);
}

await writeFile(themePath, `${JSON.stringify(generateJson(), undefined, 2)}\n`);
console.log('theme generated');
