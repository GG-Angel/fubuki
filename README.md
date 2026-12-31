# Fubuki Night

Two minimal themes for VS Code inspired by Shirakami Fubuki, with cyan as the main accent. Fubuki Night is the dark theme: snow-white text on a dark slate background. Fubuki Day is the light theme: dark slate text on a snow-white background.

## Install

Search for `Fubuki Night` in the Extensions view, or run:

```sh
code --install-extension gg-angel.fubuki-night
```

Then select Fubuki Night or Fubuki Day with `Preferences: Color Theme`.

## Palette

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

Night's syntax colors have at least 7:1 contrast against the editor background and Day's at least 4.5:1, and the build fails if a change drops any color below its minimum.

## Customization

Colors can be overridden in your settings:

```jsonc
"workbench.colorCustomizations": {
  "[Fubuki Night]": {
    "editor.background": "#0e1117"
  }
},
"editor.tokenColorCustomizations": {
  "[Fubuki Night]": {
    "comments": "#7c89a0"
  }
}
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)

This is an unofficial fan project and is not affiliated with COVER Corporation or hololive production.
