# NieR:Automata theme for DeepSeek Harness

[简体中文](README.md) · **English** · [Install](#install) · [Changelog](CHANGELOG.md)

Bring the menu style of NieR:Automata to DeepSeek Harness. Warm beige and olive-black palettes share a fine grid, a diamond selection pointer and two-tone buttons.

![Startup, spinning flower, ASCII rain, cube animations and dark mode](docs/demo.gif)

| Light | Dark |
| :---: | :---: |
| [![Light theme with a rotating ASCII flower](docs/screenshot-light.png)](docs/screenshot-light.png) | [![Dark theme with a rotating ASCII flower](docs/screenshot-dark.png)](docs/screenshot-dark.png) |

<details>
<summary>Open the offline demo and keyboard controls</summary>

Download [demo.html](docs/demo.html) from the repository and open it offline. The loop shows the startup ring, rotating flower, sidebar selection, button sweep, ASCII rain, all four activity states and the switch to dark mode. The page uses placeholders and a procedurally drawn planet. It reads no DSH data. The planet is a demo sample only.

Press **F** for fullscreen, **Enter** to play once, **Space** to pause or resume, and **R** to restart the loop. The arrow keys step by 0.1 seconds. The flower runs at 15× speed and the indicator is enlarged for recording.

</details>

## Customize the upper-right corner

<p align="center">
  <img src="docs/ascii-flower-mirror.gif" width="210" alt="Five ASCII petals pass in front of one another as the flower turns around its tilted stem">
</p>

The upper-right corner shows a five-petaled ASCII flower by default. It leans 30° to the left and turns once per minute. The preview runs at **15× speed**.

Open **Settings → NieR** to switch between **Spinning flower** and **ASCII rain**.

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

Eight cubes move smoothly between four formations. The first three also rotate once every 12 seconds.

| State | Motion |
| --- | --- |
| Thinking | One layer of the 2 × 2 × 2 cube turns quickly, then eases to a stop. |
| Searching | An orange dot can travel between any two cubes, lighting each one from within. Its thin trail fades over one second and changes from black to pale in dark mode. |
| Working | The whole cube accelerates through quarter turns around X, Y and Z in sequence, pausing briefly after each turn. |
| Connecting | The cubes form a row. The two ends take turns striking it. |

Context compaction uses the native DSH indicator.

![Cube animations for thinking, searching, working and connecting](docs/activity-preview.gif)

## Details

- **Navigation.** A diamond follows the selected conversation. Double bars echo a musical repeat sign. Square controls and fine lines frame buttons, menus and the avatar.
- **Buttons.** In NieR settings, hover over a button or focus it with Tab to see the two-tone background slide and lines appear above and below. An orange bar marks the active mode.
- **Motion.** The startup screen uses the theme palette and a spiral loading ring. The system reduced-motion preference switches the flower, ASCII art and activity indicator to still images.

## Install

The theme targets the DSH web interface, including Desktop. Development and manual checks used DSH Desktop `0.3.0-rc.2` on Windows. The declared DSH range is `^0.3.0-rc.2`. Disable competing themes and status indicator plugins to avoid overlapping styles.

### Install from a pinned commit

Open **Plugins → Add plugin** and paste the GitHub source below. You can also run the Desktop command in a terminal. Replace `desktop` with `web` or your custom profile name as needed.

```text
github:tinb/dsh-theme-nier#12276cc73bbb37922f5e8f26c80306d052fda395
```

```sh
dsh plugin --profile desktop add github:tinb/dsh-theme-nier#12276cc73bbb37922f5e8f26c80306d052fda395
```

Restart DSH Desktop or the web service and confirm the theme is enabled in Plugins. Switch palettes under **Settings → General → Appearance**.

### Uninstall

```sh
dsh plugin --profile desktop remove dsh-theme-nier
```

Restart DSH to clear the startup styles.

## Compatibility and privacy

The theme uses the DSH theme API for colors. The grid, ASCII art and activity indicator also depend on the host interface structure. DSH updates may affect these decorations. When [reporting an issue](https://github.com/tinb/dsh-theme-nier/issues), include the DSH version, operating system, steps to reproduce and a redacted screenshot.

The theme reads interface state markers and renders locally. It makes no network requests of its own and uploads neither images nor conversations. Only the converted character grids and preferences are saved in local storage. The original files are not stored. Check the upper-right corner before sharing screenshots, as details may still be recognizable.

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
