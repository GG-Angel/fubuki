# Fubuki

Minimal themes for VS Code inspired by Shirakami Fubuki and her alter ego Kurokami Fubuki, each in dark and light:

- **Shirakami Night** and **Shirakami Day**: snow and slate, with cyan as the main accent.
- **Kurokami Night** and **Kurokami Day**: ink and paper, with crimson as the main accent.

## Install

Search for `Fubuki` in the Extensions view, or run:

```sh
code --install-extension gg-angel.fubuki
```

Then pick one of the four themes with `Preferences: Color Theme`.

## Palettes

### Shirakami

| Name     | Night     | Day       | Used for                   |
| -------- | --------- | --------- | -------------------------- |
| Fubuki   | `#6fd3ec` | `#03798f` | keywords, tags, focus      |
| Sky      | `#86aefc` | `#3267db` | functions, methods         |
| Sukonbu  | `#a3dbb0` | `#1c7e42` | strings, added lines       |
| Fox      | `#f2bd7f` | `#a35a0b` | numbers, literals          |
| Sakura   | `#ecabd5` | `#a3528b` | regex, escapes, decorators |
| Aurora   | `#b7a3f3` | `#7d57cd` | types, classes, `this`     |
| Kurokami | `#e49597` | `#b8494f` | errors, deleted lines      |
| Ice      | `#acc8e4` | `#497198` | properties, operators      |

### Kurokami

| Name     | Night     | Day       | Used for                      |
| -------- | --------- | --------- | ----------------------------- |
| Crimson  | `#fa7b7f` | `#b32035` | keywords, tags, focus, errors |
| Gold     | `#ebc573` | `#8e6503` | functions, methods            |
| Sukonbu  | `#aed09c` | `#3b7a2c` | strings, added lines          |
| Wisteria | `#c2a7f4` | `#7d4dbe` | numbers, literals             |
| Ember    | `#f5ab77` | `#ae520a` | types, classes, `this`        |
| Jade     | `#73d1ca` | `#007777` | regex, escapes, decorators    |
| Steel    | `#afbfd5` | `#586d89` | properties, operators         |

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

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)

This is an unofficial fan project and is not affiliated with COVER Corporation or hololive production.
