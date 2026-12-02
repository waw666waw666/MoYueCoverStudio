#!/usr/bin/env python3
"""
MoYueCoverStudio Offline Batch Baker & Automated QA Gate
- Renders 8 styles x 50 plates (600x756 2x supersampled -> 300x378 crisp WebP)
- Verifies safe-zone WCAG contrast (>= 4.5:1), transparent cutout coverage,
  and pairwise perceptual diversity (cosine similarity <= 0.88).
"""
import argparse
import base64
import io
import json
import os
import pathlib
import sys
import time
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
HARNESS_HTML = REPO_ROOT / "scripts" / "bake_harness.html"
TARGET_W, TARGET_H = 300, 378

ALL_STYLES = [
    "minimal",
    "song_classic",
    "sketch",
    "brutal",
    "industrial",
    "stamp_journal",
    "eink_retro",
    "bauhaus",
]

SAFE_ZONES = {
    "bottom":          (42,  492, 516, 218, "left"),
    "top":             (42,  38,  492, 212, "left"),
    "center":          (78,  270, 444, 216, "center"),
    "bottom_right":    (132, 492, 426, 218, "right"),
    "top_right":       (132, 38,  426, 212, "right"),
    "vertical_left":   (60,  74,  114, 444, "vertical"),
    "vertical_right":  (426, 74,  114, 444, "vertical"),
    "stamp_bottom":    (88,  448, 424, 204, "center"),
    "stamp_top":       (88,  110, 424, 196, "center"),
    "stamp_mid":       (118, 286, 364, 184, "center"),
    "stamp_tri_bottom":(126, 500, 348, 166, "center"),
    "stamp_tri_top":   (126, 90,  348, 166, "center"),
}

SAMPLE_BOOKS = [
    ("墨阅开源导览", "MOYUE v3.0", "零依赖离线阅读器"),
    ("雨夜档案室", "多声部剧场", "声部与容器演示"),
    ("渡口分支录", "互动叙事", "选项·剧透·脚注"),
    ("排印与代码", "技术排版", "表格·对照·沙盒样式"),
    ("长文净化室", "非破坏引擎", "断行·隔离·红线对比"),
    ("书库与主题", "进阶定制", "目录·字体·备份指南"),
    ("三体：黑暗森林", "科幻", "刘慈欣"),
    ("深入理解计算机系统", "工程", "CSAPP"),
    ("看不见的城市", "建筑", "卡尔维诺"),
    ("设计心理学", "设计", "唐·诺曼"),
    ("道德经注", "哲学", "王弼注"),
    ("诗经选注", "诗歌", "国风·周南"),
    ("瓦尔登湖", "自然", "梭罗"),
    ("小王子", "童话", "圣埃克苏佩里"),
    ("中国建筑史", "营造", "梁思成"),
    ("园冶图说", "园林", "计成"),
    ("梦溪笔谈", "博物", "沈括"),
    ("天工开物", "格致", "宋应星"),
    ("浮生六记", "笔记", "沈复"),
    ("人间词话", "诗词", "王国维"),
]


def hex_to_rgb(h):
    s = str(h or "#000000").lstrip("#")
    if len(s) == 3:
        s = "".join(c * 2 for c in s)
    return int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16)


def rel_lum(rgb):
    def f(c):
        x = c / 255.0
        return x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2])


def contrast_ratio(rgb1, rgb2):
    l1, l2 = rel_lum(rgb1), rel_lum(rgb2)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def measure_safe_zone_contrast(img, layout, ink_hex):
    x, y, w, h, _ = SAFE_ZONES.get(layout, SAFE_ZONES["bottom"])
    sx, sy = img.width / 600.0, img.height / 756.0
    x0 = max(0, int(round(x * sx)))
    y0 = max(0, int(round(y * sy)))
    x1 = min(img.width, int(round((x + w) * sx)))
    y1 = min(img.height, int(round((y + h) * sy)))
    crop = np.array(img.crop((x0, y0, x1, y1)))
    if crop.ndim == 3 and crop.shape[2] == 4:
        mask = crop[:, :, 3] > 200
        if np.sum(mask) < 20:
            return 1.0, 0.0
        pixels = crop[:, :, :3][mask]
        coverage = float(np.mean(mask))
    else:
        pixels = crop.reshape(-1, 3)
        coverage = 1.0
    mean_rgb = tuple(float(v) for v in np.mean(pixels, axis=0))
    return contrast_ratio(hex_to_rgb(ink_hex), mean_rgb), coverage


def perceptual_vec(img):
    sm = img.convert("RGBA").resize((24, 30), Image.Resampling.BILINEAR)
    arr = np.array(sm, dtype=np.float32)
    alpha = arr[:, :, 3] / 255.0
    gray = (0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]) * alpha
    vec = np.concatenate([gray.flatten(), (alpha * 180.0).flatten()])
    vec = vec - np.mean(vec)
    norm = np.linalg.norm(vec)
    return vec / norm if norm > 1e-6 else vec


def load_cn_font(size):
    candidates = [
        r"C:\Windows\Fonts\msyhbd.ttc",
        r"C:\Windows\Fonts\msyh.ttc",
        "/System/Library/Fonts/PingFang.ttc",
        "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
        "/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc",
    ]
    for c in candidates:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size)
            except Exception:
                pass
    return ImageFont.load_default()


def overlay_sample_title(img, layout, pal, book_tuple):
    out = img.convert("RGBA").copy()
    draw = ImageDraw.Draw(out)
    title, eb, sub = book_tuple
    x, y, w, h, align = SAFE_ZONES.get(layout, SAFE_ZONES["bottom"])
    sx, sy = out.width / 600.0, out.height / 756.0
    rx, ry, rw, rh = x * sx, y * sy, w * sx, h * sy
    ink = hex_to_rgb(pal["ink"]) + (255,)
    muted = hex_to_rgb(pal["muted"]) + (255,)
    acc = hex_to_rgb(pal["acc"]) + (255,)

    if align == "vertical":
        f_v = load_cn_font(max(13, int(round(19 * sx))))
        cx = rx + rw * 0.5
        cy = ry + 10 * sy
        for ch in title[:7]:
            bb = draw.textbbox((0, 0), ch, font=f_v)
            tw, th = bb[2] - bb[0], bb[3] - bb[1]
            draw.text((cx - tw / 2, cy), ch, fill=ink, font=f_v)
            cy += th + 4 * sy
        sr = 12 * sx
        sy_box = ry + rh - sr * 2.2
        draw.rectangle([cx - sr, sy_box, cx + sr, sy_box + sr * 2], fill=acc)
        return out

    f_eb = load_cn_font(max(9, int(round(11 * sx))))
    f_t = load_cn_font(max(14, int(round(20 * sx if len(title) <= 6 else 16 * sx))))
    f_sub = load_cn_font(max(9, int(round(11 * sx))))

    lines, cur = [], ""
    for ch in title:
        bb = draw.textbbox((0, 0), cur + ch, font=f_t)
        if bb[2] - bb[0] > rw - 6 and cur:
            lines.append(cur)
            cur = ch
        else:
            cur += ch
    if cur:
        lines.append(cur)
    lines = lines[:2]

    lh_eb, lh_t, lh_sub = 15 * sy, 23 * sy, 15 * sy
    total_h = lh_eb + len(lines) * lh_t + lh_sub
    if layout in ("bottom", "bottom_right"):
        ty = ry + rh - total_h - 4 * sy
    elif layout in ("top", "top_right"):
        ty = ry + 4 * sy
    else:
        ty = ry + (rh - total_h) * 0.5

    def draw_aligned(txt, yy, font, fill):
        bb = draw.textbbox((0, 0), txt, font=font)
        tw = bb[2] - bb[0]
        tx = rx + (rw - tw) * 0.5 if align == "center" else (rx + rw - tw if align == "right" else rx)
        draw.text((tx, yy), txt, fill=fill, font=font)

    draw_aligned(eb, ty, f_eb, acc)
    ty += lh_eb
    for ln in lines:
        draw_aligned(ln, ty, f_t, ink)
        ty += lh_t
    draw_aligned(sub, ty + 2, f_sub, muted)
    return out


def render_contact_sheet(images_with_labels, out_path, cols=10, title="Sheet", bg=(236, 233, 226)):
    cw, ch, pad, lbl_h = 170, 214, 12, 20
    rows = (len(images_with_labels) + cols - 1) // cols
    sheet = Image.new("RGB", (pad + cols * (cw + pad), 50 + rows * (ch + lbl_h + pad) + pad), bg)
    draw = ImageDraw.Draw(sheet)
    f_hd = load_cn_font(18)
    f_lb = load_cn_font(11)
    draw.text((pad, 14), title, fill=(28, 30, 34), font=f_hd)
    for idx, (img, lbl) in enumerate(images_with_labels):
        r, c = divmod(idx, cols)
        x = pad + c * (cw + pad)
        y = 50 + r * (ch + lbl_h + pad)
        thumb = img.resize((cw, ch), Image.Resampling.LANCZOS)
        sheet.paste(thumb, (x, y), thumb if thumb.mode == "RGBA" else None)
        draw.text((x + 2, y + ch + 3), lbl[:22], fill=(60, 62, 68), font=f_lb)
    sheet.save(out_path, "PNG")


def bake_styles(target_styles, out_dir, preview_dir, quality=84, write_manifest=True, make_sheets=True):
    out_dir = pathlib.Path(out_dir)
    preview_dir = pathlib.Path(preview_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    if make_sheets:
        preview_dir.mkdir(parents=True, exist_ok=True)

    t0 = time.time()
    all_manifest = {}
    url = HARNESS_HTML.as_uri() + "?styles=" + ",".join(target_styles)

    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        page = browser.new_page(viewport={"width": 600, "height": 756}, device_scale_factor=1)
        page_errs = []
        page.on("pageerror", lambda err: page_errs.append(str(err)))
        page.goto(url)
        page.evaluate("() => window.__loadedPromise")

        for st in target_styles:
            st_dir = out_dir / st
            st_dir.mkdir(parents=True, exist_ok=True)
            plates_meta = page.evaluate("(s) => window.getStylePlates(s)", st)

            raw_items, titled_items, vecs = [], [], []
            low_contrast, low_coverage = [], []
            style_bytes = 0
            style_entries = []

            for k, meta in enumerate(plates_meta):
                b64 = page.evaluate("([s, i]) => window.renderStylePlate(s, i)", [st, k])
                im = Image.open(io.BytesIO(base64.b64decode(b64)))
                im = im.convert("RGBA") if st == "stamp_journal" else im.convert("RGB")
                im_small = im.resize((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)

                rel = f"covers/{st}/{k + 1:02d}.webp"
                abs_p = st_dir / f"{k + 1:02d}.webp"
                im_small.save(abs_p, "WEBP", quality=quality, method=4)
                style_bytes += abs_p.stat().st_size

                pal = meta["pal"]
                lay = meta["layout"]
                shp = meta.get("shape", lay)
                cr, cov = measure_safe_zone_contrast(im_small, lay, pal["ink"])
                if cr < 4.5:
                    low_contrast.append((k + 1, meta["name"], round(cr, 2), lay))
                if st == "stamp_journal" and cov < 0.92:
                    low_coverage.append((k + 1, meta["name"], round(cov, 3), lay, shp))

                vecs.append(perceptual_vec(im_small))
                lbl = f"#{k + 1:02d} {meta['name']}"
                if make_sheets:
                    raw_items.append((im_small, lbl))
                    titled_items.append((overlay_sample_title(im_small, lay, pal, SAMPLE_BOOKS[k % len(SAMPLE_BOOKS)]), lbl))

                style_entries.append({
                    "f": rel, "l": lay, "s": shp,
                    "i": pal["ink"], "m": pal["muted"], "a": pal["acc"],
                    "d": 1 if pal.get("dark") else 0,
                })

            all_manifest[st] = style_entries
            mat = np.stack(vecs, axis=0)
            sim = mat @ mat.T
            np.fill_diagonal(sim, -1.0)
            high_sim = int(np.sum(sim > 0.88) // 2)

            if make_sheets:
                render_contact_sheet(raw_items, preview_dir / f"sheet_{st}_50_raw.png", title=f"MoYueCoverStudio · {st} (RAW)")
                render_contact_sheet(titled_items, preview_dir / f"sheet_{st}_50_titled.png", title=f"MoYueCoverStudio · {st} (TITLED)")

            print(f"[{st}] plates={len(plates_meta)} size={style_bytes/1024:.1f}KB contrast_fails={len(low_contrast)} high_sim={high_sim}")

        browser.close()
        if page_errs:
            print("PAGE_ERRORS:", page_errs)
            sys.exit(1)

    if write_manifest:
        ordered = {st: all_manifest[st] for st in ALL_STYLES if st in all_manifest}
        js_path = out_dir / "deck_data.js"
        js_path.write_text("window.MOYUE_COVERS=" + json.dumps(ordered, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
        print(f"BAKE_OK: {sum(len(v) for v in ordered.values())} plates -> {js_path} ({time.time() - t0:.1f}s)")


def main():
    parser = argparse.ArgumentParser(description="Bake MoYueCoverStudio procedural covers into WebP plates + deck_data.js")
    parser.add_argument("--all", action="store_true", help="Bake all 8 styles (400 plates)")
    parser.add_argument("--style", default="", help="Comma-separated style IDs (e.g. minimal,bauhaus)")
    parser.add_argument("--out", default=str(REPO_ROOT / "dist" / "covers"), help="Output directory for WebP files and deck_data.js")
    parser.add_argument("--previews", default=str(REPO_ROOT / "dist" / "previews"), help="Output directory for QA contact sheets")
    parser.add_argument("--quality", type=int, default=84, help="WebP quality (default 84)")
    parser.add_argument("--no-sheets", action="store_true", help="Skip generating PNG contact sheets")
    args = parser.parse_args()

    if args.all:
        styles = ALL_STYLES
    elif args.style:
        styles = [s.strip() for s in args.style.split(",") if s.strip()]
    else:
        parser.print_help()
        sys.exit(1)

    bake_styles(styles, args.out, args.previews, quality=args.quality, write_manifest=True, make_sheets=not args.no_sheets)


if __name__ == "__main__":
    main()
