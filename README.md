<p align="center">
  <img src="assets/cover.png" alt="Classic Tabs: the horizontal server tab bar is back" width="100%">
</p>

<h1 align="center">Classic Tabs</h1>

<p align="center">
  Bring back the classic horizontal server tab bar in <b>Pterodactyl Panel v2</b>.
  <br><br>
  <a href="https://github.com/DasEric/Classic-Tabs/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/DasEric/Classic-Tabs?include_prereleases&sort=semver"></a>
  <a href="https://github.com/DasEric/Classic-Tabs/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/DasEric/Classic-Tabs/total"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue"></a>
</p>

---

Pterodactyl v2 collapses the server navigation into a dropdown menu (for example "Console ▾") once the tabs no longer fit on one line. This happens quickly with longer, translated labels or with extensions that add their own tabs. Tabs from extensions also get hidden behind a "More" menu.

**Classic Tabs** turns the navigation back into one clean horizontal tab bar.

## Features

- All tabs visible in one row: no collapsed dropdown, no "More" menu
- Scrolls sideways when there isn't enough room, on desktop and mobile
- The active tab automatically scrolls into view
- Extension tabs (mods, plugins, admin link …) stay in the bar
- Matches your active panel theme (uses the panel's own colors)
- Lightweight: pure CSS plus a tiny script, no build step, no Node.js
- Leaves the optional sidebar navigation mode untouched

## Compatibility

| Panel | Status |
| --- | --- |
| v2.0.0-beta.2 | ✅ |
| v2.0.0-beta.3 | ✅ |

Uses the built-in v2 extension system. No core files are modified.

## Installation

### Admin area (recommended)

1. Download `classic-tabs-<version>.zip` from the [latest release](https://github.com/DasEric/Classic-Tabs/releases/latest).
2. In your panel, open the **admin area**, then go to **Extensions** and click **Install**.
3. Select the ZIP file and tick **Enable after install**. Then click **Install**.
4. Reload the panel with a hard refresh (Ctrl + F5).

### Command line

Upload the ZIP to your panel server, then run this in the panel directory (e.g. `/var/www/pterodactyl`):

```bash
php artisan p:extension:install /path/to/classic-tabs-<version>.zip --enable
```

**Updating:** install the new ZIP the same way. In the admin area, confirm the replacement. On the command line, add `--replace`.

**Uninstalling:**

```bash
php artisan p:extension:disable classic-tabs
php artisan p:extension:remove classic-tabs
```

## How it works

The panel's `SubNavigation` component measures the width of the tab row:

- If the core tabs fit but extension tabs don't, the extension tabs move into a "More" menu.
- If even the core tabs don't fit, the whole bar collapses into a dropdown.

Classic Tabs makes the row exactly as wide as its tabs. The panel's measurement therefore always finds enough room: nothing collapses and nothing moves into the menu. The bar scrolls sideways instead.

| File | Purpose |
| --- | --- |
| `extension.json` | Extension manifest (id `classic-tabs`) |
| `dist/classic-tabs.css` | The styling change |
| `dist/client.js` | Loads the stylesheet and keeps the active tab scrolled into view |

> Pterodactyl v2 is still in beta. If a future panel update changes the navigation, the panel simply falls back to its default dropdown and nothing breaks.

## Releasing (maintainers)

Releases are automated. Bump `version` in `extension.json` and push to `main`. The [release workflow](.github/workflows/release.yml) then does three things:

1. Reads the version from `extension.json`.
2. Builds `classic-tabs-<version>.zip` with `extension.json`, `dist/`, `README.md` and `LICENSE`.
3. Creates the GitHub release `v<version>` with the ZIP attached.

Versions with a suffix such as `1.1.0-beta.1` are published as pre-releases. If the release for a version already exists, the workflow skips it.

## License

[MIT](LICENSE) © 2026 DasEric
