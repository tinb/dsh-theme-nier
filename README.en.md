# NieR:Automata theme for DeepSeek Harness

[简体中文](README.md) · **English** · [Downloads](https://github.com/tinb/dsh-theme-nier/releases) · [Changelog](CHANGELOG.md)

A simple theme that brings elements of the NieR:Automata menus to DeepSeek Harness.

| Light | Dark |
| :---: | :---: |
| [![Warm beige interface with a Lunar Tear in the top right](docs/screenshot-light.png)](docs/screenshot-light.png) | [![Dark olive interface with a Lunar Tear in the top right](docs/screenshot-dark.png)](docs/screenshot-dark.png) |

## Animated preview

![The startup ring spins, ASCII rain forms the YoRHa emblem, and a diamond moves down the sidebar. A highlight sweeps across a button and 27 dots orbit as the interface switches to dark mode.](docs/demo.gif)

This demo uses placeholders for text and enlarges the 27-dot activity indicator so you can see how the dots move.

## Details

- **ASCII rain.** Falling characters form the YoRHa emblem, Lunar Tear, Pod 042, Mama, Watcher Crest or Emil. A new design starts about two minutes after the previous one settles.
- **Activity indicator.** A 27-dot animation changes as DSH connects, thinks, searches, works or compacts context. The original status text stays visible.
- **Navigation.** A diamond follows the selected conversation. Double bars echo a musical repeat sign. Square controls and fine lines frame buttons, menus and the avatar.
- **Motion.** The startup screen uses the theme palette and a spiral loading ring. The system reduced-motion preference switches the ASCII art and activity indicator to still images.

## Install

The theme targets the DSH web interface, including Desktop. Development and manual checks used DSH Desktop `0.3.0-rc.2` on Windows. The declared DSH range is `^0.3.0-rc.2`. Disable competing themes and status indicator plugins to avoid overlapping styles.

### From GitHub

Open Plugins → Add plugin and enter `github:tinb/dsh-theme-nier`, or run the command below. The examples use the `desktop` profile. Substitute `web` or your custom profile name as needed.

```sh
dsh plugin --profile desktop add github:tinb/dsh-theme-nier
```

This installs from the default branch. For a specific version, use the pinned command in its [release notes](https://github.com/tinb/dsh-theme-nier/releases). DSH Git updates require a full 40-character commit hash.

### From a release archive

Download the `.tgz` and matching `.sha256` from the same release. Open a terminal in the download directory. You can install the archive directly without extracting it. This example uses version 1.1.7.

```sh
dsh plugin --profile desktop add ./dsh-theme-nier-1.1.7.tgz
```

Restart DSH Desktop or the web service and confirm the theme is enabled in Plugins. Switch palettes under **Settings → General → Appearance**.

### Uninstall

```sh
dsh plugin --profile desktop remove dsh-theme-nier
```

Restart DSH to clear the startup styles.

## Compatibility and privacy

The theme uses the DSH theme API for colors. The grid, ASCII art and activity indicator also depend on the host interface structure. DSH updates may affect these decorations. When [reporting an issue](https://github.com/tinb/dsh-theme-nier/issues), include the DSH version, operating system, steps to reproduce and a redacted screenshot.

The theme reads interface state markers and renders locally. It makes no network requests of its own and does not upload conversations.

## Development

Use Node.js 24, npm and `tar`. Run `npm test` for the tests or `npm run check` for syntax checks, tests and a verified archive in `release/<version>/`. No dependency installation or client build is required.

## AI collaborators

| Model | Main contribution |
| --- | --- |
| DeepSeek V4.1 Flash | Initial implementation |
| Gemini 4 Neon | Bug fixes |
| GPT 6.3 Astra | Code review |

## License and credits

Original code is licensed under [MIT](LICENSE). This unofficial fan project is independent of Square Enix, PlatinumGames, DeepSeek and xAI. Grok inspired the orbital animation. The six ASCII designs and screenshots are excluded from the MIT grant. See [visual references and rights](THIRD_PARTY_NOTICES.md).

---

If you love NieR’s menus and this theme has found a home in your daily DSH setup, consider giving [the project](https://github.com/tinb/dsh-theme-nier) a ⭐ **Star**.

Meeting people on GitHub who enjoy the same little details keeps me refining this theme. Thank you!
