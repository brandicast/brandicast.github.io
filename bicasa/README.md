# Bicasa Official Static Website

Pure static HTML5 / CSS3 / Vanilla JS website for **Bicasa** (`v0.3.4`) — zero build step, zero external CDNs, zero Google Fonts, and zero tracking scripts. Designed to be published as the `/bicasa/` subdirectory inside the `brandicast/brandicast.github.io` GitHub Pages repository.

## Production URLs

- Homepage: `https://brandicast.github.io/bicasa/`
- Download Selection Page: `https://brandicast.github.io/bicasa/download/`
- Changelog (Release Notes): `https://brandicast.github.io/bicasa/changelog/`
- Privacy Policy (for Microsoft Store review): `https://brandicast.github.io/bicasa/privacy/`
- License & Third-Party Notices: `https://brandicast.github.io/bicasa/license/`

## File Structure

```text
bicasa/
├── index.html          # Product homepage
├── README.md           # This guide
├── download/
│   └── index.html      # Installer selection page (setup.exe / zh-TW.msi / en-US.msi)
├── changelog/
│   └── index.html      # Release notes timeline page
├── privacy/
│   └── index.html      # Bilingual Privacy Policy
├── license/
│   └── index.html      # Freeware EULA & Third-Party Notices
└── assets/
    ├── styles.css           # Shared warm-slate & daylight design system
    ├── i18n.js              # zh-TW / EN bilingual strings, theme toggle & UI controls
    ├── releases-data.js     # Bilingual release notes dataset (prepend new versions here)
    ├── changelog.js         # Safe DOM timeline renderer for changelog/index.html
    ├── icon-256.png         # B2 aperture logo (256×256 RGBA)
    ├── favicon-64.png       # PNG favicon (64×64 RGBA)
    ├── favicon.ico          # Multi-size ICO favicon (16/32/48)
    └── apple-touch-icon.png # Apple touch icon (180×180 RGBA)
```

All internal links and asset paths are strictly relative (`./assets/...` at root, `../assets/...` on subpages) so the site works identically whether served from `bicasa/` as root or from `/bicasa/` under GitHub Pages.

## Local Preview

### Option A: Test as GitHub Pages subdirectory (`/bicasa/`) — Recommended

```powershell
cd C:\workspace\projects\brandicast.github.io
python -m http.server 8080
```

Then open:
- `http://localhost:8080/bicasa/`
- `http://localhost:8080/bicasa/download/`
- `http://localhost:8080/bicasa/changelog/`
- `http://localhost:8080/bicasa/privacy/`
- `http://localhost:8080/bicasa/license/`

### Option B: Test with `bicasa/` as root

```powershell
cd C:\workspace\projects\brandicast.github.io\bicasa
python -m http.server 8080
```

Then open `http://localhost:8080/`.

Tip: You can append `?lang=zh-TW` or `?lang=en` to preview either language directly.

## Replacing the Hero Mockup With a Real Screenshot

1. Capture a clean dark-theme screenshot of Bicasa at **`1440×900`** (PNG or WebP).
2. Save it to `assets/screenshot-main.png`.
3. Open `index.html`, find the `SCREENSHOT REPLACEMENT GUIDE` comment inside `<div class="window-frame">`, and replace `<div class="mock-app">...</div>` with:

```html
<img
  class="window-screenshot"
  src="./assets/screenshot-main.png"
  alt="Bicasa darkroom desktop interface showing folder tree, thumbnail grid, and metadata inspector"
  width="1440"
  height="900"
/>
```

## Deploying via `brandicast/brandicast.github.io`

Do **not** run `git init` inside `bicasa/`. Version control and GitHub Pages publishing are managed by the parent repository:

```powershell
cd C:\workspace\projects\brandicast.github.io
git status
git add bicasa
git commit -m "feat(bicasa): add official product site, privacy policy, and license pages"
git push origin main
```

After pushing, GitHub Pages will serve the updated pages at `https://brandicast.github.io/bicasa/` within a minute or two.

## Updating the Version Number

When releasing a new version of Bicasa, upload the installers to the public `brandicast/bicasa` GitHub Releases page, compute their SHA-256 hashes, and update:
- `download/index.html` (brand pill, direct GitHub Releases URLs, file sizes, SHA-256 table, PowerShell filenames)
- `index.html` (brand pill, hero CTA, download section, SHA-256 filenames)
- `changelog/index.html` (brand pill) & `assets/releases-data.js` (prepend new bilingual release entry and move `isLatest: true`)
- `privacy/index.html` (brand pill, application metadata, effective date if policy changed)
- `license/index.html` (brand pill, version metadata)
- `assets/i18n.js` (`en` and `zh-TW` dictionaries)
