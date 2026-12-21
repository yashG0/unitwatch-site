<div align="center">
  <img src="assets/logo.svg" alt="UnitWatch Logo" width="84" height="84" />
  <h1>UnitWatch Website</h1>
  <p><strong>Official product landing page and CLI documentation for <a href="https://github.com/yashG0/unitwatch">UnitWatch</a>.</strong></p>

  <p>
    <a href="https://github.com/yashG0/unitwatch/releases"><img src="https://img.shields.io/badge/UnitWatch-v1.2.1-1c9c8f" alt="UnitWatch v1.2.1" /></a>
    <img src="https://img.shields.io/badge/Stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-2ec27e" alt="HTML CSS JS" />
    <img src="https://img.shields.io/badge/Build-Zero%20Dependencies-4A86CF" alt="Zero Dependencies" />
    <a href="https://github.com/yashG0/unitwatch/blob/main/COPYING"><img src="https://img.shields.io/badge/License-GPL--3.0--or--later-blue.svg" alt="GPL-3.0-or-later" /></a>
  </p>
</div>

A fast, responsive, zero-dependency static site styled after **GNOME / Libadwaita** dark mode and the **UnitWatch** teal palette. It showcases the desktop app, documents the standalone `unitwatch-cli` binary, and provides install commands for **Flatpak**, **CLI-only (servers)**, **AppImage**, and **source builds**.

---

## Highlights

- **GNOME / Libadwaita Aesthetic** — Dark surfaces, subtle hairlines, UnitWatch teal accents (`#4fd2c2` → `#1c9c8f`), and semantic systemd status indicators.
- **Interactive App Showcase** — Switch between real screenshots (*Inspector & Logs*, *Search & Filter*, *Unit Browser*, *About Dialog*) with a keyboard- and touch-friendly fullscreen lightbox (`Esc`, `←`, `→`).
- **CLI Documentation & Reference** — Tabbed `list`, `inspect`, `logs`, and `start / stop / restart` examples with real terminal output, flags table, exit codes, and one-click copy buttons.
- **Multi-Target Installation Hub** — Ready-to-copy install snippets for Flatpak bundle, standalone zero-GUI `unitwatch-cli` (~886 KB), AppImage, Meson source builds, and local Flatpak builds.
- **Mobile-First Responsive** — Collapsible navigation, horizontally scrollable tabs, stacked mobile CTAs, and zero horizontal overflow on narrow screens.

---

## Project Structure

```text
unitwatch-site/
├── index.html          # Semantic landing page & CLI documentation
├── style.css           # GNOME / Libadwaita dark theme & responsive styles
├── script.js           # Screenshot switcher, lightbox, tabs & copy controls
└── assets/
    ├── logo.svg
    ├── screen-inspector.png
    ├── screen-search.png
    ├── screen-empty.png
    └── screen-about.png
```

---

## Preview Locally

No Node.js, bundler, or build step required:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

---

## Deploy

Deploy directly with **no build command** and publish directory `.`:

- **GitHub Pages** — *Settings → Pages → Deploy from a branch (`main` / `/ (root)`)*
- **Cloudflare Pages / Netlify** — Connect this repository and leave the build command empty

---

## Related

- **Main repository:** [github.com/yashG0/unitwatch](https://github.com/yashG0/unitwatch)
- **Releases:** [github.com/yashG0/unitwatch/releases](https://github.com/yashG0/unitwatch/releases)

## License

UnitWatch and its documentation are licensed under **GPL-3.0-or-later**. See the [license](https://github.com/yashG0/unitwatch/blob/main/COPYING) in the main repository.
