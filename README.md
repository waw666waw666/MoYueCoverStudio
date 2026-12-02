# MoYueCoverStudio

零依赖 HTML5 Canvas 2D 程序化书封生成引擎 & 离线烘焙质检工具，提供 **8 大独立流派 × 50 张不同构图（共 400 款）** 的书籍封面程序化绘制算法，内置 12 种安全文字区与实时 WCAG 对比度质量门禁。

本项目最初为离线 Android 阅读器 [墨阅 MoYueReader](https://github.com/waw666waw666/MoYueReader) 设计并生成内置 400 张静态 WebP 书封，现作为独立引擎开源，可直接用于博客封面、电子书书架（Calibre / Obsidian / 独立阅读器）与出版排印预览。

## 八大程序化流派

| 流派 ID | 风格名称 | 视觉工艺与算法特征 | 源码 |
| --- | --- | --- | --- |
| `minimal` | 静谧极简 | 丝绸光影、几何构图与布面装帧 | `src/art_minimal.js` |
| `sketch` | 手绘纸本 | 冷压水彩纹理、笔触抖动与明信片手账 | `src/art_sketch.js` |
| `brutal` | 波普新粗野 | 粗墨描边、硬边投影、孔版网点与撞色 | `src/art_brutal.js` |
| `industrial` | 工业仪器 | 硬件面板、毫米刻度尺、示波器与机箱丝印 | `src/art_industrial.js` |
| `song_classic` | 中式线装 | 竖排题签、宋瓷冰裂、山水墨韵与朱砂印章 | `src/art_song_classic.js` |
| `stamp_journal` | 博物邮票 | 13 齿真打孔透明异形邮票、凹版雕版与镂空 | `src/art_stamp_journal.js` |
| `eink_retro` | 复古墨水屏 | 300ppi 纯灰阶木刻网点与点刻版画 | `src/art_eink_retro.js` |
| `bauhaus` | 包豪斯几何 | 红黄蓝三原色构成与美术馆几何海报 | `src/art_bauhaus.js` |

## 在线生成工作台（零构建纯静态）

直接托管仓库根目录至 GitHub Pages 或本地启动静态服务器打开 `index.html`：

```bash
python -m http.server 8090
```

工作台支持：
- 切换全部 8 大流派与 50 款图版（按需懒加载，零第三方库）；
- 实时输入书名、眉标、副标题，切换「含书名成品 / 纯底图 / 显示安全区」；
- 在右侧状态栏实时计算当前图版安全文字区内的 **WCAG 对比度** 与不透明像素覆盖率；
- 一键导出 `1x (300×378)`、`2x (600×756)` 或 `3x (900×1134)` 分辨率的 PNG / WebP 成品。

## 离线批量烘焙与算法质检（Playwright + Pillow）

如需将全部 400 款图版离线烘焙为 WebP + 索引文件 `deck_data.js`，并自动执行安全区对比度与两两感知余弦相似度（防雷同）检查：

```bash
pip install playwright pillow numpy
playwright install chromium

# 烘焙全部 8 流派（400 张 WebP + deck_data.js + 质检接触表）
python scripts/bake.py --all --out ./dist/covers

# 或只烘焙指定流派
python scripts/bake.py --style minimal,song_classic --out ./dist/covers
```

## 相关项目

- 作者主页：[waw666waw666](https://github.com/waw666waw666)
- 阅读器主仓库：[MoYueReader](https://github.com/waw666waw666/MoYueReader)（Android 离线 Markdown 阅读器）
- 阅读器在线演示站：[moyue-demo](https://waw666waw666.github.io/moyue-demo/)（浏览器直接体验 8 大流派与 400 款书封）

## 许可协议

[MIT License](LICENSE)

---

## English Summary

**MoYueCoverStudio** is a zero-dependency HTML5 Canvas 2D procedural book cover engine & offline baking pipeline featuring **8 distinct editorial styles x 50 bespoke compositions (400 plates total)**, 12 calibrated typography safe zones, live WCAG contrast measurement, and pairwise perceptual diversity checks. Originally crafted for [MoYueReader](https://github.com/waw666waw666/MoYueReader), open-sourced independently under MIT.
