# Catppuccin for Orca

[Catppuccin](https://catppuccin.com/) app, editor and terminal themes for
[Orca](https://github.com/stablyai/orca), in all four flavors: Latte, Frappé, Macchiato and Mocha.
This is an unofficial port, built from Catppuccin palette v1.8.0.

![Orca in the four Catppuccin flavors](images/cover.png)

## Flavors

Each flavor themes the app, the editor's syntax colors and the terminal's 16 ANSI colors.
Mauve is the accent everywhere. Latte is a light theme. Frappé, Macchiato and Mocha are dark themes.

### Mocha

| Editor | Terminal |
| --- | --- |
| ![Catppuccin Mocha editor](docs/screenshots/mocha-editor.png) | ![Catppuccin Mocha terminal](docs/screenshots/mocha-terminal.png) |

### Macchiato

| Editor | Terminal |
| --- | --- |
| ![Catppuccin Macchiato editor](docs/screenshots/macchiato-editor.png) | ![Catppuccin Macchiato terminal](docs/screenshots/macchiato-terminal.png) |

### Frappé

| Editor | Terminal |
| --- | --- |
| ![Catppuccin Frappé editor](docs/screenshots/frappe-editor.png) | ![Catppuccin Frappé terminal](docs/screenshots/frappe-terminal.png) |

### Latte

| Editor | Terminal |
| --- | --- |
| ![Catppuccin Latte editor](docs/screenshots/latte-editor.png) | ![Catppuccin Latte terminal](docs/screenshots/latte-terminal.png) |

## Install

Find **Catppuccin for Orca** in Orca's plugin directory and install it. To install it from this
repository instead:

1. In Orca, open Settings → Plugins.
2. Open **Add plugin** → **From a Git URL…**.
3. Enter `https://github.com/vale-c/orca-catppuccin.git` with ref `main`, and install
   **Catppuccin for Orca**.
4. In Settings → Appearance, pick a Catppuccin flavor as the dark theme and another as the light
   theme. Pick the matching Catppuccin terminal themes in the terminal settings.

To try a local copy instead, use **Add plugin** → **From a folder…** and select the
root folder of this repository. Orca reloads the themes when the files change.

## Differences from upstream

The app mapping and syntax scopes are maintained here and follow the
[Catppuccin style guide](https://github.com/catppuccin/catppuccin/blob/main/docs/style-guide.md).

Orca drops a syntax color under 3:1 contrast with the editor background, so these Latte syntax
colors are darkened in OKLCH lightness only, keeping chroma and hue:

| Color | Upstream | Shipped |
| --- | --- | --- |
| Rosewater | `#dc8a78` | `#c47463` |
| Pink | `#ea76cb` | `#d260b5` |
| Peach | `#fe640b` | `#f05700` |
| Yellow | `#df8e1d` | `#c77700` |
| Green | `#40a02b` | `#3d9d28` |
| Sky | `#04a5e5` | `#0092d1` |

Latte also uses Subtext 1 instead of Subtext 0 for muted text, because Subtext 0 on Base is under
Orca's 4.5:1 floor for text. Frappé, Macchiato and Mocha use the upstream palette unchanged.
Terminal ANSI colors use the upstream palette unchanged in every flavor.

## Build and verify

The theme files in `themes` and `terminal` are generated.
Do not edit them by hand. Change `scripts/build.mjs` and rebuild instead.

```sh
node scripts/build.mjs           # regenerate the theme files from scripts/catppuccin-palette.json
node scripts/build.mjs --check   # exit 1 if a committed file is out of date
```

The build fails when an app token pair is under Orca's contrast floor. It writes every color it
changed in OKLCH lightness to `scripts/deviations.json`.

To check the themes with Orca's own code, point `ORCA_DIR` at an Orca checkout after
`pnpm install` and `pnpm run build:packages`:

```sh
ORCA_DIR=/path/to/orca node scripts/verify.mjs
ORCA_DIR=/path/to/orca node scripts/coverage.mjs
cd /path/to/orca && pnpm validate:plugin /path/to/orca-catppuccin
```

- `verify.mjs` fails when Orca would drop a theme token or a syntax color, or reject a theme
  file. It prints `scripts/deviations.json` as a table and fails when a row changes more than
  lightness.
- `coverage.mjs` fails when a public Orca theme token is neither set by every flavor nor listed
  in `scripts/derived-tokens.json` with the reason Orca's own value is right.

`scripts/theme.spec.ts` drives a real Orca build. It loads the plugin, selects each flavor, checks
the painted app tokens and editor colors, and saves the cover and an editor and a terminal
screenshot per flavor. Copy it into the Orca checkout's `tests/e2e/` and run from there:

```sh
ORCA_THEME_PLUGIN_DIR=/path/to/orca-catppuccin ORCA_THEME_SHOTS_DIR=/tmp/catppuccin-shots \
  npx playwright test tests/e2e/theme.spec.ts --config tests/playwright.config.ts --project=electron-headless
```

## Release

Orca's plugin directory lists the newest `vX.Y.Z` tag. To release a change:

1. Bump `version` in `orca-plugin.json` and commit.
2. Run the Orca validator on this folder. It prints the release entry for that commit.
3. Paste that entry first in `releases` in `orca-catalog.json`, and commit.
4. Run the validator again. It must print `ok` for both files.
5. Commit, then push the tag: `git tag v1.0.1 && git push origin main v1.0.1`.

`orca-catalog.json` is what **From a Git URL…** reads.

## License

MIT. See [LICENSE](LICENSE), which also includes the Catppuccin palette's MIT notice.
