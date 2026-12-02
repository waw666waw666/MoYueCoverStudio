<h1 align="center">MoYueCoverStudio</h1>

<p align="center">
  <b>Zero-Dependency HTML5 Canvas 2D Procedural Book Cover Engine &amp; QA Baker</b><br>
  <i>8 distinct editorial styles × 50 bespoke plates (400 total), 12 calibrated safe typography zones &amp; live WCAG contrast measurement.</i>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-22272e.svg?style=flat-square" alt="License"></a>
  <a href="https://github.com/waw666waw666/MoYueCoverStudio/releases"><img src="https://img.shields.io/badge/Release-v3.0.0-0969da.svg?style=flat-square" alt="Release v3.0.0"></a>
  <a href="https://waw666waw666.github.io/MoYueCoverStudio/"><img src="https://img.shields.io/badge/Live%20Studio-Open%20Workbench-10b981.svg?style=flat-square" alt="Live Studio"></a>
  <a href="https://github.com/waw666waw666/MoYueReader"><img src="https://img.shields.io/badge/Reader-MoYueReader-4b5563.svg?style=flat-square" alt="MoYueReader"></a>
</p>

<p align="center">
  <a href="./README.md">简体中文</a> |
  <a href="./README_EN.md"><b>English</b></a> |
  <a href="https://waw666waw666.github.io/MoYueCoverStudio/">Live Cover Studio</a> |
  <a href="https://github.com/waw666waw666/MoYueReader">MoYueReader App</a> |
  <a href="https://waw666waw666.github.io/moyue-demo/">Reader Live Demo</a>
</p>

---

Originally designed to generate the 400 bundled offline WebP book covers for [MoYueReader](https://github.com/waw666waw666/MoYueReader), now open-sourced independently for blog covers, digital bookshelves (Calibre / Obsidian / custom readers), and editorial layout experiments.

## 8 Procedural Styles

| Style ID | Name | Visual Craft & Algorithm Traits | Source |
| --- | --- | --- | --- |
| `minimal` | Minimal Editorial | Soft silk light gradients, architectural geometry & linen texture | `src/art_minimal.js` |
| `sketch` | Sketch Paper | Cold-press watercolor wash, hand-drawn wobble & postcard layout | `src/art_sketch.js` |
| `brutal` | Pop Neo-Brutalism | Heavy ink outlines, hard offset shadows, risograph dots & pop accents | `src/art_brutal.js` |
| `industrial` | Industrial Hardware | Machined panels, millimeter rulers, oscilloscopes & chassis silkscreen | `src/art_industrial.js` |
| `song_classic` | Song Classic Folio | Vertical calligraphy strips, celadon crackle, ink wash & vermilion seals | `src/art_song_classic.js` |
| `stamp_journal` | Museum Stamp Journal | Authentic 13-tooth perforated silhouettes, intaglio engraving & cutouts | `src/art_stamp_journal.js` |
| `eink_retro` | Retro E-Ink | 300ppi grayscale stippled woodcut engraving & halftone plates | `src/art_eink_retro.js` |
| `bauhaus` | Bauhaus Geometry | Primary red/yellow/blue compositions & gallery poster grids | `src/art_bauhaus.js` |

## Zero-Build Static Workbench

Open the [Live Cover Studio](https://waw666waw666.github.io/MoYueCoverStudio/) online or serve `index.html` locally:

```bash
python -m http.server 8090
```

Workbench capabilities:
- Browse all 8 styles × 50 plates (lazy-loaded on demand, zero third-party JS);
- Live title, eyebrow, and subtitle preview with Titled / Raw / Safe-Zone overlay modes;
- Real-time **WCAG contrast ratio** and opaque pixel coverage readout for the active safe zone;
- One-click export at `1x (300x378)`, `2x (600x756)`, or `3x (900x1134)` in PNG or WebP.

## Offline Batch Baking & QA Pipeline (Playwright + Pillow)

Bake all 400 plates into static WebP assets + `deck_data.js` with automated safe-zone contrast and pairwise perceptual cosine-similarity diversity checks:

```bash
pip install playwright pillow numpy
playwright install chromium

# Bake all 8 styles (400 WebP plates + deck_data.js + QA contact sheets)
python scripts/bake.py --all --out ./dist/covers

# Or bake selected styles only
python scripts/bake.py --style minimal,song_classic --out ./dist/covers
```

## Related Projects

- Author: [waw666waw666](https://github.com/waw666waw666)
- Main Android Reader: [MoYueReader](https://github.com/waw666waw666/MoYueReader)
- Interactive Reader Demo: [moyue-demo](https://waw666waw666.github.io/moyue-demo/)

## License

[MIT License](LICENSE)
