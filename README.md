# Catppuccin for Orca

[Catppuccin](https://catppuccin.com/) app, editor and terminal themes for
[Orca](https://github.com/stablyai/orca), in all four flavors: Latte, Frappé, Macchiato and Mocha.
This is an unofficial port, built from Catppuccin palette v1.8.0 and the colors of the official
VS Code port, [catppuccin/vscode](https://github.com/catppuccin/vscode/tree/befc9e6fc41980f4241408f7049755d47c06ff45).

Orca's official [Catppuccin plugin](https://github.com/stablyai/orca-plugins/tree/main/plugins/catppuccin-theme)
has Mocha and Latte app themes, and Orca has built-in Mocha and Latte terminal themes. This plugin
adds Frappé and Macchiato, with terminal themes for them, and also colors diffs, git status, tabs
and links.

![Catppuccin for Orca](images/cover-1.1.0.png)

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
Diff, git status, tab, split divider, link, badge and selected-row colors are the workbench colors
that [catppuccin/vscode](https://github.com/catppuccin/vscode) `befc9e6` generates with its default
options, vendored in `scripts/catppuccin-vscode.json`. `scripts/build.mjs` names the workbench color
next to each token.

Orca drops a color under its contrast floor: app text under 4.5:1 on its surface, git status
colors under 3:1 on the sidebar, syntax colors under 3:1 on the editor background, and diff tints
under 4.5:1 with the text drawn on them. These colors are changed in OKLCH lightness only, keeping
chroma and hue. `scripts/deviations.json` lists them, and `scripts/verify.mjs` checks each one:

| Flavor | Orca token or syntax rule | Upstream color | Upstream | Shipped |
| --- | --- | --- | --- | --- |
| Latte | `--host-badge-foreground` | `badge.foreground` | `#4c4f69` | `#494c66` |
| Latte | `--tab-active-foreground` | `tab.activeForeground` | `#8839ef` | `#8637ed` |
| Latte | `--tab-inactive-foreground` | `tab.inactiveForeground` | `#9ca0b0` | `#646877` |
| Latte | `--text-link` | `textLink.foreground` | `#1e66f5` | `#1a62f1` |
| Latte | `--diff-added` | `editorGutter.addedBackground` | `#40a02b` | `#198000` |
| Latte | `--git-decoration-added` | `gitDecoration.addedResourceForeground` | `#40a02b` | `#379720` |
| Latte | `--git-decoration-renamed` | `gitDecoration.untrackedResourceForeground` | `#40a02b` | `#379720` |
| Latte | `--git-decoration-untracked` | `gitDecoration.untrackedResourceForeground` | `#40a02b` | `#379720` |
| Latte | `--git-decoration-copied` | `gitDecoration.untrackedResourceForeground` | `#40a02b` | `#379720` |
| Latte | `--git-decoration-ignored` | `gitDecoration.ignoredResourceForeground` | `#9ca0b0` | `#808494` |
| Latte | Constants | `peach` | `#fe640b` | `#f05700` |
| Latte | Numbers | `peach` | `#fe640b` | `#f05700` |
| Latte | Operators | `sky` | `#04a5e5` | `#0092d1` |
| Latte | Strings | `green` | `#40a02b` | `#3d9d28` |
| Latte | Escapes and regular expressions | `pink` | `#ea76cb` | `#d260b5` |
| Latte | Macros | `rosewater` | `#dc8a78` | `#c47463` |
| Latte | Types | `yellow` | `#df8e1d` | `#c77700` |
| Latte | Attributes | `yellow` | `#df8e1d` | `#c77700` |
| Latte | Decorators | `yellow` | `#df8e1d` | `#c77700` |
| Latte | Inserted | `green` | `#40a02b` | `#3d9d28` |
| Frappé | `--tab-inactive-foreground` | `tab.inactiveForeground` | `#737994` | `#8d93af` |
| Frappé | `--diff-removed` | `editorGutter.deletedBackground` | `#e78284` | `#fe9798` |
| Macchiato | `--tab-inactive-foreground` | `tab.inactiveForeground` | `#6e738d` | `#8287a2` |
| Mocha | `--tab-inactive-foreground` | `tab.inactiveForeground` | `#6c7086` | `#7d8197` |

Orca writes the chat's diff text as the text color mixed 30% into the diff hue, so Latte's green
and Frappé's red diff hues change in lightness until that text reads on upstream's line tints.

Other differences:

- Latte uses Subtext 1 instead of Subtext 0 for muted text, because Subtext 0 on Base is under
  Orca's 4.5:1 floor for text.
- Latte keeps Orca's own color for modified files. Latte's yellow leaves the sRGB gamut, and so
  changes hue, before it reaches 3:1 on Mantle.
- catppuccin/vscode sets no color for renamed or copied files. They take the untracked color,
  green, as VS Code paints renamed files like untracked ones.

Terminal ANSI colors use the upstream palette unchanged in every flavor.
`scripts/derived-tokens.json` lists each Orca token this plugin leaves to Orca, and why.

## Build and verify

The theme files in `themes` and `terminal` are generated.
Do not edit them by hand. Change `scripts/build.mjs` and rebuild instead.

```sh
node scripts/build.mjs           # regenerate the theme files from the vendored upstream colors
node scripts/build.mjs --check   # exit 1 if a committed file is out of date
```

The build fails when an app token pair is under Orca's contrast floor. It writes every color it
changed in OKLCH lightness to `scripts/deviations.json`.

`scripts/catppuccin-vscode.json` is copied from catppuccin/vscode's generated themes. To move to
a newer upstream commit, follow the steps in `scripts/vendor-vscode.mjs`, then rebuild.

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
the painted app tokens and editor colors, and saves an editor and a terminal screenshot per
flavor. `scripts/cover.mjs` then composes the cover from those screenshots
(`ORCA_DIR=/path/to/orca node scripts/cover.mjs . <shots dir> images/cover-<version>.png`).
Copy the spec into the Orca checkout's `tests/e2e/` and run from there:

```sh
ORCA_THEME_PLUGIN_DIR=/path/to/orca-catppuccin ORCA_THEME_SHOTS_DIR=/tmp/catppuccin-shots \
  npx playwright test tests/e2e/theme.spec.ts --config tests/playwright.config.ts --project=electron-headless
```

## Release

Orca's plugin directory lists the newest `vX.Y.Z` tag. To release a change:

1. Bump `version` in `orca-plugin.json` and commit.
2. Run the Orca validator on this folder. It prints the release entry for that commit.
3. Paste that entry first in `releases` in `orca-catalog.json`. Keep the older entries, so Orca
   versions below a new `engines.orca` still install a release.
4. Run the validator again. It must print `ok` for both files.
5. Commit, then push the tag: `git tag vX.Y.Z && git push origin main vX.Y.Z`.

Each catalog release pins the SHA-256 of its cover. Save a new cover under a new name, and keep
the old file, so the older releases stay valid.

`orca-catalog.json` is what **From a Git URL…** reads.

## License

MIT. See [LICENSE](LICENSE), which also includes the Catppuccin palette's MIT notice.
