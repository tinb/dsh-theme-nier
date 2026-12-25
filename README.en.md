# NieR:Automata theme for DeepSeek Harness

[简体中文](README.md) · **English** · [Install](#install) · [Changelog](CHANGELOG.md)

[![CI](https://github.com/tinb/dsh-theme-nier/actions/workflows/release.yml/badge.svg?branch=main)](https://github.com/tinb/dsh-theme-nier/actions/workflows/release.yml)
[![npm](https://img.shields.io/npm/v/dsh-theme-nier)](https://www.npmjs.com/package/dsh-theme-nier)
[![GitHub Release](https://img.shields.io/github/v/release/tinb/dsh-theme-nier)](https://github.com/tinb/dsh-theme-nier/releases/latest)
[![MIT License](https://img.shields.io/badge/license-MIT-57544a)](LICENSE)

Bring the visual style of NieR:Automata to DeepSeek Harness.

![Startup, spinning flower, ASCII rain, cube animations and dark mode](docs/demo.gif)

| Light | Dark |
| :---: | :---: |
| [![Light theme with a rotating ASCII flower](docs/screenshot-light.png)](docs/screenshot-light.png) | [![Dark theme with a rotating ASCII flower](docs/screenshot-dark.png)](docs/screenshot-dark.png) |

## Customize the decoration

A five-petaled white ASCII flower appears in the upper-right corner by default.

Open **Settings → NieR** to switch between **Spinning flower** and **ASCII rain**.

Under **Settings → NieR → Position**, choose a corner or select **Custom**. The sliders run from left to right and top to bottom (0–100%). The flower and ASCII art share the saved position. Rain still spans the full height.

1. Select **Add images** and choose one or more PNG, JPEG or WebP files, up to 5 MB each. High contrast or a transparent background usually gives the clearest result.
2. The theme converts each image locally into a 60-column, 30-row character grid and enables ASCII rain. Adding more images extends the list. Duplicate grids are skipped.
3. Use **Previous** and **Next** to preview the list. **Remove image** deletes the current design. Switching to the flower keeps the list. Removing the last image restores the flower.

With one image, the rain forms the same design each time. With several, each round skips the current image and gives more weight to designs that have waited longer.

| Setting | Default | Effect |
| --- | --- | --- |
| ASCII refresh interval | 60 seconds | How long the finished image stays visible before the next round of rain |
| Time per flower rotation | 60 seconds | A longer duration slows the rotation |

Both fields accept whole seconds from 1 to 86400. Press Enter or leave the field to save.

## Activity indicator

Context compaction uses the native DSH indicator.

![Cube animations from left to right — thinking, searching, working and connecting](docs/activity-preview.en.gif)

## Details

- **Navigation.** A diamond follows the selected conversation. Double bars echo a musical repeat sign. Square controls and fine lines frame buttons, menus and the avatar.
- **Buttons.** In NieR settings, hover over a button or focus it with Tab to see the two-tone background slide and lines appear above and below. An orange bar marks the active mode.
- **Motion.** The startup screen uses the theme palette and a spiral loading ring. The system reduced-motion preference switches the flower, ASCII art and activity indicator to still images.

## Install

The theme targets the DSH web interface, including Desktop. Development and manual checks used DSH Desktop `0.3.0-rc.2` on Windows. The declared DSH range is `^0.3.0-rc.2`. Disable competing themes and status indicator plugins to avoid overlapping styles.

The commands below use the `desktop` profile. For Web, replace `desktop` with `web`. If you use a custom profile, enter its name instead.

### Install from npm (recommended)

Run this command to install the latest version of [dsh-theme-nier](https://www.npmjs.com/package/dsh-theme-nier) from npm.

```sh
dsh plugin --profile desktop add dsh-theme-nier
```

### Install from a pinned commit

To use a specific snapshot, paste the GitHub source below into **Plugins → Add plugin** or run the terminal command that follows.

```text
github:tinb/dsh-theme-nier#61af7ae5d6bdd538ea8c78bc06602a61d73dbfb8
```

```sh
dsh plugin --profile desktop add github:tinb/dsh-theme-nier#61af7ae5d6bdd538ea8c78bc06602a61d73dbfb8
```

### Enable the theme

Restart DSH Desktop or the web service and confirm the theme is enabled in Plugins. Switch palettes under **Settings → General → Appearance**.

### Uninstall

```sh
dsh plugin --profile desktop remove dsh-theme-nier
```

Restart DSH to clear the startup styles.

## Compatibility and privacy

The theme uses the DSH theme API for colors. The grid, ASCII art and activity indicator also depend on the host interface structure. DSH updates may affect these decorations. When [reporting an issue](https://github.com/tinb/dsh-theme-nier/issues), include the DSH version, operating system, steps to reproduce and a redacted screenshot.

The theme reads interface state markers and renders locally. It makes no network requests of its own and uploads neither images nor conversations. Only the converted character grids and preferences are saved in local storage. The original files are not stored. Check the decoration area before sharing screenshots, as details may still be recognizable.

## Development

Use Node.js 24, npm and `tar`. Run `npm test` for the tests or `npm run check` for syntax checks, tests and a verified archive in `release/<version>/`. No dependency installation or client build is required.

## AI collaborators

| Model | Main contribution |
| --- | --- |
| DeepSeek V4.1 Flash | Initial implementation |
| Gemini 4 Neon | Bug fixes |
| GPT 6.3 Astra | Code review |

## License and credits

Original code is licensed under [MIT](LICENSE). This unofficial fan project is independent of Square Enix, PlatinumGames and DeepSeek. See [third-party notices](THIRD_PARTY_NOTICES.md) for the scope of the license, preview assets and user images.

---

If you love NieR’s menus and this theme has found a home in your daily DSH setup, consider giving [the project](https://github.com/tinb/dsh-theme-nier) a ⭐ **Star**.

Meeting people on GitHub who enjoy the same little details keeps me refining this theme. Thank you!
