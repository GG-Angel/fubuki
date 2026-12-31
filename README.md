# Fubuki

Minimal themes for VS Code inspired by Shirakami Fubuki and her alter ego Kurokami Fubuki, each in dark and light:

- **Shirakami Night** and **Shirakami Day**: snow and slate, with cyan as the main accent.
- **Kurokami Night** and **Kurokami Day**: ink and paper, with crimson as the main accent.

## Install

Search for `Fubuki` in the Extensions view, or run:

```sh
code --install-extension gg-angel.fubuki
```

To install from a clone instead, with Node.js (version in `.tool-versions`):

```sh
git clone https://github.com/GG-Angel/fubuki.git
cd fubuki
npm install
npm run package -- --out fubuki.vsix
code --install-extension fubuki.vsix
```

Rerun the last two commands after pulling changes to update it.

Then pick one of the four themes with `Preferences: Color Theme`.

## Screenshots

### Shirakami Night

![Shirakami Night](images/shirakami-night.png)

### Shirakami Day

![Shirakami Day](images/shirakami-day.png)

### Kurokami Night

![Kurokami Night](images/kurokami-night.png)

### Kurokami Day

![Kurokami Day](images/kurokami-day.png)

In the Night themes, syntax colors have at least 7:1 contrast against the editor background; in the Day themes, at least 4.5:1. The build fails if a change drops any color below its minimum.

## Customization

Colors can be overridden in your settings:

```jsonc
"workbench.colorCustomizations": {
  "[Shirakami Night]": {
    "editor.background": "#0e1117"
  }
},
"editor.tokenColorCustomizations": {
  "[Shirakami Night]": {
    "comments": "#7c89a0"
  }
}
```

## Development

Run `npm install`, then `npm run dev` to rebuild the themes on every change, and press F5 to preview them on the files in `code-examples`. Palettes live in `src/palettes`, one file per theme. Commits use [Conventional Commits](https://www.conventionalcommits.org), which release-please turns into versions and the changelog.

## License

[MIT](LICENSE)

This is an unofficial fan project and is not affiliated with COVER Corporation or hololive production.
