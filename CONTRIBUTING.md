## How to contribute

1. Fork and clone this repo.
2. Create a branch for your changes. `git switch -c my-new-feature`
3. Install Node.js, see [.tool-versions](.tool-versions) for the exact version.
4. Install dependencies. `npm install`
5. Open the cloned folder in VS Code.
6. Run `npm run dev` to regenerate the theme on every change.
7. Press F5 to open an Extension Development Host with the files in `code-examples`.
8. Commit using [Conventional Commits](https://www.conventionalcommits.org) (`fix:`, `feat:`), since release-please versions releases and writes the changelog from commit messages.
9. Submit a PR.

### Project layout

- `src/shared.ts`: the palette type and helpers.
- `src/palettes`: the Night and Day palettes.
- `src/colors`: workbench colors.
- `src/token-colors`: syntax colors, with language-specific rules in `languages`.
- `src/semantic-colors.ts`: semantic highlighting colors.
- `src/contrast.ts`: contrast minimums checked on every build.

### Checks

Run these before opening a PR. CI runs the same ones.

- `npm run check`: lint and formatting (Biome). `npm run format` fixes formatting.
- `npm run typecheck`: TypeScript.
- `npm run package`: builds the theme and the `.vsix` file.

### Tips

- `Developer: Inspect Editor Tokens and Scopes` shows the scopes and semantic token types under the cursor.
