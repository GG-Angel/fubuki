# Fubuki Night

A minimal dark theme for VS Code inspired by Shirakami Fubuki. Snow-white text on a dark slate background, with cyan as the main accent.

## Install

Search for `Fubuki Night` in the Extensions view, or run:

```sh
code --install-extension gg-angel.fubuki-night
```

Then select it with `Preferences: Color Theme`.

## Palette

| Name     | Hex       | Used for                   |
| -------- | --------- | -------------------------- |
| Fubuki   | `#6fd3ec` | keywords, tags, focus      |
| Sky      | `#86aefc` | functions, methods         |
| Sukonbu  | `#a3dbb0` | strings, added lines       |
| Fox      | `#f2bd7f` | numbers, literals          |
| Sakura   | `#f4a9c4` | types, classes, `this`     |
| Aurora   | `#b7a3f3` | regex, escapes, decorators |
| Kurokami | `#f2838f` | errors, deleted lines      |
| Ice      | `#acc8e4` | properties, operators      |

All syntax colors have at least 7:1 contrast against the editor background. The build fails if a change drops any color below its minimum.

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
