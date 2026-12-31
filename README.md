# Fubuki

VS Code themes inspired by Hololive's [Shirakami Fubuki](https://hololive.hololivepro.com/en/talents/shirakami-fubuki/ "omg it's the girl from fortnite") and her alter ego, [Kurokami Fubuki](https://hololive.wiki/wiki/Shirakami_Fubuki#Kurokami).

|                  | Night                                                 | Day                                               |
| ---------------- | ----------------------------------------------------- | ------------------------------------------------- |
| Shirakami Fubuki | ![Shirakami Fubuki Night](images/shirakami-night.png) | ![Shirakami Fubuki Day](images/shirakami-day.png) |
| Kurokami Fubuki  | ![Kurokami Fubuki Night](images/kurokami-night.png)   | ![Kurokami Fubuki Day](images/kurokami-day.png)   |

## Install

```sh
code --install-extension ggangel.fubuki
```

<details>
<summary>Install from a clone</summary>

```sh
git clone https://github.com/GG-Angel/fubuki.git
cd fubuki
npm install
npm run package -- --out fubuki.vsix
code --install-extension fubuki.vsix
```

</details>

## Customize

```jsonc
"workbench.colorCustomizations": {
  "[Shirakami Fubuki Night]": { "editor.background": "#0e1117" }
},
"editor.tokenColorCustomizations": {
  "[Shirakami Fubuki Night]": { "comments": "#7c89a0" }
}
```

## Develop

- `npm run dev` rebuilds the themes on every change.
- Press <kbd>F5</kbd> to preview them on the files in `code-examples`.
- Palettes live in `src/palettes`, one file per theme.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org) so release-please can version them.

## License

[MIT](LICENSE)

<sub>An unofficial fan project, not affiliated with COVER Corporation or Hololive Production.</sub>
