/* ═══════════════════════════════════════════════════════════════════════════
 * MoYue Cover Studio v6 · `eink_retro` (复古水墨屏) — 50 Bespoke Monochrome Plates
 * Strictly 25 Light Carta E-Paper + 25 Dark Inverted E-Ink Plates
 * ZERO template clones · ZERO giant sun/moon orbs · High-contrast WCAG safe zones
 * ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const W = 600;
  const H = 756;

  // 10 Authentic E-Ink & Printmaking Stocks (5 Light + 5 Dark)
  const PALETTES = {
    L0: { bg: '#f4f3ee', bg2: '#e6e4db', ink: '#121311', muted: '#4c4d47', acc: '#2b2a25', mid: '#8d8c83', line: '#222320', dark: false },
    L1: { bg: '#efebe1', bg2: '#dfd8c7', ink: '#161411', muted: '#544e43', acc: '#3a3227', mid: '#92897a', line: '#29241d', dark: false },
    L2: { bg: '#eaebe6', bg2: '#dbdfd6', ink: '#111412', muted: '#464e49', acc: '#242f29', mid: '#858e88', line: '#1e2521', dark: false },
    L3: { bg: '#f1f3f5', bg2: '#e1e5ea', ink: '#101318', muted: '#474e58', acc: '#222b37', mid: '#88919d', line: '#1c222b', dark: false },
    L4: { bg: '#e9e3d5', bg2: '#d9cfbc', ink: '#171410', muted: '#564f44', acc: '#392e21', mid: '#908573', line: '#262019', dark: false },
    D0: { bg: '#141513', bg2: '#222420', ink: '#f0efe8', muted: '#aba99f', acc: '#dddacc', mid: '#6e7068', line: '#dcdad0', dark: true },
    D1: { bg: '#1a1b18', bg2: '#282a25', ink: '#efede4', muted: '#adaa9e', acc: '#d9d4c4', mid: '#72736b', line: '#d5d1c3', dark: true },
    D2: { bg: '#181614', bg2: '#27231e', ink: '#f2ece1', muted: '#b4a99a', acc: '#e0d4bf', mid: '#786e60', line: '#d9cebb', dark: true },
    D3: { bg: '#131619', bg2: '#20262d', ink: '#eef1f5', muted: '#a4adb8', acc: '#d1dae5', mid: '#687382', line: '#ccd5df', dark: true },
    D4: { bg: '#1e1f1c', bg2: '#2d2f29', ink: '#f3f1e9', muted: '#b1afa4', acc: '#dfdcd1', mid: '#777870', line: '#dad7cc', dark: true },
  };

  /* ── Shared Tactile & Printmaking Craft Helpers ─────────────────────────── */

  function prepPaper(ctx, pal, U, opts = {}) {
    ctx.save();
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, pal.bg);
    g.addColorStop(0.55, pal.bg);
    g.addColorStop(1, U.mixHex(pal.bg, pal.bg2, 0.45));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Subtle e-ink micro-paper tooth
    U.drawPaperGrain(ctx, opts.grain ?? (pal.dark ? 0.042 : 0.048), pal.dark);

    // Very soft deckle edge frame shadow
    if (opts.vignette !== false) {
      ctx.strokeStyle = U.rgba(pal.ink, pal.dark ? 0.08 : 0.06);
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, W - 10, H - 10);
    }
    if (opts.spine) {
      U.drawSpineCrease(ctx, pal.dark, opts.spineX ?? 22);
    }
    ctx.restore();
  }

  function hatchPath(ctx, U, pathFn, bounds, angle, spacing, color, alpha, seed) {
    ctx.save();
    pathFn(ctx);
    ctx.clip();
    U.drawWoodcutHatch(ctx, bounds.x, bounds.y, bounds.w, bounds.h, angle, spacing, color, alpha, seed);
    ctx.restore();
  }

  function stipplePath(ctx, pathFn, bounds, count, color, rMin, rMax, rng) {
    ctx.save();
    pathFn(ctx);
    ctx.clip();
    ctx.fillStyle = color;
    for (let i = 0; i < count; i++) {
      const x = bounds.x + rng() * bounds.w;
      const y = bounds.y + rng() * bounds.h;
      const r = rMin + rng() * (rMax - rMin);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function doubleRuleBox(ctx, x, y, w, h, color, gap = 7, outerW = 2.2, innerW = 1) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = outerW;
    ctx.strokeRect(x, y, w, h);
    ctx.lineWidth = innerW;
    ctx.strokeRect(x + gap, y + gap, w - gap * 2, h - gap * 2);
    ctx.restore();
  }

  function notchedBorderPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arc(x + w, y, r, Math.PI, Math.PI * 0.5, true);
    ctx.lineTo(x + w, y + h - r);
    ctx.arc(x + w, y + h, r, Math.PI * 1.5, Math.PI, true);
    ctx.lineTo(x + r, y + h);
    ctx.arc(x, y + h, r, 0, Math.PI * 1.5, true);
    ctx.lineTo(x, y + r);
    ctx.arc(x, y, r, Math.PI * 0.5, 0, true);
    ctx.closePath();
  }

  function drawFleuron(ctx, cx, cy, s, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    // Central diamond
    ctx.beginPath();
    ctx.moveTo(0, -s); ctx.lineTo(s * 0.65, 0); ctx.lineTo(0, s); ctx.lineTo(-s * 0.65, 0);
    ctx.closePath();
    ctx.fill();
    // 4 botanical petals
    for (let k = 0; k < 4; k++) {
      ctx.save();
      ctx.rotate(k * Math.PI * 0.5 + Math.PI * 0.25);
      ctx.beginPath();
      ctx.moveTo(s * 0.4, 0);
      ctx.quadraticCurveTo(s * 1.0, -s * 0.35, s * 1.35, 0);
      ctx.quadraticCurveTo(s * 1.0, s * 0.35, s * 0.4, 0);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawFauxCopy(ctx, x, y, w, numLines, lineH, barH, color, rng, opts = {}) {
    ctx.save();
    ctx.fillStyle = color;
    for (let i = 0; i < numLines; i++) {
      const yy = y + i * lineH;
      const isIndent = opts.indent && (i === 0 || (opts.paraEvery && i % opts.paraEvery === 0));
      const isShort = opts.paraEvery && (i % opts.paraEvery === opts.paraEvery - 1);
      let cx = x + (isIndent ? opts.indent : 0);
      const maxW = isShort ? w * (0.42 + rng() * 0.36) : (opts.ragged ? w * (0.76 + rng() * 0.22) : w);
      while (cx < x + maxW - 10) {
        const seg = 12 + rng() * 44;
        const ww = Math.min(seg, x + maxW - cx);
        if (ww > 4) ctx.fillRect(cx, yy, ww, barH);
        cx += ww + 4 + rng() * 5;
      }
    }
    ctx.restore();
  }

  function clearSafeBed(ctx, U, layout, pal, opts = {}) {
    const z = U.SAFE_ZONES[layout];
    const padX = opts.padX ?? 14;
    const padY = opts.padY ?? 10;
    const x = Math.max(10, z.x - padX);
    const y = Math.max(10, z.y - padY);
    const w = Math.min(W - x - 10, z.w + padX * 2);
    const h = Math.min(H - y - 10, z.h + padY * 2);
    ctx.save();
    ctx.fillStyle = opts.fill || pal.bg;
    if (opts.radius) {
      U.drawRoundedRect(ctx, x, y, w, h, opts.radius);
      ctx.fill();
    } else {
      ctx.fillRect(x, y, w, h);
    }
    if (opts.border) {
      ctx.strokeStyle = opts.border;
      ctx.lineWidth = opts.borderW || 2;
      if (opts.radius) {
        U.drawRoundedRect(ctx, x, y, w, h, opts.radius);
        ctx.stroke();
      } else {
        ctx.strokeRect(x, y, w, h);
      }
    }
    if (opts.innerBorder) {
      const g = opts.gap || 6;
      ctx.strokeStyle = opts.innerBorder;
      ctx.lineWidth = 1;
      ctx.strokeRect(x + g, y + g, w - g * 2, h - g * 2);
    }
    ctx.restore();
    return { x, y, w, h };
  }

  /* ═══════════════════════════════════════════════════════════════════════════
   * 50 BESPOKE MONOCHROME PLATES (01..50)
   * ═══════════════════════════════════════════════════════════════════════════ */
  const plates = [

    // 01 [L] 3-hole loose-leaf binder / index card dossier
    {
      id: 'eink_01', name: '活页档案卡', layout: 'top_right', shape: 'looseleaf_dossier', pal: PALETTES.L0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Dark left binder strip
        ctx.fillStyle = pal.ink;
        ctx.fillRect(0, 0, 86, H);
        // Subtle stitched margin & vertical double rule
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(98, 0); ctx.lineTo(98, H); ctx.stroke();
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(104, 0); ctx.lineTo(104, H); ctx.stroke();

        // 3 punched binder holes with reinforced rings
        for (const hy of [144, 378, 612]) {
          ctx.fillStyle = pal.bg;
          ctx.beginPath(); ctx.arc(43, hy, 18, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = U.rgba(pal.bg, 0.55);
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(43, hy, 25, 0, Math.PI * 2); ctx.stroke();
          // Shadow inner crescent inside hole
          ctx.strokeStyle = U.rgba(pal.ink, 0.45);
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(43, hy, 17, Math.PI * 0.9, Math.PI * 1.9); ctx.stroke();
        }

        // Right-edge protruding black index tab
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(W, 294); ctx.lineTo(548, 308); ctx.lineTo(548, 456); ctx.lineTo(W, 470);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.6;
        for (let y = 326; y <= 438; y += 16) {
          ctx.beginPath(); ctx.moveTo(562, y); ctx.lineTo(588, y); ctx.stroke();
        }

        // Ruled dossier ledger lines below header
        ctx.strokeStyle = U.rgba(pal.ink, 0.28);
        ctx.lineWidth = 1;
        for (let y = 290; y <= 696; y += 26) {
          ctx.beginPath(); ctx.moveTo(104, y); ctx.lineTo(536, y); ctx.stroke();
        }

        // Bold dossier specimen table & stamped archival box
        ctx.fillStyle = pal.ink;
        ctx.fillRect(126, 296, 404, 24);
        ctx.fillStyle = pal.bg;
        for (let x = 140; x < 310; x += 24) ctx.fillRect(x, 304, 14, 7);
        ctx.fillRect(468, 304, 48, 7);

        // Framed stamp specimen card in lower middle
        ctx.fillStyle = pal.bg2;
        ctx.fillRect(130, 352, 232, 186);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        ctx.strokeRect(130, 352, 232, 186);
        U.drawWoodcutHatch(ctx, 138, 360, 216, 86, -35, 6, pal.ink, 0.45, 101);
        drawFauxCopy(ctx, 142, 460, 206, 5, 14, 4, U.rgba(pal.ink, 0.72), rng, { ragged: true });

        // Right column checklist boxes
        for (let i = 0; i < 6; i++) {
          const yy = 362 + i * 32;
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
          ctx.strokeRect(384, yy, 14, 14);
          if (i % 2 === 0) {
            ctx.beginPath(); ctx.moveTo(386, yy + 7); ctx.lineTo(391, yy + 12); ctx.lineTo(397, yy + 2); ctx.stroke();
          }
          ctx.fillStyle = U.rgba(pal.ink, 0.65);
          ctx.fillRect(408, yy + 3, 72 + (i % 3) * 18, 6);
        }

        // Bottom barcode + dossier footer
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(126, 586); ctx.lineTo(530, 586); ctx.stroke();
        U.drawMicroBarcode(ctx, 130, 608, 176, 44, pal.ink, 11);
        drawFauxCopy(ctx, 328, 608, 198, 4, 14, 4.5, U.rgba(pal.ink, 0.7), rng, { ragged: true });

        // Crisp paperclip accent at top-left near binder rule
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(126, 44); ctx.lineTo(126, 126);
        ctx.arc(136, 126, 10, Math.PI, 0, true);
        ctx.lineTo(146, 58);
        ctx.arc(139, 58, 7, 0, Math.PI, true);
        ctx.lineTo(132, 110);
        ctx.stroke();

        // Crisp bottom rule under top_right safe zone
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(126, 268); ctx.lineTo(564, 268); ctx.stroke();
      },
    },

    // 02 [D] Classic 19th-c. Ex Libris heraldic bookplate (luminous carved engraving mat + obsidian title escutcheon)
    {
      id: 'eink_02', name: '藏书票纹章', layout: 'center', shape: 'ex_libris_crest', pal: PALETTES.D0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        // Rich luminous ivory-engraved copperplate Ex Libris border mat mounted on obsidian binding
        ctx.fillStyle = pal.ink;
        ctx.fillRect(28, 28, W - 56, H - 56);
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 4;
        ctx.strokeRect(38, 38, W - 76, H - 76);
        ctx.lineWidth = 1.6;
        ctx.strokeRect(46, 46, W - 92, H - 92);

        // Fine dark copperplate crosshatching across the luminous mat background
        U.drawWoodcutHatch(ctx, 50, 50, W - 100, H - 100, 45, 8.5, pal.bg, 0.24, 21);
        U.drawWoodcutHatch(ctx, 50, 50, W - 100, H - 100, -45, 8.5, pal.bg, 0.20, 22);

        // Ornate carved corner acanthus spandrel plaques in upper & lower corners
        for (const [cx, cy] of [[86, 86], [W - 86, 86], [86, H - 86], [W - 86, H - 86]]) {
          ctx.fillStyle = pal.bg;
          ctx.beginPath();
          ctx.moveTo(cx, cy - 30); ctx.lineTo(cx + 30, cy); ctx.lineTo(cx, cy + 30); ctx.lineTo(cx - 30, cy);
          ctx.closePath(); ctx.fill();
          drawFleuron(ctx, cx, cy, 12, pal.ink);
        }

        // Top heraldic crest: bold dark shield + carved chevron + flanking scroll banners on bright mat
        ctx.save();
        ctx.translate(300, 152);
        // Flanking heraldic scroll ribbons
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 4;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(s * 68, -36); ctx.bezierCurveTo(s * 120, -64, s * 144, -6, s * 182, -26);
          ctx.moveTo(s * 68, -6); ctx.bezierCurveTo(s * 116, -24, s * 138, 24, s * 172, 10);
          ctx.moveTo(s * 64, 24); ctx.bezierCurveTo(s * 106, 14, s * 124, 48, s * 154, 38);
          ctx.stroke();
        }
        // Dark heraldic shield
        ctx.fillStyle = pal.bg;
        ctx.beginPath();
        ctx.moveTo(-64, -58); ctx.lineTo(64, -58); ctx.lineTo(64, 4);
        ctx.quadraticCurveTo(58, 48, 0, 76); ctx.quadraticCurveTo(-58, 48, -64, 4);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-54, -48); ctx.lineTo(54, -48); ctx.lineTo(54, 2);
        ctx.quadraticCurveTo(48, 38, 0, 62); ctx.quadraticCurveTo(-48, 38, -54, 2);
        ctx.closePath(); ctx.stroke();
        // Bright ivory heraldic chevron + 3 stars inside shield
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(-52, 8); ctx.lineTo(0, -28); ctx.lineTo(52, 8);
        ctx.lineTo(52, 24); ctx.lineTo(0, -12); ctx.lineTo(-52, 24);
        ctx.closePath(); ctx.fill();
        drawFleuron(ctx, -26, -34, 6, pal.ink);
        drawFleuron(ctx, 26, -34, 6, pal.ink);
        drawFleuron(ctx, 0, 32, 7, pal.ink);
        ctx.restore();

        // Bottom carved dark Ex Libris motto scroll ribbon on bright engraved mat
        ctx.fillStyle = pal.bg;
        ctx.beginPath();
        ctx.moveTo(116, 566); ctx.lineTo(484, 566); ctx.lineTo(466, 606); ctx.lineTo(484, 646);
        ctx.lineTo(116, 646); ctx.lineTo(134, 606); ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
        ctx.strokeRect(148, 578, 304, 56);
        ctx.fillStyle = pal.ink;
        for (let i = 0; i < 7; i++) ctx.fillRect(172 + i * 38, 598, 22, 16);

        // Deep obsidian-black notched central Ex Libris title cartouche (`center` safe zone, CR > 14:1!)
        const z = U.SAFE_ZONES.center;
        ctx.fillStyle = pal.bg;
        notchedBorderPath(ctx, z.x - 16, z.y - 16, z.w + 32, z.h + 32, 18);
        ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
        notchedBorderPath(ctx, z.x - 8, z.y - 8, z.w + 16, z.h + 16, 12);
        ctx.stroke();
      },
    },

    // 03 [L] Vintage broadsheet newspaper front page
    {
      id: 'eink_03', name: '铅字大报版', layout: 'top', shape: 'broadsheet_press', pal: PALETTES.L4,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Top thin folio rule & dateline bar separating header (`top` safe zone)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(36, 24, W - 72, 4);
        ctx.fillRect(36, 258, W - 72, 5);
        ctx.fillRect(36, 267, W - 72, 1.5);

        // Edition dateline strip (just below safe zone)
        ctx.fillStyle = U.rgba(pal.ink, 0.78);
        ctx.fillRect(36, 276, 94, 8);
        ctx.fillRect(240, 276, 120, 8);
        ctx.fillRect(468, 276, 96, 8);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(36, 291, W - 72, 2);

        // 3-column broadsheet layout (y = 304..720)
        const colW = 162;
        const colX = [36, 219, 402];
        // Vertical column hairlines
        ctx.strokeStyle = U.rgba(pal.ink, 0.45);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(208.5, 302); ctx.lineTo(208.5, 720);
        ctx.moveTo(391.5, 302); ctx.lineTo(391.5, 720);
        ctx.stroke();

        // Column 1: Heavy sub-headline + drop cap + justified news copy
        ctx.fillStyle = pal.ink;
        ctx.fillRect(colX[0], 304, colW, 14);
        ctx.fillRect(colX[0], 323, colW * 0.74, 14);
        ctx.fillRect(colX[0], 344, colW, 1.5);
        // Drop cap square
        ctx.fillRect(colX[0], 354, 38, 42);
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        ctx.strokeRect(colX[0] + 5, 359, 28, 32);
        drawFauxCopy(ctx, colX[0] + 46, 356, colW - 46, 4, 11, 4.2, U.rgba(pal.ink, 0.75), rng);
        drawFauxCopy(ctx, colX[0], 402, colW, 16, 12, 4.2, U.rgba(pal.ink, 0.72), rng, { indent: 16, paraEvery: 6 });
        // Small boxed advert at bottom of col 1
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.5;
        ctx.strokeRect(colX[0], 606, colW, 112);
        U.drawWoodcutHatch(ctx, colX[0] + 6, 612, colW - 12, 34, 45, 5, pal.ink, 0.5, 301);
        drawFauxCopy(ctx, colX[0] + 10, 656, colW - 20, 5, 11, 4, pal.ink, rng);

        // Columns 2 & 3 spanned engraved halftone architectural plate (y = 304..528)
        const px = colX[1], py = 304, pw = 345, ph = 216;
        ctx.fillStyle = pal.bg2;
        ctx.fillRect(px, py, pw, ph);
        // Draw crisp woodcut industrial skyline + bridge silhouette inside halftone frame
        U.drawHalftoneRect(ctx, px + 4, py + 4, pw - 8, ph - 8, 6.5, U.rgba(pal.ink, 0.35), (nx, ny) => 0.9 + ny * 1.4);
        ctx.fillStyle = pal.ink;
        // Stepped warehouse/tower skyline
        const bldgs = [[0, 128, 52], [48, 92, 46], [90, 54, 42], [128, 108, 56], [180, 74, 50], [226, 116, 48], [270, 64, 71]];
        for (const [bx, by, bw] of bldgs) {
          ctx.fillRect(px + 2 + bx, py + by, bw, ph - by - 2);
          // Tiny bright halftone windows
          ctx.fillStyle = pal.bg;
          for (let wy = by + 12; wy < ph - 26; wy += 16) {
            for (let wx = bx + 10; wx < bx + bw - 10; wx += 12) {
              ctx.fillRect(px + wx, py + wy, 5, 8);
            }
          }
          ctx.fillStyle = pal.ink;
        }
        // Horizontal woodcut sky streaks
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        for (let sy = py + 18; sy < py + 62; sy += 11) {
          ctx.beginPath(); ctx.moveTo(px + 10, sy); ctx.lineTo(px + pw - 10, sy); ctx.stroke();
        }
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.5;
        ctx.strokeRect(px, py, pw, ph);
        // Plate caption
        ctx.fillStyle = pal.ink;
        ctx.fillRect(px, py + ph + 8, 220, 6);

        // Columns 2 & 3 lower news text
        ctx.fillRect(colX[1], 546, colW, 12);
        drawFauxCopy(ctx, colX[1], 566, colW, 13, 12, 4, U.rgba(pal.ink, 0.72), rng, { indent: 14, paraEvery: 5 });
        ctx.fillStyle = pal.ink;
        ctx.fillRect(colX[2], 546, colW, 12);
        drawFauxCopy(ctx, colX[2], 566, colW, 13, 12, 4, U.rgba(pal.ink, 0.72), rng, { indent: 14, paraEvery: 5 });

        // Bottom double border rule
        ctx.fillStyle = pal.ink;
        ctx.fillRect(36, 728, W - 72, 3);
      },
    },

    // 04 [D] Noir woodcut lighthouse tower & diagonal searchlight beam
    {
      id: 'eink_04', name: '木刻灯塔光束', layout: 'bottom_right', shape: 'noir_lighthouse', pal: PALETTES.D3,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Crisp woodcut border
        ctx.strokeStyle = U.rgba(pal.ink, 0.65); ctx.lineWidth = 2;
        ctx.strokeRect(22, 22, W - 44, H - 44);

        // Sweeping diagonal searchlight beam from lantern (148, 174) across upper-right sky
        const beamPoly = (c) => {
          c.beginPath();
          c.moveTo(164, 152);
          c.lineTo(576, 48);
          c.lineTo(576, 396);
          c.lineTo(164, 198);
          c.closePath();
        };
        ctx.save();
        beamPoly(ctx);
        ctx.fillStyle = pal.ink;
        ctx.fill();
        ctx.clip();
        // Carve crisp dark engraving ray lines inside the luminous beam so it feels like woodcut
        ctx.strokeStyle = pal.bg;
        for (let i = 0; i < 19; i++) {
          const t = i / 18;
          ctx.lineWidth = 1.2 + Math.abs(t - 0.5) * 4.5;
          ctx.beginPath();
          ctx.moveTo(158, 174);
          ctx.lineTo(578, 42 + t * 360);
          ctx.stroke();
        }
        // Subtle halftone falloff toward far right
        U.drawHalftoneRect(ctx, 350, 40, 230, 360, 7, pal.bg, (nx) => nx * 2.2);
        ctx.restore();

        // Secondary backward faint beam to upper-left
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(132, 162); ctx.lineTo(24, 118); ctx.lineTo(24, 212); ctx.lineTo(132, 186);
        ctx.closePath();
        ctx.fillStyle = U.rgba(pal.ink, 0.35);
        ctx.fill();
        ctx.restore();

        // Horizontal linocut night-sky gouge marks in upper-left & mid-right
        ctx.strokeStyle = U.rgba(pal.ink, 0.32); ctx.lineWidth = 1.6;
        for (let y = 44; y < 448; y += 16) {
          const xStart = y < 120 ? 34 : (y < 230 ? 34 : 230);
          const xEnd = y < 110 ? 360 : (y < 230 ? 102 : 566);
          if (xEnd > xStart + 20) {
            ctx.beginPath(); ctx.moveTo(xStart, y); ctx.lineTo(xStart + (xEnd - xStart) * (0.4 + rng() * 0.5), y); ctx.stroke();
          }
        }

        // Tall tapered lighthouse tower on left (x = 92..204, y = 112..546)
        ctx.fillStyle = pal.ink;
        // Cupola dome & finial
        ctx.beginPath();
        ctx.moveTo(148, 84); ctx.lineTo(148, 118);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3; ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(122, 146); ctx.quadraticCurveTo(148, 108, 174, 146); ctx.closePath(); ctx.fill();
        // Lantern room (bright glowing pane with black mullions)
        ctx.fillRect(126, 146, 44, 52);
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.5;
        ctx.strokeRect(126, 146, 44, 52);
        ctx.beginPath();
        ctx.moveTo(141, 146); ctx.lineTo(141, 198);
        ctx.moveTo(155, 146); ctx.lineTo(155, 198);
        ctx.moveTo(126, 172); ctx.lineTo(170, 172);
        ctx.stroke();
        // Gallery balcony & corbels
        ctx.fillStyle = pal.ink;
        ctx.fillRect(112, 198, 72, 12);
        ctx.fillRect(118, 210, 60, 8);

        // Tapered tower shaft with alternating carved daymark bands
        const bands = [
          [218, 274, true], [274, 332, false], [332, 394, true],
          [394, 456, false], [456, 538, true],
        ];
        for (const [y0, y1, light] of bands) {
          const w0 = 28 + ((y0 - 218) / 320) * 26;
          const w1 = 28 + ((y1 - 218) / 320) * 26;
          ctx.beginPath();
          ctx.moveTo(148 - w0, y0); ctx.lineTo(148 + w0, y0);
          ctx.lineTo(148 + w1, y1); ctx.lineTo(148 - w1, y1);
          ctx.closePath();
          ctx.fillStyle = light ? pal.ink : pal.bg;
          ctx.fill();
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2; ctx.stroke();
          // Shadowed left side carving on light bands
          if (light) {
            ctx.fillStyle = pal.bg;
            ctx.beginPath();
            ctx.moveTo(148 - w0, y0); ctx.lineTo(148 - w0 * 0.25, y0);
            ctx.lineTo(148 - w1 * 0.25, y1); ctx.lineTo(148 - w1, y1);
            ctx.closePath(); ctx.fill();
            // Slit window
            ctx.fillStyle = pal.bg;
            ctx.fillRect(156, (y0 + y1) * 0.5 - 8, 8, 16);
          } else {
            // Horizontal masonry courses on dark bands
            ctx.strokeStyle = U.rgba(pal.ink, 0.55); ctx.lineWidth = 1.2;
            for (let my = y0 + 14; my < y1; my += 14) {
              const wm = 28 + ((my - 218) / 320) * 26;
              ctx.beginPath(); ctx.moveTo(148 - wm, my); ctx.lineTo(148 + wm, my); ctx.stroke();
            }
          }
        }

        // Jagged craggy headland & linocut surf waves at bottom-left (staying strictly left of bottom_right safe zone!)
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(22, 558); ctx.lineTo(74, 526); ctx.lineTo(124, 534);
        ctx.lineTo(208, 524); ctx.lineTo(246, 566); ctx.lineTo(116, 616);
        ctx.lineTo(114, 734); ctx.lineTo(22, 734); ctx.closePath();
        ctx.fill();
        // Carve angular rock facets in black
        ctx.fillStyle = pal.bg;
        ctx.beginPath();
        ctx.moveTo(22, 578); ctx.lineTo(86, 548); ctx.lineTo(138, 572);
        ctx.lineTo(94, 650); ctx.lineTo(22, 680); ctx.closePath(); ctx.fill();
        // Carved white wave-crest curls along bottom-left sea edge
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        for (let wy = 630; wy <= 720; wy += 18) {
          ctx.beginPath();
          ctx.moveTo(26, wy);
          ctx.quadraticCurveTo(64, wy - 9, 108, wy + 2);
          ctx.stroke();
        }

        // Clean framed rule separating bottom_right safe zone
        clearSafeBed(ctx, U, 'bottom_right', pal, { padX: 12, padY: 10 });
        ctx.strokeStyle = U.rgba(pal.ink, 0.5); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(132, 482); ctx.lineTo(564, 482); ctx.stroke();
      },
    },

    // 05 [D] Gothic / Roman architectural arched colonnade (Piranesi chiaroscuro engraving)
    {
      id: 'eink_05', name: '拱廊透视版画', layout: 'bottom', shape: 'roman_colonnade', pal: PALETTES.D2,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        const fx = 34, fy = 30, fw = W - 68, fh = 436;
        // Bright engraved sky/vault backdrop inside arcade plate
        ctx.fillStyle = pal.ink;
        ctx.fillRect(fx, fy, fw, fh);

        // Deep 1-point perspective arcade receding to vanishing point (300, 310)
        const vx = 300, vy = 310;
        const depthSteps = [0, 0.14, 0.28, 0.42, 0.56, 0.70, 0.82];
        // Perspective checkered stone floor
        ctx.save();
        ctx.beginPath(); ctx.rect(fx, fy, fw, fh); ctx.clip();
        ctx.fillStyle = pal.bg;
        ctx.fillRect(fx, vy, fw, fy + fh - vy);
        // Radiating floor tile lines
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
        for (let k = -6; k <= 6; k++) {
          ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx + k * 96, fy + fh); ctx.stroke();
        }
        // Horizontal perspective floor courses + alternating white tiles
        const ys = [318, 330, 346, 366, 392, 424, 466];
        for (let r = 0; r < ys.length - 1; r++) {
          const y0 = ys[r], y1 = ys[r + 1];
          const t0 = (y0 - vy) / (fy + fh - vy);
          const t1 = (y1 - vy) / (fy + fh - vy);
          for (let c = -5; c < 5; c++) {
            if ((r + c + 10) % 2 === 0) {
              ctx.fillStyle = pal.ink;
              ctx.beginPath();
              ctx.moveTo(vx + c * 96 * t0, y0);
              ctx.lineTo(vx + (c + 1) * 96 * t0, y0);
              ctx.lineTo(vx + (c + 1) * 96 * t1, y1);
              ctx.lineTo(vx + c * 96 * t1, y1);
              ctx.closePath(); ctx.fill();
            }
          }
        }

        // Receding nested Roman stone arches from back to front
        for (let i = depthSteps.length - 1; i >= 0; i--) {
          const d = depthSteps[i];
          const scale = 1 - d * 0.86;
          const halfW = 248 * scale;
          const topY = vy - 262 * scale;
          const botY = vy + 156 * scale;
          const springY = vy - 44 * scale;
          const thick = Math.max(8, 34 * scale);

          // Arch masonry surround
          ctx.beginPath();
          ctx.moveTo(fx, fy); ctx.lineTo(fx + fw, fy); ctx.lineTo(fx + fw, botY);
          ctx.lineTo(vx + halfW, botY);
          ctx.lineTo(vx + halfW, springY);
          ctx.arc(vx, springY, halfW, 0, Math.PI, true);
          ctx.lineTo(vx - halfW, botY);
          ctx.lineTo(fx, botY);
          ctx.closePath();
          ctx.fillStyle = i % 2 === 0 ? pal.bg : U.mixHex(pal.bg, pal.ink, 0.22);
          ctx.fill();

          // Bright engraved arch voussoir ring
          ctx.beginPath();
          ctx.arc(vx, springY, halfW + thick * 0.55, Math.PI, 0, false);
          ctx.strokeStyle = pal.ink;
          ctx.lineWidth = thick * 0.85;
          ctx.stroke();

          // Carve individual radial stone voussoir joints
          ctx.strokeStyle = pal.bg;
          ctx.lineWidth = Math.max(1.2, 2.2 * scale);
          for (let a = Math.PI; a <= Math.PI * 2 + 0.01; a += Math.PI / 12) {
            ctx.beginPath();
            ctx.moveTo(vx + Math.cos(a) * halfW, springY + Math.sin(a) * halfW);
            ctx.lineTo(vx + Math.cos(a) * (halfW + thick), springY + Math.sin(a) * (halfW + thick));
            ctx.stroke();
          }

          // Vertical pilaster shafts with fluting
          ctx.fillStyle = pal.ink;
          ctx.fillRect(vx - halfW - thick, springY, thick, botY - springY);
          ctx.fillRect(vx + halfW, springY, thick, botY - springY);
          ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.4;
          for (let f = 0.25; f <= 0.75; f += 0.25) {
            ctx.beginPath();
            ctx.moveTo(vx - halfW - thick * f, springY + 6); ctx.lineTo(vx - halfW - thick * f, botY);
            ctx.moveTo(vx + halfW + thick * f, springY + 6); ctx.lineTo(vx + halfW + thick * f, botY);
            ctx.stroke();
          }
          // Capital molding
          ctx.fillStyle = pal.bg;
          ctx.fillRect(vx - halfW - thick - 4, springY - 6 * scale, thick + 8, 8 * scale);
          ctx.fillRect(vx + halfW - 4, springY - 6 * scale, thick + 8, 8 * scale);
        }

        // Distant bright sunlit arched portal at vanishing center
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(vx - 28, vy + 24);
        ctx.lineTo(vx - 28, vy - 12);
        ctx.arc(vx, vy - 12, 28, Math.PI, 0, false);
        ctx.lineTo(vx + 28, vy + 24);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        // Crisp double border around architectural plate
        doubleRuleBox(ctx, fx, fy, fw, fh, pal.ink, 6, 2.6, 1.2);
        // Clean plinth title rule in bottom safe zone
        ctx.strokeStyle = U.rgba(pal.ink, 0.55); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(34, 480); ctx.lineTo(W - 34, 480); ctx.stroke();
        ctx.strokeRect(34, 720, W - 68, 4);
      },
    },

    // 06 [L] Copperplate botanical fern & pressed leaf engraving plate
    {
      id: 'eink_06', name: '铜版蕨类标本', layout: 'vertical_right', shape: 'botanical_fern', pal: PALETTES.L1,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        // Classical copperplate herbarium double frame
        doubleRuleBox(ctx, 26, 26, W - 52, H - 52, pal.ink, 7, 2.2, 1);

        // Left botanical specimen scale ruler
        ctx.strokeStyle = U.rgba(pal.ink, 0.55); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(52, 74); ctx.lineTo(52, 650); ctx.stroke();
        for (let y = 74; y <= 650; y += 16) {
          const longTick = ((y - 74) % 64 === 0);
          ctx.beginPath(); ctx.moveTo(52, y); ctx.lineTo(52 + (longTick ? 12 : 6), y); ctx.stroke();
        }

        // Soft shaded plate wash behind fern
        ctx.fillStyle = U.rgba(pal.bg2, 0.72);
        ctx.fillRect(72, 64, 326, 616);
        ctx.strokeStyle = U.rgba(pal.ink, 0.35); ctx.lineWidth = 1;
        ctx.strokeRect(72, 64, 326, 616);

        // Helper to draw a detailed copperplate fern frond along a quadratic spine
        function drawFrond(p0, pc, p1, pairs, maxLen, flipAngle = 0) {
          // Rachis stem
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(pc[0], pc[1], p1[0], p1[1]); ctx.stroke();

          for (let i = 1; i <= pairs; i++) {
            const t = i / (pairs + 1.2);
            const omt = 1 - t;
            const sx = omt * omt * p0[0] + 2 * omt * t * pc[0] + t * t * p1[0];
            const sy = omt * omt * p0[1] + 2 * omt * t * pc[1] + t * t * p1[1];
            const tx = 2 * omt * (pc[0] - p0[0]) + 2 * t * (p1[0] - pc[0]);
            const ty = 2 * omt * (pc[1] - p0[1]) + 2 * t * (p1[1] - pc[1]);
            const ang = Math.atan2(ty, tx);
            const env = Math.sin(Math.pow(t, 0.72) * Math.PI);
            const pLen = maxLen * (0.22 + 0.85 * env);

            for (const side of [-1, 1]) {
              const pAng = ang + side * (1.16 - t * 0.35) + flipAngle;
              const ex = sx + Math.cos(pAng) * pLen;
              const ey = sy + Math.sin(pAng) * pLen;
              const mx = (sx + ex) * 0.5 + Math.cos(pAng - side * 0.5) * pLen * 0.14;
              const my = (sy + ey) * 0.5 + Math.sin(pAng - side * 0.5) * pLen * 0.14;
              // Leaf pinna silhouette (dark ink with bright midrib)
              ctx.fillStyle = pal.ink;
              ctx.beginPath();
              ctx.moveTo(sx, sy);
              ctx.quadraticCurveTo(mx + Math.cos(pAng - Math.PI * 0.5) * pLen * 0.16, my + Math.sin(pAng - Math.PI * 0.5) * pLen * 0.16, ex, ey);
              ctx.quadraticCurveTo(mx + Math.cos(pAng + Math.PI * 0.5) * pLen * 0.14, my + Math.sin(pAng + Math.PI * 0.5) * pLen * 0.14, sx, sy);
              ctx.closePath();
              ctx.fill();
              // Fine engraved bright vein & notches
              ctx.strokeStyle = pal.bg; ctx.lineWidth = 0.9;
              ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
            }
          }
        }

        // Main sweeping primary fern frond
        drawFrond([224, 640], [186, 360], [268, 92], 21, 118);
        // Secondary shorter angled frond
        drawFrond([226, 636], [286, 480], [362, 266], 14, 72);
        // Tertiary delicate left sprig
        drawFrond([220, 638], [134, 520], [116, 344], 12, 54);

        // Unfurling spiral fiddlehead crozier at base
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(222, 640);
        ctx.bezierCurveTo(256, 586, 304, 542, 316, 504);
        ctx.stroke();
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 3.1; a += 0.12) {
          const r = 18 * Math.exp(-0.22 * a);
          const fx = 304 + Math.cos(a - 0.5) * r;
          const fy = 496 + Math.sin(a - 0.5) * r;
          if (a === 0) ctx.moveTo(fx, fy); else ctx.lineTo(fx, fy);
        }
        ctx.stroke();

        // Root rhizome fibers at bottom
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4;
        for (let k = -6; k <= 6; k++) {
          ctx.beginPath();
          ctx.moveTo(222, 638);
          ctx.quadraticCurveTo(222 + k * 9, 654, 222 + k * 14 + (rng() - 0.5) * 8, 672);
          ctx.stroke();
        }

        // Herbarium specimen plate label box bottom-left
        ctx.fillStyle = pal.bg;
        ctx.fillRect(86, 616, 102, 50);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
        ctx.strokeRect(86, 616, 102, 50);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(96, 628, 48, 7);
        ctx.fillRect(96, 642, 78, 4);
        ctx.fillRect(96, 651, 62, 4);

        // Vertical framed title column on `vertical_right`
        const z = U.SAFE_ZONES.vertical_right;
        doubleRuleBox(ctx, z.x - 10, z.y - 12, z.w + 20, z.h + 24, pal.ink, 5, 2, 0.9);
        // Tiny botanical cross-mark below title column
        U.drawRegistrationMark(ctx, z.x + z.w * 0.5, 624, 14, pal.ink, 0.65);
        U.drawMicroBarcode(ctx, z.x - 4, 656, z.w + 8, 22, pal.ink, 606);
      },
    },

    // 07 [D] Swiss monochrome kinetic optical louver / vertical slit-scan grating (full-height left + vertical_right Swiss column)
    {
      id: 'eink_07', name: '瑞士光学格栅', layout: 'vertical_right', shape: 'kinetic_louver', pal: PALETTES.D4,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Full-height Swiss kinetic optical slit-scan grating occupying left two-thirds (x = 28..404, y = 28..728)
        const x0 = 28, y0 = 28, pw = 376, ph = H - 56;
        const rows = 56;
        const stepY = ph / rows;
        // 3 vertical phase-shifted harmonic interference columns creating folded sculptural optical ribbons!
        const cols = [
          { x: x0, w: 120, f1: 2.2, f2: 0.8, ph: 0.3 },
          { x: x0 + 126, w: 122, f1: 1.7, f2: 1.2, ph: 2.0 },
          { x: x0 + 254, w: 122, f1: 2.7, f2: 0.9, ph: 3.9 },
        ];
        for (const col of cols) {
          for (let i = 0; i < rows; i++) {
            const t = i / (rows - 1);
            const wave = 0.5 + 0.45 * Math.sin(t * Math.PI * 2 * col.f1 + col.ph) * Math.cos(t * Math.PI * col.f2);
            const barH = Math.max(1.5, stepY * (0.10 + 0.82 * wave));
            const by = y0 + i * stepY + (stepY - barH) * 0.5;
            ctx.fillStyle = pal.ink;
            ctx.fillRect(col.x, by, col.w, barH);
          }
        }

        // Sharp Swiss vertical architectural rules framing `vertical_right` title strip
        ctx.fillStyle = pal.ink;
        ctx.fillRect(412, 28, 4, H - 56);
        ctx.fillRect(420, 28, 1.4, H - 56);
        ctx.strokeStyle = U.rgba(pal.ink, 0.55); ctx.lineWidth = 1.6;
        ctx.strokeRect(426, 28, 146, H - 56);

        // Crisp Swiss technical telemetry footer strictly below `vertical_right` safe zone (y = 548..716)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(436, 548, 126, 3);
        U.drawRegistrationMark(ctx, 499, 600, 18, pal.ink, 0.88);
        U.drawMicroBarcode(ctx, 438, 646, 122, 46, pal.ink, 707);
      },
    },

    // 08 [L] Minimalist sailboat & rippling woodblock water lines
    {
      id: 'eink_08', name: '木刻帆影水纹', layout: 'top_right', shape: 'woodblock_sailboat', pal: PALETTES.L2,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Subtle woodblock frame border
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
        ctx.strokeRect(24, 24, W - 48, H - 48);

        // Horizon line at y = 472
        const hy = 472;
        // Distant low rocky headland silhouette on far right horizon
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(392, hy); ctx.lineTo(432, hy - 22); ctx.lineTo(486, hy - 30);
        ctx.lineTo(540, hy - 14); ctx.lineTo(576, hy); ctx.closePath();
        ctx.fill();

        // Gaff-rigged sailboat positioned left-of-center (x = 56..330, y = 114..472)
        const mx = 186;
        // Mast & gaff spar
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(mx, 126); ctx.lineTo(mx, hy - 20); ctx.stroke();
        // Mainsail (large bright-paper sail with black woodcut seams & shadowed belly)
        ctx.beginPath();
        ctx.moveTo(mx + 4, 152);
        ctx.quadraticCurveTo(mx + 96, 212, mx + 136, 422);
        ctx.lineTo(mx + 4, 434);
        ctx.closePath();
        ctx.fillStyle = pal.ink;
        ctx.fill();
        // Carve crisp curved white canvas seam panels inside mainsail
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.2;
        for (let sy = 196; sy < 420; sy += 26) {
          const frac = (sy - 152) / 282;
          ctx.beginPath();
          ctx.moveTo(mx + 6, sy);
          ctx.quadraticCurveTo(mx + 46 * frac, sy - 6, mx + 134 * frac, sy - 2);
          ctx.stroke();
        }

        // Jib foresail (outlined + crisp diagonal woodcut hatch)
        const jibPath = (c) => {
          c.beginPath();
          c.moveTo(mx - 6, 174);
          c.quadraticCurveTo(mx - 58, 304, mx - 116, 426);
          c.lineTo(mx - 6, 434);
          c.closePath();
        };
        jibPath(ctx);
        ctx.fillStyle = pal.bg; ctx.fill();
        hatchPath(ctx, U, jibPath, { x: 64, y: 170, w: 128, h: 270 }, -24, 7.5, pal.ink, 0.72, 801);
        jibPath(ctx);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6; ctx.stroke();

        // Stays & fluttering masthead pennant
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(mx, 134); ctx.lineTo(mx - 120, 444);
        ctx.moveTo(mx, 134); ctx.lineTo(mx + 140, 432);
        ctx.stroke();
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(mx, 126); ctx.lineTo(mx - 44, 134); ctx.lineTo(mx - 34, 141); ctx.lineTo(mx, 142);
        ctx.closePath(); ctx.fill();

        // Sleek dark hull & bowsprit
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(mx - 122, 442); ctx.lineTo(mx + 138, 442);
        ctx.lineTo(mx + 118, hy); ctx.lineTo(mx - 92, hy);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(mx - 102, 454); ctx.lineTo(mx + 124, 454); ctx.stroke();

        // Carved horizontal woodblock water lines & inverted sail reflection (y = 472..732)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(24, hy, W - 48, 3);
        for (let row = 0; row < 28; row++) {
          const y = hy + 8 + row * 9;
          const depth = row / 28;
          // Dark sail/hull reflection bars rippling vertically under sailboat
          const reflHalf = Math.max(12, (132 - row * 3.8) + Math.sin(row * 1.4) * 18);
          ctx.fillStyle = pal.ink;
          ctx.fillRect(mx - reflHalf * 0.72, y, reflHalf * 1.65, 2.2 + depth * 2.8);
          // Surrounding carved horizontal water ripples across full width
          ctx.fillStyle = U.rgba(pal.ink, 0.25 + depth * 0.55);
          let wx = 30;
          while (wx < W - 36) {
            const seg = 18 + rng() * (46 + depth * 40);
            if (Math.abs(wx - mx) > reflHalf * 0.9 || row > 18) {
              ctx.fillRect(wx, y + 1, Math.min(seg, W - 30 - wx), 1.4 + depth * 1.4);
            }
            wx += seg + 12 + rng() * 26;
          }
        }
      },
    },

    // 09 [D] Inverted Penguin Classics tri-band horizontal edition
    {
      id: 'eink_09', name: '三段经典版式', layout: 'center', shape: 'penguin_triband', pal: PALETTES.D1,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        // Upper bright ivory/silver editorial band (y = 26..238)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(26, 26, W - 52, 212);
        // Architectural diagonal lattice pattern carved in upper band
        ctx.save();
        ctx.beginPath(); ctx.rect(40, 40, W - 80, 184); ctx.clip();
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        for (let d = -300; d < W + 300; d += 22) {
          ctx.beginPath(); ctx.moveTo(d, 40); ctx.lineTo(d + 184, 224); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(d + 184, 40); ctx.lineTo(d, 224); ctx.stroke();
        }
        ctx.restore();
        // Solid central top edition medallion plaque
        ctx.fillStyle = pal.bg;
        ctx.fillRect(190, 92, 220, 80);
        doubleRuleBox(ctx, 196, 98, 208, 68, pal.ink, 5, 2, 1);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(236, 122, 128, 7);
        ctx.fillRect(262, 138, 76, 5);

        // Crisp double rule framing central dark safe zone band (y = 250..506)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(26, 246, W - 52, 3.5);
        ctx.fillRect(26, 254, W - 52, 1.2);
        ctx.fillRect(26, 500, W - 52, 1.2);
        ctx.fillRect(26, 506, W - 52, 3.5);

        // Lower bright editorial band (y = 518..730) with fluted stripes & publisher colophon
        ctx.fillStyle = pal.ink;
        ctx.fillRect(26, 518, W - 52, 212);
        ctx.fillStyle = pal.bg;
        for (let y = 532; y < 718; y += 14) {
          ctx.fillRect(42, y, W - 84, 5);
        }
        // Publisher oval colophon medallion at bottom center (book + stylized geometric owl/emblem)
        ctx.fillStyle = pal.bg;
        ctx.beginPath(); ctx.ellipse(300, 624, 72, 86, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(300, 624, 64, 78, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(300, 624, 56, 70, 0, 0, Math.PI * 2); ctx.stroke();
        // Crisp open book geometric monogram inside colophon
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(300, 600); ctx.lineTo(260, 588); ctx.lineTo(260, 648); ctx.lineTo(300, 660);
        ctx.lineTo(340, 648); ctx.lineTo(340, 588); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(300, 598); ctx.lineTo(300, 662); ctx.stroke();
        for (let ly = 602; ly <= 640; ly += 10) {
          ctx.beginPath();
          ctx.moveTo(268, ly); ctx.lineTo(292, ly + 6);
          ctx.moveTo(332, ly); ctx.lineTo(308, ly + 6);
          ctx.stroke();
        }
      },
    },

    // 10 [L] Spiral staircase architectural plan from above
    {
      id: 'eink_10', name: '旋梯俯视测绘', layout: 'bottom', shape: 'spiral_staircase', pal: PALETTES.L3,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Architectural drafting sheet border & grid ticks
        doubleRuleBox(ctx, 24, 24, W - 48, H - 48, pal.ink, 6, 2, 0.9);
        ctx.strokeStyle = U.rgba(pal.ink, 0.14); ctx.lineWidth = 1;
        for (let x = 60; x < W - 40; x += 32) {
          ctx.beginPath(); ctx.moveTo(x, 32); ctx.lineTo(x, 474); ctx.stroke();
        }
        for (let y = 52; y < 474; y += 32) {
          ctx.beginPath(); ctx.moveTo(32, y); ctx.lineTo(W - 32, y); ctx.stroke();
        }

        // Architectural spiral stair plan centered in upper frame (cx=300, cy=252)
        const cx = 300, cy = 252, rOut = 198, rIn = 46;
        // Heavy outer circular masonry stairwell wall (with diagonal architectural cut hatch)
        const wallPath = (c) => {
          c.beginPath();
          c.arc(cx, cy, rOut + 18, 0, Math.PI * 2);
          c.arc(cx, cy, rOut, 0, Math.PI * 2, true);
        };
        wallPath(ctx); ctx.fillStyle = pal.bg2; ctx.fill();
        hatchPath(ctx, U, wallPath, { x: cx - 220, y: cy - 220, w: 440, h: 440 }, 45, 5.5, pal.ink, 0.85, 1001);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(cx, cy, rOut + 18, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, rOut, 0, Math.PI * 2); ctx.stroke();

        // 24 radial wedge stair treads stepping smoothly in elevation shading
        const treads = 24;
        for (let i = 0; i < treads; i++) {
          const a0 = -Math.PI * 0.5 + (i / treads) * Math.PI * 2;
          const a1 = -Math.PI * 0.5 + ((i + 1) / treads) * Math.PI * 2;
          const tPath = (c) => {
            c.beginPath();
            c.moveTo(cx + Math.cos(a0) * rIn, cy + Math.sin(a0) * rIn);
            c.lineTo(cx + Math.cos(a0) * rOut, cy + Math.sin(a0) * rOut);
            c.arc(cx, cy, rOut, a0, a1);
            c.lineTo(cx + Math.cos(a1) * rIn, cy + Math.sin(a1) * rIn);
            c.arc(cx, cy, rIn, a1, a0, true);
            c.closePath();
          };
          const depth = i / (treads - 1);
          tPath(ctx);
          if (i < 6) {
            ctx.fillStyle = pal.ink;
            ctx.fill();
          } else if (i < 13) {
            ctx.fillStyle = pal.bg2;
            ctx.fill();
            hatchPath(ctx, U, tPath, { x: cx - rOut, y: cy - rOut, w: rOut * 2, h: rOut * 2 },
              (a0 * 180) / Math.PI + 90, 4.5 + (i - 6) * 0.6, pal.ink, 0.72, 1010 + i);
          } else {
            ctx.fillStyle = U.mixHex(pal.bg, pal.bg2, (1 - depth) * 0.65);
            ctx.fill();
          }
          tPath(ctx);
          ctx.strokeStyle = i < 6 ? pal.bg : pal.ink;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Nosing dashed line offset slightly per tread
          ctx.strokeStyle = i < 6 ? U.rgba(pal.bg, 0.45) : U.rgba(pal.ink, 0.35);
          ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a0 + 0.04) * (rIn + 6), cy + Math.sin(a0 + 0.04) * (rIn + 6));
          ctx.lineTo(cx + Math.cos(a0 + 0.04) * (rOut - 6), cy + Math.sin(a0 + 0.04) * (rOut - 6));
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Crisp walking-line arrow spiral + hollow octagonal stairwell core
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(cx, cy, (rIn + rOut) * 0.54, -Math.PI * 0.35, Math.PI * 1.15); ctx.stroke();
        // Hollow core octagon
        ctx.fillStyle = pal.bg;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
          const px = cx + Math.cos(a) * rIn, py = cy + Math.sin(a) * rIn;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3; ctx.stroke();
        // Inner newel crosshair
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx - 16, cy); ctx.lineTo(cx + 16, cy);
        ctx.moveTo(cx, cy - 16); ctx.lineTo(cx, cy + 16);
        ctx.stroke();

        // Architectural section cut line A—A across stairwell
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8;
        ctx.setLineDash([14, 6, 3, 6]);
        ctx.beginPath(); ctx.moveTo(46, cy); ctx.lineTo(W - 46, cy); ctx.stroke();
        ctx.setLineDash([]);
        // Section arrowheads
        ctx.fillStyle = pal.ink;
        ctx.beginPath(); ctx.moveTo(46, cy); ctx.lineTo(62, cy - 8); ctx.lineTo(62, cy + 8); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(W - 46, cy); ctx.lineTo(W - 62, cy - 8); ctx.lineTo(W - 62, cy + 8); ctx.closePath(); ctx.fill();

        // Architectural title block separator above `bottom` safe zone
        ctx.fillStyle = pal.ink;
        ctx.fillRect(30, 476, W - 60, 2.5);
        ctx.fillRect(30, 482, W - 60, 1);
        // Tiny scale bar in top-left corner
        for (let s = 0; s < 5; s++) {
          ctx.fillStyle = s % 2 === 0 ? pal.ink : pal.bg;
          ctx.fillRect(46 + s * 16, 48, 16, 7);
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 1;
          ctx.strokeRect(46 + s * 16, 48, 16, 7);
        }
      },
    },

    // 11 [L] Typewriter manuscript page with margin redline/bracket & carriage scale
    {
      id: 'eink_11', name: '打字机手稿页', layout: 'top', shape: 'typewriter_ms', pal: PALETTES.L0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Top typewriter carriage scale ruler (above safe zone, y = 14..32)
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(40, 26); ctx.lineTo(W - 40, 26); ctx.stroke();
        for (let x = 40; x <= W - 40; x += 8) {
          const major = ((x - 40) % 40 === 0);
          ctx.beginPath(); ctx.moveTo(x, 26); ctx.lineTo(x, major ? 12 : 19); ctx.stroke();
        }
        // Carriage pointer triangle
        ctx.fillStyle = pal.ink;
        ctx.beginPath(); ctx.moveTo(418, 26); ctx.lineTo(411, 14); ctx.lineTo(425, 14); ctx.closePath(); ctx.fill();

        // Double vertical margin rule on left (below top safe zone)
        ctx.strokeStyle = U.rgba(pal.ink, 0.55); ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(88, 266); ctx.lineTo(88, 728);
        ctx.moveTo(94, 266); ctx.lineTo(94, 728);
        ctx.stroke();

        // Bold separator rule beneath `top` safe zone
        ctx.fillStyle = pal.ink;
        ctx.fillRect(40, 262, W - 80, 3);

        // Monospaced typewriter draft block 1 (y = 288..452)
        const drawTypedPara = (x, y, lines, maxCols) => {
          for (let r = 0; r < lines; r++) {
            const yy = y + r * 20;
            const cols = r === lines - 1 ? Math.floor(maxCols * 0.58) : maxCols - Math.floor(rng() * 7);
            const indent = r === 0 ? 4 : 0;
            for (let c = indent; c < cols; c++) {
              if (rng() < 0.16) continue; // word space
              const gx = x + c * 9.5;
              ctx.fillStyle = U.rgba(pal.ink, 0.62 + rng() * 0.32); // uneven ribbon strike!
              ctx.fillRect(gx, yy, 6.2, 8.5);
            }
          }
        };
        drawTypedPara(114, 290, 7, 44);

        // Proofreader's heavy editorial strikethrough & insertion caret on line 4
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(228, 354); ctx.lineTo(436, 354); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(234, 349); ctx.lineTo(428, 359); ctx.stroke();
        // Margin editorial bracket & note box on left margin
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(76, 326); ctx.lineTo(62, 326); ctx.lineTo(62, 412); ctx.lineTo(76, 412);
        ctx.stroke();
        ctx.fillStyle = pal.ink;
        ctx.fillRect(36, 360, 18, 18);

        // Centered asterisk scene break * * *
        for (const ax of [266, 300, 334]) {
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8;
          for (let a = 0; a < 3; a++) {
            const rad = (a * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(ax - Math.cos(rad) * 7, 456 - Math.sin(rad) * 7);
            ctx.lineTo(ax + Math.cos(rad) * 7, 456 + Math.sin(rad) * 7);
            ctx.stroke();
          }
        }

        // Typed block 2 (y = 482..680) + boxed pull-quote cutout
        drawTypedPara(114, 482, 5, 44);
        // Boxed proofreader stamp block
        ctx.fillStyle = pal.ink;
        ctx.fillRect(114, 594, 424, 96);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(122, 602, 408, 80);
        U.drawWoodcutHatch(ctx, 128, 608, 112, 68, 45, 5.5, pal.ink, 0.55, 1102);
        drawFauxCopy(ctx, 256, 618, 258, 4, 15, 5, pal.ink, rng, { ragged: true });

        // Bottom page footer & folded dog-ear corner at bottom-right
        ctx.fillStyle = pal.bg2;
        ctx.beginPath(); ctx.moveTo(526, H); ctx.lineTo(W, 682); ctx.lineTo(526, 682); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(526, H); ctx.lineTo(526, 682); ctx.lineTo(W, 682); ctx.stroke();
      },
    },

    // 12 [D] Vintage mechanical clockwork / escapement blueprint schematic (full-width movement below dark `top` header)
    {
      id: 'eink_12', name: '钟表擒纵蓝图', layout: 'top', shape: 'clockwork_escapement', pal: PALETTES.D3,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        doubleRuleBox(ctx, 22, 22, W - 44, H - 44, pal.ink, 6, 2, 0.9);

        // Luminous engraved brass-plate horological diagram bed occupying y = 266..726!
        const mx = 32, my = 266, mw = W - 64, mh = 458;
        ctx.save();
        ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
        ctx.fillStyle = U.mixHex(pal.bg, pal.ink, 0.14);
        ctx.fillRect(mx, my, mw, mh);
        // Fine millimeter blueprint drafting grid
        ctx.strokeStyle = U.rgba(pal.ink, 0.18); ctx.lineWidth = 1;
        for (let x = mx; x <= mx + mw; x += 22) { ctx.beginPath(); ctx.moveTo(x, my); ctx.lineTo(x, my + mh); ctx.stroke(); }
        for (let y = my; y <= my + mh; y += 22) { ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx + mw, y); ctx.stroke(); }

        // Precision spoked mechanical spur gear drawer (cut-out horological wheels, NOT blank orbs!)
        function drawSpokedGear(cx, cy, rOuter, rInner, teeth, spokes, filledRim) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.beginPath();
          const toothDepth = Math.max(7, rOuter * 0.11);
          const rRoot = rOuter - toothDepth;
          for (let i = 0; i < teeth; i++) {
            const a0 = (i / teeth) * Math.PI * 2;
            const a1 = a0 + (0.22 / teeth) * Math.PI * 2;
            const a2 = a0 + (0.48 / teeth) * Math.PI * 2;
            const a3 = a0 + (0.72 / teeth) * Math.PI * 2;
            if (i === 0) ctx.moveTo(Math.cos(a0) * rRoot, Math.sin(a0) * rRoot);
            else ctx.lineTo(Math.cos(a0) * rRoot, Math.sin(a0) * rRoot);
            ctx.lineTo(Math.cos(a1) * rOuter, Math.sin(a1) * rOuter);
            ctx.lineTo(Math.cos(a2) * rOuter, Math.sin(a2) * rOuter);
            ctx.lineTo(Math.cos(a3) * rRoot, Math.sin(a3) * rRoot);
          }
          ctx.closePath();
          if (filledRim) {
            ctx.fillStyle = pal.ink; ctx.fill();
            ctx.fillStyle = pal.bg;
            for (let s = 0; s < spokes; s++) {
              const sa0 = (s / spokes) * Math.PI * 2 + 0.16;
              const sa1 = ((s + 1) / spokes) * Math.PI * 2 - 0.16;
              ctx.beginPath();
              ctx.arc(0, 0, rRoot * 0.78, sa0, sa1);
              ctx.arc(0, 0, rInner, sa1, sa0, true);
              ctx.closePath(); ctx.fill();
            }
          } else {
            ctx.fillStyle = U.mixHex(pal.bg, pal.ink, 0.35); ctx.fill();
            ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6; ctx.stroke();
            ctx.fillStyle = pal.bg;
            ctx.beginPath(); ctx.arc(0, 0, rRoot * 0.76, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = pal.ink; ctx.lineWidth = 2; ctx.stroke();
            for (let s = 0; s < spokes; s++) {
              const sa = (s / spokes) * Math.PI * 2;
              ctx.beginPath();
              ctx.moveTo(Math.cos(sa) * rInner, Math.sin(sa) * rInner);
              ctx.lineTo(Math.cos(sa) * rRoot * 0.78, Math.sin(sa) * rRoot * 0.78);
              ctx.lineWidth = 6; ctx.stroke();
            }
          }
          ctx.fillStyle = pal.ink;
          ctx.beginPath(); ctx.arc(0, 0, rInner * 0.62, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = pal.bg;
          ctx.beginPath(); ctx.arc(0, 0, rInner * 0.28, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = U.rgba(pal.ink, 0.55); ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-rOuter - 16, 0); ctx.lineTo(rOuter + 16, 0);
          ctx.moveTo(0, -rOuter - 16); ctx.lineTo(0, rOuter + 16);
          ctx.stroke();
          ctx.restore();
        }

        // Bold interlocking watch caliber gear train spanning full lower plate
        drawSpokedGear(178, 434, 138, 34, 34, 6, true);
        drawSpokedGear(418, 404, 102, 26, 26, 5, false);
        drawSpokedGear(362, 594, 92, 24, 22, 5, true);
        drawSpokedGear(114, 626, 74, 18, 18, 4, true);

        // Sculptural bright engraved mechanical watch bridge plate spanning across movement
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(46, 514); ctx.lineTo(208, 412); ctx.lineTo(398, 566); ctx.lineTo(548, 526);
        ctx.lineTo(548, 574); ctx.lineTo(366, 626); ctx.lineTo(174, 464); ctx.lineTo(46, 564);
        ctx.closePath(); ctx.fill();
        // Slotted jewel-bearing screws & Geneva stripes along bridge
        for (const [sx, sy] of [[86, 536], [178, 434], [362, 594], [512, 554]]) {
          ctx.fillStyle = pal.bg;
          ctx.beginPath(); ctx.arc(sx, sy, 11, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(sx - 8, sy - 4); ctx.lineTo(sx + 8, sy + 4); ctx.stroke();
        }
        // Swiss anchor escapement fork engaging upper-right gear
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 5.5;
        ctx.beginPath();
        ctx.moveTo(486, 304); ctx.lineTo(542, 342); ctx.lineTo(516, 464);
        ctx.moveTo(542, 342); ctx.lineTo(474, 380);
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(mx, my, mw, mh);
      },
    },

    // 13 [D] Carved linocut pine forest trunks silhouette in luminous winter snow-mist
    {
      id: 'eink_13', name: '麻胶版松林雾', layout: 'top', shape: 'linocut_pines', pal: PALETTES.D0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // High-contrast Nordic linocut forest below `top` safe zone (y = 266..726)
        const fy = 266, fh = 460;
        ctx.save();
        ctx.beginPath(); ctx.rect(28, fy, W - 56, fh); ctx.clip();

        // Blazing bright winter mist backdrop so stark black carved pine silhouettes pop dramatically!
        const fogG = ctx.createLinearGradient(0, fy, 0, fy + fh);
        fogG.addColorStop(0, pal.ink);
        fogG.addColorStop(0.72, pal.ink);
        fogG.addColorStop(1, U.mixHex(pal.bg, pal.ink, 0.72));
        ctx.fillStyle = fogG;
        ctx.fillRect(28, fy, W - 56, fh);

        // Crisp linoleum horizontal mist-chisel gouges carved across luminous winter sky
        for (let y = fy + 10; y < fy + fh - 40; y += 11) {
          ctx.fillStyle = U.rgba(pal.bg, y < fy + 110 ? 0.28 : 0.16);
          let x = 28;
          while (x < W - 28) {
            const seg = 18 + rng() * 64;
            if (rng() < 0.42) ctx.fillRect(x, y, seg, 2);
            x += seg + 14 + rng() * 24;
          }
        }

        // Distant slender pale gray trunks receding into fog
        for (let i = 0; i < 15; i++) {
          const tx = 44 + i * 36 + (rng() - 0.5) * 14;
          const tw = 4 + rng() * 5;
          ctx.fillStyle = U.rgba(pal.bg, 0.34);
          ctx.fillRect(tx, fy + 16, tw, fh - 36);
        }

        // Foreground & midground bold stark-black carved pine trunks with white bark highlights & conifer boughs
        const trunks = [
          { x: 64, w: 28, top: fy }, { x: 138, w: 18, top: fy + 26 },
          { x: 214, w: 36, top: fy }, { x: 304, w: 22, top: fy + 18 },
          { x: 386, w: 34, top: fy }, { x: 472, w: 20, top: fy + 32 },
          { x: 536, w: 28, top: fy + 6 },
        ];
        for (const tr of trunks) {
          ctx.fillStyle = pal.bg;
          ctx.beginPath();
          ctx.moveTo(tr.x - tr.w * 0.42, tr.top);
          ctx.lineTo(tr.x + tr.w * 0.42, tr.top);
          ctx.lineTo(tr.x + tr.w * 0.60, fy + fh);
          ctx.lineTo(tr.x - tr.w * 0.60, fy + fh);
          ctx.closePath(); ctx.fill();
          // Crisp carved white vertical bark slivers
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
          for (let by = tr.top + 14; by < fy + fh - 16; by += 18 + rng() * 12) {
            ctx.beginPath();
            ctx.moveTo(tr.x + tr.w * 0.24, by);
            ctx.lineTo(tr.x + tr.w * 0.30, by + 10);
            ctx.stroke();
          }
          // Jagged black pine needle boughs jutting from upper trunk
          for (let k = 0; k < 3; k++) {
            const by = tr.top + 26 + k * 52 + rng() * 14;
            for (const dir of [-1, 1]) {
              ctx.fillStyle = pal.bg;
              ctx.beginPath();
              ctx.moveTo(tr.x, by);
              ctx.lineTo(tr.x + dir * (38 + rng() * 34), by + 18);
              ctx.lineTo(tr.x + dir * 20, by + 25);
              ctx.lineTo(tr.x, by + 14);
              ctx.closePath(); ctx.fill();
            }
          }
        }

        // Snowy white hillside drift curving across forest floor with dark jagged fern tufts
        ctx.fillStyle = pal.bg;
        ctx.beginPath();
        ctx.moveTo(28, fy + fh);
        for (let x = 28; x <= W - 28; x += 22) {
          ctx.lineTo(x, fy + fh - 26 - (rng() * 30));
        }
        ctx.lineTo(W - 28, fy + fh);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        doubleRuleBox(ctx, 28, fy, W - 56, fh, pal.ink, 5, 2.4, 1);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(28, 24, W - 56, 3);
      },
    },

    // 14 [L] Japanese woodblock wave crest (Hokusai-inspired carved foam lines, NO sun/moon!)
    {
      id: 'eink_14', name: '浮世绘刻板浪', layout: 'top_right', shape: 'ukiyoe_wave', pal: PALETTES.L1,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        doubleRuleBox(ctx, 22, 22, W - 44, H - 44, pal.ink, 6, 2.2, 1);

        ctx.save();
        ctx.beginPath(); ctx.rect(28, 28, W - 56, H - 56); ctx.clip();

        // Distant second smaller wave ridge sweeping lower right
        ctx.fillStyle = pal.bg2;
        ctx.beginPath();
        ctx.moveTo(220, 730);
        ctx.quadraticCurveTo(390, 440, 576, 510);
        ctx.lineTo(576, 730); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        for (let k = 0; k < 10; k++) {
          ctx.beginPath();
          ctx.moveTo(240 + k * 14, 730);
          ctx.quadraticCurveTo(400 + k * 12, 470 + k * 20, 576, 520 + k * 22);
          ctx.stroke();
        }

        // Great curling primary wave surging from bottom-left up toward center-left (x=24..450, y=220..730)
        // Outer dark wave body
        const waveBody = (c) => {
          c.beginPath();
          c.moveTo(24, 732);
          c.lineTo(24, 380);
          c.bezierCurveTo(60, 210, 240, 178, 376, 276);
          c.bezierCurveTo(324, 260, 260, 286, 264, 344);
          c.bezierCurveTo(270, 434, 412, 472, 574, 650);
          c.lineTo(574, 732);
          c.closePath();
        };
        waveBody(ctx);
        ctx.fillStyle = pal.ink;
        ctx.fill();

        // Carve sweeping parallel ukiyo-e white water-rib stripes following the wave arc!
        ctx.save();
        waveBody(ctx);
        ctx.clip();
        for (let r = 0; r < 18; r++) {
          const off = r * 17;
          ctx.strokeStyle = r % 2 === 0 ? pal.bg : U.rgba(pal.bg, 0.55);
          ctx.lineWidth = r % 3 === 0 ? 5.5 : 2.6;
          ctx.beginPath();
          ctx.moveTo(10, 430 + off * 1.1);
          ctx.bezierCurveTo(95, 250 + off * 0.9, 224, 240 + off * 1.1, 380, 360 + off * 1.3);
          ctx.bezierCurveTo(454, 420 + off * 1.3, 520, 510 + off * 1.1, 588, 660 + off);
          ctx.stroke();
        }
        ctx.restore();

        // Crisp bright white breaking foam crest & clawed fingers curling over the wave peak
        ctx.fillStyle = pal.bg;
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2.4;
        const claws = [
          [116, 254, 170, 206, 182, 248],
          [168, 232, 238, 190, 236, 240],
          [224, 226, 304, 204, 286, 252],
          [274, 238, 360, 234, 330, 278],
          [314, 258, 398, 272, 356, 308],
          [340, 284, 420, 316, 372, 336],
        ];
        for (const [x1, y1, x2, y2, x3, y3] of claws) {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.quadraticCurveTo((x1 + x2) * 0.5, y2 - 14, x2, y2);
          ctx.quadraticCurveTo((x2 + x3) * 0.5, y2 + 12, x3, y3);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        // Woodblock sea-spray flecks above crest (staying clear of `top_right` safe zone!)
        ctx.fillStyle = pal.ink;
        for (let i = 0; i < 24; i++) {
          const sx = 46 + rng() * 360;
          const sy = 156 + rng() * 140;
          if (sx > 125 && sy < 258) continue;
          ctx.beginPath();
          ctx.ellipse(sx, sy, 2.2 + rng() * 3, 1.5 + rng() * 2, rng() * Math.PI, 0, Math.PI * 2);
          ctx.fill();
        }

        // Foreground curling secondary dark wave at bottom-left
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(24, 732); ctx.lineTo(24, 594);
        ctx.quadraticCurveTo(136, 514, 256, 614);
        ctx.quadraticCurveTo(190, 622, 212, 732);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.4;
        for (let k = 0; k < 5; k++) {
          ctx.beginPath();
          ctx.moveTo(30, 624 + k * 20);
          ctx.quadraticCurveTo(126, 566 + k * 20, 212, 634 + k * 18);
          ctx.stroke();
        }
        ctx.restore();
      },
    },

    // 15 [L] Library catalog index card with stamped Dewey grid & bottom punch hole
    {
      id: 'eink_15', name: '图书馆目录卡', layout: 'center', shape: 'library_catalog', pal: PALETTES.L4,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Subtle aged card perimeter & rounded card corners
        ctx.fillStyle = pal.ink;
        ctx.fillRect(0, 0, W, 16);
        ctx.fillRect(0, H - 16, W, 16);

        // Top heavy index header grid (y = 32..244)
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(34, 34, W - 68, H - 68);

        // Classic library catalog double vertical margin lines at x = 110, 117
        ctx.strokeStyle = U.rgba(pal.ink, 0.72); ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(110, 34); ctx.lineTo(110, 256);
        ctx.moveTo(117, 34); ctx.lineTo(117, 256);
        ctx.moveTo(110, 502); ctx.lineTo(110, H - 34);
        ctx.moveTo(117, 502); ctx.lineTo(117, H - 34);
        ctx.stroke();

        // Ruled horizontal catalog lines top & bottom (leaving `center` completely clean!)
        ctx.strokeStyle = U.rgba(pal.ink, 0.34); ctx.lineWidth = 1.2;
        for (let y = 78; y <= 246; y += 28) {
          ctx.beginPath(); ctx.moveTo(34, y); ctx.lineTo(W - 34, y); ctx.stroke();
        }
        for (let y = 514; y <= 682; y += 28) {
          ctx.beginPath(); ctx.moveTo(34, y); ctx.lineTo(W - 34, y); ctx.stroke();
        }

        // Bold Dewey classification block upper-left & stamped cataloging metadata
        ctx.fillStyle = pal.ink;
        ctx.fillRect(46, 50, 52, 16);
        ctx.fillRect(46, 86, 44, 12);
        ctx.fillRect(46, 114, 52, 12);
        // Header index lines on right of margin
        drawFauxCopy(ctx, 134, 54, 408, 6, 28, 7, U.rgba(pal.ink, 0.75), rng, { ragged: true });
        // Stamped "ARCHIVE COPY" rubber box upper right
        ctx.save();
        ctx.translate(454, 152); ctx.rotate(-0.14);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
        ctx.strokeRect(-72, -26, 144, 52);
        ctx.lineWidth = 1;
        ctx.strokeRect(-66, -20, 132, 40);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(-52, -8, 104, 10);
        ctx.fillRect(-38, 7, 76, 6);
        ctx.restore();

        // Lower library checkout date-due grid & barcode (y = 516..636)
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(260, 514); ctx.lineTo(260, 626);
        ctx.moveTo(412, 514); ctx.lineTo(412, 626);
        ctx.stroke();
        drawFauxCopy(ctx, 130, 524, 116, 4, 28, 6, U.rgba(pal.ink, 0.72), rng);
        drawFauxCopy(ctx, 276, 524, 120, 4, 28, 6, U.rgba(pal.ink, 0.72), rng);
        U.drawMicroBarcode(ctx, 428, 526, 124, 38, pal.ink, 1501);
        ctx.fillStyle = pal.ink; ctx.fillRect(428, 578, 92, 8);

        // Classic circular catalog-drawer rod punch hole at bottom center (cx=300, cy=674, r=24)
        ctx.fillStyle = pal.ink;
        ctx.beginPath(); ctx.arc(300, 674, 24, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pal.bg2; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(300, 674, 29, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(300, 674, 32, 0, Math.PI * 2); ctx.stroke();

        // Crisp double rule isolating clean central title panel (`center` safe zone)
        clearSafeBed(ctx, U, 'center', pal, { padX: 16, padY: 12, border: pal.ink, borderW: 2.4, innerBorder: U.rgba(pal.ink, 0.5), gap: 6 });
      },
    },

    // 16 [D] Isometric brutalist concrete tower / Escher-like monochrome stairs
    {
      id: 'eink_16', name: '粗野派阶梯塔', layout: 'top_right', shape: 'brutalist_stairs', pal: PALETTES.D0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Subtle architectural border
        ctx.strokeStyle = U.rgba(pal.ink, 0.45); ctx.lineWidth = 1.6;
        ctx.strokeRect(22, 22, W - 44, H - 44);

        const c30 = Math.cos(Math.PI / 6);
        const s30 = 0.5;
        // Isometric box helper: origin (ox, oy) at front-bottom vertex, dims (dx=right-up, dy=left-up, dz=up)
        function drawIsoBox(ox, oy, dx, dy, dz, hatchLeft = true) {
          const p0 = [ox, oy];
          const pR = [ox + dx * c30, oy - dx * s30];
          const pL = [ox - dy * c30, oy - dy * s30];
          const pB = [ox + (dx - dy) * c30, oy - (dx + dy) * s30];
          const t0 = [p0[0], p0[1] - dz];
          const tR = [pR[0], pR[1] - dz];
          const tL = [pL[0], pL[1] - dz];
          const tB = [pB[0], pB[1] - dz];

          // Top face: stark bright sunlit ivory
          ctx.beginPath();
          ctx.moveTo(t0[0], t0[1]); ctx.lineTo(tR[0], tR[1]); ctx.lineTo(tB[0], tB[1]); ctx.lineTo(tL[0], tL[1]);
          ctx.closePath();
          ctx.fillStyle = pal.ink; ctx.fill();
          ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.6; ctx.stroke();

          // Left face: midtone crosshatched concrete
          const leftFn = (c) => {
            c.beginPath();
            c.moveTo(p0[0], p0[1]); c.lineTo(pL[0], pL[1]); c.lineTo(tL[0], tL[1]); c.lineTo(t0[0], t0[1]);
            c.closePath();
          };
          leftFn(ctx);
          ctx.fillStyle = U.mixHex(pal.bg, pal.ink, 0.42); ctx.fill();
          if (hatchLeft) {
            hatchPath(ctx, U, leftFn, { x: Math.min(pL[0], p0[0]) - 2, y: tL[1] - 2, w: dy * c30 + 6, h: dz + dy * s30 + 6 }, -30, 5.5, pal.bg, 0.65, 1601);
          }
          leftFn(ctx); ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4; ctx.stroke();

          // Right face: deep shadow charcoal with crisp outline
          ctx.beginPath();
          ctx.moveTo(p0[0], p0[1]); ctx.lineTo(pR[0], pR[1]); ctx.lineTo(tR[0], tR[1]); ctx.lineTo(t0[0], t0[1]);
          ctx.closePath();
          ctx.fillStyle = pal.bg; ctx.fill();
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8; ctx.stroke();
        }

        // Draw tiered Escher-like brutalist tower rising from bottom across left & lower-right (keeping top_right clear!)
        ctx.save();
        ctx.beginPath(); ctx.rect(24, 24, W - 48, H - 48); ctx.clip();

        // Back tallest spire on upper-left
        drawIsoBox(108, 376, 94, 88, 270);
        // Recessed vertical slit windows on spire right face
        ctx.fillStyle = pal.ink;
        for (let wy = 148; wy < 310; wy += 28) {
          ctx.fillRect(126, wy, 10, 18);
          ctx.fillRect(150, wy - 14, 10, 18);
        }

        // Mid-tier cantilevered platform
        drawIsoBox(224, 520, 164, 142, 178);
        // Ascending isometric flight of 9 crisp Escher stairs on mid tier!
        for (let s = 0; s < 9; s++) {
          drawIsoBox(358 - s * 14, 492 - s * 16, 48, 22, 18);
        }
        // Lower monumental podium & bridge
        drawIsoBox(288, 728, 250, 220, 152);
        // Foreground stepped stair cascade descending toward bottom-left
        for (let s = 0; s < 8; s++) {
          drawIsoBox(122 + s * 18, 696 - s * 12, 24, 68, 22);
        }
        // Right lower terraced pavilion
        drawIsoBox(448, 646, 128, 96, 172);
        // Deep dark rectangular gallery apertures carved into pavilion
        ctx.fillStyle = pal.bg;
        for (let k = 0; k < 3; k++) {
          ctx.fillRect(464 + k * 28, 502 - k * 16, 16, 54);
        }
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
        for (let k = 0; k < 3; k++) {
          ctx.strokeRect(464 + k * 28, 502 - k * 16, 16, 54);
        }
        ctx.restore();
      },
    },

    // 17 [L] Cross-hatched mountain contour topographic elevation map
    {
      id: 'eink_17', name: '等高线地形图', layout: 'bottom', shape: 'topo_contours', pal: PALETTES.L2,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        const mx = 34, my = 32, mw = W - 68, mh = 434;
        // Map neatline frame with alternating black/white lat-lon border segments
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
        ctx.strokeRect(mx, my, mw, mh);
        ctx.strokeRect(mx + 8, my + 8, mw - 16, mh - 16);
        for (let x = mx + 8; x < mx + mw - 16; x += 48) {
          if (Math.floor((x - mx) / 48) % 2 === 0) {
            ctx.fillStyle = pal.ink;
            ctx.fillRect(x, my, Math.min(48, mx + mw - 8 - x), 8);
            ctx.fillRect(x, my + mh - 8, Math.min(48, mx + mw - 8 - x), 8);
          }
        }
        for (let y = my + 8; y < my + mh - 16; y += 44) {
          if (Math.floor((y - my) / 44) % 2 === 0) {
            ctx.fillStyle = pal.ink;
            ctx.fillRect(mx, y, 8, Math.min(44, my + mh - 8 - y));
            ctx.fillRect(mx + mw - 8, y, 8, Math.min(44, my + mh - 8 - y));
          }
        }

        // Topographic elevation field inside neatline using marching contour rings around 3 peaks
        ctx.save();
        ctx.beginPath(); ctx.rect(mx + 9, my + 9, mw - 18, mh - 18); ctx.clip();

        // Subtle cross-tick cartographic coordinate grid
        ctx.strokeStyle = U.rgba(pal.ink, 0.25); ctx.lineWidth = 1;
        for (let gx = mx + 64; gx < mx + mw - 20; gx += 68) {
          for (let gy = my + 58; gy < my + mh - 20; gy += 68) {
            ctx.beginPath();
            ctx.moveTo(gx - 5, gy); ctx.lineTo(gx + 5, gy);
            ctx.moveTo(gx, gy - 5); ctx.lineTo(gx, gy + 5);
            ctx.stroke();
          }
        }

        // Elevation scalar field: 3 mountain massifs + saddle ridge
        const peaks = [
          { x: 196, y: 184, h: 1.0, sx: 118, sy: 88, rot: -0.35 },
          { x: 418, y: 274, h: 0.92, sx: 126, sy: 92, rot: 0.42 },
          { x: 312, y: 124, h: 0.68, sx: 92, sy: 68, rot: 0.1 },
          { x: 138, y: 364, h: 0.62, sx: 96, sy: 64, rot: -0.2 },
        ];
        function elev(x, y) {
          let z = 0;
          for (const p of peaks) {
            const dx = x - p.x, dy = y - p.y;
            const c = Math.cos(p.rot), s = Math.sin(p.rot);
            const rx = (dx * c + dy * s) / p.sx;
            const ry = (-dx * s + dy * c) / p.sy;
            const warp = 0.14 * Math.sin(rx * 3.1 + ry * 2.3) + 0.08 * Math.cos(rx * 4.5 - ry * 3.2);
            z += p.h * Math.exp(-(rx * rx + ry * ry) + warp);
          }
          return z;
        }

        // Marching squares isolines for crisp authentic topographic contour lines!
        const step = 6;
        const cols = Math.ceil(mw / step);
        const rows = Math.ceil(mh / step);
        const grid = new Float32Array((cols + 1) * (rows + 1));
        for (let r = 0; r <= rows; r++) {
          for (let c = 0; c <= cols; c++) {
            grid[r * (cols + 1) + c] = elev(mx + c * step, my + r * step);
          }
        }

        // Shade high-elevation plateau with subtle woodcut hatching
        ctx.fillStyle = U.rgba(pal.ink, 0.11);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const v = grid[r * (cols + 1) + c];
            if (v > 0.62) ctx.fillRect(mx + c * step, my + r * step, step, step);
          }
        }
        // Shade steepest slope pocket with dense crosshatch lines
        for (let r = 0; r < rows; r += 2) {
          for (let c = 0; c < cols; c += 2) {
            const v = grid[r * (cols + 1) + c];
            if (v > 0.85) {
              ctx.fillStyle = pal.ink;
              ctx.fillRect(mx + c * step, my + r * step, step * 1.4, step * 1.4);
            }
          }
        }

        const levels = 15;
        for (let lv = 1; lv <= levels; lv++) {
          const iso = 0.09 + lv * 0.068;
          const isIndex = (lv % 3 === 0);
          ctx.strokeStyle = isIndex ? pal.ink : U.rgba(pal.ink, 0.56);
          ctx.lineWidth = isIndex ? 2.1 : 1.05;
          ctx.beginPath();
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const i00 = r * (cols + 1) + c;
              const v0 = grid[i00], v1 = grid[i00 + 1], v2 = grid[i00 + cols + 2], v3 = grid[i00 + cols + 1];
              const x0 = mx + c * step, y0 = my + r * step;
              const pts = [];
              const interp = (va, vb, xa, ya, xb, yb) => {
                if ((va < iso) !== (vb < iso)) {
                  const t = (iso - va) / (vb - va);
                  pts.push([xa + (xb - xa) * t, ya + (yb - ya) * t]);
                }
              };
              interp(v0, v1, x0, y0, x0 + step, y0);
              interp(v1, v2, x0 + step, y0, x0 + step, y0 + step);
              interp(v2, v3, x0 + step, y0 + step, x0, y0 + step);
              interp(v3, v0, x0, y0 + step, x0, y0);
              if (pts.length >= 2) {
                ctx.moveTo(pts[0][0], pts[0][1]);
                ctx.lineTo(pts[1][0], pts[1][1]);
              }
            }
          }
          ctx.stroke();
        }

        // Triangular peak benchmarks ▲ & dashed ridge trail
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(138, 364); ctx.quadraticCurveTo(174, 274, 196, 184);
        ctx.quadraticCurveTo(260, 152, 312, 124);
        ctx.quadraticCurveTo(372, 198, 418, 274);
        ctx.stroke();
        ctx.setLineDash([]);

        for (const p of peaks) {
          ctx.fillStyle = pal.bg;
          ctx.beginPath(); ctx.moveTo(p.x, p.y - 10); ctx.lineTo(p.x + 9, p.y + 6); ctx.lineTo(p.x - 9, p.y + 6); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = pal.ink; ctx.fillRect(p.x - 1.5, p.y - 1, 3, 3);
        }

        // North arrow pointer in top-right of map
        ctx.fillStyle = pal.ink;
        ctx.beginPath(); ctx.moveTo(526, 62); ctx.lineTo(535, 94); ctx.lineTo(526, 86); ctx.lineTo(517, 94); ctx.closePath(); ctx.fill();
        ctx.restore();

        // Crisp map legend footer framing `bottom` safe zone
        ctx.fillStyle = pal.ink;
        ctx.fillRect(34, 476, W - 68, 2.5);
        ctx.fillRect(34, 722, W - 68, 2.5);
      },
    },

    // 18 [D] Venetian architectural facade with arched windows & shutters
    {
      id: 'eink_18', name: '威尼斯拱窗立面', layout: 'bottom', shape: 'venetian_facade', pal: PALETTES.D2,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        const fx = 34, fy = 28, fw = W - 68, fh = 438;
        // High-contrast bright limestone palazzo facade wall (y = 28..466)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(fx, fy, fw, fh);

        // Rusticated horizontal ashlar stone joint lines across facade
        ctx.strokeStyle = U.rgba(pal.bg, 0.25); ctx.lineWidth = 1.2;
        for (let y = fy + 58; y < fy + fh - 38; y += 22) {
          ctx.beginPath(); ctx.moveTo(fx, y); ctx.lineTo(fx + fw, y); ctx.stroke();
        }

        // Overhanging Venetian dentil cornice at top
        ctx.fillStyle = pal.bg;
        ctx.fillRect(fx, fy, fw, 20);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(fx, fy + 20, fw, 8);
        ctx.fillStyle = pal.bg;
        for (let dx = fx + 8; dx < fx + fw - 12; dx += 18) {
          ctx.fillRect(dx, fy + 28, 10, 12);
        }
        ctx.fillRect(fx, fy + 44, fw, 5);

        // 3 tall Venetian Gothic-Romanesque lancet arched windows with open louvered shutters
        const winCenters = [132, 300, 468];
        for (const wc of winCenters) {
          const ww = 78, wh = 252, wy = 112;
          // Recessed dark window opening with pointed ogee-arch top
          ctx.fillStyle = pal.bg;
          ctx.beginPath();
          ctx.moveTo(wc - ww * 0.5, wy + wh);
          ctx.lineTo(wc - ww * 0.5, wy + 52);
          ctx.quadraticCurveTo(wc - ww * 0.48, wy + 8, wc, wy - 12);
          ctx.quadraticCurveTo(wc + ww * 0.48, wy + 8, wc + ww * 0.5, wy + 52);
          ctx.lineTo(wc + ww * 0.5, wy + wh);
          ctx.closePath();
          ctx.fill();

          // White carved window stone tracery & mullions inside dark opening
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(wc, wy + 52); ctx.lineTo(wc, wy + wh);
          ctx.moveTo(wc - ww * 0.5, wy + 52); ctx.lineTo(wc + ww * 0.5, wy + 52);
          ctx.moveTo(wc - ww * 0.5, wy + 132); ctx.lineTo(wc + ww * 0.5, wy + 132);
          ctx.moveTo(wc - ww * 0.5, wy + 200); ctx.lineTo(wc + ww * 0.5, wy + 200);
          ctx.stroke();
          // Decorative rose/diamond tracery in tympanum
          ctx.beginPath();
          ctx.moveTo(wc, wy + 8); ctx.lineTo(wc + 16, wy + 28); ctx.lineTo(wc, wy + 46); ctx.lineTo(wc - 16, wy + 28);
          ctx.closePath(); ctx.stroke();

          // Open folded wooden louvered shutters flanking each window
          for (const side of [-1, 1]) {
            const sx = side < 0 ? wc - ww * 0.5 - 32 : wc + ww * 0.5 + 4;
            ctx.fillStyle = pal.bg;
            ctx.fillRect(sx, wy + 54, 28, wh - 54);
            ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
            ctx.strokeRect(sx + 2, wy + 56, 24, wh - 58);
            // Louver slats
            for (let ly = wy + 66; ly < wy + wh - 8; ly += 9) {
              ctx.beginPath(); ctx.moveTo(sx + 5, ly); ctx.lineTo(sx + 23, ly + 2); ctx.stroke();
            }
          }
        }

        // Continuous carved stone balustrade balcony running along base of windows (y = 368..438)
        ctx.fillStyle = pal.bg;
        ctx.fillRect(fx, 368, fw, 12);
        ctx.fillRect(fx, 434, fw, 14);
        // Turned stone balusters
        for (let bx = fx + 18; bx <= fx + fw - 22; bx += 22) {
          ctx.fillStyle = pal.bg;
          ctx.beginPath();
          ctx.moveTo(bx - 6, 380); ctx.lineTo(bx + 6, 380);
          ctx.quadraticCurveTo(bx + 9, 406, bx + 5, 434);
          ctx.lineTo(bx - 5, 434);
          ctx.quadraticCurveTo(bx - 9, 406, bx - 6, 380);
          ctx.closePath(); ctx.fill();
        }
        // Canal reflection dark water line below balcony
        ctx.fillStyle = pal.bg;
        ctx.fillRect(fx, 452, fw, 14);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(fx, fy, fw, fh);

        // Clean bottom architectural title footer
        ctx.strokeStyle = U.rgba(pal.ink, 0.5); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(fx, 722); ctx.lineTo(fx + fw, 722); ctx.stroke();
      },
    },

    // 19 [L] Vintage apothecary / specimen bottle engraving with engraved label frame
    {
      id: 'eink_19', name: '博物标本药瓶', layout: 'vertical_left', shape: 'apothecary_bottle', pal: PALETTES.L1,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        doubleRuleBox(ctx, 24, 24, W - 48, H - 48, pal.ink, 6, 2.2, 1);

        // Clean vertical specimen title column on `vertical_left`
        const z = U.SAFE_ZONES.vertical_left;
        doubleRuleBox(ctx, z.x - 10, z.y - 12, z.w + 20, z.h + 24, pal.ink, 5, 2, 0.9);
        // Tiny apothecary mortar/cross icon below title column
        drawFleuron(ctx, z.x + z.w * 0.5, 616, 13, pal.ink);
        U.drawMicroBarcode(ctx, z.x - 4, 654, z.w + 8, 22, pal.ink, 1901);

        // Engraved tall faceted apothecary bottle centered on right two-thirds (cx = 382)
        const cx = 382;
        // Faceted ground-glass stopper (y = 76..162)
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(cx - 46, 98); ctx.lineTo(cx - 26, 76); ctx.lineTo(cx + 26, 76); ctx.lineTo(cx + 46, 98);
        ctx.lineTo(cx + 32, 128); ctx.lineTo(cx - 32, 128); ctx.closePath();
        ctx.fill();
        // Bright glass facet highlights on stopper
        ctx.fillStyle = pal.bg;
        ctx.beginPath(); ctx.moveTo(cx - 24, 82); ctx.lineTo(cx - 8, 82); ctx.lineTo(cx - 14, 122); ctx.lineTo(cx - 30, 122); ctx.closePath(); ctx.fill();
        ctx.fillStyle = pal.bg2;
        ctx.fillRect(cx - 22, 128, 44, 34);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(cx - 22, 128, 44, 34);

        // Bottle lip & neck
        ctx.fillStyle = pal.ink;
        U.drawRoundedRect(ctx, cx - 44, 158, 88, 18, 8); ctx.fill();
        ctx.fillStyle = pal.bg;
        ctx.fillRect(cx - 30, 176, 60, 56);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
        ctx.strokeRect(cx - 30, 176, 60, 56);

        // Bottle shoulder & cylindrical body (y = 232..674)
        const bottlePath = (c) => {
          c.beginPath();
          c.moveTo(cx - 30, 232);
          c.bezierCurveTo(cx - 42, 268, cx - 134, 268, cx - 134, 336);
          c.lineTo(cx - 134, 646);
          c.quadraticCurveTo(cx - 134, 676, cx - 102, 676);
          c.lineTo(cx + 102, 676);
          c.quadraticCurveTo(cx + 134, 676, cx + 134, 646);
          c.lineTo(cx + 134, 336);
          c.bezierCurveTo(cx + 134, 268, cx + 42, 268, cx + 30, 232);
          c.closePath();
        };

        // Fill body with crisp cylindrical copperplate engraving shading (dense dark on flanks, bright specular center)
        ctx.save();
        bottlePath(ctx);
        ctx.fillStyle = pal.bg; ctx.fill();
        ctx.clip();

        // Dark liquid fill in lower 65% with meniscus ellipse
        ctx.fillStyle = pal.bg2;
        ctx.fillRect(cx - 140, 352, 280, 330);
        // Cylindrical edge hatching on left & right bottle sides
        for (let i = 0; i < 16; i++) {
          const dx = 132 - i * 4.2;
          ctx.strokeStyle = U.rgba(pal.ink, 0.85 - i * 0.045);
          ctx.lineWidth = 2.2 - i * 0.08;
          ctx.beginPath(); ctx.moveTo(cx - dx, 230); ctx.lineTo(cx - dx, 680); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx + dx, 230); ctx.lineTo(cx + dx, 680); ctx.stroke();
        }
        // Horizontal curvature lines across glass shoulder
        ctx.strokeStyle = U.rgba(pal.ink, 0.45); ctx.lineWidth = 1.2;
        for (let y = 250; y <= 344; y += 9) {
          ctx.beginPath(); ctx.moveTo(cx - 134, y); ctx.lineTo(cx + 134, y); ctx.stroke();
        }
        // Dark liquid crosshatch at base
        U.drawWoodcutHatch(ctx, cx - 136, 560, 272, 120, 0, 5.5, pal.ink, 0.65, 1905);
        U.drawWoodcutHatch(ctx, cx - 136, 594, 272, 86, 45, 7, pal.ink, 0.5, 1906);

        // Meniscus line
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.ellipse(cx, 352, 130, 14, 0, 0, Math.PI * 2); ctx.stroke();

        // Suspended botanical sprig visible inside neck & upper glass
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - 4, 210); ctx.quadraticCurveTo(cx + 18, 290, cx - 8, 390); ctx.stroke();
        for (const [lx, ly, dir] of [[cx + 4, 266, 1], [cx + 8, 304, -1], [cx + 10, 336, 1]]) {
          ctx.fillStyle = pal.ink;
          ctx.beginPath();
          ctx.ellipse(lx + dir * 20, ly, 20, 7, dir * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }

        // Crisp white vertical glass highlight strip on left-center
        ctx.fillStyle = pal.bg;
        ctx.fillRect(cx - 88, 314, 14, 330);
        ctx.restore();

        // Outer crisp ink contour of bottle
        bottlePath(ctx);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.2; ctx.stroke();

        // Ornate engraved paper apothecary label affixed across bottle belly (y = 406..568)
        ctx.fillStyle = pal.bg;
        notchedBorderPath(ctx, cx - 102, 406, 204, 162, 14);
        ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6; ctx.stroke();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.1;
        ctx.strokeRect(cx - 90, 418, 180, 138);
        // Faux Latin apothecary typography bars & engraved diamond crest
        drawFleuron(ctx, cx, 444, 10, pal.ink);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(cx - 66, 466, 132, 11);
        ctx.fillRect(cx - 46, 486, 92, 6);
        ctx.fillRect(cx - 72, 504, 144, 2);
        drawFauxCopy(ctx, cx - 64, 516, 128, 3, 12, 4, U.rgba(pal.ink, 0.72), rng);

        // Ground shadow hatching beneath bottle base
        U.drawWoodcutHatch(ctx, cx - 124, 678, 248, 18, 0, 4, pal.ink, 0.55, 1909);
      },
    },

    // 20 [D] Halftone diagonal beam & architectural grid shadow (diagonally sweeping toward lower-right, `top_right` dark pocket)
    {
      id: 'eink_20', name: '网点斜光格构', layout: 'top_right', shape: 'halftone_beam', pal: PALETTES.D4,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Architectural modernist concrete grid backdrop
        const cols = 6, rows = 8;
        const cw = (W - 48) / cols, ch = (H - 48) / rows;
        ctx.strokeStyle = U.rgba(pal.ink, 0.22); ctx.lineWidth = 1.4;
        for (let c = 0; c <= cols; c++) {
          ctx.beginPath(); ctx.moveTo(24 + c * cw, 24); ctx.lineTo(24 + c * cw, H - 24); ctx.stroke();
        }
        for (let r = 0; r <= rows; r++) {
          ctx.beginPath(); ctx.moveTo(24, 24 + r * ch); ctx.lineTo(W - 24, 24 + r * ch); ctx.stroke();
        }

        // Two sharp diagonal shafts of graded halftone sunlight sweeping from left & lower-left across lower-right!
        ctx.save();
        ctx.beginPath(); ctx.rect(24, 24, W - 48, H - 48); ctx.clip();

        const drawLightBeam = (pts, baseDot) => {
          ctx.save();
          ctx.beginPath();
          pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.closePath();
          ctx.clip();
          U.drawHalftoneRect(ctx, 24, 24, W - 48, H - 48, 8.5, pal.ink, (nx, ny) => {
            const dist = (nx * 0.45 + (1 - ny) * 0.55);
            return Math.max(0.9, baseDot * (1.28 - dist * 0.78));
          });
          ctx.restore();
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
          ctx.beginPath();
          pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.closePath(); ctx.stroke();
        };

        // Primary broad diagonal halftone light shaft illuminating lower-left to lower-right
        drawLightBeam([[24, 24], [116, 24], [576, 424], [576, 732], [288, 732], [24, 412]], 4.0);
        // Secondary crisp sunlit lower-left beam
        drawLightBeam([[24, 480], [234, 732], [24, 732]], 3.8);

        // Stark white architectural concrete louvers catching raking sunlight in lower & left bay
        ctx.fillStyle = pal.ink;
        ctx.fillRect(24, 24, 86, 224);
        ctx.fillRect(24, 520, 186, 98);
        ctx.fillRect(368, 566, 208, 166);
        // Carve crisp dark modernist mullion vents inside lit blocks
        ctx.fillStyle = pal.bg;
        for (let vy = 42; vy < 236; vy += 24) ctx.fillRect(38, vy, 58, 10);
        for (let vx = 42; vx < 196; vx += 24) ctx.fillRect(vx, 536, 12, 66);
        for (let vx = 388; vx < 562; vx += 28) ctx.fillRect(vx, 586, 14, 126);
        ctx.restore();

        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(24, 24, W - 48, H - 48);

        // Clean shadowed obsidian pocket for `top_right` safe zone
        clearSafeBed(ctx, U, 'top_right', pal, { padX: 14, padY: 12, border: pal.ink, borderW: 2 });
      },
    },

    // 21 [L] Old railway timetable / departure board monochrome tabular layout
    {
      id: 'eink_21', name: '旧铁路时刻表', layout: 'top', shape: 'railway_timetable', pal: PALETTES.L4,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Heavy Bradshaw's Railway Guide frame
        doubleRuleBox(ctx, 24, 24, W - 48, H - 48, pal.ink, 5, 3, 1.2);

        // Bold header band below `top` safe zone (y = 262..294)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(30, 262, W - 60, 32);
        // Bright column labels inside header bar
        const cols = [42, 104, 256, 334, 412, 490];
        ctx.fillStyle = pal.bg;
        for (let i = 0; i < cols.length; i++) {
          ctx.fillRect(cols[i] + 6, 273, i === 1 ? 82 : 42, 9);
        }

        // Vertical column hairlines (y = 294..672)
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4;
        for (let i = 1; i < cols.length; i++) {
          ctx.beginPath(); ctx.moveTo(cols[i], 294); ctx.lineTo(cols[i], 672); ctx.stroke();
        }

        // Left railway route schematic line with station circles/ticks in column 0 (x = 42..104)
        const trackX = 68;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(trackX, 312); ctx.lineTo(trackX, 654); ctx.stroke();

        // 13 timetable departure rows + bold black EXPRESS divider row
        for (let r = 0; r < 13; r++) {
          const ry = 294 + r * 29;
          const isExpress = (r === 6);
          if (isExpress) {
            ctx.fillStyle = pal.ink;
            ctx.fillRect(30, ry, W - 60, 29);
            ctx.fillStyle = pal.bg;
            ctx.fillRect(114, ry + 10, 128, 9);
            for (let c = 2; c < cols.length; c++) ctx.fillRect(cols[c] + 12, ry + 10, 48, 9);
            continue;
          }
          if (r % 2 === 1) {
            ctx.fillStyle = U.rgba(pal.bg2, 0.72);
            ctx.fillRect(30, ry, W - 60, 29);
          }
          ctx.strokeStyle = U.rgba(pal.ink, 0.32); ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(30, ry + 29); ctx.lineTo(W - 30, ry + 29); ctx.stroke();

          // Station node along route track
          ctx.fillStyle = (r === 0 || r === 12 || r === 3 || r === 9) ? pal.ink : pal.bg;
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(trackX, ry + 15, (r % 3 === 0 ? 5.5 : 3.5), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Station name bar + dotted leaders
          ctx.fillStyle = pal.ink;
          const stW = 46 + ((r * 37) % 68);
          ctx.fillRect(114, ry + 11, stW, 6.5);
          ctx.fillStyle = U.rgba(pal.ink, 0.45);
          for (let dx = 114 + stW + 8; dx < 246; dx += 7) ctx.fillRect(dx, ry + 15, 2.5, 2.5);

          // Departure time tabular cells
          for (let c = 2; c < cols.length; c++) {
            if ((r + c) % 4 === 0) {
              // Express pass-through dash
              ctx.fillStyle = U.rgba(pal.ink, 0.45);
              ctx.fillRect(cols[c] + 24, ry + 14, 24, 2);
            } else {
              ctx.fillStyle = pal.ink;
              ctx.fillRect(cols[c] + 14, ry + 11, 20, 6.5);
              ctx.fillRect(cols[c] + 38, ry + 11, 20, 6.5);
            }
          }
        }

        // Bottom railway ticket validation strip (y = 678..718)
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(30, 672); ctx.lineTo(W - 30, 672); ctx.stroke();
        U.drawMicroBarcode(ctx, 42, 684, 152, 26, pal.ink, 2101);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(220, 688, 160, 7);
        ctx.fillRect(220, 700, 112, 5);
        // Corner railway diamond badge
        drawFleuron(ctx, 530, 696, 11, pal.ink);
      },
    },

    // 22 [D] Woodcut sailing ship rigging / mast & shrouds silhouette
    {
      id: 'eink_22', name: '帆船桅杆索具', layout: 'bottom_right', shape: 'ship_rigging', pal: PALETTES.D1,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        doubleRuleBox(ctx, 22, 22, W - 44, H - 44, pal.ink, 6, 2.2, 1);

        ctx.save();
        ctx.beginPath(); ctx.rect(28, 28, W - 56, H - 56); ctx.clip();

        // Dramatic crisp white-carved sky cloud strata behind upper rigging (adds luminous balance!)
        U.drawWoodcutHatch(ctx, 28, 28, W - 56, 440, -6, 9, pal.ink, 0.24, 2201);

        const mx = 176;
        // Main heavy wooden mast rising full height on left
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(mx - 7, 44); ctx.lineTo(mx + 7, 44);
        ctx.lineTo(mx + 15, 728); ctx.lineTo(mx - 15, 728);
        ctx.closePath(); ctx.fill();
        // Carve dark vertical wood-grain groove on mast
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(mx - 3, 52); ctx.lineTo(mx - 6, 724); ctx.stroke();

        // Crow's nest fighting top platform at y = 264
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(mx - 44, 256); ctx.lineTo(mx + 44, 256);
        ctx.lineTo(mx + 34, 278); ctx.lineTo(mx - 34, 278);
        ctx.closePath(); ctx.fill();

        // 3 sweeping crossed yardarms with furled billowing white-line woodcut sails
        const yards = [
          { y: 122, half: 136, tilt: -14, sailH: 52 },
          { y: 236, half: 214, tilt: -22, sailH: 76 },
          { y: 378, half: 256, tilt: -28, sailH: 88 },
        ];
        for (const yd of yards) {
          const xL = mx - yd.half * 0.72, yL = yd.y - yd.tilt;
          const xR = mx + yd.half * 1.18, yR = yd.y + yd.tilt;

          // Furled / reefed hanging sail folds in bright carved linocut
          ctx.fillStyle = pal.ink;
          ctx.beginPath();
          ctx.moveTo(xL + 16, yL + 4);
          const festoons = 5;
          for (let f = 0; f < festoons; f++) {
            const t0 = f / festoons, t1 = (f + 1) / festoons;
            const ax = xL + 16 + (xR - xL - 32) * t0;
            const ay = yL + 4 + (yR - yL) * t0;
            const bx = xL + 16 + (xR - xL - 32) * t1;
            const by = yL + 4 + (yR - yL) * t1;
            const sag = yd.sailH * (0.65 + 0.35 * Math.sin(t0 * Math.PI + 0.3));
            ctx.quadraticCurveTo((ax + bx) * 0.5, (ay + by) * 0.5 + sag, bx, by);
          }
          ctx.lineTo(xR - 16, yR + 4);
          ctx.closePath();
          ctx.fill();
          // Carve crisp dark fold lines inside bright sail
          ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
          for (let f = 1; f < festoons; f++) {
            const t = f / festoons;
            const fx = xL + 16 + (xR - xL - 32) * t;
            const fy = yL + 4 + (yR - yL) * t;
            ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - 4, fy + yd.sailH * 0.55); ctx.stroke();
          }

          // Heavy yardarm spar
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 7;
          ctx.beginPath(); ctx.moveTo(xL, yL); ctx.lineTo(xR, yR); ctx.stroke();
          ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(xL + 6, yL + 1); ctx.lineTo(xR - 6, yR + 1); ctx.stroke();
        }

        // Intricate fan of shrouds & horizontal ratline rope-ladders descending on left side
        const shroudTopX = mx - 18, shroudTopY = 278;
        const shroudCount = 6;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8;
        for (let s = 0; s < shroudCount; s++) {
          const bx = 34 + s * 17;
          ctx.beginPath(); ctx.moveTo(shroudTopX, shroudTopY); ctx.lineTo(bx, 728); ctx.stroke();
        }
        // Horizontal ratlines climbing the shrouds
        ctx.lineWidth = 1.2;
        for (let ry = 296; ry < 720; ry += 15) {
          const t = (ry - shroudTopY) / (728 - shroudTopY);
          const lx = shroudTopX + (34 - shroudTopX) * t;
          const rx = shroudTopX + (34 + (shroudCount - 1) * 17 - shroudTopX) * t;
          ctx.beginPath(); ctx.moveTo(lx, ry); ctx.lineTo(rx, ry); ctx.stroke();
        }

        // Diagonal standing stays & backstays sweeping toward upper-right & masthead
        ctx.strokeStyle = U.rgba(pal.ink, 0.72); ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(mx, 56); ctx.lineTo(560, 210);
        ctx.moveTo(mx, 56); ctx.lineTo(560, 380);
        ctx.moveTo(mx, 122); ctx.lineTo(560, 442);
        ctx.moveTo(mx, 236); ctx.lineTo(44, 466);
        ctx.stroke();

        // Fluttering split swallowtail burgee pennant at masthead
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(mx + 6, 48);
        ctx.quadraticCurveTo(mx + 78, 36, mx + 132, 54);
        ctx.lineTo(mx + 108, 62);
        ctx.lineTo(mx + 130, 72);
        ctx.quadraticCurveTo(mx + 74, 62, mx + 6, 68);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        // Clean framed dark logbook card in `bottom_right` safe zone
        clearSafeBed(ctx, U, 'bottom_right', pal, { padX: 14, padY: 12, border: pal.ink, borderW: 2 });
      },
    },

    // 23 [D] Carved Art Deco geometric sunburst-free chevron & stepped ziggurat tower (`vertical_left` title column)
    {
      id: 'eink_23', name: '装饰艺术阶梯框', layout: 'vertical_left', shape: 'art_deco_chevron', pal: PALETTES.D0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Monumental Chrysler-inspired Art Deco stepped ziggurat & chevron monolith occupying right two-thirds (x = 196..576)!
        const px = 196, py = 26, pw = W - px - 24, ph = H - 52;
        const cx = px + pw * 0.5;

        // Luminous bright stepped Art Deco panel surround
        ctx.fillStyle = pal.ink;
        ctx.fillRect(px, py, pw, ph);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(px + 12, py + 12, pw - 24, ph - 24);

        // Soaring stepped Chrysler-style ziggurat setback tiers rising vertically across full height!
        ctx.save();
        ctx.beginPath(); ctx.rect(px + 14, py + 14, pw - 28, ph - 28); ctx.clip();

        // Stepped tiered spire silhouette in alternating high-contrast ivory & obsidian chevrons
        const tiers = [
          { y: 54, hw: 24 },
          { y: 112, hw: 56 },
          { y: 186, hw: 94 },
          { y: 274, hw: 132 },
          { y: 374, hw: 162 },
          { y: 492, hw: 176 },
        ];
        // Bright ivory backdrop chevrons behind spire
        for (let k = 0; k < 12; k++) {
          const yy = py + 24 + k * 62;
          ctx.strokeStyle = k % 2 === 0 ? pal.ink : U.rgba(pal.ink, 0.45);
          ctx.lineWidth = k % 2 === 0 ? 14 : 4;
          ctx.beginPath();
          ctx.moveTo(px + 12, yy + 96);
          ctx.lineTo(cx, yy);
          ctx.lineTo(px + pw - 12, yy + 96);
          ctx.stroke();
        }

        // Solid bright stepped ziggurat architectural core rising up center of right panel
        for (let i = tiers.length - 1; i >= 0; i--) {
          const t = tiers[i];
          const fillCol = i % 2 === 0 ? pal.ink : pal.bg;
          const strokeCol = i % 2 === 0 ? pal.bg : pal.ink;
          ctx.fillStyle = fillCol;
          ctx.fillRect(cx - t.hw, t.y, t.hw * 2, ph - t.y + 30);
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 3;
          ctx.strokeRect(cx - t.hw, t.y, t.hw * 2, ph - t.y + 30);

          // Vertical Art Deco metallic flutes carved inside each setback tier
          ctx.strokeStyle = strokeCol; ctx.lineWidth = 2.4;
          for (let fx = cx - t.hw + 14; fx <= cx + t.hw - 14; fx += 18) {
            ctx.beginPath(); ctx.moveTo(fx, t.y + 12); ctx.lineTo(fx, py + ph - 16); ctx.stroke();
          }
          // Stepped chevron crown molding atop each setback
          ctx.fillStyle = strokeCol;
          ctx.beginPath();
          ctx.moveTo(cx - t.hw + 6, t.y + 24);
          ctx.lineTo(cx, t.y + 4);
          ctx.lineTo(cx + t.hw - 6, t.y + 24);
          ctx.lineTo(cx + t.hw - 6, t.y + 34);
          ctx.lineTo(cx, t.y + 14);
          ctx.lineTo(cx - t.hw + 6, t.y + 34);
          ctx.closePath(); ctx.fill();
        }
        // Central needle finial spire
        ctx.fillStyle = pal.ink;
        ctx.beginPath(); ctx.moveTo(cx, 30); ctx.lineTo(cx + 12, 62); ctx.lineTo(cx - 12, 62); ctx.closePath(); ctx.fill();
        ctx.restore();

        // Stepped Deco border & vertical title sanctuary framing `vertical_left` safe zone!
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
        ctx.strokeRect(26, 26, 156, H - 52);
        // Stepped corner brackets on left column
        ctx.fillStyle = pal.ink;
        ctx.fillRect(26, 26, 28, 8); ctx.fillRect(26, 26, 8, 28);
        ctx.fillRect(154, 26, 28, 8); ctx.fillRect(174, 26, 8, 28);
        ctx.fillRect(26, H - 34, 28, 8); ctx.fillRect(26, H - 54, 8, 28);
        ctx.fillRect(154, H - 34, 28, 8); ctx.fillRect(174, H - 54, 8, 28);

        // Decorative Deco chevron footer medallion strictly below `vertical_left` safe zone (y = 556..704)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(42, 548, 124, 3);
        for (let k = 0; k < 4; k++) {
          const yy = 574 + k * 28;
          ctx.strokeStyle = pal.ink; ctx.lineWidth = k % 2 === 0 ? 7 : 2.5;
          ctx.beginPath();
          ctx.moveTo(46, yy + 22); ctx.lineTo(104, yy); ctx.lineTo(162, yy + 22);
          ctx.stroke();
        }
      },
    },

    // 24 [L] Vintage hardcover cloth-and-corner-tip marbled-hatch half-binding
    {
      id: 'eink_24', name: '半革大理石装帧', layout: 'center', shape: 'half_binding', pal: PALETTES.L0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Main board filled with 19th-c. Turkish comb-marbled monochrome woodcut waves!
        ctx.save();
        ctx.fillStyle = pal.bg2;
        ctx.fillRect(118, 0, W - 118, H);
        // Comb-marbled wave strokes across the board
        for (let row = 0; row < 54; row++) {
          const yBase = row * 15 - 10;
          ctx.strokeStyle = row % 3 === 0 ? pal.ink : U.rgba(pal.ink, 0.42);
          ctx.lineWidth = row % 4 === 0 ? 4.2 : 1.8;
          ctx.beginPath();
          for (let x = 112; x <= W + 10; x += 12) {
            const wave = Math.sin(x * 0.048 + row * 0.65) * 14 + Math.cos(x * 0.019 - row * 0.3) * 9;
            if (x === 112) ctx.moveTo(x, yBase + wave);
            else ctx.lineTo(x, yBase + wave);
          }
          ctx.stroke();
        }
        // Vertical comb drag scallops
        ctx.strokeStyle = U.rgba(pal.bg, 0.55); ctx.lineWidth = 2;
        for (let x = 148; x < W; x += 38) {
          ctx.beginPath();
          for (let y = 0; y <= H; y += 14) {
            const ox = Math.sin(y * 0.05 + x) * 7;
            if (y === 0) ctx.moveTo(x + ox, y); else ctx.lineTo(x + ox, y);
          }
          ctx.stroke();
        }
        ctx.restore();

        // Dark morocco half-leather spine on left (x = 0..124) with raised bookbinding ribs
        ctx.fillStyle = pal.ink;
        ctx.fillRect(0, 0, 124, H);
        U.drawLinenWeave(ctx, 0.08, true);
        // Leather-to-marble blind-tooled double boundary line
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(116, 0); ctx.lineTo(116, H); ctx.stroke();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(128, 0); ctx.lineTo(128, H); ctx.stroke();

        // 5 horizontal raised spine hub bands with blind-tooled lines
        for (const hy of [118, 248, 378, 508, 638]) {
          ctx.fillStyle = U.rgba(pal.bg, 0.22);
          ctx.fillRect(0, hy - 8, 114, 16);
          ctx.strokeStyle = U.rgba(pal.bg, 0.55); ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(8, hy - 11); ctx.lineTo(108, hy - 11);
          ctx.moveTo(8, hy + 11); ctx.lineTo(108, hy + 11);
          ctx.stroke();
        }

        // Triangular half-leather corner tips at top-right & bottom-right
        ctx.fillStyle = pal.ink;
        ctx.beginPath(); ctx.moveTo(W - 146, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 146); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(W - 146, H); ctx.lineTo(W, H); ctx.lineTo(W, H - 146); ctx.closePath(); ctx.fill();
        // Blind-tooled diagonal fillet along corner tips
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(W - 134, 0); ctx.lineTo(W, 134);
        ctx.moveTo(W - 134, H); ctx.lineTo(W, H - 134);
        ctx.stroke();

        // Pasted ivory collector's title label plaque centered cleanly on `center` safe zone!
        const z = U.SAFE_ZONES.center;
        // Crisp drop shadow beneath pasted paper label
        ctx.fillStyle = U.rgba(pal.ink, 0.55);
        ctx.fillRect(z.x - 10, z.y - 8, z.w + 30, z.h + 30);
        clearSafeBed(ctx, U, 'center', pal, {
          padX: 16, padY: 14, fill: pal.bg,
          border: pal.ink, borderW: 3, innerBorder: pal.ink, gap: 7,
        });
        // Corner rosettes inside pasted label
        drawFleuron(ctx, z.x + 2, z.y + 4, 6, pal.ink);
        drawFleuron(ctx, z.x + z.w - 2, z.y + 4, 6, pal.ink);
        drawFleuron(ctx, z.x + 2, z.y + z.h - 4, 6, pal.ink);
        drawFleuron(ctx, z.x + z.w - 2, z.y + z.h - 4, 6, pal.ink);
      },
    },

    // 25 [L] Engraved compass rose & nautical rhumb lines chart
    {
      id: 'eink_25', name: '海图罗盘方位线', layout: 'bottom', shape: 'compass_rhumb', pal: PALETTES.L3,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        const mx = 28, my = 28, mw = W - 56, mh = 442;
        doubleRuleBox(ctx, mx, my, mw, mh, pal.ink, 7, 2.4, 1);

        // Degree scale ticks along chart border
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.2;
        for (let x = mx + 24; x < mx + mw - 14; x += 18) {
          ctx.beginPath(); ctx.moveTo(x, my); ctx.lineTo(x, my + 7); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x, my + mh - 7); ctx.lineTo(x, my + mh); ctx.stroke();
        }
        for (let y = my + 24; y < my + mh - 14; y += 18) {
          ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx + 7, y); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(mx + mw - 7, y); ctx.lineTo(mx + mw, y); ctx.stroke();
        }

        ctx.save();
        ctx.beginPath(); ctx.rect(mx + 8, my + 8, mw - 16, mh - 16); ctx.clip();

        // Coastal archipelago landmass silhouettes in upper-left & lower-right with shoreline waterlining
        const coasts = [
          [[28, 28], [180, 28], [164, 72], [118, 96], [134, 144], [76, 174], [28, 210]],
          [[572, 470], [420, 470], [446, 424], [492, 408], [516, 356], [572, 336]],
        ];
        for (const poly of coasts) {
          const fn = (c) => {
            c.beginPath();
            poly.forEach((p, i) => (i === 0 ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1])));
            c.closePath();
          };
          fn(ctx); ctx.fillStyle = pal.bg2; ctx.fill();
          hatchPath(ctx, U, fn, { x: 20, y: 20, w: 560, h: 460 }, 38, 6, pal.ink, 0.55, 2501);
          fn(ctx); ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4; ctx.stroke();
        }

        // 32 Portolan nautical rhumb lines radiating from rose center (300, 252) & secondary knot (510, 118)
        const cx = 300, cy = 252;
        ctx.strokeStyle = U.rgba(pal.ink, 0.28); ctx.lineWidth = 1;
        for (let i = 0; i < 32; i++) {
          const a = (i / 32) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * 440, cy + Math.sin(a) * 440);
          ctx.stroke();
        }
        ctx.strokeStyle = U.rgba(pal.ink, 0.16);
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(506, 112);
          ctx.lineTo(506 + Math.cos(a) * 420, 112 + Math.sin(a) * 420);
          ctx.stroke();
        }

        // Sharp 16-point faceted star Compass Rose (NO blank orb — pure sharp faceted star wedges!)
        const drawStarLayer = (points, rLong, rMid, angleOff) => {
          for (let i = 0; i < points; i++) {
            const a = angleOff + (i / points) * Math.PI * 2;
            const aL = a - Math.PI / points;
            const aR = a + Math.PI / points;
            const tx = cx + Math.cos(a) * rLong, ty = cy + Math.sin(a) * rLong;
            const lx = cx + Math.cos(aL) * rMid, ly = cy + Math.sin(aL) * rMid;
            const rx = cx + Math.cos(aR) * rMid, ry = cy + Math.sin(aR) * rMid;
            // Left half solid black
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.lineTo(lx, ly); ctx.closePath();
            ctx.fillStyle = pal.ink; ctx.fill();
            // Right half crisp white with black edge
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.lineTo(rx, ry); ctx.closePath();
            ctx.fillStyle = pal.bg; ctx.fill();
            ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6; ctx.stroke();
          }
        };
        drawStarLayer(8, 114, 24, Math.PI / 8);
        drawStarLayer(4, 148, 30, Math.PI / 4);
        drawStarLayer(4, 186, 36, -Math.PI / 2);

        // Ornate North fleur-de-lis spearhead tip at top (300, 56)
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(cx, 48); ctx.lineTo(cx + 12, 74); ctx.lineTo(cx, 66); ctx.lineTo(cx - 12, 74);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        // Crisp chart footer rule framing `bottom` safe zone
        ctx.fillStyle = pal.ink;
        ctx.fillRect(28, 480, W - 56, 2.5);
        ctx.fillRect(28, 722, W - 56, 2.5);
      },
    },

    // 26 [D] Monochrome origami folded paper geometric facets with stipple shading
    {
      id: 'eink_26', name: '折纸几何立面', layout: 'top', shape: 'origami_facets', pal: PALETTES.D1,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Sculptural faceted origami folded-paper tessellation occupying y = 264..730
        const fy = 264, fh = 466;
        ctx.strokeStyle = U.rgba(pal.ink, 0.5); ctx.lineWidth = 2;
        ctx.strokeRect(28, fy, W - 56, fh);

        // Define interlocking triangular & polyhedral origami facets with 4 distinct lighting tones
        // tone: 'bright' (solid ink), 'stipple' (dense bright stipple on mid), 'hatch' (mid hatched), 'dark' (deep shadow fold)
        const facets = [
          { pts: [[28, 264], [224, 264], [148, 412]], tone: 'bright' },
          { pts: [[224, 264], [386, 336], [148, 412]], tone: 'stipple' },
          { pts: [[224, 264], [472, 264], [386, 336]], tone: 'dark' },
          { pts: [[472, 264], [572, 264], [572, 434], [386, 336]], tone: 'hatch' },
          { pts: [[28, 264], [148, 412], [28, 536]], tone: 'hatch' },
          { pts: [[148, 412], [386, 336], [308, 524]], tone: 'bright' },
          { pts: [[386, 336], [572, 434], [452, 548]], tone: 'bright' },
          { pts: [[386, 336], [452, 548], [308, 524]], tone: 'dark' },
          { pts: [[28, 536], [148, 412], [192, 608]], tone: 'dark' },
          { pts: [[148, 412], [308, 524], [192, 608]], tone: 'stipple' },
          { pts: [[572, 434], [572, 642], [452, 548]], tone: 'stipple' },
          { pts: [[28, 536], [192, 608], [28, 730]], tone: 'bright' },
          { pts: [[192, 608], [308, 524], [356, 730]], tone: 'hatch' },
          { pts: [[192, 608], [356, 730], [28, 730]], tone: 'stipple' },
          { pts: [[308, 524], [452, 548], [356, 730]], tone: 'bright' },
          { pts: [[452, 548], [572, 642], [572, 730], [356, 730]], tone: 'dark' },
        ];

        for (let idx = 0; idx < facets.length; idx++) {
          const f = facets[idx];
          const pathFn = (c) => {
            c.beginPath();
            f.pts.forEach((p, i) => (i === 0 ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1])));
            c.closePath();
          };
          const xs = f.pts.map(p => p[0]), ys = f.pts.map(p => p[1]);
          const b = {
            x: Math.min(...xs), y: Math.min(...ys),
            w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys),
          };
          pathFn(ctx);
          if (f.tone === 'bright') {
            ctx.fillStyle = pal.ink; ctx.fill();
            // Subtle engraved crease echo lines on bright paper facet
            hatchPath(ctx, U, pathFn, b, 30 + idx * 17, 11, pal.bg, 0.14, 2600 + idx);
          } else if (f.tone === 'stipple') {
            ctx.fillStyle = U.mixHex(pal.bg, pal.ink, 0.32); ctx.fill();
            stipplePath(ctx, pathFn, b, 320, pal.ink, 0.8, 1.9, rng);
          } else if (f.tone === 'hatch') {
            ctx.fillStyle = U.mixHex(pal.bg, pal.ink, 0.16); ctx.fill();
            hatchPath(ctx, U, pathFn, b, -38 + idx * 13, 5.5, pal.ink, 0.72, 2630 + idx);
          } else {
            ctx.fillStyle = pal.bg; ctx.fill();
            hatchPath(ctx, U, pathFn, b, 45, 9, pal.ink, 0.25, 2660 + idx);
          }
          // Razor-sharp folded crease highlight edge
          pathFn(ctx);
          ctx.strokeStyle = f.tone === 'bright' ? pal.bg : pal.ink;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Outer crisp print border + subtle top fold crease rule
        doubleRuleBox(ctx, 28, fy, W - 56, fh, pal.ink, 5, 2.2, 1);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
        ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.moveTo(28, 252); ctx.lineTo(W - 28, 252); ctx.stroke();
        ctx.setLineDash([]);
      },
    },

    // 27 [L] Minimalist Zen rock garden raked sand lines (kare-sansui!)
    {
      id: 'eink_27', name: '枯山水耙纹庭', layout: 'top', shape: 'zen_karesansui', pal: PALETTES.L1,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Timber veranda frame enclosing dry rock garden (y = 268..728)
        const gx = 32, gy = 268, gw = W - 64, gh = 460;
        ctx.fillStyle = pal.ink;
        ctx.fillRect(gx - 8, gy - 8, gw + 16, gh + 16);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(gx + 4, gy + 4, gw - 8, gh - 8);

        // 3 angular jagged Zen basalt garden stones (strictly polygonal faceted rocks, NOT circles!)
        const rocks = [
          {
            cx: 184, cy: 462, rx: 74, ry: 52,
            poly: [[118, 488], [134, 434], [176, 404], [224, 418], [256, 464], [238, 504], [148, 508]],
          },
          {
            cx: 414, cy: 416, rx: 56, ry: 40,
            poly: [[364, 434], [386, 386], [430, 376], [464, 408], [452, 444], [390, 448]],
          },
          {
            cx: 356, cy: 616, rx: 64, ry: 44,
            poly: [[298, 636], [318, 588], [362, 574], [412, 594], [418, 640], [344, 654]],
          },
        ];

        // Parallel raked sand grooves flowing smoothly and deflecting cleanly around the rocks!
        ctx.save();
        ctx.beginPath(); ctx.rect(gx + 6, gy + 6, gw - 12, gh - 12); ctx.clip();

        // Subtle sand pebble stipple across gravel bed
        stipplePath(ctx, (c) => { c.beginPath(); c.rect(gx + 6, gy + 6, gw - 12, gh - 12); },
          { x: gx + 6, y: gy + 6, w: gw - 12, h: gh - 12 }, 700, U.rgba(pal.ink, 0.22), 0.6, 1.3, rng);

        // 34 continuous raked horizontal gravel channels deflected organically around rocks
        for (let y0 = gy + 16; y0 <= gy + gh - 14; y0 += 12.5) {
          ctx.strokeStyle = U.rgba(pal.ink, 0.72);
          ctx.lineWidth = 1.65;
          ctx.beginPath();
          for (let x = gx + 6; x <= gx + gw - 6; x += 6) {
            let dy = Math.sin(x * 0.015 + y0 * 0.01) * 2.5;
            for (const rk of rocks) {
              const dx = (x - rk.cx) / (rk.rx * 1.48);
              const ddy = (y0 - rk.cy) / (rk.ry * 1.48);
              const d2 = dx * dx + ddy * ddy;
              if (d2 < 3.6) {
                const push = Math.exp(-d2 * 1.15) * (ddy >= 0 ? 1 : -1) * rk.ry * 0.85;
                dy += push;
              }
            }
            if (x === gx + 6) ctx.moveTo(x, y0 + dy);
            else ctx.lineTo(x, y0 + dy);
          }
          ctx.stroke();
          // Fine recessed shadow groove right beside each raked sand ridge
          ctx.strokeStyle = U.rgba(pal.bg2, 0.85);
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Concentric raked sand ripple halos immediately hugging each rock polygon
        for (const rk of rocks) {
          for (let ring = 3; ring >= 1; ring--) {
            const scale = 1 + ring * 0.21;
            ctx.beginPath();
            rk.poly.forEach((p, idx) => {
              const px = rk.cx + (p[0] - rk.cx) * scale;
              const py = rk.cy + (p[1] - rk.cy) * scale;
              if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            });
            ctx.closePath();
            if (ring === 3) { ctx.fillStyle = pal.bg; ctx.fill(); }
            ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.5; ctx.stroke();
          }

          // Basalt stone body in stark woodcut chiaroscuro
          const rkFn = (c) => {
            c.beginPath();
            rk.poly.forEach((p, idx) => (idx === 0 ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1])));
            c.closePath();
          };
          rkFn(ctx); ctx.fillStyle = pal.ink; ctx.fill();
          // Bright carved sunlit upper-left rock facet
          ctx.fillStyle = pal.bg2;
          ctx.beginPath();
          ctx.moveTo(rk.poly[1][0], rk.poly[1][1]);
          ctx.lineTo(rk.poly[2][0], rk.poly[2][1]);
          ctx.lineTo(rk.cx + 8, rk.cy + 4);
          ctx.lineTo(rk.poly[0][0] + 10, rk.poly[0][1] - 12);
          ctx.closePath(); ctx.fill();
          // Fine chisel rock cracks
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(rk.poly[2][0], rk.poly[2][1]); ctx.lineTo(rk.cx - 4, rk.cy + 14);
          ctx.stroke();
          rkFn(ctx); ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4; ctx.stroke();
        }
        ctx.restore();

        // Delicate shoji timber framing bar at top edge
        ctx.fillStyle = pal.ink;
        ctx.fillRect(24, 22, W - 48, 3);
      },
    },

    // 28 [D] Architectural bridge truss / iron suspension cables engraving (stark backlit mist & dark silhouetted ironwork)
    {
      id: 'eink_28', name: '悬索铁桥工程图', layout: 'top_right', shape: 'bridge_truss', pal: PALETTES.D3,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        doubleRuleBox(ctx, 22, 22, W - 44, H - 44, pal.ink, 6, 2.2, 1);

        ctx.save();
        ctx.beginPath(); ctx.rect(28, 28, W - 56, H - 56); ctx.clip();

        // Luminous misty backlit river & fog-bank panel below y = 266 + left tower bay (high contrast against dark iron truss!)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(28, 268, W - 56, 460);
        ctx.fillRect(28, 28, 92, 240);
        // Fine engraved horizontal river-mist lines across luminous fog backdrop
        ctx.strokeStyle = U.rgba(pal.bg, 0.16); ctx.lineWidth = 1.4;
        for (let sy = 278; sy < 524; sy += 12) {
          ctx.beginPath(); ctx.moveTo(28, sy); ctx.lineTo(W - 28, sy); ctx.stroke();
        }

        const deckY = 528;
        const towerX = 148, towerTop = 104;
        const catY = (x) => {
          if (x <= towerX) {
            const t = (towerX - x) / (towerX - 24);
            return towerTop + 26 + t * t * 288;
          }
          const t = (x - towerX) / (572 - towerX);
          return towerTop + 26 + 344 * Math.sin(t * Math.PI * 0.78);
        };

        // Crisp dark vertical suspender cables hanging from main catenary to bridge deck across bright mist!
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.8;
        for (let x = 36; x <= 564; x += 18) {
          const cy = Math.max(268, catY(x));
          if (x <= 120) {
            ctx.beginPath(); ctx.moveTo(x, catY(x)); ctx.lineTo(x, deckY); ctx.stroke();
          } else if (catY(x) > 266) {
            ctx.beginPath(); ctx.moveTo(x, cy); ctx.lineTo(x, deckY); ctx.stroke();
          } else {
            ctx.beginPath(); ctx.moveTo(x, 268); ctx.lineTo(x, deckY); ctx.stroke();
          }
        }
        // Diagonal stay cables fanning down from tower across bright mist
        ctx.strokeStyle = U.rgba(pal.bg, 0.55); ctx.lineWidth = 1.4;
        for (let k = 1; k <= 6; k++) {
          const dx = towerX + k * 68;
          if (dx <= 572) {
            ctx.beginPath(); ctx.moveTo(towerX + 24, 268); ctx.lineTo(dx, deckY); ctx.stroke();
          }
        }

        // Heavy sweeping main catenary suspension cables (dark iron against bright mist!)
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 6.5;
        ctx.beginPath();
        for (let x = 24; x <= 572; x += 6) {
          const y = catY(x);
          if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 24; x <= 572; x += 6) {
          const y = catY(x) + 14;
          if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Monumental Victorian riveted steel suspension tower on left (x = 92..196, y = 88..728)
        ctx.fillStyle = pal.bg;
        ctx.fillRect(102, towerTop, 26, 624);
        ctx.fillRect(168, towerTop, 26, 624);
        // Stepped tower crown saddle
        ctx.fillRect(90, towerTop - 16, 116, 18);
        ctx.fillRect(114, towerTop - 32, 68, 16);
        // X-braced lattice bays between tower legs
        const bays = [148, 228, 308, 388, 560, 642];
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 4.5;
        for (const by of bays) {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(102, by, 92, 12);
          ctx.beginPath();
          ctx.moveTo(126, by + 12); ctx.lineTo(170, by + 72);
          ctx.moveTo(170, by + 12); ctx.lineTo(126, by + 72);
          ctx.stroke();
        }
        // Bright rivet dots along upper tower legs
        ctx.fillStyle = pal.ink;
        for (let ry = towerTop + 14; ry < 720; ry += 20) {
          ctx.fillRect(112, ry, 5, 5);
          ctx.fillRect(178, ry, 5, 5);
        }

        // Bold X-braced dark steel Pratt deck truss spanning full width (y = 524..584)
        ctx.fillStyle = pal.bg;
        ctx.fillRect(28, deckY - 6, W - 56, 11);
        ctx.fillRect(28, deckY + 46, W - 56, 11);
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 3.6;
        for (let tx = 28; tx < W - 28; tx += 36) {
          ctx.beginPath();
          ctx.moveTo(tx, deckY); ctx.lineTo(tx, deckY + 50);
          ctx.moveTo(tx, deckY); ctx.lineTo(tx + 36, deckY + 50);
          ctx.moveTo(tx + 36, deckY); ctx.lineTo(tx, deckY + 50);
          ctx.stroke();
        }

        // Shimmering dark engraved water ripples & inverted truss reflection across bright river below deck (y = 592..728)
        for (let wy = 598; wy < 724; wy += 9) {
          const depth = (wy - 598) / 130;
          ctx.fillStyle = U.rgba(pal.bg, 0.72 - depth * 0.25);
          let rx = 28;
          while (rx < W - 28) {
            const seg = 24 + ((wy * 17 + rx * 13) % 72);
            ctx.fillRect(rx, wy, Math.min(seg, W - 28 - rx), 3.4);
            rx += seg + 14 + (wy % 19);
          }
        }
        ctx.restore();

        // Crisp dark obsidian cartouche housing `top_right` safe zone (CR > 14:1!)
        clearSafeBed(ctx, U, 'top_right', pal, { padX: 14, padY: 12, border: pal.ink, borderW: 2.2 });
      },
    },

    // 29 [D] Antique fountain pen nib & inkwell botanical etching (white-on-obsidian scraperboard)
    {
      id: 'eink_29', name: '钢笔尖蚀刻版', layout: 'vertical_right', shape: 'fountain_nib', pal: PALETTES.D2,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        doubleRuleBox(ctx, 24, 24, W - 48, H - 48, pal.ink, 6, 2.2, 1);

        // Clean framed vertical title column on `vertical_right`
        const z = U.SAFE_ZONES.vertical_right;
        doubleRuleBox(ctx, z.x - 10, z.y - 12, z.w + 20, z.h + 24, pal.ink, 5, 2, 0.9);
        drawFleuron(ctx, z.x + z.w * 0.5, 614, 12, pal.ink);

        // Monumental macro antique gold-style fountain pen nib engraved on left two-thirds (cx = 224)
        ctx.save();
        ctx.translate(226, 368);
        ctx.rotate(-0.18);

        // Ornate filigree calligraphic scroll flourishes radiating symmetrically behind the nib
        ctx.strokeStyle = U.rgba(pal.ink, 0.48); ctx.lineWidth = 1.8;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(0, -180);
          ctx.bezierCurveTo(s * 140, -140, s * 168, 20, s * 96, 120);
          ctx.bezierCurveTo(s * 60, 170, s * 138, 210, s * 124, 260);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, -90);
          ctx.bezierCurveTo(s * 116, -50, s * 128, 70, s * 58, 152);
          ctx.stroke();
        }

        // Nib barrel grip / ebonite section base (y = 148..278)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(-52, 156, 104, 124);
        // Carve horizontal chased ebonite rings & longitudinal flutes on barrel
        ctx.fillStyle = pal.bg;
        ctx.fillRect(-54, 168, 108, 9);
        ctx.fillRect(-54, 186, 108, 5);
        for (let bx = -42; bx <= 42; bx += 14) {
          ctx.fillRect(bx - 2, 202, 5, 68);
        }
        // Decorative collar band
        ctx.fillStyle = pal.ink;
        ctx.fillRect(-60, 144, 120, 16);
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        ctx.strokeRect(-56, 147, 112, 10);

        // Sculptural fountain pen nib silhouette pointing cleanly upward (tip at y = -284)
        const nibPath = (c) => {
          c.beginPath();
          c.moveTo(0, -284); // razor iridium tipping point
          c.quadraticCurveTo(38, -166, 86, -64); // right shoulder flare
          c.quadraticCurveTo(58, 42, 48, 144);
          c.lineTo(-48, 144);
          c.quadraticCurveTo(-58, 42, -86, -64); // left shoulder flare
          c.quadraticCurveTo(-38, -166, 0, -284);
          c.closePath();
        };
        nibPath(ctx);
        ctx.fillStyle = pal.ink;
        ctx.fill();

        // Carve rich inner black engraving contours, filigree scrolls & shading on nib
        ctx.save();
        nibPath(ctx);
        ctx.clip();
        // Right flank hatched shading for metallic sculptural volume
        U.drawWoodcutHatch(ctx, 18, -284, 80, 440, 26, 5.5, pal.bg, 0.52, 2901);
        // Inner decorative engraved border following shoulders
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -240);
        ctx.quadraticCurveTo(30, -146, 68, -62);
        ctx.quadraticCurveTo(44, 34, 36, 126);
        ctx.lineTo(-36, 126);
        ctx.quadraticCurveTo(-44, 34, -68, -62);
        ctx.quadraticCurveTo(-30, -146, 0, -240);
        ctx.stroke();

        // Engraved baroque scroll arabesques on nib wings
        ctx.lineWidth = 2.4;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(s * 14, -40);
          ctx.bezierCurveTo(s * 52, -74, s * 54, -12, s * 22, 12);
          ctx.bezierCurveTo(s * 50, 32, s * 44, 86, s * 14, 96);
          ctx.stroke();
        }
        // Central precision tine slit running from breather hole to tip
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 3.6;
        ctx.beginPath(); ctx.moveTo(0, -284); ctx.lineTo(0, -86); ctx.stroke();

        // Heart-shaped antique breather hole!
        ctx.fillStyle = pal.bg;
        ctx.beginPath();
        ctx.moveTo(0, -60);
        ctx.bezierCurveTo(-24, -76, -24, -106, 0, -90);
        ctx.bezierCurveTo(24, -106, 24, -76, 0, -60);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Fine bright ink droplets & calligraphic ribbon stroke curving away from nib tip
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(0, -290);
        ctx.bezierCurveTo(-18, -326, 64, -334, 96, -304);
        ctx.stroke();
        ctx.restore();

        // Small faceted crystal inkwell silhouette docked at bottom-left corner
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(74, 610); ctx.lineTo(148, 610); ctx.lineTo(164, 650); ctx.lineTo(164, 696);
        ctx.lineTo(58, 696); ctx.lineTo(58, 650); ctx.closePath(); ctx.fill();
        ctx.fillRect(88, 588, 46, 22);
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(74, 650); ctx.lineTo(148, 650);
        ctx.moveTo(92, 650); ctx.lineTo(92, 694);
        ctx.moveTo(130, 650); ctx.lineTo(130, 694);
        ctx.stroke();
      },
    },

    // 30 [L] Classic vertical Chinese woodblock block-print column grid (`乌丝栏` + `鱼尾`)
    {
      id: 'eink_30', name: '古籍乌丝栏刻本', layout: 'vertical_right', shape: 'woodblock_wusilan', pal: PALETTES.L1,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        // Authentic Song/Ming `四周双边` (thick outer + thin inner block-print frame)
        const bx = 30, by = 32, bw = W - 60, bh = H - 64;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 5.5;
        ctx.strokeRect(bx, by, bw, bh);
        ctx.lineWidth = 1.6;
        ctx.strokeRect(bx + 9, by + 9, bw - 18, bh - 18);

        // Classic center fold column `版心` (x = 344..394) with upper & lower solid black `黑鱼尾` (fish-tails)!
        const bcx = 369, bcw = 46;
        const bcL = bcx - bcw * 0.5, bcR = bcx + bcw * 0.5;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(bcL, by + 9); ctx.lineTo(bcL, by + bh - 9);
        ctx.moveTo(bcR, by + 9); ctx.lineTo(bcR, by + bh - 9);
        ctx.stroke();

        // Black mouth `黑口` top & bottom solid bars inside 版心
        ctx.fillStyle = pal.ink;
        ctx.fillRect(bcx - 4, by + 9, 8, 96);
        ctx.fillRect(bcx - 4, by + bh - 105, 8, 96);

        // Upper `黑鱼尾` (notched swallowtail woodblock mark pointing down)
        ctx.beginPath();
        ctx.moveTo(bcL + 3, 146); ctx.lineTo(bcR - 3, 146);
        ctx.lineTo(bcR - 3, 198); ctx.lineTo(bcx, 174); ctx.lineTo(bcL + 3, 198);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(bcL + 3, 206); ctx.lineTo(bcx, 182); ctx.lineTo(bcR - 3, 206); ctx.stroke();

        // Lower `黑鱼尾` (pointing up)
        ctx.beginPath();
        ctx.moveTo(bcL + 3, 594); ctx.lineTo(bcR - 3, 594);
        ctx.lineTo(bcR - 3, 542); ctx.lineTo(bcx, 566); ctx.lineTo(bcL + 3, 542);
        ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(bcL + 3, 534); ctx.lineTo(bcx, 558); ctx.lineTo(bcR - 3, 534); ctx.stroke();

        // Folio center running-title abstract vertical glyphs inside 版心
        for (let gy = 254; gy <= 474; gy += 36) {
          ctx.fillStyle = pal.ink;
          ctx.fillRect(bcx - 10, gy, 20, 4);
          ctx.fillRect(bcx - 2, gy, 4, 22);
          ctx.fillRect(bcx - 8, gy + 10, 16, 3.5);
          ctx.fillRect(bcx - 11, gy + 19, 22, 3.5);
        }

        // Left 6 ruled `乌丝栏` (black silk-thread column lines, x = 39..346)
        const leftStart = bx + 9;
        const leftCols = 6;
        const colW = (bcL - leftStart) / leftCols;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4;
        for (let c = 1; c < leftCols; c++) {
          const lx = leftStart + c * colW;
          ctx.beginPath(); ctx.moveTo(lx, by + 9); ctx.lineTo(lx, by + bh - 9); ctx.stroke();
        }

        // Stylized carved woodblock Song-style abstract vertical glyph blocks inside columns (never messy!)
        for (let c = 0; c < leftCols; c++) {
          const cx = leftStart + c * colW + colW * 0.5;
          const topStart = c === 0 ? 116 : (c === 5 ? 92 : 68);
          const botEnd = c === 2 ? 580 : 676;
          for (let gy = topStart; gy < botEnd; gy += 34) {
            if (rng() < 0.08) continue; // pause / punctuation space
            // Miniature crisp horizontal & vertical woodblock brush strokes forming classical glyph rhythm
            ctx.fillStyle = U.rgba(pal.ink, 0.86);
            const w = 15 + rng() * 9;
            ctx.fillRect(cx - w * 0.5, gy, w, 3.2);
            ctx.fillRect(cx - w * 0.35, gy + 8, w * 0.72, 2.8);
            ctx.fillRect(cx - w * 0.45, gy + 17, w * 0.9, 3.2);
            ctx.fillRect(cx - 1.8, gy, 3.6, 21);
            if (rng() > 0.45) ctx.fillRect(cx - w * 0.42, gy + 4, 2.8, 14);
            if (rng() > 0.45) ctx.fillRect(cx + w * 0.42 - 2.8, gy + 4, 2.8, 14);
            // Tiny hollow circle reading punctuation mark `句读`
            if (rng() < 0.14) {
              ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4;
              ctx.beginPath(); ctx.arc(cx + colW * 0.3, gy + 22, 3.2, 0, Math.PI * 2); ctx.stroke();
            }
          }
        }

        // Traditional collector's rectangular carved woodblock seal at bottom-left
        ctx.fillStyle = pal.ink;
        ctx.fillRect(58, 624, 34, 72);
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        ctx.strokeRect(63, 629, 24, 62);
        ctx.beginPath();
        ctx.moveTo(68, 646); ctx.lineTo(82, 646);
        ctx.moveTo(75, 636); ctx.lineTo(75, 684);
        ctx.moveTo(68, 666); ctx.lineTo(82, 666);
        ctx.stroke();

        // Right column framed classic pasted paper title-slip (`签条`) for `vertical_right` safe zone!
        clearSafeBed(ctx, U, 'vertical_right', pal, {
          padX: 12, padY: 14, fill: pal.bg,
          border: pal.ink, borderW: 2.6, innerBorder: pal.ink, gap: 5,
        });
      },
    },

    // 31 [D] Micro-dot stippled mountain ridge cross-section (geological strata layers!)
    {
      id: 'eink_31', name: '地质岩层剖面', layout: 'top', shape: 'geological_strata', pal: PALETTES.D0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Geological cutaway plate occupying y = 272..724
        const gx = 30, gy = 272, gw = W - 60, gh = 452;

        // Elevation profile curves for 7 distinct undulating sedimentary & metamorphic rock strata + diagonal geological fault!
        const faultX = 358;
        const strataY = (layer, x) => {
          const faultShift = x > faultX ? 28 : 0;
          const base = gy + 66 + layer * 54 + faultShift;
          const ridge = Math.sin((x - gx) * 0.014 + layer * 0.4) * 34
            + Math.cos((x - gx) * 0.032 - layer * 0.25) * 16
            + (layer === 0 ? -Math.abs(Math.sin((x - gx) * 0.011)) * 42 : 0);
          return Math.min(gy + gh, Math.max(gy + 8, base + ridge));
        };

        ctx.save();
        ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();

        // Subtle vertical depth grid in dark sky above mountain ridge
        ctx.strokeStyle = U.rgba(pal.ink, 0.14); ctx.lineWidth = 1;
        for (let x = gx + 40; x < gx + gw; x += 48) {
          ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, gy + 160); ctx.stroke();
        }

        // Render 7 lithologic strata from top to bottom with distinct USGS classic printmaking textures!
        const patterns = ['stipple_bright', 'brick_limestone', 'shale_dash', 'solid_dark_hatch', 'chevron_schist', 'stipple_dense', 'basalt_cross'];
        for (let L = 0; L < 7; L++) {
          const polyFn = (c) => {
            c.beginPath();
            for (let x = gx; x <= gx + gw; x += 6) {
              const y = strataY(L, x);
              if (x === gx) c.moveTo(x, y); else c.lineTo(x, y);
            }
            for (let x = gx + gw; x >= gx; x -= 6) {
              const y = L < 6 ? strataY(L + 1, x) : gy + gh;
              c.lineTo(x, y);
            }
            c.closePath();
          };
          const pat = patterns[L];
          ctx.save();
          polyFn(ctx);
          ctx.clip();

          if (pat === 'stipple_bright') {
            ctx.fillStyle = pal.ink; ctx.fill();
            stipplePath(ctx, polyFn, { x: gx, y: gy, w: gw, h: gh }, 420, pal.bg, 0.9, 2.0, rng);
          } else if (pat === 'brick_limestone') {
            ctx.fillStyle = pal.bg; ctx.fill();
            ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
            for (let y = gy; y < gy + gh; y += 16) {
              ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx + gw, y); ctx.stroke();
              const off = (Math.floor(y / 16) % 2) * 18;
              for (let x = gx + off; x < gx + gw; x += 36) {
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 16); ctx.stroke();
              }
            }
          } else if (pat === 'shale_dash') {
            ctx.fillStyle = U.mixHex(pal.bg, pal.ink, 0.78); ctx.fill();
            ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
            for (let y = gy; y < gy + gh; y += 10) {
              const off = (Math.floor(y / 10) % 2) * 14;
              for (let x = gx + off; x < gx + gw; x += 28) {
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 15, y); ctx.stroke();
              }
            }
          } else if (pat === 'solid_dark_hatch') {
            ctx.fillStyle = pal.bg; ctx.fill();
            U.drawWoodcutHatch(ctx, gx, gy, gw, gh, -48, 6.5, pal.ink, 0.82, 3104);
          } else if (pat === 'chevron_schist') {
            ctx.fillStyle = pal.ink; ctx.fill();
            ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.2;
            for (let y = gy; y < gy + gh; y += 14) {
              ctx.beginPath();
              for (let x = gx; x <= gx + gw + 16; x += 18) {
                ctx.lineTo(x, y + ((Math.floor(x / 18) % 2) ? 6 : -6));
              }
              ctx.stroke();
            }
          } else if (pat === 'stipple_dense') {
            ctx.fillStyle = pal.bg2; ctx.fill();
            stipplePath(ctx, polyFn, { x: gx, y: gy, w: gw, h: gh }, 650, pal.ink, 1.0, 2.2, rng);
          } else {
            ctx.fillStyle = pal.bg; ctx.fill();
            U.drawWoodcutHatch(ctx, gx, gy, gw, gh, 45, 7, pal.ink, 0.7, 3107);
            U.drawWoodcutHatch(ctx, gx, gy, gw, gh, -45, 7, pal.ink, 0.55, 3108);
          }
          ctx.restore();

          // Bold white stratigraphic contact line
          ctx.strokeStyle = pal.ink; ctx.lineWidth = L === 0 ? 3.2 : 2;
          ctx.beginPath();
          for (let x = gx; x <= gx + gw; x += 6) {
            const y = strataY(L, x);
            if (x === gx) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }

        // Bold diagonal geological fault shear line cutting strata cleanly!
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.5;
        ctx.setLineDash([12, 6]);
        ctx.beginPath(); ctx.moveTo(faultX + 26, gy + 48); ctx.lineTo(faultX - 24, gy + gh); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Scientific plate outer border & depth scale ticks along left flank
        doubleRuleBox(ctx, gx, gy, gw, gh, pal.ink, 5, 2.2, 1);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(gx, 24, gw, 3);
      },
    },

    // 32 [D] Vintage filmstrip / contact-sheet sprocket holes along left & right edges
    {
      id: 'eink_32', name: '银盐胶片齿孔', layout: 'center', shape: 'filmstrip_contact', pal: PALETTES.D4,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Dark filmstrip base with crisp bright sprocket perforations running down BOTH left & right edges!
        // Left & right sprocket carrier rails
        ctx.fillStyle = U.mixHex(pal.bg, pal.ink, 0.14);
        ctx.fillRect(0, 0, 68, H);
        ctx.fillRect(W - 68, 0, 68, H);
        ctx.strokeStyle = U.rgba(pal.ink, 0.55); ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(68, 0); ctx.lineTo(68, H);
        ctx.moveTo(W - 68, 0); ctx.lineTo(W - 68, H);
        ctx.stroke();

        // High-contrast bright punched 35mm film sprocket holes along both sides (15 per side!)
        for (let y = 18; y < H - 18; y += 49) {
          ctx.fillStyle = pal.ink;
          U.drawRoundedRect(ctx, 18, y, 32, 24, 5); ctx.fill();
          U.drawRoundedRect(ctx, W - 50, y, 32, 24, 5); ctx.fill();
          // Subtle inner perforation bevel
          ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.4;
          U.drawRoundedRect(ctx, 21, y + 3, 26, 18, 3); ctx.stroke();
          U.drawRoundedRect(ctx, W - 47, y + 3, 26, 18, 3); ctx.stroke();
        }

        // Frame index arrows & tiny silver edge-code bars
        ctx.fillStyle = U.rgba(pal.ink, 0.72);
        for (const fy of [126, 378, 630]) {
          ctx.beginPath(); ctx.moveTo(64, fy); ctx.lineTo(54, fy - 5); ctx.lineTo(54, fy + 5); ctx.closePath(); ctx.fill();
          ctx.fillRect(W - 62, fy - 4, 8, 8);
        }

        // UPPER 35mm contact frame (y = 22..240): stark high-contrast noir city street silhouette still
        const fx = 82, fw = W - 164;
        ctx.save();
        ctx.beginPath(); U.drawRoundedRect(ctx, fx, 22, fw, 216, 4); ctx.clip();
        ctx.fillStyle = pal.ink; ctx.fillRect(fx, 22, fw, 216);
        // Dramatic angled noir street perspective with bright sky slit & shadowed tenement facades
        ctx.fillStyle = pal.bg;
        ctx.beginPath(); ctx.moveTo(fx, 22); ctx.lineTo(fx + 190, 22); ctx.lineTo(fx + 190, 174); ctx.lineTo(fx, 238); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(fx + fw, 22); ctx.lineTo(fx + fw - 170, 22); ctx.lineTo(fx + fw - 170, 174); ctx.lineTo(fx + fw, 238); ctx.closePath(); ctx.fill();
        // Bright lit apartment window grids on darkened buildings
        ctx.fillStyle = pal.ink;
        for (let wy = 44; wy < 176; wy += 24) {
          for (let wx = fx + 18; wx < fx + 152; wx += 26) ctx.fillRect(wx, wy, 12, 14);
          for (let wx = fx + fw - 144; wx < fx + fw - 20; wx += 26) ctx.fillRect(wx, wy, 12, 14);
        }
        // Perspective street crosswalk bars in foreground
        ctx.fillStyle = pal.bg;
        for (let k = 0; k < 5; k++) {
          ctx.fillRect(fx + 148 + k * 32, 206, 18, 28);
        }
        ctx.restore();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        U.drawRoundedRect(ctx, fx, 22, fw, 216, 4); ctx.stroke();

        // LOWER 35mm contact frame (y = 518..734): crisp coastal horizon & pier pilings monochrome still
        ctx.save();
        ctx.beginPath(); U.drawRoundedRect(ctx, fx, 518, fw, 216, 4); ctx.clip();
        ctx.fillStyle = pal.ink; ctx.fillRect(fx, 518, fw, 122);
        // Subtle horizontal silver-halide sky grain streaks
        U.drawWoodcutHatch(ctx, fx, 518, fw, 122, 0, 8, pal.bg, 0.16, 3201);
        // Dark sea & wooden pier receding in perspective
        ctx.fillStyle = pal.bg; ctx.fillRect(fx, 640, fw, 96);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        for (let wy = 650; wy < 730; wy += 12) {
          ctx.beginPath(); ctx.moveTo(fx, wy); ctx.lineTo(fx + fw, wy); ctx.stroke();
        }
        // Perspective pier boardwalk & tall pilings
        ctx.fillStyle = pal.bg;
        ctx.beginPath();
        ctx.moveTo(fx + 66, 734); ctx.lineTo(fx + 206, 634); ctx.lineTo(fx + 244, 634); ctx.lineTo(fx + 372, 734);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4; ctx.stroke();
        for (let p = 0; p < 6; p++) {
          const t = p / 5;
          const py = 638 + t * 92;
          const hPost = 16 + t * 44;
          const lx = fx + 204 - t * 136;
          const rx = fx + 246 + t * 124;
          ctx.fillStyle = pal.bg;
          ctx.fillRect(lx - 4, py - hPost, 8 + t * 4, hPost + 12);
          ctx.fillRect(rx - 4, py - hPost, 8 + t * 4, hPost + 12);
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
          ctx.strokeRect(lx - 4, py - hPost, 8 + t * 4, hPost + 12);
          ctx.strokeRect(rx - 4, py - hPost, 8 + t * 4, hPost + 12);
        }
        ctx.restore();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        U.drawRoundedRect(ctx, fx, 518, fw, 216, 4); ctx.stroke();

        // MIDDLE film frame (y = 258..498) kept clean dark velvet for `center` safe zone!
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
        U.drawRoundedRect(ctx, fx, 258, fw, 240, 4); ctx.stroke();
      },
    },

    // 33 [L] Open book pages fan perspective woodcut illustration
    {
      id: 'eink_33', name: '展开书页木刻', layout: 'top', shape: 'open_book_fan', pal: PALETTES.L0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        doubleRuleBox(ctx, 24, 24, W - 48, H - 48, pal.ink, 6, 2.2, 1);

        // Separator rule beneath `top` safe zone
        ctx.fillStyle = pal.ink;
        ctx.fillRect(42, 260, W - 84, 2.5);

        // Subtle cross-hatched reading-desk vignette backdrop behind fanned pages
        U.drawWoodcutHatch(ctx, 42, 276, W - 84, 428, 0, 12, pal.ink, 0.11, 3300);

        // Sculptural foreshortened open hardcover book with fluttering fanned pages (y = 282..704)
        const cx = 300, baseY = 636;
        // Heavy dark hardcover boards splayed underneath
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(cx, baseY + 20);
        ctx.lineTo(44, baseY - 22);
        ctx.lineTo(72, baseY - 54);
        ctx.lineTo(cx, baseY - 6);
        ctx.lineTo(W - 72, baseY - 54);
        ctx.lineTo(W - 44, baseY - 22);
        ctx.closePath();
        ctx.fill();

        // Stacked page-block edges on left & right wings (crisp ruled horizontal leaf thickness)
        for (const side of [-1, 1]) {
          ctx.fillStyle = pal.bg2;
          ctx.beginPath();
          ctx.moveTo(cx, baseY - 4);
          ctx.lineTo(cx + side * 238, baseY - 38);
          ctx.lineTo(cx + side * 226, baseY - 84);
          ctx.quadraticCurveTo(cx + side * 116, baseY - 110, cx, baseY - 56);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4; ctx.stroke();
          ctx.lineWidth = 1;
          for (let k = 1; k <= 8; k++) {
            const f = k / 9;
            ctx.beginPath();
            ctx.moveTo(cx, baseY - 4 - f * 52);
            ctx.quadraticCurveTo(cx + side * 116, baseY - 38 - f * 64, cx + side * (238 - f * 12), baseY - 38 - f * 46);
            ctx.stroke();
          }
        }

        // 13 dramatic curved fluttering upright book leaves fanning out symmetrically from spine gutter!
        const leafAngles = [-0.94, -0.80, -0.66, -0.52, -0.36, -0.20, 0.0, 0.20, 0.36, 0.52, 0.66, 0.80, 0.94];
        for (let i = 0; i < leafAngles.length; i++) {
          const a = leafAngles[i];
          const isDarkLeaf = (i % 3 === 1);
          const len = 276 - Math.abs(a) * 34;
          const tipX = cx + Math.sin(a) * len * 1.05;
          const tipY = baseY - 58 - Math.cos(a) * len;
          const ctrlX = cx + Math.sin(a * 0.65) * len * 0.62;
          const ctrlY = baseY - 58 - Math.cos(a * 0.65) * len * 0.78;

          const leafFn = (c) => {
            c.beginPath();
            c.moveTo(cx, baseY - 56);
            c.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
            const nextA = a + (a >= 0 ? 0.14 : -0.14);
            const tip2X = cx + Math.sin(nextA) * (len - 20) * 1.04;
            const tip2Y = baseY - 46 - Math.cos(nextA) * (len - 20);
            c.lineTo(tip2X, tip2Y);
            c.quadraticCurveTo(ctrlX * 0.96 + cx * 0.04, ctrlY + 28, cx, baseY - 38);
            c.closePath();
          };
          leafFn(ctx);
          ctx.fillStyle = isDarkLeaf ? pal.ink : pal.bg;
          ctx.fill();
          if (!isDarkLeaf && Math.abs(a) > 0.28) {
            hatchPath(ctx, U, leafFn, { x: 48, y: 274, w: 504, h: 350 }, a * 55, 6.2, pal.ink, 0.42, 3300 + i);
          }
          leafFn(ctx);
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4; ctx.stroke();
        }

        // Flowing dark silk bookmark ribbon curving down from center spine
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(cx - 9, baseY - 40);
        ctx.bezierCurveTo(cx - 20, baseY + 18, cx + 30, baseY + 44, cx + 15, baseY + 84);
        ctx.lineTo(cx + 2, baseY + 70);
        ctx.lineTo(cx - 9, baseY + 86);
        ctx.bezierCurveTo(cx + 9, baseY + 44, cx - 30, baseY + 16, cx - 19, baseY - 40);
        ctx.closePath(); ctx.fill();

        // Woodcut ground shadow underneath splayed book
        U.drawWoodcutHatch(ctx, 74, baseY + 26, W - 148, 22, 0, 4.5, pal.ink, 0.58, 3319);
      },
    },

    // 34 [D] Victorian iron wrought-gate filigree latticework panel (forged black iron over frosted glass + obsidian `bottom_right` escutcheon)
    {
      id: 'eink_34', name: '锻铁雕花栅门', layout: 'bottom_right', shape: 'wrought_iron_gate', pal: PALETTES.D1,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        const gx = 28, gy = 28, gw = W - 56, gh = H - 56;
        // Luminous frosted conservatory glass backdrop behind the forged black wrought-iron gate!
        ctx.fillStyle = pal.ink;
        ctx.fillRect(gx, gy, gw, gh);
        U.drawWoodcutHatch(ctx, gx + 10, gy + 10, gw - 20, gh - 20, 90, 14, pal.bg, 0.14, 3401);

        // Heavy dark forged-iron outer gate surround frame
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 10;
        ctx.strokeRect(gx + 5, gy + 5, gw - 10, gh - 10);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        ctx.strokeRect(gx, gy, gw, gh);

        // Sweeping Victorian arched wrought-iron crown transom rail across upper gate (y = 148..258)
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(gx, 224);
        ctx.quadraticCurveTo(300, 62, gx + gw, 224);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(gx, 248);
        ctx.quadraticCurveTo(300, 96, gx + gw, 248);
        ctx.stroke();

        // Horizontal forged-iron lock rails across upper & middle gate
        for (const ry of [108, 256, 444]) {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(gx, ry - 5, gw, 10);
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(gx + 8, ry); ctx.lineTo(gx + gw - 8, ry); ctx.stroke();
        }

        // 13 vertical dark forged-iron pickets with forged spear-point finials silhouetted cleanly against bright glass!
        const pickets = 13;
        for (let i = 0; i < pickets; i++) {
          const px = gx + 28 + (i / (pickets - 1)) * (gw - 56);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(px - 3.5, gy + 44, 7, gh - 56);
          // Forged diamond spearhead finial at top
          ctx.beginPath();
          ctx.moveTo(px, gy + 16);
          ctx.lineTo(px + 10, gy + 48);
          ctx.lineTo(px, gy + 66);
          ctx.lineTo(px - 10, gy + 48);
          ctx.closePath(); ctx.fill();
          ctx.fillRect(px - 8, gy + 68, 16, 5);
        }

        // Forged dark wrought-iron S-scrolls & C-volutes inside main central gate frieze (y = 256..444)
        const ym = 350;
        const cells = 5;
        const cellW = (gw - 56) / cells;
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 4.5;
        for (let c = 0; c < cells; c++) {
          const xL = gx + 28 + c * cellW;
          const xR = xL + cellW;
          const xm = (xL + xR) * 0.5;
          ctx.beginPath();
          ctx.moveTo(xL + 8, 272);
          ctx.bezierCurveTo(xm - 6, 266, xm + 6, 434, xR - 8, 428);
          ctx.moveTo(xR - 8, 272);
          ctx.bezierCurveTo(xm + 6, 266, xm - 6, 434, xL + 8, 428);
          ctx.stroke();
          // Forged central diamond rosette collar
          ctx.fillStyle = pal.bg;
          ctx.beginPath();
          ctx.moveTo(xm, ym - 24); ctx.lineTo(xm + 16, ym); ctx.lineTo(xm, ym + 24); ctx.lineTo(xm - 16, ym);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = pal.ink;
          ctx.beginPath();
          ctx.moveTo(xm, ym - 9); ctx.lineTo(xm + 6, ym); ctx.lineTo(xm, ym + 9); ctx.lineTo(xm - 6, ym);
          ctx.closePath(); ctx.fill();
        }

        // Lower-left diagonal latticework & forged vertical gatepost pillar flanking `bottom_right`
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 3.2;
        for (let y = 450; y < 712; y += 38) {
          ctx.beginPath();
          ctx.moveTo(gx + 10, y); ctx.lineTo(110, y + 38);
          ctx.moveTo(110, y); ctx.lineTo(gx + 10, y + 38);
          ctx.stroke();
        }

        // Solid deep-obsidian forged wrought-iron escutcheon nameplate plaque cleanly framing `bottom_right` safe zone!
        const z = U.SAFE_ZONES.bottom_right;
        ctx.fillStyle = pal.bg;
        notchedBorderPath(ctx, z.x - 16, z.y - 16, z.w + 32, z.h + 32, 18);
        ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.2; ctx.stroke();
        ctx.lineWidth = 1.2;
        notchedBorderPath(ctx, z.x - 7, z.y - 7, z.w + 14, z.h + 14, 12);
        ctx.stroke();
      },
    },

    // 35 [L] Newspaper classified / index column typographic tapestry
    {
      id: 'eink_35', name: '分类广告铅版', layout: 'bottom_right', shape: 'classified_tapestry', pal: PALETTES.L4,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Full-bleed crisp 4-column letterpress classifieds & index sheet
        const mx = 26, my = 26, mw = W - 52, mh = H - 52;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
        ctx.strokeRect(mx, my, mw, mh);

        // Heavy classifieds running banner bar at top
        ctx.fillStyle = pal.ink;
        ctx.fillRect(mx, my, mw, 28);
        ctx.fillStyle = pal.bg;
        for (let k = 0; k < 5; k++) ctx.fillRect(mx + 14 + k * 108, my + 9, 64, 9);

        const cols = 4;
        const colW = (mw - 24) / cols;
        // Vertical hairline column dividers
        ctx.strokeStyle = U.rgba(pal.ink, 0.55); ctx.lineWidth = 1.2;
        for (let c = 1; c < cols; c++) {
          const x = mx + 12 + c * colW;
          ctx.beginPath(); ctx.moveTo(x, my + 34); ctx.lineTo(x, my + mh - 8); ctx.stroke();
        }

        // Populate all 4 columns with rich dense classified entries, black inverted category pills, and mini framed boxes
        for (let c = 0; c < cols; c++) {
          const x0 = mx + 12 + c * colW + 6;
          const cw = colW - 12;
          let y = my + 42;
          let entryIdx = 0;
          while (y < my + mh - 36) {
            if (entryIdx % 3 === 0) {
              // Solid black inverted category pill header
              ctx.fillStyle = pal.ink;
              ctx.fillRect(x0, y, cw, 16);
              ctx.fillStyle = pal.bg;
              ctx.fillRect(x0 + 6, y + 5, cw * (0.45 + rng() * 0.35), 5.5);
              y += 22;
            } else if ((c + entryIdx) % 5 === 0 && y < my + mh - 110) {
              // Boxed miniature display classified ad with halftone strip
              const bh = 68;
              ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
              ctx.strokeRect(x0, y, cw, bh);
              ctx.fillStyle = pal.ink;
              ctx.fillRect(x0 + 5, y + 6, cw - 10, 12);
              drawFauxCopy(ctx, x0 + 6, y + 24, cw - 12, 4, 9, 3.2, U.rgba(pal.ink, 0.78), rng);
              y += bh + 10;
            } else {
              // Standard classified entry with bold first-word lead-in + hairline divider
              ctx.fillStyle = pal.ink;
              ctx.fillRect(x0, y, cw * 0.42, 6);
              drawFauxCopy(ctx, x0, y + 10, cw, 3 + Math.floor(rng() * 3), 9, 3.2, U.rgba(pal.ink, 0.72), rng, { ragged: true });
              y += 44 + Math.floor(rng() * 14);
              ctx.strokeStyle = U.rgba(pal.ink, 0.35); ctx.lineWidth = 0.9;
              ctx.beginPath(); ctx.moveTo(x0, y - 5); ctx.lineTo(x0 + cw, y - 5); ctx.stroke();
            }
            entryIdx++;
          }
        }

        // Crisp high-contrast cutout editorial title plaque carving cleanly out of `bottom_right` safe zone!
        const z = U.SAFE_ZONES.bottom_right;
        ctx.fillStyle = pal.ink;
        ctx.fillRect(z.x - 10, z.y - 8, z.w + 28, z.h + 28);
        clearSafeBed(ctx, U, 'bottom_right', pal, {
          padX: 16, padY: 14, fill: pal.bg,
          border: pal.ink, borderW: 3, innerBorder: pal.ink, gap: 6,
        });
      },
    },

    // 36 [L] Hand-carved woodcut crow / swallow bird perched on telegraph wire
    {
      id: 'eink_36', name: '木刻寒鸦电线', layout: 'bottom', shape: 'woodcut_crow_wire', pal: PALETTES.L0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Dramatic woodcut upper print frame (y = 28..470)
        const px = 28, py = 28, pw = W - 56, ph = 442;
        ctx.save();
        ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();

        // Atmospheric winter-sky woodcut gouge lines across upper half
        ctx.strokeStyle = U.rgba(pal.ink, 0.16); ctx.lineWidth = 1.6;
        for (let sy = py + 14; sy < py + ph - 20; sy += 11) {
          let sx = px;
          while (sx < px + pw) {
            const seg = 28 + rng() * 94;
            if (rng() < 0.58) {
              ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + seg, sy - 2); ctx.stroke();
            }
            sx += seg + 14 + rng() * 34;
          }
        }

        // Tall black wooden telegraph utility pole & double cross-arms on left (x = 88)
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(86, 46); ctx.lineTo(106, 46); ctx.lineTo(116, py + ph); ctx.lineTo(78, py + ph);
        ctx.closePath(); ctx.fill();
        // Carve white vertical wood-grain splits on telegraph pole
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(94, 62); ctx.lineTo(90, py + ph - 12);
        ctx.moveTo(103, 120); ctx.lineTo(106, py + ph - 34);
        ctx.stroke();

        // Cross-arms, diagonal iron braces & ceramic insulators
        for (const [cy, cw] of [[126, 132], [194, 112]]) {
          ctx.fillStyle = pal.ink;
          ctx.fillRect(96 - cw * 0.45, cy, cw, 12);
          // Diagonal iron braces
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(96, cy + 44); ctx.lineTo(96 - cw * 0.28, cy + 10);
          ctx.moveTo(96, cy + 44); ctx.lineTo(96 + cw * 0.32, cy + 10);
          ctx.stroke();
          // Ceramic insulators
          for (const ix of [96 - cw * 0.36, 96 + cw * 0.16, 96 + cw * 0.44]) {
            ctx.fillStyle = pal.ink;
            ctx.fillRect(ix - 4, cy - 12, 8, 12);
          }
        }

        // 4 sweeping dark catenary telegraph wires arcing gracefully across full frame
        const wires = [
          [116, 116, 344, 212, W - 24, 146],
          [154, 116, 376, 256, W - 24, 198],
          [142, 184, 348, 312, W - 24, 266],
          [66, 184, 294, 346, W - 24, 326],
        ];
        ctx.strokeStyle = pal.ink;
        wires.forEach((w, idx) => {
          ctx.lineWidth = idx < 2 ? 2.6 : 1.8;
          ctx.beginPath(); ctx.moveTo(w[0], w[1]); ctx.quadraticCurveTo(w[2], w[3], w[4], w[5]); ctx.stroke();
        });

        // Helper to draw a sharp woodcut perched crow silhouette on wire
        function drawCrow(x, y, scale, flip = 1) {
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(flip * scale, scale);
          ctx.fillStyle = pal.ink;
          // Perched feet gripping wire
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(-6, -12); ctx.lineTo(-4, 2);
          ctx.moveTo(6, -12); ctx.lineTo(8, 2);
          ctx.stroke();
          // Sculptural hunched crow body + folded wing + long wedge tail
          ctx.beginPath();
          ctx.moveTo(-18, -56); // forehead
          ctx.lineTo(-34, -50); // upper beak tip
          ctx.lineTo(-18, -42); // lower beak
          ctx.quadraticCurveTo(-22, -22, -8, -10); // chest
          ctx.lineTo(28, -12); // belly
          ctx.lineTo(74, 28); // long tail feathers tip
          ctx.lineTo(66, 36);
          ctx.lineTo(26, 2); // tail root
          ctx.quadraticCurveTo(18, -32, 6, -54); // hunched back & shoulder
          ctx.quadraticCurveTo(-4, -66, -18, -56); // crown
          ctx.closePath(); ctx.fill();
          // Crisp carved white linocut feather highlight strokes & sharp eye dot!
          ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(-4, -36); ctx.quadraticCurveTo(16, -24, 42, 4);
          ctx.moveTo(4, -26); ctx.quadraticCurveTo(18, -16, 34, 2);
          ctx.stroke();
          ctx.fillStyle = pal.bg;
          ctx.beginPath(); ctx.arc(-13, -52, 2.3, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // Two sculptural crows perched asymmetrically on wires + one swooping mid-flight silhouette
        drawCrow(328, 266, 1.38, 1);
        drawCrow(468, 224, 1.05, -1);

        // Swooping crow mid-flight in upper-right sky
        ctx.save();
        ctx.translate(422, 108); ctx.rotate(-0.18);
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(-46, 8); ctx.quadraticCurveTo(-18, -18, 0, -4);
        ctx.quadraticCurveTo(22, -32, 54, -22); ctx.quadraticCurveTo(24, -4, 12, 8);
        ctx.lineTo(28, 22); ctx.lineTo(6, 14); ctx.quadraticCurveTo(-16, 10, -46, 8);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        // Dark angular gable rooftop & chimney silhouettes rising along very bottom of upper print
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(px, py + ph); ctx.lineTo(px, py + ph - 58); ctx.lineTo(212, py + ph - 112);
        ctx.lineTo(356, py + ph - 48); ctx.lineTo(446, py + ph - 94); ctx.lineTo(px + pw, py + ph - 36);
        ctx.lineTo(px + pw, py + ph); ctx.closePath(); ctx.fill();
        ctx.fillRect(236, py + ph - 134, 22, 42);
        ctx.restore();

        // Crisp double woodblock border framing artwork + footer rule for `bottom` safe zone
        doubleRuleBox(ctx, px, py, pw, ph, pal.ink, 5, 2.4, 1);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(px, 722, pw, 2.5);
      },
    },

    // 37 [D] Architectural blueprint elevation of a classical portico & fluted columns
    {
      id: 'eink_37', name: '古典柱廊立面', layout: 'bottom', shape: 'classical_portico', pal: PALETTES.D3,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Subtle architectural blueprint grid & drafting axes
        ctx.strokeStyle = U.rgba(pal.ink, 0.12); ctx.lineWidth = 1;
        for (let x = 28; x < W - 24; x += 28) { ctx.beginPath(); ctx.moveTo(x, 26); ctx.lineTo(x, 472); ctx.stroke(); }
        for (let y = 26; y < 474; y += 28) { ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(W - 28, y); ctx.stroke(); }

        const cx = 300;
        // Center symmetry axis dash-dot line
        ctx.strokeStyle = U.rgba(pal.ink, 0.4); ctx.lineWidth = 1.2;
        ctx.setLineDash([12, 5, 3, 5]);
        ctx.beginPath(); ctx.moveTo(cx, 24); ctx.lineTo(cx, 474); ctx.stroke();
        ctx.setLineDash([]);

        // Triangular classical Greek pediment (apex at 300, 52; raking cornice to x = 44..556, y = 166)
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(cx, 46); ctx.lineTo(564, 166); ctx.lineTo(36, 166); ctx.closePath();
        ctx.fill();
        // Recessed tympanum triangle with radiating architectural drafting relief lines
        const tympFn = (c) => {
          c.beginPath(); c.moveTo(cx, 70); c.lineTo(516, 152); c.lineTo(84, 152); c.closePath();
        };
        tympFn(ctx); ctx.fillStyle = pal.bg; ctx.fill();
        hatchPath(ctx, U, tympFn, { x: 80, y: 68, w: 440, h: 88 }, 0, 5.5, pal.ink, 0.45, 3701);
        tympFn(ctx); ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4; ctx.stroke();
        // Central acroterion palmette ornament atop apex
        drawFleuron(ctx, cx, 122, 16, pal.ink);

        // Entablature architrave & Doric triglyph/metope frieze (y = 166..218)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(46, 166, W - 92, 12);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(54, 178, W - 108, 28);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        ctx.strokeRect(54, 178, W - 108, 28);
        // Triglyph vertical triple-channel blocks spaced rhythmically across frieze
        for (let tx = 66; tx <= W - 82; tx += 44) {
          ctx.fillStyle = pal.ink;
          ctx.fillRect(tx, 180, 18, 24);
          ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tx + 6, 182); ctx.lineTo(tx + 6, 202);
          ctx.moveTo(tx + 12, 182); ctx.lineTo(tx + 12, 202);
          ctx.stroke();
        }
        ctx.fillStyle = pal.ink;
        ctx.fillRect(50, 206, W - 100, 12);

        // Deep cross-hatched interior cella shadow backdrop behind the 6 fluted columns (y = 218..424)
        U.drawWoodcutHatch(ctx, 64, 218, W - 128, 206, 45, 7, pal.ink, 0.25, 3702);
        // Recessed central temple doorway silhouette
        ctx.fillStyle = pal.bg;
        ctx.fillRect(256, 266, 88, 158);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        ctx.strokeRect(256, 266, 88, 158);

        // 6 Monumental Fluted Doric/Ionic Columns in stark bright elevation
        const colCount = 6;
        for (let i = 0; i < colCount; i++) {
          const x = 86 + (i / (colCount - 1)) * (W - 172);
          const cw = 36;
          // Abacus & echinus capital
          ctx.fillStyle = pal.ink;
          ctx.fillRect(x - cw * 0.72, 218, cw * 1.44, 10);
          ctx.beginPath();
          ctx.moveTo(x - cw * 0.64, 228); ctx.lineTo(x + cw * 0.64, 228);
          ctx.lineTo(x + cw * 0.46, 242); ctx.lineTo(x - cw * 0.46, 242);
          ctx.closePath(); ctx.fill();
          // Tapered column shaft
          ctx.beginPath();
          ctx.moveTo(x - cw * 0.44, 242); ctx.lineTo(x + cw * 0.44, 242);
          ctx.lineTo(x + cw * 0.54, 412); ctx.lineTo(x - cw * 0.54, 412);
          ctx.closePath(); ctx.fill();
          // Crisp dark architectural vertical fluting grooves
          ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
          for (let f = -2; f <= 2; f++) {
            const fxTop = x + f * 6;
            const fxBot = x + f * 7.2;
            ctx.beginPath(); ctx.moveTo(fxTop, 246); ctx.lineTo(fxBot, 408); ctx.stroke();
          }
          // Attic torus column base
          ctx.fillStyle = pal.ink;
          ctx.fillRect(x - cw * 0.66, 412, cw * 1.32, 12);
        }

        // 3-stepped classical stone stylobate foundation plinth (y = 424..468)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(54, 424, W - 108, 13);
        ctx.fillRect(42, 439, W - 84, 13);
        ctx.fillRect(30, 454, W - 60, 14);

        // Clean architectural title rule framing `bottom` safe zone
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, W - 48, H - 48);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(36, 720, W - 72, 2.5);
      },
    },

    // 38 [L] Vintage typewriter key grid / mechanical letterpress lead-type rack
    {
      id: 'eink_38', name: '活字铅块字架', layout: 'top_right', shape: 'letterpress_rack', pal: PALETTES.L0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Authentic letterpress California job case / woodblock type drawer wrapping left & bottom around `top_right`!
        const drawTypeBlock = (x, y, w, h, kind) => {
          // 3D beveled dark wooden compartment shadow
          ctx.fillStyle = pal.ink;
          ctx.fillRect(x, y, w, h);
          // Inset beveled lead-type block face
          const m = 4;
          const isInverted = (kind % 3 === 0);
          ctx.fillStyle = isInverted ? pal.ink : pal.bg;
          ctx.fillRect(x + m, y + m, w - m * 2, h - m * 2);
          ctx.strokeStyle = isInverted ? pal.bg : pal.ink;
          ctx.lineWidth = 1.6;
          ctx.strokeRect(x + m + 2, y + m + 2, w - m * 2 - 4, h - m * 2 - 4);

          const fg = isInverted ? pal.bg : pal.ink;
          const cx = x + w * 0.5, cy = y + h * 0.5;
          const s = Math.min(w, h) * 0.3;
          ctx.fillStyle = fg; ctx.strokeStyle = fg;

          // Distinct printer's geometric sorts, ornaments, woodblock rule blocks & lead glyphs
          const mod = kind % 8;
          if (mod === 0) {
            drawFleuron(ctx, cx, cy, s * 0.9, fg);
          } else if (mod === 1) {
            // Bold Roman serif H-block glyph
            ctx.fillRect(cx - s, cy - s, s * 0.55, s * 2);
            ctx.fillRect(cx + s * 0.45, cy - s, s * 0.55, s * 2);
            ctx.fillRect(cx - s, cy - s * 0.2, s * 2, s * 0.4);
          } else if (mod === 2) {
            // Printer's diagonal rule slug
            for (let d = -s; d <= s; d += 7) {
              ctx.lineWidth = 2.4;
              ctx.beginPath(); ctx.moveTo(cx - s, cy + d); ctx.lineTo(cx + s, cy + d); ctx.stroke();
            }
          } else if (mod === 3) {
            // Bold inverted diamond / star sort
            ctx.beginPath();
            ctx.moveTo(cx, cy - s); ctx.lineTo(cx + s, cy); ctx.lineTo(cx, cy + s); ctx.lineTo(cx - s, cy);
            ctx.closePath(); ctx.fill();
          } else if (mod === 4) {
            // Corner printer's ornament bracket
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx - s, cy + s * 0.5); ctx.lineTo(cx - s, cy - s); ctx.lineTo(cx + s * 0.5, cy - s);
            ctx.moveTo(cx + s, cy - s * 0.5); ctx.lineTo(cx + s, cy + s); ctx.lineTo(cx - s * 0.5, cy + s);
            ctx.stroke();
          } else if (mod === 5) {
            // Stepped pilcrow / editorial block sort
            ctx.fillRect(cx - s * 0.8, cy - s, s * 1.6, s * 0.45);
            ctx.fillRect(cx - s * 0.25, cy - s, s * 0.5, s * 2);
            ctx.fillRect(cx - s * 0.7, cy + s * 0.65, s * 1.4, s * 0.35);
          } else if (mod === 6) {
            // Checkerboard halftone tint block
            for (let r = -1; r <= 1; r++) {
              for (let c = -1; c <= 1; c++) {
                if ((r + c) % 2 === 0) ctx.fillRect(cx + c * s * 0.65 - s * 0.3, cy + r * s * 0.65 - s * 0.3, s * 0.6, s * 0.6);
              }
            }
          } else {
            // Stacked lead spacer slugs
            ctx.fillRect(cx - s, cy - s * 0.8, s * 2, s * 0.42);
            ctx.fillRect(cx - s, cy - s * 0.15, s * 1.3, s * 0.38);
            ctx.fillRect(cx - s, cy + s * 0.45, s * 1.8, s * 0.38);
          }
        };

        // Left vertical wooden rack column (x = 24..116, y = 24..264)
        let k = 0;
        for (let y = 24; y < 264; y += 60) {
          drawTypeBlock(24, y, 90, 56, k++);
        }

        // Main lower letterpress California job case drawer (x = 24..576, y = 268..732)
        const rows = [
          { y: 268, h: 86, widths: [90, 124, 88, 114, 128] },
          { y: 358, h: 92, widths: [132, 86, 118, 96, 112] },
          { y: 454, h: 88, widths: [84, 112, 134, 108, 106] },
          { y: 546, h: 94, widths: [116, 128, 90, 122, 88] },
          { y: 644, h: 86, widths: [98, 94, 136, 104, 112] },
        ];
        for (const row of rows) {
          let x = 24;
          for (const bw of row.widths) {
            drawTypeBlock(x, row.y, bw - 4, row.h - 4, k++);
            x += bw;
          }
        }

        // Crisp border around `top_right` paper proof sheet corner
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(124, 24, W - 148, 236);
        ctx.lineWidth = 1;
        ctx.strokeRect(130, 30, W - 160, 224);
      },
    },

    // 39 [L] Monochrome op-art warped checkerboard ribbon
    {
      id: 'eink_39', name: '欧普错视棋带', layout: 'bottom', shape: 'op_art_ribbon', pal: PALETTES.L3,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Bridget Riley / Vasarely sculptural warped op-art optical mesh occupying y = 28..472
        const ox = 28, oy = 28, ow = W - 56, oh = 444;
        ctx.save();
        ctx.beginPath(); ctx.rect(ox, oy, ow, oh); ctx.clip();
        ctx.fillStyle = pal.bg;
        ctx.fillRect(ox, oy, ow, oh);

        const cols = 18, rows = 16;
        // Warp mapping creating dual sculptural 3D folded ridges (no circular bullseye — sweeping diagonal sine waves!)
        const pt = (c, r) => {
          const u = c / cols;
          const v = r / rows;
          const warpX = Math.sin(v * Math.PI * 2.2 + u * 2.6) * 0.065 + Math.sin(u * Math.PI * 2) * 0.045 * Math.cos(v * Math.PI);
          const warpY = Math.cos(u * Math.PI * 2.4 - v * 2.0) * 0.072 + Math.sin(v * Math.PI * 2) * 0.035;
          const xx = ox - 18 + (u + warpX) * (ow + 36);
          const yy = oy - 18 + (v + warpY) * (oh + 36);
          return [xx, yy];
        };

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const p00 = pt(c, r);
            const p10 = pt(c + 1, r);
            const p11 = pt(c + 1, r + 1);
            const p01 = pt(c, r + 1);
            const darkCell = ((r + c) % 2 === 0);
            ctx.beginPath();
            ctx.moveTo(p00[0], p00[1]); ctx.lineTo(p10[0], p10[1]);
            ctx.lineTo(p11[0], p11[1]); ctx.lineTo(p01[0], p01[1]);
            ctx.closePath();
            ctx.fillStyle = darkCell ? pal.ink : pal.bg;
            ctx.fill();
            // Crisp edge stroke preventing antialias seams
            ctx.strokeStyle = darkCell ? pal.ink : U.rgba(pal.ink, 0.25);
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
        ctx.restore();

        // Crisp double gallery frame separating optical field from `bottom` safe zone
        doubleRuleBox(ctx, ox, oy, ow, oh, pal.ink, 5, 2.8, 1);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(ox, 722, ow, 2.5);
      },
    },

    // 40 [D] Engraved seashell / nautilus chambered cross-section (Ernst Haeckel lithograph plate + obsidian `top_right` cartouche)
    {
      id: 'eink_40', name: '鹦鹉螺剖面版画', layout: 'top_right', shape: 'nautilus_chamber', pal: PALETTES.D2,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        doubleRuleBox(ctx, 24, 24, W - 48, H - 48, pal.ink, 6, 2.2, 1);

        // Bright parchment-ivory scientific lithograph specimen plate in lower & left areas (making the spiral dramatic & radiant!)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(34, 268, W - 68, 454);
        ctx.fillRect(34, 34, 84, 234);
        // Fine engraved millimeter caliper scale along left vertical ivory ruler
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.4;
        for (let ry = 46; ry < 260; ry += 12) {
          const major = ((ry - 46) % 48 === 0);
          ctx.beginPath(); ctx.moveTo(34, ry); ctx.lineTo(34 + (major ? 26 : 14), ry); ctx.stroke();
        }
        drawFleuron(ctx, 84, 96, 12, pal.bg);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(54, 146, 48, 8);
        ctx.fillRect(62, 164, 32, 5);
        U.drawMicroBarcode(ctx, 48, 186, 56, 60, pal.bg, 4001);

        // Large monumental logarithmic chambered Nautilus shell cross-section centered at (284, 498)!
        const cx = 284, cy = 498;
        const a0 = 10.6, b = 0.214;

        const outerPts = [];
        const tMax = 15.6;
        for (let t = 0; t <= tMax; t += 0.08) {
          const rOut = a0 * Math.exp(b * t);
          const ang = -t + 0.55;
          outerPts.push([cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut]);
        }

        ctx.save();
        ctx.beginPath(); ctx.rect(34, 268, W - 68, 454); ctx.clip();

        // Delicate logarithmic golden-spiral drafting axis & stipple shadow aura on bright lithograph sheet
        ctx.strokeStyle = U.rgba(pal.bg, 0.24); ctx.lineWidth = 1.2;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(42, cy); ctx.lineTo(558, cy);
        ctx.moveTo(cx, 274); ctx.lineTo(cx, 718);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw each individual logarithmic chamber in deep charcoal & carved ivory nacre septa!
        const septaStep = 0.44;
        for (let t = 3.6; t < tMax - 0.1; t += septaStep) {
          const tNext = Math.min(tMax, t + septaStep);
          const ang0 = -t + 0.55;
          const ang1 = -tNext + 0.55;
          const rO0 = a0 * Math.exp(b * t);
          const rI0 = a0 * Math.exp(b * Math.max(0, t - Math.PI * 2));
          const rO1 = a0 * Math.exp(b * tNext);
          const rI1 = a0 * Math.exp(b * Math.max(0, tNext - Math.PI * 2));

          const pO0 = [cx + Math.cos(ang0) * rO0, cy + Math.sin(ang0) * rO0];
          const pI0 = [cx + Math.cos(ang0) * rI0, cy + Math.sin(ang0) * rI0];
          const pO1 = [cx + Math.cos(ang1) * rO1, cy + Math.sin(ang1) * rO1];
          const pI1 = [cx + Math.cos(ang1) * rI1, cy + Math.sin(ang1) * rI1];

          const bow0 = ang0 + 0.24;
          const bow1 = ang1 + 0.24;
          const rM0 = (rO0 + rI0) * 0.5;
          const rM1 = (rO1 + rI1) * 0.5;
          const c0 = [cx + Math.cos(bow0) * rM0, cy + Math.sin(bow0) * rM0];
          const c1 = [cx + Math.cos(bow1) * rM1, cy + Math.sin(bow1) * rM1];

          const chamberFn = (c) => {
            c.beginPath();
            c.moveTo(pI0[0], pI0[1]);
            c.quadraticCurveTo(c0[0], c0[1], pO0[0], pO0[1]);
            c.lineTo(pO1[0], pO1[1]);
            c.quadraticCurveTo(c1[0], c1[1], pI1[0], pI1[1]);
            c.closePath();
          };

          const isLivingChamber = (t > tMax - 1.5);
          chamberFn(ctx);
          ctx.fillStyle = isLivingChamber ? pal.bg : U.mixHex(pal.bg, pal.ink, 0.22);
          ctx.fill();

          // Carve luminous bright ivory copperplate striations inside dark shell chambers
          if (!isLivingChamber) {
            hatchPath(ctx, U, chamberFn, { x: 24, y: 240, w: 540, h: 480 },
              (ang0 * 180) / Math.PI + 30, 5.4, pal.ink, 0.45, Math.floor(t * 100));
          } else {
            hatchPath(ctx, U, chamberFn, { x: 24, y: 240, w: 540, h: 480 }, -32, 6, pal.ink, 0.3, 4099);
          }

          // Crisp bright ivory septum partition wall
          chamberFn(ctx);
          ctx.strokeStyle = pal.ink;
          ctx.lineWidth = Math.max(2.4, rO0 * 0.028);
          ctx.stroke();

          // Siphuncle tiny tubular dot piercing center of each septum
          ctx.fillStyle = pal.ink;
          ctx.beginPath(); ctx.arc(c0[0], c0[1], Math.max(2.0, rO0 * 0.024), 0, Math.PI * 2); ctx.fill();
        }

        // Bold crisp double dark outer shell contour against bright lithograph sheet
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 5.5;
        ctx.beginPath();
        outerPts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
        ctx.stroke();
        ctx.restore();

        // Crisp dark obsidian specimen title plaque in `top_right` safe zone (CR > 14:1!)
        clearSafeBed(ctx, U, 'top_right', pal, { padX: 12, padY: 10, border: pal.ink, borderW: 2.2 });
      },
    },

    // 41 [D] Minimalist rainy windowpane with vertical water streaks & wooden muntins
    {
      id: 'eink_41', name: '雨夜木格窗棂', layout: 'bottom', shape: 'rainy_windowpane', pal: PALETTES.D3,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Asymmetric architectural casement window pushed slightly right-to-center with dark wood curtain drape on far left!
        const wx = 114, wy = 28, ww = W - 150, wh = 436;
        // Dark fluted heavy curtain folds hanging down left margin (x = 24..108, y = 24..472) for distinctive silhouette!
        ctx.fillStyle = pal.bg2;
        ctx.fillRect(24, 24, 84, 446);
        for (let fx = 30; fx < 102; fx += 14) {
          ctx.fillStyle = U.rgba(pal.ink, 0.28);
          ctx.fillRect(fx, 24, 5, 446);
        }
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(24, 24, 84, 446);

        // Wooden casement window frame
        ctx.fillStyle = pal.bg2;
        ctx.fillRect(wx - 8, wy - 8, ww + 16, wh + 16);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
        ctx.strokeRect(wx - 8, wy - 8, ww + 16, wh + 16);

        // 6 luminous misty rain-washed glass panes (3 cols x 2 rows) separated by dark wooden muntins
        const cols = 3, rows = 2;
        const barW = 14;
        const paneW = (ww - barW * (cols + 1)) / cols;
        const paneH = (wh - barW * (rows + 1)) / rows;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const px = wx + barW + c * (paneW + barW);
            const py = wy + barW + r * (paneH + barW);
            ctx.save();
            ctx.beginPath(); ctx.rect(px, py, paneW, paneH); ctx.clip();

            const g = ctx.createLinearGradient(px, py, px, py + paneH);
            g.addColorStop(0, pal.ink);
            g.addColorStop(0.58, U.mixHex(pal.ink, pal.bg, 0.22));
            g.addColorStop(1, U.mixHex(pal.ink, pal.bg, 0.52));
            ctx.fillStyle = g;
            ctx.fillRect(px, py, paneW, paneH);

            // Distant slanted rainy rooftop eaves silhouetted through lower panes
            if (r === 1) {
              ctx.fillStyle = U.rgba(pal.bg, 0.65);
              ctx.beginPath();
              ctx.moveTo(px - 6, py + paneH);
              ctx.lineTo(px - 6, py + paneH - 52 - c * 14);
              ctx.lineTo(px + paneW * 0.55, py + paneH - 86 + c * 8);
              ctx.lineTo(px + paneW + 6, py + paneH - 46 - c * 10);
              ctx.lineTo(px + paneW + 6, py + paneH);
              ctx.closePath(); ctx.fill();
            }

            // Diagonal rain streaks + beaded vertical raindrop rivulets running down glass!
            ctx.strokeStyle = U.rgba(pal.bg, 0.35); ctx.lineWidth = 1.4;
            for (let k = 0; k < 22; k++) {
              const rx = px + rng() * paneW;
              const ry = py + rng() * paneH;
              const len = 18 + rng() * 44;
              ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - len * 0.22, ry + len); ctx.stroke();
            }
            for (let d = 0; d < 10; d++) {
              const dx = px + 9 + rng() * (paneW - 18);
              const dy0 = py + rng() * (paneH * 0.65);
              const dLen = 28 + rng() * 94;
              ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.8;
              ctx.beginPath(); ctx.moveTo(dx, dy0); ctx.lineTo(dx, Math.min(py + paneH - 4, dy0 + dLen)); ctx.stroke();
              const beadY = Math.min(py + paneH - 6, dy0 + dLen);
              ctx.fillStyle = pal.bg;
              ctx.beginPath(); ctx.ellipse(dx, beadY, 3.2, 4.6, 0, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = pal.ink;
              ctx.beginPath(); ctx.arc(dx - 0.8, beadY - 1.2, 1.3, 0, Math.PI * 2); ctx.fill();
            }
            ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.4;
            ctx.strokeRect(px, py, paneW, paneH);
            ctx.restore();
          }
        }

        // Protruding solid architectural windowsill ledge casting crisp shadow above `bottom` safe zone
        ctx.fillStyle = pal.ink;
        ctx.fillRect(22, wy + wh + 6, W - 44, 12);
        ctx.fillStyle = U.rgba(pal.ink, 0.35);
        ctx.fillRect(32, wy + wh + 18, W - 64, 5);
        ctx.strokeStyle = U.rgba(pal.ink, 0.45); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(38, 722); ctx.lineTo(W - 38, 722); ctx.stroke();
      },
    },

    // 42 [L] Vintage ticket stub / archive folder with top file tab & staple marks
    {
      id: 'eink_42', name: '档案袋标签页', layout: 'bottom', shape: 'archive_folder', pal: PALETTES.L4,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Dark desktop background peeking cleanly behind top-right of the cut manila dossier folder tab!
        ctx.fillStyle = pal.ink;
        ctx.fillRect(0, 0, W, 94);
        // Subtle hatch inside exposed dark drawer strip behind tab
        U.drawWoodcutHatch(ctx, 252, 0, W - 252, 92, 45, 8, pal.bg, 0.16, 4201);

        // Manila dossier folder silhouette with protruding beveled top-left index tab!
        ctx.fillStyle = pal.bg;
        ctx.beginPath();
        ctx.moveTo(0, 92);
        ctx.lineTo(24, 92);
        ctx.lineTo(44, 24);
        ctx.lineTo(256, 24);
        ctx.lineTo(278, 92);
        ctx.lineTo(W, 92);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fill();

        // Crisp dark outline along cut folder top edge & tab
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 92); ctx.lineTo(24, 92); ctx.lineTo(44, 24); ctx.lineTo(256, 24);
        ctx.lineTo(278, 92); ctx.lineTo(W, 92);
        ctx.stroke();

        // Stamped catalog index code bar inside protruding tab
        ctx.fillStyle = pal.ink;
        ctx.fillRect(62, 44, 108, 12);
        ctx.fillRect(62, 64, 68, 7);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4;
        ctx.strokeRect(184, 42, 54, 30);
        ctx.fillRect(194, 52, 34, 10);

        // Two realistic angled wire staples with paper dimple shadows at upper-left
        for (const [sx, sy, rot] of [[56, 134, -0.32], [94, 146, -0.28]]) {
          ctx.save();
          ctx.translate(sx, sy); ctx.rotate(rot);
          ctx.fillStyle = U.rgba(pal.ink, 0.25);
          ctx.fillRect(-18, 2, 38, 6);
          ctx.fillStyle = pal.ink;
          ctx.fillRect(-18, -2, 36, 5);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(-14, -1, 28, 1.8);
          ctx.restore();
        }

        // Left vertical dossier routing checklist block (x = 42..256, y = 186..452)
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        ctx.strokeRect(42, 184, 214, 264);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(42, 184, 214, 26);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(54, 193, 96, 8);
        for (let r = 0; r < 7; r++) {
          const ry = 224 + r * 31;
          ctx.strokeStyle = U.rgba(pal.ink, 0.35); ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(42, ry + 20); ctx.lineTo(256, ry + 20); ctx.stroke();
          ctx.fillStyle = pal.ink;
          ctx.fillRect(54, ry + 4, 22, 8);
          ctx.fillStyle = U.rgba(pal.ink, 0.72);
          ctx.fillRect(88, ry + 4, 92 + (r % 3) * 20, 7);
        }

        // Perforated vintage tear-off ticket / claim stub docked in upper-right (x = 282..558, y = 122..450)
        const tx = 282, ty = 122, tw = 276, th = 328;
        ctx.fillStyle = pal.bg2;
        ctx.fillRect(tx, ty, tw, th);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(tx, ty, tw, th);
        // Ticket semicircular side-notch punches + tear perforation line
        ctx.fillStyle = pal.bg;
        ctx.beginPath(); ctx.arc(tx, ty + 114, 14, -Math.PI * 0.5, Math.PI * 0.5); ctx.fill();
        ctx.beginPath(); ctx.arc(tx + tw, ty + 114, 14, Math.PI * 0.5, Math.PI * 1.5); ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8; ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.moveTo(tx + 16, ty + 114); ctx.lineTo(tx + tw - 16, ty + 114); ctx.stroke();
        ctx.setLineDash([]);

        // Ticket top header & bold serial barcode
        ctx.fillStyle = pal.ink;
        ctx.fillRect(tx + 18, ty + 20, tw - 36, 22);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(tx + 30, ty + 27, 118, 8);
        U.drawMicroBarcode(ctx, tx + 20, ty + 54, tw - 40, 40, pal.ink, 4202);

        // Ticket lower body with stamped angled ARCHIVED rubber seal
        drawFauxCopy(ctx, tx + 22, ty + 138, tw - 44, 6, 16, 5, U.rgba(pal.ink, 0.7), rng, { ragged: true });
        ctx.save();
        ctx.translate(tx + tw * 0.52, ty + 266); ctx.rotate(-0.16);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.2;
        ctx.strokeRect(-92, -28, 184, 56);
        ctx.lineWidth = 1.2;
        ctx.strokeRect(-84, -20, 168, 40);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(-64, -9, 128, 10);
        ctx.fillRect(-44, 7, 88, 6);
        ctx.restore();

        // Crisp double folder crease rule above `bottom` safe zone
        ctx.fillStyle = pal.ink;
        ctx.fillRect(42, 474, W - 84, 3);
        ctx.fillRect(42, 481, W - 84, 1);
      },
    },

    // 43 [D] Carved woodcut lantern hanging from eaves bracket
    {
      id: 'eink_43', name: '木刻飞檐灯笼', layout: 'vertical_left', shape: 'hanging_lantern', pal: PALETTES.D2,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        doubleRuleBox(ctx, 24, 24, W - 48, H - 48, pal.ink, 6, 2.2, 1);

        // Clean framed vertical title column on `vertical_left`
        const z = U.SAFE_ZONES.vertical_left;
        doubleRuleBox(ctx, z.x - 10, z.y - 12, z.w + 20, z.h + 24, pal.ink, 5, 2, 0.9);
        U.drawMicroBarcode(ctx, z.x - 4, 650, z.w + 8, 22, pal.ink, 4301);

        ctx.save();
        ctx.beginPath(); ctx.rect(30, 30, W - 60, H - 60); ctx.clip();

        // Sweeping traditional upturned woodblock tiled eaves & wooden bracket cantilever (`飞檐斗拱`) at upper-right!
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(572, 30);
        ctx.lineTo(572, 178);
        ctx.lineTo(298, 178);
        ctx.quadraticCurveTo(234, 176, 198, 134); // upturned flying eave corner!
        ctx.quadraticCurveTo(340, 118, 472, 30);
        ctx.closePath();
        ctx.fill();

        // Carve crisp dark curving clay roof-tile ribs across bright eave slope
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.6;
        for (let tx = 250; tx <= 560; tx += 24) {
          ctx.beginPath();
          ctx.moveTo(tx, 178);
          ctx.quadraticCurveTo(tx + 12, 112, tx + 42, 32);
          ctx.stroke();
        }
        // Horizontal wooden rafter & bracket (`斗拱`) under eave
        ctx.fillStyle = pal.bg;
        ctx.fillRect(300, 176, 272, 16);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.6;
        ctx.strokeRect(300, 176, 272, 16);
        for (let bx = 326; bx <= 548; bx += 38) {
          ctx.fillStyle = pal.ink;
          ctx.fillRect(bx, 192, 22, 16);
          ctx.fillRect(bx - 6, 208, 34, 10);
        }

        // Hanging wrought-iron hook & suspension rod dropping from cantilevered eave tip (x = 390)
        const lx = 392;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(lx, 176); ctx.lineTo(lx, 256); ctx.stroke();

        // Horizontal graphic woodcut light-ray hatch lines radiating strictly left/right from lantern (NO blurry orb!)
        ctx.strokeStyle = U.rgba(pal.ink, 0.34); ctx.lineWidth = 1.6;
        for (let ry = 290; ry <= 512; ry += 12) {
          const spread = 136 + Math.sin(((ry - 290) / 222) * Math.PI) * 56;
          ctx.beginPath();
          ctx.moveTo(Math.max(204, lx - spread), ry); ctx.lineTo(lx - 88, ry);
          ctx.moveTo(lx + 88, ry); ctx.lineTo(Math.min(564, lx + spread), ry);
          ctx.stroke();
        }

        // Tall hexagonal carved woodcut paper lantern (y = 256..544)
        // Upper wooden lantern cap & finial collar
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(lx - 48, 256); ctx.lineTo(lx + 48, 256);
        ctx.lineTo(lx + 68, 276); ctx.lineTo(lx - 68, 276);
        ctx.closePath(); ctx.fill();

        // Glowing bright ribbed octagonal/faceted paper body (carved black vertical & horizontal bamboo ribs!)
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(lx - 64, 276);
        ctx.quadraticCurveTo(lx - 96, 400, lx - 62, 520);
        ctx.lineTo(lx + 62, 520);
        ctx.quadraticCurveTo(lx + 96, 400, lx + 64, 276);
        ctx.closePath();
        ctx.fill();

        // Carve crisp dark horizontal bamboo accordion ribs & vertical structural ribs inside lantern
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.4;
        for (let y = 296; y <= 504; y += 22) {
          const t = (y - 276) / 244;
          const halfW = 64 + Math.sin(t * Math.PI) * 20;
          ctx.beginPath();
          ctx.moveTo(lx - halfW, y);
          ctx.quadraticCurveTo(lx, y + 6, lx + halfW, y);
          ctx.stroke();
        }
        ctx.lineWidth = 3.2;
        for (const f of [-0.52, 0, 0.52]) {
          ctx.beginPath();
          ctx.moveTo(lx + f * 64, 276);
          ctx.quadraticCurveTo(lx + f * 96, 400, lx + f * 62, 520);
          ctx.stroke();
        }
        // Dark carved geometric lattice medallion band across middle of lantern
        ctx.fillStyle = pal.bg;
        ctx.fillRect(lx - 22, 354, 44, 88);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
        ctx.strokeRect(lx - 16, 360, 32, 76);

        // Lower wooden lantern base collar + swaying silk tassel cords
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(lx - 66, 520); ctx.lineTo(lx + 66, 520);
        ctx.lineTo(lx + 46, 542); ctx.lineTo(lx - 46, 542);
        ctx.closePath(); ctx.fill();
        // Ornate Chinese knot & braided tassel strands curving softly in night breeze
        ctx.beginPath();
        ctx.moveTo(lx, 542); ctx.lineTo(lx + 12, 560); ctx.lineTo(lx, 578); ctx.lineTo(lx - 12, 560);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
        for (let t = -3; t <= 3; t++) {
          ctx.beginPath();
          ctx.moveTo(lx + t * 3, 576);
          ctx.quadraticCurveTo(lx + t * 7 - 10, 636, lx + t * 8 - 18, 696);
          ctx.stroke();
        }
        ctx.restore();
      },
    },

    // 44 [L] Vintage map of winding river delta & contour hachures
    {
      id: 'eink_44', name: '河口三角洲海图', layout: 'top_right', shape: 'river_delta_map', pal: PALETTES.L2,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        doubleRuleBox(ctx, 24, 24, W - 48, H - 48, pal.ink, 6, 2.4, 1);

        ctx.save();
        ctx.beginPath(); ctx.rect(31, 31, W - 62, H - 62); ctx.clip();

        // Fine cartographic graticule grid across whole plate (excluding top_right safe zone later)
        ctx.strokeStyle = U.rgba(pal.ink, 0.14); ctx.lineWidth = 1;
        for (let x = 80; x < W - 40; x += 64) { ctx.beginPath(); ctx.moveTo(x, 30); ctx.lineTo(x, H - 30); ctx.stroke(); }
        for (let y = 80; y < H - 40; y += 64) { ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(W - 30, y); ctx.stroke(); }

        // Main meandering S-curved river channel flowing from upper-left down & splitting into branching delta distributaries!
        const drawRiverBranch = (pts, widths) => {
          const leftSide = [], rightSide = [];
          for (let i = 0; i < pts.length; i++) {
            const p = pts[i];
            const prev = pts[Math.max(0, i - 1)];
            const next = pts[Math.min(pts.length - 1, i + 1)];
            const tx = next[0] - prev[0], ty = next[1] - prev[1];
            const len = Math.hypot(tx, ty) || 1;
            const nx = -ty / len, ny = tx / len;
            const w = widths[i];
            leftSide.push([p[0] + nx * w, p[1] + ny * w]);
            rightSide.push([p[0] - nx * w, p[1] - ny * w]);
          }
          // Parallel engraved coastline waterlining ripples outside riverbanks
          for (let ring = 3; ring >= 1; ring--) {
            ctx.strokeStyle = U.rgba(pal.ink, 0.25 + (3 - ring) * 0.16);
            ctx.lineWidth = 1.1;
            const off = ring * 6;
            ctx.beginPath();
            pts.forEach((p, i) => {
              const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
              const tx = next[0] - prev[0], ty = next[1] - prev[1];
              const len = Math.hypot(tx, ty) || 1;
              const nx = -ty / len, ny = tx / len;
              const lx = p[0] + nx * (widths[i] + off), ly = p[1] + ny * (widths[i] + off);
              if (i === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
            });
            ctx.stroke();
            ctx.beginPath();
            pts.forEach((p, i) => {
              const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
              const tx = next[0] - prev[0], ty = next[1] - prev[1];
              const len = Math.hypot(tx, ty) || 1;
              const nx = -ty / len, ny = tx / len;
              const rx = p[0] - nx * (widths[i] + off), ry = p[1] - ny * (widths[i] + off);
              if (i === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
            });
            ctx.stroke();
          }

          // Dark ink-filled river body with carved crisp white current flow lines inside!
          const riverPoly = (c) => {
            c.beginPath();
            leftSide.forEach((p, i) => (i === 0 ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1])));
            for (let i = rightSide.length - 1; i >= 0; i--) c.lineTo(rightSide[i][0], rightSide[i][1]);
            c.closePath();
          };
          riverPoly(ctx); ctx.fillStyle = pal.ink; ctx.fill();
          ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.5;
          for (const f of [-0.45, 0, 0.45]) {
            ctx.beginPath();
            pts.forEach((p, i) => {
              const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
              const tx = next[0] - prev[0], ty = next[1] - prev[1];
              const len = Math.hypot(tx, ty) || 1;
              const nx = -ty / len, ny = tx / len;
              const cx = p[0] + nx * widths[i] * f, cy = p[1] + ny * widths[i] * f;
              if (i === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
            });
            ctx.stroke();
          }
        };

        // Main trunk river meandering from upper-left to lower-center & branching into 3 wide estuary mouths!
        drawRiverBranch(
          [[52, 24], [74, 118], [64, 214], [134, 304], [252, 356], [286, 444], [222, 548], [264, 654], [242, 748]],
          [10, 14, 18, 22, 26, 28, 32, 42, 56]
        );
        // East delta distributary flowing to lower-right estuary
        drawRiverBranch(
          [[246, 362], [358, 396], [426, 488], [408, 594], [472, 686], [516, 748]],
          [14, 16, 20, 24, 34, 48]
        );
        // West marsh tributary flowing to bottom-left
        drawRiverBranch(
          [[142, 316], [104, 422], [132, 526], [88, 636], [68, 748]],
          [11, 13, 16, 20, 32]
        );
        // Eastern upland feeder creek entering mid-right
        drawRiverBranch(
          [[580, 336], [496, 364], [412, 384], [344, 394]],
          [6, 8, 10, 12]
        );

        // Marshland stipple & engraved tiny grass-tuft symbols on delta islands
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.2;
        for (let i = 0; i < 42; i++) {
          const mx = 48 + rng() * 500;
          const my = 310 + rng() * 380;
          ctx.beginPath();
          ctx.moveTo(mx - 8, my); ctx.lineTo(mx + 8, my);
          ctx.moveTo(mx - 4, my); ctx.lineTo(mx - 6, my - 5);
          ctx.moveTo(mx, my); ctx.lineTo(mx, my - 6);
          ctx.moveTo(mx + 4, my); ctx.lineTo(mx + 6, my - 5);
          ctx.stroke();
        }

        // Crisp cartographic mileage scale bar in lower-left corner
        ctx.fillStyle = pal.bg;
        ctx.fillRect(46, 668, 138, 32);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8;
        ctx.strokeRect(46, 668, 138, 32);
        for (let s = 0; s < 6; s++) {
          ctx.fillStyle = s % 2 === 0 ? pal.ink : pal.bg;
          ctx.fillRect(54 + s * 20, 680, 20, 10);
          ctx.strokeRect(54 + s * 20, 680, 20, 10);
        }
        ctx.restore();

        // Crisp framed parchment cartouche enclosing `top_right` safe zone!
        clearSafeBed(ctx, U, 'top_right', pal, {
          padX: 12, padY: 10, fill: pal.bg,
          border: pal.ink, borderW: 2.2, innerBorder: U.rgba(pal.ink, 0.45), gap: 5,
        });
      },
    },

    // 45 [D] Vintage ledger / ruled accounting sheet (dark obsidian archival header + crisp luminous cream accounting sheet mounted below!)
    {
      id: 'eink_45', name: '复古账册条码页', layout: 'top', shape: 'vintage_ledger', pal: PALETTES.D0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Dark obsidian archival ledger folio header (`top` safe zone) + crisp ivory accounting sheet below (y = 266..726)
        const lx = 30, ly = 266, lw = W - 60, lh = 460;
        doubleRuleBox(ctx, 24, 24, W - 48, H - 48, pal.ink, 5, 2.2, 1);

        // Crisp luminous archival paper accounting sheet tucked cleanly into lower 62% of dark cover!
        ctx.fillStyle = pal.ink;
        ctx.fillRect(lx, ly, lw, lh);
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.6;
        ctx.strokeRect(lx + 4, ly + 4, lw - 8, lh - 8);

        // Bold solid obsidian column-header band across top of accounting sheet
        ctx.fillStyle = pal.bg;
        ctx.fillRect(lx + 4, ly + 4, lw - 8, 34);
        const cols = [lx + 4, lx + 76, lx + 300, lx + 382, lx + 462];
        ctx.fillStyle = pal.ink;
        ctx.fillRect(cols[0] + 12, ly + 16, 44, 9);
        ctx.fillRect(cols[1] + 14, ly + 16, 120, 9);
        ctx.fillRect(cols[2] + 14, ly + 16, 52, 9);
        ctx.fillRect(cols[3] + 14, ly + 16, 52, 9);
        ctx.fillRect(cols[4] + 12, ly + 16, 50, 9);

        // Classic double vertical accounting column rules on bright sheet
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.5;
        for (let i = 1; i < cols.length; i++) {
          ctx.beginPath(); ctx.moveTo(cols[i], ly + 38); ctx.lineTo(cols[i], ly + lh - 84); ctx.stroke();
          if (i >= 2) {
            ctx.strokeStyle = U.rgba(pal.bg, 0.48);
            ctx.beginPath(); ctx.moveTo(cols[i] + 5, ly + 38); ctx.lineTo(cols[i] + 5, ly + lh - 84); ctx.stroke();
            ctx.strokeStyle = pal.bg;
          }
        }

        // 11 ruled double-entry ledger rows with alternating subtle gray bands & sharp dark ink figures
        for (let r = 0; r < 11; r++) {
          const ry = ly + 38 + r * 30;
          if (r % 2 === 1) {
            ctx.fillStyle = U.rgba(pal.bg, 0.11);
            ctx.fillRect(lx + 4, ry, lw - 8, 30);
          }
          ctx.strokeStyle = U.rgba(pal.bg, 0.35); ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(lx + 4, ry + 30); ctx.lineTo(lx + lw - 4, ry + 30); ctx.stroke();

          ctx.fillStyle = U.rgba(pal.bg, 0.78);
          ctx.fillRect(cols[0] + 12, ry + 11, 44, 6);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(cols[1] + 12, ry + 11, 96 + ((r * 47) % 108), 6.5);
          if (r % 3 !== 0) ctx.fillRect(cols[2] + 18, ry + 11, 48, 6.5);
          if (r % 3 !== 1) ctx.fillRect(cols[3] + 18, ry + 11, 48, 6.5);
          ctx.fillRect(cols[4] + 14, ry + 11, 48, 6.5);
        }

        // Double-underlined dark accounting TOTAL row
        const totY = ly + lh - 84;
        ctx.fillStyle = pal.bg;
        ctx.fillRect(lx + 4, totY, lw - 8, 3);
        ctx.fillRect(cols[1] + 12, totY + 11, 86, 9);
        ctx.fillRect(cols[2] + 14, totY + 11, 56, 9);
        ctx.fillRect(cols[3] + 14, totY + 11, 56, 9);
        ctx.fillRect(cols[4] + 12, totY + 11, 54, 9);
        ctx.fillRect(lx + 4, totY + 28, lw - 8, 2);
        ctx.fillRect(lx + 4, totY + 33, lw - 8, 3.5);

        // Crisp dark micro-barcode + stamped audit box at bottom of bright accounting sheet
        U.drawMicroBarcode(ctx, lx + 14, totY + 46, 228, 30, pal.bg, 4501);
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        ctx.strokeRect(lx + 262, totY + 44, lw - 274, 34);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(lx + 276, totY + 53, 120, 7);
        ctx.fillRect(lx + 276, totY + 65, 84, 5);
      },
    },

    // 46 [L] Classic French Gallimard-style triple-line framed literary edition with corner fleurons
    {
      id: 'eink_46', name: '法式三线文库版', layout: 'center', shape: 'gallimard_triple', pal: PALETTES.L1,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        // Iconic French Collection Blanche / Gallimard triple-line frame with bold stepped corner fleuron medallions!
        const m = 32;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8;
        ctx.strokeRect(m, m, W - m * 2, H - m * 2);
        ctx.lineWidth = 6.2;
        ctx.strokeRect(m + 10, m + 10, W - (m + 10) * 2, H - (m + 10) * 2);
        ctx.lineWidth = 1.6;
        ctx.strokeRect(m + 20, m + 20, W - (m + 20) * 2, H - (m + 20) * 2);

        // Bold dark corner square medallions housing crisp carved white fleurons!
        const corners = [
          [m + 10, m + 10], [W - m - 10, m + 10],
          [m + 10, H - m - 10], [W - m - 10, H - m - 10],
        ];
        for (const [cx, cy] of corners) {
          ctx.fillStyle = pal.ink;
          ctx.fillRect(cx - 26, cy - 26, 52, 52);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(cx - 20, cy - 20, 40, 40);
          drawFleuron(ctx, cx, cy, 12, pal.ink);
        }

        // Refined upper & lower typographic vignette rules flanking `center` safe zone
        const drawDividerVignette = (yc) => {
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(104, yc); ctx.lineTo(262, yc);
          ctx.moveTo(338, yc); ctx.lineTo(496, yc);
          ctx.stroke();
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(138, yc - 6); ctx.lineTo(250, yc - 6);
          ctx.moveTo(350, yc - 6); ctx.lineTo(462, yc - 6);
          ctx.moveTo(138, yc + 6); ctx.lineTo(250, yc + 6);
          ctx.moveTo(350, yc + 6); ctx.lineTo(462, yc + 6);
          ctx.stroke();
          drawFleuron(ctx, 300, yc, 15, pal.ink);
        };
        drawDividerVignette(184);

        // Classical edition series colophon banner at top (y = 90..136)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(198, 96, 204, 10);
        ctx.fillRect(244, 116, 112, 6);

        // Lower ornamental French publisher `NRF`-inspired diamond monogram crest (y = 532..668)
        drawDividerVignette(532);
        ctx.save();
        ctx.translate(300, 616);
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(0, -54); ctx.lineTo(54, 0); ctx.lineTo(0, 54); ctx.lineTo(-54, 0);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = pal.bg;
        ctx.beginPath();
        ctx.moveTo(0, -40); ctx.lineTo(40, 0); ctx.lineTo(0, 40); ctx.lineTo(-40, 0);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.4;
        ctx.beginPath();
        ctx.moveTo(-18, 16); ctx.lineTo(-18, -16); ctx.lineTo(0, 16); ctx.lineTo(0, -16);
        ctx.moveTo(10, 16); ctx.lineTo(10, -16); ctx.lineTo(24, -16);
        ctx.moveTo(10, 0); ctx.lineTo(20, 0);
        ctx.stroke();
        ctx.restore();
      },
    },

    // 47 [L] Woodblock bamboo stalks & leaves ink-print (crisp high-contrast monochrome)
    {
      id: 'eink_47', name: '版画劲竹剪影', layout: 'vertical_right', shape: 'woodblock_bamboo', pal: PALETTES.L2,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U, { spine: true });
        doubleRuleBox(ctx, 24, 24, W - 48, H - 48, pal.ink, 6, 2.4, 1);

        ctx.save();
        ctx.beginPath(); ctx.rect(31, 31, W - 62, H - 62); ctx.clip();

        // 5 segmented bamboo culms rising dynamically on left two-thirds (x = 52..386)
        const culms = [
          { x0: 84, lean: 24, w: 22, nodeStep: 118, col: pal.ink },
          { x0: 158, lean: -18, w: 30, nodeStep: 132, col: pal.ink },
          { x0: 242, lean: 36, w: 18, nodeStep: 108, col: pal.ink },
          { x0: 312, lean: -14, w: 26, nodeStep: 126, col: pal.ink },
          { x0: 368, lean: 12, w: 13, nodeStep: 96, col: U.rgba(pal.ink, 0.72) },
        ];

        for (let ci = 0; ci < culms.length; ci++) {
          const c = culms[ci];
          let y = H - 24;
          let segIdx = 0;
          while (y > 20) {
            const yNext = y - c.nodeStep * (0.88 + (segIdx % 3) * 0.08);
            const t0 = (H - y) / H, t1 = (H - yNext) / H;
            const x0 = c.x0 + c.lean * t0;
            const x1 = c.x0 + c.lean * t1;
            const hw = c.w * 0.5 * (1 - t0 * 0.14);

            // Slightly waisted bamboo internode segment
            ctx.fillStyle = c.col;
            ctx.beginPath();
            ctx.moveTo(x0 - hw, y - 3);
            ctx.quadraticCurveTo((x0 + x1) * 0.5 - hw * 0.86, (y + yNext) * 0.5, x1 - hw * 0.96, yNext + 3);
            ctx.lineTo(x1 + hw * 0.96, yNext + 3);
            ctx.quadraticCurveTo((x0 + x1) * 0.5 + hw * 0.86, (y + yNext) * 0.5, x0 + hw, y - 3);
            ctx.closePath();
            ctx.fill();

            // Crisp white carved woodblock highlight sliver running along right side of stalk
            ctx.strokeStyle = pal.bg; ctx.lineWidth = Math.max(1.8, c.w * 0.13);
            ctx.beginPath();
            ctx.moveTo(x0 + hw * 0.42, y - 10);
            ctx.lineTo(x1 + hw * 0.42, yNext + 10);
            ctx.stroke();

            // Prominent flared double bamboo node ring (`竹节`)
            ctx.fillStyle = c.col;
            ctx.fillRect(x1 - hw * 1.18, yNext - 2, hw * 2.36, 4.5);
            ctx.fillStyle = pal.bg;
            ctx.fillRect(x1 - hw * 1.1, yNext + 2.5, hw * 2.2, 2.2);

            // Branching thin twigs & calligraphic `个` / `介` lance-shaped bamboo leaf clusters!
            if (yNext > 70 && yNext < 640 && (segIdx + ci) % 2 === 0) {
              const dir = (ci % 2 === 0 ? 1 : -1);
              const bx = x1 + dir * (hw + 4);
              const tx = bx + dir * (46 + rng() * 34);
              const ty = yNext - 34 - rng() * 24;
              if (tx < 394 && tx > 40) {
                ctx.strokeStyle = pal.ink; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(bx, yNext); ctx.lineTo(tx, ty); ctx.stroke();

                // 3-5 sharp tapering lance-shaped bamboo leaves radiating from twig node
                const leafAngs = [dir * 0.25 + 0.6, dir * 0.1 + 1.05, dir * 0.45 + 0.15, dir * 0.2 + 1.45];
                for (const la of leafAngs) {
                  const ang = dir > 0 ? la - 0.55 : Math.PI - la + 0.55;
                  const lLen = 58 + rng() * 44;
                  const lWid = 8 + rng() * 4;
                  const ex = tx + Math.cos(ang) * lLen;
                  const ey = ty + Math.sin(ang) * lLen;
                  if (ex > 404) continue; // never intrude on `vertical_right` safe zone!
                  const mx = tx + Math.cos(ang) * lLen * 0.42;
                  const my = ty + Math.sin(ang) * lLen * 0.42;
                  const nx = -Math.sin(ang) * lWid, ny = Math.cos(ang) * lWid;
                  ctx.fillStyle = pal.ink;
                  ctx.beginPath();
                  ctx.moveTo(tx, ty);
                  ctx.quadraticCurveTo(mx + nx, my + ny, ex, ey);
                  ctx.quadraticCurveTo(mx - nx * 0.85, my - ny * 0.85, tx, ty);
                  ctx.closePath(); ctx.fill();
                  // Crisp carved center leaf vein
                  ctx.strokeStyle = pal.bg; ctx.lineWidth = 1;
                  ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(mx + (ex - mx) * 0.5, my + (ey - my) * 0.5); ctx.stroke();
                }
              }
            }
            y = yNext;
            segIdx++;
          }
        }
        ctx.restore();

        // Crisp framed paper column for `vertical_right` safe zone
        clearSafeBed(ctx, U, 'vertical_right', pal, {
          padX: 12, padY: 14, fill: pal.bg,
          border: pal.ink, borderW: 2.2, innerBorder: U.rgba(pal.ink, 0.45), gap: 5,
        });
        // Small carved woodblock square chop mark beneath title column
        ctx.fillStyle = pal.ink;
        ctx.fillRect(468, 608, 30, 30);
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2;
        ctx.strokeRect(473, 613, 20, 20);
      },
    },

    // 48 [D] Geometric Bauhaus-monochrome asymmetric interlocking L-bars & halftone grid
    {
      id: 'eink_48', name: '黑白包豪斯构图', layout: 'bottom_right', shape: 'bauhaus_lbar', pal: PALETTES.D4,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Constructivist monochrome Bauhaus architectural grid framing `bottom_right` pocket!
        // Heavy bright ivory top-left interlocking structural L-bar
        ctx.fillStyle = pal.ink;
        ctx.fillRect(28, 28, 376, 92);
        ctx.fillRect(28, 28, 86, 698);

        // Carve crisp dark horizontal Bauhaus typographic slots in vertical left beam
        ctx.fillStyle = pal.bg;
        for (let y = 148; y <= 318; y += 22) {
          ctx.fillRect(42, y, 58, 9);
        }

        // Upper-right diagonal ruled architectural stripe square (x = 420..572, y = 28..214)
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(420, 28, 152, 186);
        U.drawWoodcutHatch(ctx, 424, 32, 144, 178, -45, 9, pal.ink, 0.85, 4801);

        // Mid-center interlocking secondary stepped L-beam + graded square halftone matrix!
        ctx.fillStyle = U.mixHex(pal.bg, pal.ink, 0.45);
        ctx.fillRect(130, 136, 274, 158);
        U.drawHalftoneRect(ctx, 134, 140, 266, 150, 11, pal.ink, (nx, ny) => 1.1 + (1 - nx) * 3.1 + ny * 0.8);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(130, 136, 274, 158);

        // Stark bright horizontal cantilever bar & vertical dropped key bar (y = 310..464)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(130, 310, 442, 46);
        ctx.fillRect(420, 230, 62, 236);
        // Stepping black geometric notches along horizontal bar
        ctx.fillStyle = pal.bg;
        ctx.fillRect(216, 322, 116, 22);
        ctx.fillRect(496, 322, 62, 22);

        // Lower-mid architectural stair block (x = 130..404, y = 372..466)
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
        ctx.strokeRect(130, 372, 274, 94);
        for (let bx = 146; bx < 394; bx += 28) {
          const bh = 24 + ((bx * 19) % 56);
          ctx.fillStyle = pal.ink;
          ctx.fillRect(bx, 466 - bh, 18, bh);
        }

        // Right-edge vertical grid coordinate strip above `bottom_right`
        for (let k = 0; k < 5; k++) {
          ctx.fillStyle = k % 2 === 0 ? pal.ink : pal.bg;
          ctx.fillRect(498, 372 + k * 19, 74, 15);
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.4;
          ctx.strokeRect(498, 372 + k * 19, 74, 15);
        }

        // Lower-left constructivist barcode & crosshair docked inside left pillar
        ctx.fillStyle = pal.bg;
        ctx.fillRect(40, 514, 62, 188);
        U.drawRegistrationMark(ctx, 71, 554, 18, pal.ink, 0.9);
        U.drawMicroBarcode(ctx, 48, 608, 46, 78, pal.ink, 4802);

        // Clean dark Bauhaus framing rules around `bottom_right` safe zone
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(130, 482, 442, 244);
      },
    },

    // 49 [L] Industrial monochrome oscilloscope / seismograph paper-tape printout
    {
      id: 'eink_49', name: '地震仪纸带波形', layout: 'top', shape: 'seismograph_tape', pal: PALETTES.L3,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Continuous scientific seismograph strip chart paper occupying y = 266..732!
        const sx = 24, sy = 266, sw = W - 48, sh = 464;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.4;
        ctx.strokeRect(sx, sy, sw, sh);

        // Millimeter / centimeter telemetry grid inside recording tape (y = 266..686)
        const gridH = 416;
        ctx.strokeStyle = U.rgba(pal.ink, 0.12); ctx.lineWidth = 0.8;
        for (let x = sx + 12; x < sx + sw; x += 12) {
          ctx.beginPath(); ctx.moveTo(x, sy); ctx.lineTo(x, sy + gridH); ctx.stroke();
        }
        for (let y = sy + 12; y < sy + gridH; y += 12) {
          ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx + sw, y); ctx.stroke();
        }
        // Bold centimeter grid lines
        ctx.strokeStyle = U.rgba(pal.ink, 0.34); ctx.lineWidth = 1.2;
        for (let x = sx + 48; x < sx + sw; x += 48) {
          ctx.beginPath(); ctx.moveTo(x, sy); ctx.lineTo(x, sy + gridH); ctx.stroke();
        }
        for (let y = sy + 48; y < sy + gridH; y += 48) {
          ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx + sw, y); ctx.stroke();
        }

        // 4 stacked horizontal analog seismograph / tremor needle traces with dramatic seismic burst envelopes!
        const channels = [
          { cy: sy + 56, peaks: [[168, 34, 24], [386, 46, 36]] },
          { cy: sy + 158, peaks: [[256, 54, 42], [442, 32, 22]] },
          { cy: sy + 260, peaks: [[124, 28, 20], [312, 58, 48], [486, 36, 26]] },
          { cy: sy + 362, peaks: [[212, 44, 34], [418, 48, 32]] },
        ];

        for (let ci = 0; ci < channels.length; ci++) {
          const ch = channels[ci];
          // Calibration square-wave reference pulse at left end of trace
          ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(sx + 6, ch.cy);
          ctx.lineTo(sx + 20, ch.cy);
          ctx.lineTo(sx + 20, ch.cy - 18);
          ctx.lineTo(sx + 38, ch.cy - 18);
          ctx.lineTo(sx + 38, ch.cy);

          // High-frequency jagged analog ink needle oscillation
          for (let x = sx + 40; x <= sx + sw - 6; x += 2.6) {
            let amp = 2.2 + rng() * 2.5;
            for (const [px, ph, pw] of ch.peaks) {
              const d = (x - px) / pw;
              amp += ph * Math.exp(-d * d * 1.35);
            }
            const osc = Math.sin(x * 0.92 + ci * 2.1) * amp + Math.cos(x * 1.85) * amp * 0.35;
            ctx.lineTo(x, ch.cy + osc);
          }
          ctx.stroke();

          // Dark filled silhouette peak-envelope accent for bold graphic clarity
          ctx.fillStyle = U.rgba(pal.ink, 0.16);
          ctx.beginPath();
          ctx.moveTo(sx + 40, ch.cy);
          for (let x = sx + 40; x <= sx + sw - 6; x += 6) {
            let amp = 0;
            for (const [px, ph, pw] of ch.peaks) {
              const d = (x - px) / pw;
              amp += ph * Math.exp(-d * d * 1.35);
            }
            ctx.lineTo(x, ch.cy - amp);
          }
          for (let x = sx + sw - 6; x >= sx + 40; x -= 6) {
            let amp = 0;
            for (const [px, ph, pw] of ch.peaks) {
              const d = (x - px) / pw;
              amp += ph * Math.exp(-d * d * 1.35);
            }
            ctx.lineTo(x, ch.cy + amp);
          }
          ctx.closePath(); ctx.fill();

          // Channel baseline marker tick on left
          ctx.fillStyle = pal.ink;
          ctx.fillRect(sx - 4, ch.cy - 6, 10, 12);
        }

        // Bottom continuous-feed tractor sprocket strip along bottom of paper tape (y = 682..730)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(sx, sy + gridH, sw, 48);
        for (let hx = sx + 22; hx <= sx + sw - 22; hx += 34) {
          ctx.fillStyle = pal.bg;
          ctx.beginPath(); ctx.arc(hx, sy + gridH + 24, 9, 0, Math.PI * 2); ctx.fill();
        }

        // Top instrument plate header rule
        ctx.fillStyle = pal.ink;
        ctx.fillRect(sx, 24, sw, 4);
        U.drawMicroBarcode(ctx, W - 164, 240, 140, 18, pal.ink, 4901);
      },
    },

    // 50 [D] Architectural brutalist concrete louver grid with crisp diagonal shadow play
    {
      id: 'eink_50', name: '清水混凝土百叶', layout: 'vertical_left', shape: 'brutalist_louver', pal: PALETTES.D0,
      render(ctx, rng, pal, U) {
        prepPaper(ctx, pal, U);
        // Monumental Le Corbusier / Tadao Ando brutalist brise-soleil modular louver grid on right two-thirds!
        const gx = 198, gy = 28, gw = W - gx - 26, gh = H - 56;
        // Clean structural slab border
        ctx.fillStyle = pal.ink;
        ctx.fillRect(gx - 6, gy - 6, gw + 12, gh + 12);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(gx, gy, gw, gh);

        // 4 cols x 7 rows of deeply recessed sculptural concrete brise-soleil cells casting stark 45° raking shadows!
        const cols = 4, rows = 7;
        const pad = 10;
        const cellW = (gw - pad * (cols + 1)) / cols;
        const cellH = (gh - pad * (rows + 1)) / rows;

        // Sunlit white front concrete grid ribs
        ctx.fillStyle = pal.ink;
        ctx.fillRect(gx, gy, gw, gh);

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cx = gx + pad + c * (cellW + pad);
            const cy = gy + pad + r * (cellH + pad);
            // Alternate louver fin depth rhythm across architectural bays
            const finShift = ((r + c) % 3) * 0.14;

            // Deep recessed interior cell bay (dark obsidian shadow)
            ctx.fillStyle = pal.bg;
            ctx.fillRect(cx, cy, cellW, cellH);

            // Stark 45° raking sunlight hitting bottom-right inner wall of each concrete coffer!
            const litW = cellW * (0.48 + finShift);
            const litH = cellH * (0.48 + finShift);
            ctx.fillStyle = pal.ink;
            ctx.beginPath();
            ctx.moveTo(cx + cellW, cy + cellH);
            ctx.lineTo(cx + cellW - litW, cy + cellH);
            ctx.lineTo(cx + cellW, cy + cellH - litH);
            ctx.closePath();
            ctx.fill();

            // Midtone board-formed concrete inner side wall (hatched soffit)
            const soffitFn = (k) => {
              k.beginPath();
              k.moveTo(cx, cy + cellH);
              k.lineTo(cx + 18, cy + cellH - 18);
              k.lineTo(cx + cellW - 18, cy + cellH - 18);
              k.lineTo(cx + cellW, cy + cellH);
              k.closePath();
            };
            soffitFn(ctx);
            ctx.fillStyle = U.mixHex(pal.bg, pal.ink, 0.42);
            ctx.fill();
            hatchPath(ctx, U, soffitFn, { x: cx, y: cy, w: cellW, h: cellH }, 0, 4.5, pal.bg, 0.5, 5000 + r * 10 + c);

            // Crisp cantilevered concrete sun-breaker fin slicing across upper bay
            if ((r + c) % 2 === 0) {
              ctx.fillStyle = pal.ink;
              ctx.fillRect(cx, cy + cellH * 0.36, cellW, 6);
              // Fin cast shadow triangle
              ctx.fillStyle = pal.bg;
              ctx.beginPath();
              ctx.moveTo(cx, cy + cellH * 0.36 + 6);
              ctx.lineTo(cx + cellW, cy + cellH * 0.36 + 6);
              ctx.lineTo(cx + cellW, cy + cellH * 0.36 + 24);
              ctx.lineTo(cx + 18, cy + cellH * 0.36 + 24);
              ctx.closePath(); ctx.fill();
            }

            // Formwork tie-rod pinhole dots on front concrete grid intersection corners
            ctx.fillStyle = pal.bg;
            ctx.beginPath(); ctx.arc(cx - pad * 0.5, cy - pad * 0.5, 1.8, 0, Math.PI * 2); ctx.fill();
          }
        }

        // Architectural vertical concrete board-form seam lines & scale ticks along left facade (`vertical_left` safe zone!)
        const z = U.SAFE_ZONES.vertical_left;
        ctx.strokeStyle = U.rgba(pal.ink, 0.65); ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, 158, H - 48);
        // Subtle architectural tie-hole grid ticks ONLY below `vertical_left` safe zone (y = 548..714)
        ctx.fillStyle = pal.ink;
        ctx.fillRect(38, 548, 130, 3);
        U.drawWoodcutHatch(ctx, 38, 562, 130, 82, 45, 7, pal.ink, 0.42, 5099);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6;
        ctx.strokeRect(38, 562, 130, 82);
        U.drawMicroBarcode(ctx, 38, 662, 130, 34, pal.ink, 5050);
      },
    },
  ];

  window.COVER_ARTISTS.eink_retro = { plates };
})();
