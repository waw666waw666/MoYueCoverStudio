/* ═══════════════════════════════════════════════════════════════════════════
 * MoYue Cover Studio v6 · BAUHAUS (包豪斯美术馆几何)
 * 50 Individually Authored Bauhaus / Dessau / Weimar / De Stijl /
 * Constructivist / Swiss International Exhibition Poster Plates (01..50)
 * Canvas: 600 x 756 | Strict 0px Architectural Precision | Zero Floating Orbs
 * ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const U = window.CoverCommon;
  const W = U.W;
  const H = U.H;

  // ── Shared Bauhaus Museum Drafting Primitives ─────────────────────────────
  function makeLightPal(bg, acc, p1, p2, p3, extra = {}) {
    return Object.assign({
      bg,
      ink: '#141517',
      muted: '#4d4b46',
      acc,
      p1,
      p2,
      p3,
      rule: '#161719',
      hair: 'rgba(20,21,23,0.16)',
      dark: false,
    }, extra);
  }

  function makeDarkPal(bg, acc, p1, p2, p3, extra = {}) {
    return Object.assign({
      bg,
      ink: '#f3efe6',
      muted: '#b5b0a4',
      acc,
      p1,
      p2,
      p3,
      rule: '#eae4d7',
      hair: 'rgba(240,235,224,0.18)',
      dark: true,
    }, extra);
  }

  function paintGround(ctx, pal, opts = {}) {
    // Warm directional museum litho paper / matte exhibition board base
    const g = ctx.createLinearGradient(0, 0, W, H);
    const shift = pal.dark ? 7 : -6;
    g.addColorStop(0, U.adjustHex(pal.bg, pal.dark ? 5 : 4));
    g.addColorStop(0.55, pal.bg);
    g.addColorStop(1, U.adjustHex(pal.bg, shift));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    if (opts.subtleGrid) {
      ctx.save();
      ctx.strokeStyle = pal.dark ? 'rgba(245,240,230,0.045)' : 'rgba(20,21,23,0.05)';
      ctx.lineWidth = 1;
      const step = opts.gridStep || 48;
      for (let x = step; x < W; x += step) {
        ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke();
      }
      for (let y = step; y < H; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke();
      }
      ctx.restore();
    }
  }

  function finishPoster(ctx, pal, opts = {}) {
    // Tactile lithographic grain + subtle book spine crease
    U.drawPaperGrain(ctx, opts.grain ?? (pal.dark ? 0.042 : 0.048), pal.dark);
    if (opts.linen) {
      U.drawLinenWeave(ctx, opts.linenAlpha ?? 0.055, pal.dark);
    }
    if (opts.spine !== false) {
      ctx.save();
      ctx.globalAlpha = pal.dark ? 0.45 : 0.55;
      U.drawSpineCrease(ctx, pal.dark, 16);
      ctx.restore();
    }
    if (opts.frameBorder) {
      ctx.save();
      ctx.strokeStyle = opts.frameBorderColor || (pal.dark ? 'rgba(242,237,226,0.22)' : 'rgba(20,21,23,0.22)');
      ctx.lineWidth = opts.frameBorderWidth || 1.5;
      const m = opts.frameMargin || 18;
      ctx.strokeRect(m + 0.5, m + 0.5, W - m * 2 - 1, H - m * 2 - 1);
      ctx.restore();
    }
    if (opts.regMark) {
      const [rx, ry] = opts.regMark;
      U.drawRegistrationMark(ctx, rx, ry, 7, pal.dark ? '#ebe5d8' : '#18191b', 0.45);
    }
  }

  function drawPoly(ctx, pts, fill, stroke, lw = 1.5) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
      else ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  function drawHatchPoly(ctx, pts, angleDeg, spacing, color, alpha = 0.5, lw = 1.2) {
    ctx.save();
    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.closePath();
    ctx.clip();
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const [px, py] of pts) {
      if (px < minX) minX = px;
      if (py < minY) minY = py;
      if (px > maxX) maxX = px;
      if (py > maxY) maxY = py;
    }
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const diag = Math.hypot(maxX - minX, maxY - minY) * 0.75 + spacing * 2;
    ctx.translate(cx, cy);
    ctx.rotate((angleDeg * Math.PI) / 180);
    ctx.strokeStyle = U.rgba(color, alpha);
    ctx.lineWidth = lw;
    for (let pos = -diag; pos <= diag; pos += spacing) {
      ctx.beginPath();
      ctx.moveTo(-diag, pos);
      ctx.lineTo(diag, pos);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawRulerTicks(ctx, x1, y1, x2, y2, step, tickLen, color, alpha = 0.55, side = 1) {
    const dx = x2 - x1, dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist < 1) return;
    const ux = dx / dist, uy = dy / dist;
    const nx = -uy * side, ny = ux * side;
    ctx.save();
    ctx.strokeStyle = U.rgba(color, alpha);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    const n = Math.floor(dist / step);
    for (let i = 0; i <= n; i++) {
      const px = x1 + ux * (i * step);
      const py = y1 + uy * (i * step);
      const tl = (i % 5 === 0) ? tickLen * 1.75 : tickLen;
      ctx.moveTo(px, py);
      ctx.lineTo(px + nx * tl, py + ny * tl);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Crisp 30-degree orthographic axonometric box (top origin at cx, cy)
  function drawIsoBox(ctx, cx, cy, dxL, dxR, h, cTop, cLeft, cRight, strokeCol) {
    const cos30 = 0.8660254;
    const sin30 = 0.5;
    const pT = [cx, cy];
    const pR = [cx + dxR * cos30, cy + dxR * sin30];
    const pL = [cx - dxL * cos30, cy + dxL * sin30];
    const pM = [cx + (dxR - dxL) * cos30, cy + (dxR + dxL) * sin30];
    const pRB = [pR[0], pR[1] + h];
    const pLB = [pL[0], pL[1] + h];
    const pMB = [pM[0], pM[1] + h];

    drawPoly(ctx, [pT, pR, pM, pL], cTop, strokeCol, 1.2);
    drawPoly(ctx, [pL, pM, pMB, pLB], cLeft, strokeCol, 1.2);
    drawPoly(ctx, [pM, pR, pRB, pMB], cRight, strokeCol, 1.2);
  }

  // Architectural 0px-radius museum title plaque for full-bleed pattern plates
  function drawBauhausPlaque(ctx, layout, pal, opts = {}) {
    const z = U.SAFE_ZONES[layout];
    const padX = opts.padX ?? 18;
    const padY = opts.padY ?? 14;
    const x = Math.max(16, z.x - padX);
    const y = Math.max(16, z.y - padY);
    const w = Math.min(W - x - 16, z.w + padX * 2);
    const h = Math.min(H - y - 16, z.h + padY * 2);
    const fill = opts.fill || pal.bg;
    const border = opts.border || (pal.dark ? '#f0eadc' : '#141517');

    ctx.save();
    if (opts.shadowOffset) {
      ctx.fillStyle = opts.shadowColor || (pal.dark ? '#08090b' : '#141517');
      ctx.fillRect(x + opts.shadowOffset, y + opts.shadowOffset, w, h);
    }
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = border;
    ctx.lineWidth = opts.borderWidth ?? 2.2;
    ctx.strokeRect(x, y, w, h);

    if (opts.accentBar) {
      ctx.fillStyle = opts.accentBar;
      ctx.fillRect(x, y, opts.accentWidth || 8, h);
    }
    if (opts.doubleInner) {
      ctx.strokeStyle = U.rgba(border, 0.35);
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 7, y + 7, w - 14, h - 14);
    }
    ctx.restore();
    return { x, y, w, h };
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 50 BESPOKE BAUHAUS / CONSTRUCTIVIST / SWISS MODERNIST PLATES
  // ═══════════════════════════════════════════════════════════════════════════
  const plates = [
    // ── 01. Dessau Glass Curtain-Wall Grid ──────────────────────────────────
    {
      id: 'bauhaus_01',
      name: 'Dessau Curtain Wall',
      family: 'curtain_wall',
      layout: 'bottom',
      pal: makeLightPal('#f2ede2', '#b8291e', '#c93326', '#1e4d8c', '#d99b18', { glass: '#cfd8df' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);
        // Architectural sky wash behind curtain wall
        ctx.fillStyle = '#e7e2d6';
        ctx.fillRect(36, 30, 528, 418);

        // Asymmetric Dessau facade column widths
        const cols = [42, 68, 36, 94, 48, 76, 34, 82, 48];
        const rows = [52, 92, 64, 114, 96];
        let cx = 36;
        const colX = [36];
        for (const cw of cols) { cx += cw; colX.push(cx); }
        let cy = 30;
        const rowY = [30];
        for (const rh of rows) { cy += rh; rowY.push(cy); }

        // Select tinted glass & architectural solid spandrel panes
        const paneFills = [
          [0, 1, '#c4d0da'], [1, 0, '#d7dfe5'], [1, 2, pal.p2], [2, 3, '#b8c7d4'],
          [3, 1, '#dce3e8'], [3, 3, '#17191c'], [4, 2, '#d5dde3'], [5, 0, pal.p3],
          [5, 3, '#c8d4de'], [6, 1, pal.p1], [7, 2, '#d2dbe2'], [7, 4, '#243a57'],
          [8, 1, '#c7d2dc'], [0, 4, '#2b2d31'], [3, 4, '#cfd8df'],
        ];
        for (const [ci, ri, col] of paneFills) {
          ctx.fillStyle = col;
          ctx.fillRect(colX[ci], rowY[ri], cols[ci], rows[ri]);
        }

        // Subtle diagonal glass reflections across select glazed panels
        ctx.save();
        ctx.beginPath(); ctx.rect(36, 30, 528, 418); ctx.clip();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 6; i++) {
          const sx = 68 + i * 92;
          ctx.beginPath(); ctx.moveTo(sx, 30); ctx.lineTo(sx - 56, 150); ctx.stroke();
        }
        ctx.restore();

        // Horizontal concrete slab spandrels
        ctx.fillStyle = '#181a1d';
        ctx.fillRect(36, rowY[2] - 4, 528, 8);
        ctx.fillRect(36, rowY[4] - 3, 528, 6);

        // Crisp vertical steel mullions & thin muntin bars
        ctx.strokeStyle = '#16181c';
        for (let i = 0; i < colX.length; i++) {
          ctx.lineWidth = (i === 0 || i === colX.length - 1 || i === 3 || i === 7) ? 3 : 1.4;
          ctx.beginPath(); ctx.moveTo(colX[i], 30); ctx.lineTo(colX[i], 448); ctx.stroke();
        }
        for (let j = 0; j < rowY.length; j++) {
          ctx.lineWidth = (j === 0 || j === rowY.length - 1) ? 2.5 : 1.1;
          ctx.beginPath(); ctx.moveTo(36, rowY[j]); ctx.lineTo(564, rowY[j]); ctx.stroke();
        }
        // Fine sub-mullions inside tall glass bays
        ctx.strokeStyle = 'rgba(22,24,28,0.45)';
        ctx.lineWidth = 0.85;
        for (const ci of [1, 3, 5, 7]) {
          const midX = colX[ci] + cols[ci] * 0.5;
          ctx.beginPath(); ctx.moveTo(midX, 30); ctx.lineTo(midX, 448); ctx.stroke();
        }

        // Bold full-bleed crimson structural steel beam anchoring the curtain wall
        ctx.fillStyle = pal.p1;
        ctx.fillRect(0, 446, W, 24);
        ctx.fillStyle = '#141517';
        ctx.fillRect(0, 470, W, 3.5);

        // Right-edge architectural elevation ruler ticks
        drawRulerTicks(ctx, 578, 30, 578, 446, 16, 4, '#18191c', 0.45, 1);
        finishPoster(ctx, pal, { regMark: [552, 728] });
      },
    },

    // ── 02. De Stijl / Mondrian Neo-Plastic Grid ────────────────────────────
    {
      id: 'bauhaus_02',
      name: 'Mondrian Neo-Plastic',
      family: 'mondrian_grid',
      layout: 'bottom_right',
      pal: makeLightPal('#f5f2ea', '#c22b1f', '#d13224', '#1c4a8a', '#e2a814'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);
        // Primary color panes positioned strictly outside bottom_right safe zone (x>=132, y>=492)
        // Huge crimson field upper-left
        ctx.fillStyle = pal.p1;
        ctx.fillRect(0, 0, 316, 302);
        // Cobalt pane upper-right
        ctx.fillStyle = pal.p2;
        ctx.fillRect(468, 0, 132, 184);
        // Soft pearl-gray neutral pane mid-right
        ctx.fillStyle = '#dfdcd3';
        ctx.fillRect(316, 184, 152, 286);
        // Vibrant ochre vertical shaft along far left extending full bottom height
        ctx.fillStyle = pal.p3;
        ctx.fillRect(0, 302, 114, 284);
        // Deep charcoal architectural block bottom-left corner
        ctx.fillStyle = '#191a1d';
        ctx.fillRect(0, 586, 114, 170);
        // Small crimson jewel square mid-upper-right
        ctx.fillStyle = pal.p1;
        ctx.fillRect(468, 302, 132, 168);
        // Subtle cool tint pane mid-left above bottom_right zone
        ctx.fillStyle = '#e7e3d8';
        ctx.fillRect(114, 302, 202, 168);

        // Iconic thick black Neo-Plastic orthogonal structural bars (11px crisp)
        const bw = 11;
        ctx.fillStyle = '#141416';
        // Vertical bars
        ctx.fillRect(112, 0, bw, H);
        ctx.fillRect(314, 0, bw, 474);
        ctx.fillRect(466, 0, bw, 474);
        // Horizontal bars
        ctx.fillRect(314, 182, W - 314, bw);
        ctx.fillRect(0, 298, W, bw);
        ctx.fillRect(112, 466, W - 112, bw);
        ctx.fillRect(0, 582, 123, bw);
        // Crisp inner top edge accent bar
        ctx.fillRect(0, 0, W, 6);

        // Clean gallery-white bottom-right pane (x: 123..600, y: 477..756) holds the title
        finishPoster(ctx, pal);
      },
    },

    // ── 03. El Lissitzky Proun Cantilever ───────────────────────────────────
    {
      id: 'bauhaus_03',
      name: 'Lissitzky Proun Slab',
      family: 'proun_cantilever',
      layout: 'top',
      pal: makeDarkPal('#141518', '#eb4b3b', '#d94132', '#ede6d6', '#e5ab1a'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal, { subtleGrid: true, gridStep: 60 });

        // Crisp hairline drafting axis dividing top clean title field from Proun sculpture
        ctx.strokeStyle = 'rgba(237,230,214,0.28)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(42, 268); ctx.lineTo(558, 268); ctx.stroke();
        ctx.fillStyle = pal.p1;
        ctx.fillRect(42, 265, 68, 6);

        // Proun architectural rotated isometric cantilever below y=282
        ctx.save();
        ctx.translate(300, 516);

        // Subtle steel background drafting axes
        ctx.strokeStyle = 'rgba(237,230,214,0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-250, 92); ctx.lineTo(250, -142);
        ctx.moveTo(-210, -196); ctx.lineTo(210, 178);
        ctx.stroke();

        // Dark graphite cantilevered steel beam behind slab
        drawPoly(ctx, [[-238, -28], [164, -192], [180, -158], [-222, 6]], '#2b2e35');

        // Floating 3D isometric Proun architectural slab (rotated oblique projection)
        drawPoly(ctx, [[-174, -56], [84, -154], [202, -48], [-56, 50]], pal.p2); // lit cream top face
        drawPoly(ctx, [[-174, -56], [-56, 50], [-56, 114], [-174, 8]], '#6b727e'); // mid-gray side
        drawPoly(ctx, [[-56, 50], [202, -48], [202, 16], [-56, 114]], '#383d46'); // deep shadow underside

        // Piercing razor-sharp Constructivist crimson wedge slicing through the slab
        drawPoly(ctx, [[-228, 162], [116, -64], [148, -10]], pal.p1);
        // Dark shadow cast by wedge on slab
        drawPoly(ctx, [[-44, 42], [96, -50], [112, -28], [-28, 64]], 'rgba(12,13,16,0.42)');

        // Secondary crisp crimson wedge top facet for crisp dimensionality
        drawPoly(ctx, [[-228, 162], [116, -64], [100, -84]], '#eb5c4d');

        // Floating golden ochre architectural prism counterweight at lower right
        drawPoly(ctx, [[88, 92], [198, 48], [234, 82], [124, 126]], pal.p3);
        drawPoly(ctx, [[88, 92], [124, 126], [124, 162], [88, 128]], '#a8760c');
        drawPoly(ctx, [[124, 126], [234, 82], [234, 118], [124, 162]], '#6b4c09');

        // Razor-thin tension needle crossing entire Proun assembly
        ctx.strokeStyle = '#f2ede2';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-220, -172); ctx.lineTo(222, 168); ctx.stroke();
        ctx.fillStyle = pal.p2;
        ctx.fillRect(-10, -176, 12, 34);
        ctx.restore();

        finishPoster(ctx, pal, { regMark: [556, 48] });
      },
    },

    // ── 04. Anni Albers Woven Bauhaus Textile ───────────────────────────────
    {
      id: 'bauhaus_04',
      name: 'Anni Albers Weave',
      family: 'anni_weave',
      layout: 'bottom',
      pal: makeLightPal('#ede6d7', '#a83320', '#b83c28', '#1d3c66', '#cf931b'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);
        // Architectural loom selvedge frame
        const x0 = 42, y0 = 36, tw = 516, th = 424;
        ctx.fillStyle = '#e3dac8';
        ctx.fillRect(x0, y0, tw, th);

        // Interlocking Anni Albers Bauhaus double-cloth geometric bands
        const rows = [
          { h: 42, pat: [[0, 140, '#1a1917'], [140, 96, pal.p1], [236, 140, '#e3dac8'], [376, 140, pal.p2]] },
          { h: 28, pat: [[0, 72, pal.p3], [72, 164, '#1a1917'], [236, 70, pal.p1], [306, 110, '#f4efe3'], [416, 100, '#1a1917']] },
          { h: 56, pat: [[0, 104, pal.p2], [104, 84, '#f4efe3'], [188, 148, pal.p1], [336, 60, pal.p3], [396, 120, '#1a1917']] },
          { h: 32, pat: [[0, 188, '#1a1917'], [188, 92, pal.p3], [280, 136, pal.p2], [416, 100, pal.p1]] },
          { h: 48, pat: [[0, 56, pal.p1], [56, 132, '#f4efe3'], [188, 64, '#1a1917'], [252, 164, pal.p3], [416, 100, pal.p2]] },
          { h: 64, pat: [[0, 140, pal.p2], [140, 112, pal.p1], [252, 92, '#1a1917'], [344, 172, '#f4efe3']] },
          { h: 36, pat: [[0, 92, '#1a1917'], [92, 160, pal.p3], [252, 144, pal.p2], [396, 120, pal.p1]] },
          { h: 52, pat: [[0, 188, pal.p1], [188, 118, '#f4efe3'], [306, 90, '#1a1917'], [396, 120, pal.p3]] },
          { h: 66, pat: [[0, 72, '#f4efe3'], [72, 116, pal.p2], [188, 188, '#1a1917'], [376, 140, pal.p1]] },
        ];

        let curY = y0;
        rows.forEach((row, rIdx) => {
          for (const [ox, bw, col] of row.pat) {
            ctx.fillStyle = col;
            ctx.fillRect(x0 + ox, curY, bw, row.h);
            // Woven floating weft dashes inside every textile block
            ctx.fillStyle = col === '#1a1917' ? 'rgba(237,230,215,0.22)' : 'rgba(20,19,17,0.16)';
            for (let wy = curY + 4; wy < curY + row.h - 2; wy += 6) {
              const offset = ((wy + rIdx * 3) % 12 === 0) ? 0 : 8;
              for (let wx = x0 + ox + offset; wx < x0 + ox + bw - 6; wx += 16) {
                ctx.fillRect(wx, wy, 9, 2);
              }
            }
          }
          // Subtle horizontal weft divider seam
          ctx.fillStyle = 'rgba(26,25,23,0.38)';
          ctx.fillRect(x0, curY + row.h - 1.5, tw, 1.5);
          curY += row.h;
        });

        // Crisp vertical warp thread columns weaving over the blocks
        for (let wx = x0; wx <= x0 + tw; wx += 24) {
          ctx.strokeStyle = (wx - x0) % 72 === 0 ? 'rgba(26,25,23,0.45)' : 'rgba(244,239,227,0.26)';
          ctx.lineWidth = (wx - x0) % 72 === 0 ? 1.6 : 1;
          ctx.beginPath(); ctx.moveTo(wx + 0.5, y0 - 8); ctx.lineTo(wx + 0.5, y0 + th + 8); ctx.stroke();
        }
        // Exposed loom fringe ticks top & bottom of tapestry
        ctx.strokeStyle = '#1a1917';
        ctx.lineWidth = 2;
        ctx.strokeRect(x0, y0, tw, th);

        finishPoster(ctx, pal, { linen: true, linenAlpha: 0.065 });
      },
    },

    // ── 05. Staircase Rhythm Ascension ──────────────────────────────────────
    {
      id: 'bauhaus_05',
      name: 'Staircase Ascension',
      family: 'staircase_risers',
      layout: 'top',
      pal: makeLightPal('#efeae0', '#b82a1e', '#c93326', '#1d4d8f', '#e0a314', { p4: '#1b6650' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);
        // Clean datum bar separating top title zone from rising staircase
        ctx.fillStyle = '#141517';
        ctx.fillRect(42, 266, 516, 2.5);

        // 5 progressive architectural risers ascending left-to-right across y=282..756
        const steps = [
          { x: 0,   y: 660, w: 600, col: '#16171a', tread: '#d7d1c4' },
          { x: 108, y: 564, w: 492, col: pal.p2,    tread: '#cfd8e3' },
          { x: 216, y: 468, w: 384, col: pal.p1,    tread: '#e3cbc4' },
          { x: 324, y: 372, w: 276, col: pal.p3,    tread: '#eadec2' },
          { x: 432, y: 282, w: 168, col: pal.p4,    tread: '#c7dbd2' },
        ];

        // Architectural background vertical elevation rules
        ctx.strokeStyle = 'rgba(20,21,23,0.14)';
        ctx.lineWidth = 1;
        for (const s of steps) {
          if (s.x > 0) {
            ctx.beginPath(); ctx.moveTo(s.x + 0.5, 268); ctx.lineTo(s.x + 0.5, 756); ctx.stroke();
          }
        }

        // Draw steps back-to-front with crisp oblique architectural treads & risers
        for (let i = steps.length - 1; i >= 0; i--) {
          const s = steps[i];
          const riserH = H - s.y;
          // Subtle perspective tread lip (16px height)
          drawPoly(ctx, [
            [s.x, s.y],
            [s.x + 18, s.y - 14],
            [W, s.y - 14],
            [W, s.y],
          ], s.tread, '#16171a', 1.2);
          // Bold colored vertical riser face
          ctx.fillStyle = s.col;
          ctx.fillRect(s.x, s.y, s.w, riserH);
          // Crisp dark architectural stair nosing line
          ctx.fillStyle = '#141517';
          ctx.fillRect(s.x, s.y, s.w, 4);
          // Crisp left vertical edge shadow line
          if (s.x > 0) {
            ctx.fillRect(s.x, s.y, 3, riserH);
          }
        }

        // Diagonal Bauhaus tubular handrail beam terminating cleanly at top architectural landing post
        ctx.strokeStyle = '#141517';
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(24, 594); ctx.lineTo(396, 268); ctx.stroke();
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(24, 594); ctx.lineTo(396, 268); ctx.stroke();

        // Slender vertical stanchions dropping from handrail onto treads + top newel post
        ctx.strokeStyle = '#141517';
        ctx.lineWidth = 2.4;
        for (const [bx, by1, by2] of [[84, 542, 660], [192, 448, 564], [300, 354, 468], [396, 268, 372]]) {
          ctx.beginPath(); ctx.moveTo(bx, by1); ctx.lineTo(bx, by2); ctx.stroke();
        }
        ctx.fillStyle = '#141517';
        ctx.fillRect(390, 266, 12, 12);
        ctx.fillRect(42, 266, 516, 2.5);

        finishPoster(ctx, pal, { regMark: [554, 48] });
      },
    },

    // ── 06. Herbert Bayer Asymmetric Vertical Spine Poster ──────────────────
    {
      id: 'bauhaus_06',
      name: 'Bayer Vertical Spine',
      family: 'bayer_spine',
      layout: 'bottom_right',
      pal: makeDarkPal('#161618', '#eb5244', '#d93e2e', '#eab318', '#f2ede2'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);
        // Full-height iconic Bauhaus vermilion left vertical spine
        ctx.fillStyle = pal.p1;
        ctx.fillRect(0, 0, 98, H);

        // Crisp black architectural notches carved along the red spine
        ctx.fillStyle = pal.bg;
        ctx.fillRect(0, 142, 42, 36);
        ctx.fillRect(58, 304, 40, 52);
        ctx.fillRect(0, 504, 52, 28);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(0, 532, 98, 38);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(0, 684, 98, 22);

        // Strong vertical graphite structural gutter separating spine from poster field
        ctx.fillStyle = '#0c0c0e';
        ctx.fillRect(98, 0, 10, H);

        // Staggered Herbert Bayer horizontal crossbars projecting cleanly across y=44..448
        const bars = [
          { x: 108, y: 44,  w: 448, h: 42, col: pal.p3 },
          { x: 158, y: 106, w: 398, h: 24, col: pal.p2 },
          { x: 108, y: 150, w: 294, h: 68, col: '#282a30' },
          { x: 420, y: 150, w: 136, h: 68, col: pal.p1 },
          { x: 214, y: 238, w: 342, h: 32, col: pal.p3 },
          { x: 108, y: 290, w: 384, h: 46, col: pal.p2 },
          { x: 108, y: 356, w: 176, h: 86, col: pal.p1 },
          { x: 304, y: 356, w: 252, h: 26, col: '#31343c' },
          { x: 304, y: 398, w: 190, h: 44, col: pal.p3 },
        ];
        for (const b of bars) {
          ctx.fillStyle = b.col;
          ctx.fillRect(b.x, b.y, b.w, b.h);
        }

        // Hairline Swiss drafting alignment verticals linking the bars
        ctx.strokeStyle = 'rgba(242,237,226,0.22)';
        ctx.lineWidth = 1;
        for (const gx of [158, 304, 420, 556]) {
          ctx.beginPath(); ctx.moveTo(gx + 0.5, 34); ctx.lineTo(gx + 0.5, 464); ctx.stroke();
        }
        // Horizontal architectural rule sealing bottom_right title field
        ctx.fillStyle = pal.p3;
        ctx.fillRect(108, 468, W - 108, 2.5);

        finishPoster(ctx, pal);
      },
    },

    // ── 07. Marcel Breuer Wassily Tubular Steel Curve ───────────────────────
    {
      id: 'bauhaus_07',
      name: 'Breuer Wassily Tubes',
      family: 'wassily_tubes',
      layout: 'bottom',
      pal: makeDarkPal('#16181c', '#f0b929', '#d94132', '#1d4d8f', '#ece7da'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Stark gallery-white architectural exhibition plate in upper zone (y: 28..466)
        ctx.fillStyle = pal.p3;
        ctx.fillRect(34, 28, 532, 438);
        // Subtle architectural vertical elevation hairlines on white plate
        ctx.strokeStyle = 'rgba(22,24,28,0.1)';
        ctx.lineWidth = 1;
        for (let gx = 82; gx <= 518; gx += 48) {
          ctx.beginPath(); ctx.moveTo(gx + 0.5, 28); ctx.lineTo(gx + 0.5, 466); ctx.stroke();
        }

        // Authentic bent tubular chrome pipe (crisp dark outer edge + steel body + bright specular core)
        function drawChromePath(pathFn, outerW = 15) {
          ctx.save();
          ctx.lineCap = 'butt';
          ctx.lineJoin = 'round';
          pathFn();
          ctx.strokeStyle = '#14161a';
          ctx.lineWidth = outerW + 5;
          ctx.stroke();
          pathFn();
          ctx.strokeStyle = '#9aa2ae';
          ctx.lineWidth = outerW;
          ctx.stroke();
          pathFn();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = outerW * 0.44;
          ctx.stroke();
          ctx.restore();
        }

        // Taut architectural leather/canvas sling planes wrapped by tubular steel frame
        // Back saddle-black Bauhaus leather panel
        ctx.fillStyle = '#15171b';
        ctx.fillRect(132, 82, 336, 118);
        ctx.strokeStyle = 'rgba(236,231,218,0.42)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(142, 92, 316, 98);
        ctx.setLineDash([]);

        // Mid cantilevered Bauhaus crimson seat sling
        ctx.fillStyle = pal.p1;
        ctx.fillRect(168, 240, 294, 96);
        // Lower Bauhaus cobalt structural canvas strap
        ctx.fillStyle = pal.p2;
        ctx.fillRect(132, 368, 336, 44);
        // Ochre tension accent strip on right arm
        ctx.fillStyle = '#e5aa1a';
        ctx.fillRect(486, 128, 32, 232);

        // Outer bent tubular U-frame loop (left upright -> bottom bend -> right upright)
        drawChromePath(() => {
          ctx.beginPath();
          ctx.moveTo(82, 56);
          ctx.lineTo(82, 388);
          ctx.arcTo(82, 440, 134, 440, 52);
          ctx.lineTo(466, 440);
          ctx.arcTo(518, 440, 518, 388, 52);
          ctx.lineTo(518, 56);
        }, 15);

        // Inner parallel cantilevered arm-tube U-bends
        drawChromePath(() => {
          ctx.beginPath();
          ctx.moveTo(132, 424);
          ctx.lineTo(132, 114);
          ctx.arcTo(132, 62, 184, 62, 52);
          ctx.lineTo(416, 62);
          ctx.arcTo(468, 62, 468, 114, 52);
          ctx.lineTo(468, 424);
        }, 12);

        // Horizontal tubular tension rails crossing the slings
        drawChromePath(() => {
          ctx.beginPath();
          ctx.moveTo(82, 218);
          ctx.lineTo(518, 218);
        }, 11);
        drawChromePath(() => {
          ctx.beginPath();
          ctx.moveTo(132, 352);
          ctx.lineTo(468, 352);
        }, 10);

        // Crisp dark obsidian frame & clean datum bar above dark bottom title zone
        ctx.fillStyle = pal.p1;
        ctx.fillRect(34, 466, 156, 6);
        finishPoster(ctx, pal, { regMark: [556, 728] });
      },
    },

    // ── 08. Constructivist Diagonal Wedge Thrust ────────────────────────────
    {
      id: 'bauhaus_08',
      name: 'Constructivist Wedge',
      family: 'wedge_thrust',
      layout: 'top_right',
      pal: makeLightPal('#f1ebde', '#b8251c', '#c72c22', '#173f78', '#d99b18'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Left-side architectural counter-monolith (kept cleanly left of x=116)
        drawPoly(ctx, [[0, 0], [112, 0], [82, 440], [0, 386]], '#151517');
        ctx.fillStyle = pal.p3;
        ctx.fillRect(0, 0, 26, 290);

        // Massive Prussian blue opposing diagonal block below y=278
        drawPoly(ctx, [[226, 324], [600, 276], [600, 756], [88, 756]], pal.p2);

        // High-velocity razor-sharp crimson Constructivist wedge thrusting at 35°
        drawPoly(ctx, [[0, 688], [552, 298], [244, 756], [0, 756]], pal.p1);
        // Secondary ochre razor sliver accelerating alongside the crimson wedge
        drawPoly(ctx, [[0, 588], [398, 314], [412, 332], [0, 626]], pal.p3);

        // Crisp charcoal splinter triangles fracturing away from the impact point
        drawPoly(ctx, [[370, 560], [568, 434], [568, 536]], '#151517');
        drawPoly(ctx, [[130, 318], [268, 286], [202, 412]], '#151517');
        // Stark cream negative-space diagonal cut slicing the blue mass
        drawPoly(ctx, [[320, 756], [600, 558], [600, 594], [372, 756]], pal.bg);

        // Crisp hairline drafting axis along the 35° vector
        ctx.strokeStyle = 'rgba(21,21,23,0.45)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(0, 554); ctx.lineTo(426, 264); ctx.stroke();

        // Clean hairline top-right framing L-rule
        ctx.strokeStyle = 'rgba(21,21,23,0.28)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(132, 262); ctx.lineTo(564, 262); ctx.stroke();

        finishPoster(ctx, pal, { regMark: [564, 728] });
      },
    },

    // ── 09. Swiss International 12-Column Grid Exhibition Poster ────────────
    {
      id: 'bauhaus_09',
      name: 'Swiss 12-Col Grid',
      family: 'swiss_grid',
      layout: 'bottom',
      pal: makeLightPal('#f4f3ee', '#c43a1a', '#d94826', '#1f54a0', '#dfa416'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);
        const mx = 36, my = 34;
        const gw = W - mx * 2; // 528 -> 12 cols * 44px exact!
        const colW = 44;
        const rowH = 44;

        // Visible pale Swiss 12-column × 15-row grid structure
        ctx.strokeStyle = 'rgba(23,24,26,0.12)';
        ctx.lineWidth = 1;
        for (let c = 0; c <= 12; c++) {
          const x = mx + c * colW + 0.5;
          ctx.beginPath(); ctx.moveTo(x, my); ctx.lineTo(x, my + 15 * rowH); ctx.stroke();
        }
        for (let r = 0; r <= 15; r++) {
          const y = my + r * rowH + 0.5;
          ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx + gw, y); ctx.stroke();
        }

        // Staggered bold color rectangles snapped mathematically to rows 0..9 (y: 34..474)
        const modules = [
          [0, 0, 4, 2, pal.p1],
          [5, 0, 2, 1, '#17181a'],
          [8, 0, 4, 3, pal.p2],
          [0, 3, 2, 3, '#17181a'],
          [2, 2, 5, 2, pal.p3],
          [4, 4, 4, 3, pal.p1],
          [9, 4, 3, 2, '#17181a'],
          [0, 7, 3, 2, pal.p2],
          [3, 7, 2, 2, '#d5d3ca'],
          [6, 7, 3, 2, pal.p3],
          [10, 6, 2, 3, pal.p1],
          [1, 9, 6, 1, '#17181a'],
          [8, 9, 4, 1, pal.p2],
        ];
        for (const [c, r, cw, rh, col] of modules) {
          ctx.fillStyle = col;
          ctx.fillRect(mx + c * colW, my + r * rowH, cw * colW, rh * rowH);
        }

        // Crisp bold horizontal Swiss divider bar at row 10 (y=474)
        ctx.fillStyle = '#17181a';
        ctx.fillRect(mx, my + 10 * rowH, gw, 3);

        // Micro-precision grid cross-ticks along top & bottom margins
        ctx.strokeStyle = 'rgba(23,24,26,0.45)';
        ctx.lineWidth = 1;
        for (let c = 0; c <= 12; c += 2) {
          const x = mx + c * colW + 0.5;
          ctx.beginPath(); ctx.moveTo(x, my - 10); ctx.lineTo(x, my - 3); ctx.stroke();
        }

        finishPoster(ctx, pal);
      },
    },

    // ── 10. Max Bill Endless Ribbon / Moebius Geometric Fold ────────────────
    {
      id: 'bauhaus_10',
      name: 'Max Bill Ribbon',
      family: 'max_bill_ribbon',
      layout: 'center',
      pal: makeDarkPal('#131417', '#eab318', '#db4230', '#2b6fd4', '#eab318', { p4: '#238769' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Continuous angular folded parallelogram Möbius ribbon framing the perimeter
        // Top-left to top-right descending fold
        drawPoly(ctx, [[34, 118], [164, 34], [566, 34], [436, 118]], pal.p1);
        // Upper folded under-return shadow facet
        drawPoly(ctx, [[436, 118], [566, 34], [566, 212], [436, 170]], '#94281d');
        // Right vertical-skewed cobalt ribbon segment (outside x=532)
        drawPoly(ctx, [[532, 198], [576, 152], [576, 598], [532, 548]], pal.p2);
        // Bottom-right to bottom-left ochre counter-fold
        drawPoly(ctx, [[566, 638], [436, 722], [34, 722], [164, 638]], pal.p3);
        // Lower-left folded shadow return facet
        drawPoly(ctx, [[34, 544], [164, 586], [164, 638], [34, 722]], '#9c730c');
        // Left vertical-skewed emerald ribbon segment (outside x=68)
        drawPoly(ctx, [[24, 158], [68, 208], [68, 558], [24, 604]], pal.p4);

        // Crisp interlocking corner overlap bevels (top-left & bottom-right)
        drawPoly(ctx, [[24, 158], [164, 34], [244, 34], [68, 208]], '#f0ebe0');
        drawPoly(ctx, [[576, 598], [436, 722], [356, 722], [532, 548]], '#f0ebe0');

        // Additional top & bottom architectural inner ribbon bars flanking the center stage
        drawPoly(ctx, [[120, 174], [480, 174], [442, 224], [158, 224]], pal.p2);
        drawPoly(ctx, [[158, 532], [442, 532], [480, 582], [120, 582]], pal.p1);

        // Crisp hairline architectural perimeter framing the center title chamber
        ctx.strokeStyle = 'rgba(240,235,224,0.38)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(76, 256, 448, 244);

        finishPoster(ctx, pal, { regMark: [300, 148] });
      },
    },

    // ── 11. Architectural Semicircular Arcade Colonnade ─────────────────────
    {
      id: 'bauhaus_11',
      name: 'Arcade Colonnade',
      family: 'arcade_colonnade',
      layout: 'top',
      pal: makeLightPal('#f1ebe0', '#b5361d', '#c44126', '#1d4982', '#d8cdb9'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Architectural cornice entablature separating clean top title sky from arcade
        ctx.fillStyle = '#18191c';
        ctx.fillRect(0, 272, W, 14);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(0, 286, W, 40);
        ctx.fillStyle = '#18191c';
        ctx.fillRect(0, 326, W, 5);

        // Deep vaulted dark interior behind the 3 arches
        ctx.fillStyle = '#17191e';
        ctx.fillRect(0, 331, W, 386);

        // Subtle stepped shadow geometry inside each vaulted colonnade bay
        const bays = [
          { cx: 108, col: '#223654' },
          { cx: 300, col: '#2a3d5a' },
          { cx: 492, col: '#1f2e47' },
        ];
        const archR = 72;
        const springY = 428;

        for (const b of bays) {
          // Cast oblique sunlight beam slicing across interior bay floor & back wall
          drawPoly(ctx, [
            [b.cx - archR, springY],
            [b.cx + archR, springY],
            [b.cx + archR, 716],
            [b.cx - archR, 716],
          ], b.col);
          drawPoly(ctx, [
            [b.cx - archR + 12, 716],
            [b.cx + archR, 496],
            [b.cx + archR, 716],
          ], pal.p3);
          // Interior architectural perspective floor tile rule
          ctx.fillStyle = pal.p2;
          ctx.fillRect(b.cx - archR, 672, archR * 2, 44);
        }

        // Front travertine facade wall carved cleanly with 3 crisp semicircular arches
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 331, W, 385);
        for (const b of bays) {
          ctx.moveTo(b.cx - archR, 716);
          ctx.lineTo(b.cx - archR, springY);
          ctx.arc(b.cx, springY, archR, Math.PI, 0, false);
          ctx.lineTo(b.cx + archR, 716);
          ctx.closePath();
        }
        ctx.fillStyle = '#e7dfd0';
        ctx.fill('evenodd');
        ctx.restore();

        // Crisp dark archivolts & slender rectangular pier flutings
        ctx.strokeStyle = '#18191c';
        ctx.lineWidth = 2.5;
        for (const b of bays) {
          ctx.beginPath();
          ctx.moveTo(b.cx - archR, 716);
          ctx.lineTo(b.cx - archR, springY);
          ctx.arc(b.cx, springY, archR, Math.PI, 0, false);
          ctx.lineTo(b.cx + archR, 716);
          ctx.stroke();

          // Concentric crisp hairline archivolt trim
          ctx.save();
          ctx.strokeStyle = pal.p1;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(b.cx, springY, archR + 11, Math.PI, 0, false);
          ctx.stroke();
          ctx.restore();
        }

        // Pier capital horizontal bands & stepped plinth base
        ctx.fillStyle = '#18191c';
        for (const px of [0, 180, 372, 564]) {
          const pw = (px === 0 || px === 564) ? 36 : 48;
          ctx.fillRect(px, springY - 6, pw, 8);
          ctx.fillRect(px + 6, 442, pw - 12, 240);
          ctx.fillStyle = '#f1ebe0';
          ctx.fillRect(px + 12, 448, pw - 24, 228);
          ctx.fillStyle = '#18191c';
        }
        // Monumental stepped plinth base
        ctx.fillStyle = '#18191c';
        ctx.fillRect(0, 716, W, 16);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(0, 732, W, 24);

        finishPoster(ctx, pal);
      },
    },

    // ── 12. Josef Albers Interaction-of-Color Split Horizon ─────────────────
    {
      id: 'bauhaus_12',
      name: 'Albers Split Horizon',
      family: 'albers_horizon',
      layout: 'bottom',
      pal: makeDarkPal('#1a1816', '#f2be2e', '#d94230', '#1d4c59', '#f2c12e'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // High-contrast Josef Albers asymmetric split-horizon relativity study (y: 0..476)
        // Left luminous warm color field (x: 0..346)
        ctx.fillStyle = '#f2ede2';
        ctx.fillRect(0, 0, 346, 166);
        ctx.fillStyle = '#f2c12e';
        ctx.fillRect(0, 166, 346, 174);
        ctx.fillStyle = '#cc5224';
        ctx.fillRect(0, 340, 346, 136);

        // Right deep cool architectural field (x: 346..600) with counter-stepped bands
        ctx.fillStyle = '#153642';
        ctx.fillRect(346, 0, 254, 198);
        ctx.fillStyle = '#235e6b';
        ctx.fillRect(346, 198, 254, 152);
        ctx.fillStyle = '#d94230';
        ctx.fillRect(346, 350, 254, 126);

        // Exact same shared middle-tone ochre-terracotta square appearing dark on warm left vs glowing on cool right!
        const sharedTone = '#b87f3d';
        ctx.fillStyle = sharedTone;
        ctx.fillRect(62, 196, 224, 96);
        ctx.fillRect(386, 224, 168, 96);

        // Continuous stark ivory Albers optical horizon bridge bar linking left & right worlds
        ctx.fillStyle = '#f5f1e6';
        ctx.fillRect(0, 154, W, 20);
        // Dark opposing anchor bar across lower third
        ctx.fillStyle = '#1a1816';
        ctx.fillRect(164, 376, 360, 44);
        ctx.fillStyle = '#f2c12e';
        ctx.fillRect(212, 390, 264, 16);

        // Crisp vertical split seam + matte plinth cut above bottom title zone
        ctx.fillStyle = '#1a1816';
        ctx.fillRect(344, 0, 4, 476);
        ctx.fillRect(0, 474, W, 6);
        ctx.fillStyle = '#f2ede2';
        ctx.fillRect(42, 478, 128, 3);

        finishPoster(ctx, pal, { regMark: [554, 728] });
      },
    },

    // ── 13. Bauhaus Weaving Loom Diagonal Twill ─────────────────────────────
    {
      id: 'bauhaus_13',
      name: 'Loom Diagonal Twill',
      family: 'diagonal_twill',
      layout: 'center',
      pal: makeLightPal('#f3efe5', '#b82c20', '#1e4d8c', '#cc3828', '#d49a1a'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Full-bleed crisp 45° Bauhaus weaving workshop twill pattern
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.rotate((45 * Math.PI) / 180);
        const span = 1040;
        const stripeSeq = [
          [26, pal.p1], [14, '#f3efe5'], [18, '#191a1c'], [10, '#f3efe5'],
          [32, pal.p2], [12, '#f3efe5'], [22, pal.p3], [14, '#191a1c'],
          [16, '#f3efe5'], [28, pal.p1], [12, pal.p3], [18, '#f3efe5'],
        ];
        let pos = -span / 2;
        let idx = 0;
        while (pos < span / 2) {
          const [sw, col] = stripeSeq[idx % stripeSeq.length];
          ctx.fillStyle = col;
          ctx.fillRect(-span / 2, pos, span, sw);
          // Crisp woven twill notch ridges running orthogonally
          if (col !== '#f3efe5') {
            ctx.fillStyle = 'rgba(243,239,229,0.28)';
            for (let tx = -span / 2; tx < span / 2; tx += 18) {
              ctx.fillRect(tx, pos + 2, 7, sw - 4);
            }
          }
          pos += sw;
          idx++;
        }
        ctx.restore();

        // Crisp architectural museum plaque centered cleanly over safe zone
        drawBauhausPlaque(ctx, 'center', pal, {
          padX: 20,
          padY: 16,
          fill: pal.bg,
          border: '#161719',
          borderWidth: 3,
          shadowOffset: 8,
          shadowColor: '#161719',
          accentBar: pal.p2,
          accentWidth: 10,
          doubleInner: true,
        });

        finishPoster(ctx, pal, { linen: true, linenAlpha: 0.05 });
      },
    },

    // ── 14. Axonometric Cuboid Cluster ──────────────────────────────────────
    {
      id: 'bauhaus_14',
      name: 'Axonometric Cluster',
      family: 'axonometric_blocks',
      layout: 'top_right',
      pal: makeDarkPal('#111827', '#f0b929', '#df4635', '#edb422', '#ebe5d8', { c1: '#2e5c9c', c2: '#1d3c6b' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal, { subtleGrid: true, gridStep: 48 });

        // Fine isometric 30° drafting construction lines in lower field
        ctx.save();
        ctx.strokeStyle = 'rgba(235,229,216,0.1)';
        ctx.lineWidth = 1;
        for (let i = -8; i <= 14; i++) {
          const y0 = 280 + i * 48;
          ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(W, y0 + W * 0.577); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(W, y0 - W * 0.577); ctx.stroke();
        }
        ctx.restore();

        // Tall architectural cream tower along far-left margin (strictly x <= 116)
        drawIsoBox(ctx, 56, 72, 48, 56, 460, pal.p3, '#98a3b3', '#49566b', '#0d1320');

        // 4 interlocking orthographic 3D Bauhaus architectural volumes across y=288..756
        drawIsoBox(ctx, 272, 316, 124, 152, 236, pal.c1, '#1a3661', '#122442', '#0d1320');
        drawIsoBox(ctx, 434, 386, 108, 124, 240, pal.p2, '#b88612', '#7a580a', '#0d1320');
        drawIsoBox(ctx, 186, 428, 114, 134, 224, pal.p1, '#a62c1e', '#6e1b12', '#0d1320');
        drawIsoBox(ctx, 326, 514, 130, 146, 210, pal.p3, '#a7aeb8', '#5e6878', '#0d1320');
        // Small precision vermilion roof lantern cube atop foreground slab
        drawIsoBox(ctx, 326, 472, 46, 52, 46, pal.p1, '#a62c1e', '#6e1b12', '#0d1320');

        // Crisp hairline framing datum below top_right safe zone
        ctx.fillStyle = pal.p2;
        ctx.fillRect(132, 266, 426, 2.5);

        finishPoster(ctx, pal, { regMark: [558, 726] });
      },
    },

    // ── 15. Constructivist Cross & Bracket Equilibrium ──────────────────────
    {
      id: 'bauhaus_15',
      name: 'Cross & Bracket',
      family: 'cross_bracket',
      layout: 'bottom_right',
      pal: makeLightPal('#f3eee3', '#b8291e', '#c93326', '#1d4d8f', '#e2a814'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Counterbalancing Bauhaus yellow horizontal slab in upper-left quadrant
        ctx.fillStyle = pal.p3;
        ctx.fillRect(28, 56, 236, 178);
        // Razor-sharp cobalt right triangle wedged above right arm of cross
        drawPoly(ctx, [[318, 48], [562, 48], [562, 250]], pal.p2);
        // Subtle architectural hatch rectangle tucked behind lower-left mast
        drawHatchPoly(ctx, [[28, 344], [108, 344], [108, 696], [28, 696]], -45, 9, '#141416', 0.25, 1.3);

        // Monumental off-center black structural cross-beam
        ctx.fillStyle = '#141416';
        ctx.fillRect(72, 28, 42, 700);       // towering vertical structural column (left of x=114)
        ctx.fillRect(24, 266, 552, 44);      // heavy horizontal cantilever beam

        // Architectural cantilevered C-bracket hanging cleanly at y=310..448
        ctx.fillStyle = pal.p1;
        ctx.fillRect(268, 310, 34, 138);
        ctx.fillRect(268, 414, 294, 34);
        ctx.fillStyle = '#141416';
        ctx.fillRect(528, 354, 34, 94);

        // Slender crimson tension bar piercing top-left to upper-center
        ctx.fillStyle = pal.p1;
        ctx.fillRect(114, 152, 344, 12);

        // Fine hairline datum sealing clean bottom_right zone
        ctx.strokeStyle = 'rgba(20,20,22,0.28)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(132, 474); ctx.lineTo(562, 474); ctx.stroke();

        finishPoster(ctx, pal, { regMark: [558, 728] });
      },
    },

    // ── 16. Moholy-Nagy Overlapping Translucent Planes ──────────────────────
    {
      id: 'bauhaus_16',
      name: 'Moholy Translucent',
      family: 'moholy_planes',
      layout: 'bottom',
      pal: makeLightPal('#f2f0ea', '#b82d20', '#d43c2c', '#1e60a8', '#e0a314'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Clip optical glass planes cleanly to upper stage (y: 0..470)
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 0, W, 472); ctx.clip();

        // Crisp multiply-blended overlapping translucent glass strips (authentic photogram color mixing!)
        ctx.globalCompositeOperation = 'multiply';

        // Diagonal cobalt glass pane
        ctx.globalAlpha = 0.82;
        drawPoly(ctx, [[56, 30], [218, 30], [454, 456], [292, 456]], pal.p2);

        // Counter-diagonal vermilion glass strip
        ctx.globalAlpha = 0.84;
        drawPoly(ctx, [[398, 22], [534, 22], [238, 464], [102, 464]], pal.p1);

        // Horizontal broad Bauhaus amber translucent sheet
        ctx.globalAlpha = 0.86;
        ctx.fillStyle = pal.p3;
        ctx.fillRect(42, 168, 516, 114);

        // Secondary vertical cool slate glass sliver
        ctx.globalAlpha = 0.65;
        ctx.fillStyle = '#4e5d70';
        ctx.fillRect(436, 48, 74, 396);

        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;

        // Sharp matte black structural drafting needles & perpendicular micro-stops
        ctx.fillStyle = '#151618';
        drawPoly(ctx, [[78, 386], [536, 72], [540, 78], [82, 392]], '#151618');
        ctx.fillRect(156, 48, 4, 386);
        ctx.fillRect(142, 108, 32, 6);
        ctx.fillRect(410, 328, 126, 4);
        ctx.fillRect(528, 306, 8, 48);
        ctx.restore();

        // Clean hairline gallery divider above bottom title zone
        ctx.fillStyle = '#151618';
        ctx.fillRect(42, 472, 516, 2);

        finishPoster(ctx, pal, { regMark: [554, 728] });
      },
    },

    // ── 17. Weimar Workshop Exhibition Diagonal Bars ────────────────────────
    {
      id: 'bauhaus_17',
      name: 'Weimar Diagonal Bars',
      family: 'weimar_bars',
      layout: 'top',
      pal: makeDarkPal('#17191d', '#eb5244', '#d93e2e', '#eab318', '#f0eadc', { p4: '#2962b0' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Crisp crimson architectural header rule separating clean top title zone
        ctx.fillStyle = pal.p1;
        ctx.fillRect(42, 266, 516, 5);

        // Clipped architectural poster bay (x: 42..558, y: 286..726)
        ctx.save();
        ctx.beginPath(); ctx.rect(42, 286, 516, 440); ctx.clip();
        ctx.fillStyle = '#1f2228';
        ctx.fillRect(42, 286, 516, 440);

        // Thick parallel tilted Weimar bars cut cleanly at framing margins
        ctx.translate(300, 506);
        ctx.rotate((-38 * Math.PI) / 180);
        const bars = [
          { y: -230, h: 46, x: -420, w: 840, col: pal.p3 },
          { y: -162, h: 58, x: -420, w: 660, col: pal.p1 },
          { y: -82,  h: 36, x: -240, w: 660, col: pal.p2 },
          { y: -24,  h: 64, x: -420, w: 840, col: pal.p4 },
          { y: 62,   h: 42, x: -420, w: 580, col: pal.p3 },
          { y: 126,  h: 56, x: -220, w: 640, col: pal.p1 },
          { y: 204,  h: 44, x: -420, w: 840, col: pal.p2 },
        ];
        for (const b of bars) {
          ctx.fillStyle = b.col;
          ctx.fillRect(b.x, b.y, b.w, b.h);
        }
        ctx.restore();

        // Crisp double outer architectural frame around the diagonal bay
        ctx.strokeStyle = pal.p3;
        ctx.lineWidth = 2;
        ctx.strokeRect(42, 286, 516, 440);

        finishPoster(ctx, pal, { regMark: [554, 48] });
      },
    },

    // ── 18. Swiss Modular Checker-Scale Progression ─────────────────────────
    {
      id: 'bauhaus_18',
      name: 'Fibonacci Checker',
      family: 'fibonacci_checker',
      layout: 'bottom',
      pal: makeLightPal('#f2ece0', '#184582', '#1e4d8c', '#cc3426', '#de9f16', { p4: '#1b6951' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Fibonacci-proportioned column widths summing to 516px: [12, 12, 24, 36, 60, 96, 156, 120]
        const colW = [156, 96, 60, 36, 24, 18, 14, 12, 100]; // wait let's sum exact to 516:
        // 156+96=252, +60=312, +36=348, +24=372, +16=388, +12=400 -> reverse Fibonacci cascade!
        // Let's use clean true Fibonacci units * 12: [13, 8, 5, 3, 2, 1, 1] -> sum = 33; scale * 15.636 = 516
        const fibX = [204, 126, 78, 48, 30, 15, 15]; // sum = 516 exact!
        const fibY = [172, 106, 66, 40, 24, 14, 14]; // sum = 436 exact!
        const palette = [pal.p1, pal.p2, pal.p3, '#151618', pal.p4];

        let cy = 34;
        for (let r = 0; r < fibY.length; r++) {
          let cx = 42;
          for (let c = 0; c < fibX.length; c++) {
            const isFilled = (r + c) % 2 === 0;
            if (isFilled) {
              ctx.fillStyle = palette[(r * 2 + c) % palette.length];
              ctx.fillRect(cx, cy, fibX[c], fibY[r]);
            } else {
              ctx.fillStyle = (r + c) % 4 === 1 ? '#e7dfd0' : pal.bg;
              ctx.fillRect(cx, cy, fibX[c], fibY[r]);
            }
            ctx.strokeStyle = 'rgba(21,22,24,0.38)';
            ctx.lineWidth = 1;
            ctx.strokeRect(cx + 0.5, cy + 0.5, fibX[c], fibY[r]);
            cx += fibX[c];
          }
          cy += fibY[r];
        }

        // Crisp black architectural border around Fibonacci matrix
        ctx.strokeStyle = '#151618';
        ctx.lineWidth = 2.4;
        ctx.strokeRect(42, 34, 516, 436);

        // Micro scale proportion ticks directly under the Fibonacci columns
        let tx = 42;
        ctx.fillStyle = '#151618';
        for (let c = 0; c < fibX.length; c++) {
          ctx.fillRect(tx, 474, 2, 8);
          tx += fibX[c];
        }
        ctx.fillRect(556, 474, 2, 8);

        finishPoster(ctx, pal);
      },
    },

    // ── 19. Double-Cantilever T-Beam Architecture ───────────────────────────
    {
      id: 'bauhaus_19',
      name: 'Cantilever T-Beam',
      family: 'cantilever_tbeam',
      layout: 'bottom_right',
      pal: makeLightPal('#eeece5', '#b82a1e', '#cc3226', '#1c4c8c', '#cc5926'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal, { subtleGrid: true, gridStep: 56 });

        // Massive left cantilevered concrete & steel vertical mast (x: 42..106)
        ctx.fillStyle = '#151618';
        ctx.fillRect(42, 54, 62, 668);
        // Subtle flange web highlight inside steel column
        ctx.fillStyle = '#2d3036';
        ctx.fillRect(54, 54, 12, 668);

        // Upper heavy horizontal T-girder cantilevering full width
        ctx.fillStyle = '#151618';
        ctx.fillRect(24, 140, 552, 46);
        // Gusset plate triangular corner brace under girder
        drawPoly(ctx, [[104, 186], [192, 186], [104, 274]], '#151618');

        // Counterweight upper block resting atop left cantilever
        ctx.fillStyle = pal.p3;
        ctx.fillRect(24, 54, 206, 78);

        // Precision steel tension rods suspending balanced geometric blocks
        ctx.strokeStyle = '#151618';
        ctx.lineWidth = 2.2;
        for (const [rx, ry2] of [[254, 274], [386, 274], [442, 326], [534, 326]]) {
          ctx.beginPath(); ctx.moveTo(rx, 186); ctx.lineTo(rx, ry2); ctx.stroke();
        }

        // Suspended Bauhaus crimson architectural slab
        ctx.fillStyle = pal.p1;
        ctx.fillRect(216, 274, 204, 114);
        ctx.strokeStyle = '#151618';
        ctx.lineWidth = 2;
        ctx.strokeRect(216, 274, 204, 114);

        // Suspended cobalt vertical counter-block
        ctx.fillStyle = pal.p2;
        ctx.fillRect(436, 326, 120, 134);
        ctx.strokeRect(436, 326, 120, 134);

        // Slender secondary horizontal stabilizer bar
        ctx.fillStyle = '#151618';
        ctx.fillRect(104, 424, 332, 10);

        // Clean datum tick for bottom_right title field
        ctx.fillStyle = pal.p1;
        ctx.fillRect(104, 686, 14, 36);

        finishPoster(ctx, pal, { regMark: [558, 726] });
      },
    },

    // ── 20. Bauhaus Typography Bracket & Rule Composition ───────────────────
    {
      id: 'bauhaus_20',
      name: 'Typographic Brackets',
      family: 'typo_brackets',
      layout: 'center',
      pal: makeDarkPal('#141517', '#eba91a', '#db4030', '#eba91a', '#f3eee2'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Giant sculptural Bauhaus `[` left bracket (strictly x: 24..70)
        ctx.fillStyle = pal.p3;
        ctx.fillRect(24, 152, 22, 452);
        ctx.fillRect(24, 152, 54, 22);
        ctx.fillRect(24, 582, 54, 22);

        // Giant sculptural Bauhaus `]` right bracket (strictly x: 530..576)
        ctx.fillStyle = pal.p3;
        ctx.fillRect(554, 152, 22, 452);
        ctx.fillRect(522, 152, 54, 22);
        ctx.fillRect(522, 582, 54, 22);

        // Heavy architectural `=` twin-bar rule crowning the upper field (y: 44..228)
        ctx.fillStyle = pal.p1;
        ctx.fillRect(92, 48, 416, 56);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(92, 128, 324, 36);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(432, 128, 76, 36);
        // Hairline drafting rule above center title
        ctx.fillStyle = 'rgba(243,238,226,0.35)';
        ctx.fillRect(92, 234, 416, 2);

        // Monumental Bauhaus geometric `L` corner beam anchoring the lower field (y: 528..714)
        ctx.fillStyle = pal.p2;
        ctx.fillRect(92, 542, 74, 168);
        ctx.fillRect(92, 646, 416, 64);
        // Counter-accent crimson bar resting inside the L-cradle
        ctx.fillStyle = pal.p1;
        ctx.fillRect(190, 542, 318, 42);
        ctx.fillStyle = '#2c2f36';
        ctx.fillRect(190, 600, 212, 30);
        // Hairline drafting rule below center title
        ctx.fillStyle = 'rgba(243,238,226,0.35)';
        ctx.fillRect(92, 520, 416, 2);

        finishPoster(ctx, pal);
      },
    },

    // ── 21. Interlocking Chevron Arrow Columns ──────────────────────────────
    {
      id: 'bauhaus_21',
      name: 'Chevron Columns',
      family: 'chevron_columns',
      layout: 'top_right',
      pal: makeLightPal('#f3eee2', '#b8291e', '#cc3326', '#1c4c8e', '#dfa116'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        function drawChevronCol(x, yStart, yEnd, w, stepH, up, colors) {
          const half = w / 2;
          const ptDepth = w * 0.42;
          let idx = 0;
          ctx.save();
          ctx.beginPath(); ctx.rect(x, yStart, w, yEnd - yStart); ctx.clip();
          for (let y = yStart - ptDepth; y < yEnd + ptDepth; y += stepH) {
            const col = colors[idx % colors.length];
            const thick = stepH * 0.62;
            if (up) {
              drawPoly(ctx, [
                [x, y + ptDepth],
                [x + half, y],
                [x + w, y + ptDepth],
                [x + w, y + ptDepth + thick],
                [x + half, y + thick],
                [x, y + ptDepth + thick],
              ], col);
            } else {
              drawPoly(ctx, [
                [x, y],
                [x + half, y + ptDepth],
                [x + w, y],
                [x + w, y + thick],
                [x + half, y + ptDepth + thick],
                [x, y + thick],
              ], col);
            }
            idx++;
          }
          ctx.restore();
          ctx.strokeStyle = '#151618';
          ctx.lineWidth = 2;
          ctx.strokeRect(x, yStart, w, yEnd - yStart);
        }

        // Tall ascending left chevron totem (strictly left of x=114, full height)
        drawChevronCol(24, 30, 726, 86, 54, true, ['#151618', pal.p1, pal.p3]);

        // Interlocking alternating-direction triple columns across lower stage (y: 274..726)
        drawChevronCol(126, 274, 726, 144, 62, false, [pal.p2, '#151618', pal.p3]);
        drawChevronCol(270, 274, 726, 144, 62, true,  [pal.p1, pal.p3, '#151618']);
        drawChevronCol(414, 274, 726, 144, 62, false, ['#151618', pal.p2, pal.p1]);

        // Crisp hairline L-bracket framing the clean top_right title space
        ctx.fillStyle = '#151618';
        ctx.fillRect(126, 258, 432, 3);

        finishPoster(ctx, pal, { regMark: [560, 48] });
      },
    },

    // ── 22. Concrete-Art Rotated Square Pinwheel ────────────────────────────
    {
      id: 'bauhaus_22',
      name: 'Concrete Pinwheel',
      family: 'concrete_pinwheel',
      layout: 'bottom',
      pal: makeDarkPal('#131416', '#f2be22', '#db4130', '#2a67bd', '#f2be22', { cream: '#f3eee2' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Luminous architectural upper square gallery stage clipped cleanly above y=468
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 0, W, 468); ctx.clip();

        // Architectural opposing corner wedges in warm stone & cream framing the diagonal pinwheel
        drawPoly(ctx, [[0, 0], [218, 0], [0, 218]], pal.cream);
        drawPoly(ctx, [[W, 0], [W - 218, 0], [W, 218]], '#262930');
        drawPoly(ctx, [[0, 468], [218, 468], [0, 250]], '#262930');
        drawPoly(ctx, [[W, 468], [W - 218, 468], [W, 250]], pal.cream);

        // Crisp architectural construction axes
        ctx.strokeStyle = 'rgba(243,238,226,0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(300, 0); ctx.lineTo(300, 468);
        ctx.moveTo(0, 234); ctx.lineTo(W, 234);
        ctx.stroke();

        // Monumental Max Bill / Concrete-Art 4-blade rotated pinwheel
        ctx.translate(300, 234);
        ctx.rotate((45 * Math.PI) / 180);

        const blades = [
          { x: -168, y: -168, w: 220, h: 116, col: pal.p1,    trim: pal.cream },
          { x: 52,   y: -168, w: 116, h: 220, col: pal.cream, trim: '#131416' },
          { x: -52,  y: 52,   w: 220, h: 116, col: pal.p3,    trim: '#131416' },
          { x: -168, y: -52,  w: 116, h: 220, col: pal.p2,    trim: pal.cream },
        ];
        for (const b of blades) {
          ctx.fillStyle = b.col;
          ctx.fillRect(b.x, b.y, b.w, b.h);
          ctx.fillStyle = U.rgba(b.trim, 0.3);
          if (b.w > b.h) ctx.fillRect(b.x, b.y + b.h - 16, b.w, 16);
          else ctx.fillRect(b.x + b.w - 16, b.y, 16, b.h);
        }

        // Crisp crisp negative-space central dark diamond with bright white double-rule outline
        ctx.fillStyle = '#131416';
        ctx.fillRect(-52, -52, 104, 104);
        ctx.strokeStyle = pal.cream;
        ctx.lineWidth = 3;
        ctx.strokeRect(-52, -52, 104, 104);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(-16, -16, 32, 32);
        ctx.restore();

        // Clean horizontal exhibition datum line above dark obsidian bottom title zone
        ctx.fillStyle = pal.cream;
        ctx.fillRect(0, 468, W, 3);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(42, 468, 120, 7);

        finishPoster(ctx, pal, { regMark: [554, 728] });
      },
    },

    // ── 23. Parallel Accordion Folded Fan Planes ────────────────────────────
    {
      id: 'bauhaus_23',
      name: 'Accordion Fan Relief',
      family: 'accordion_fan',
      layout: 'top',
      pal: makeLightPal('#f4f0e7', '#b82e20', '#cc3728', '#1e4d8c', '#d2cab9'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Crisp hairline datum rule below clean top title zone
        ctx.fillStyle = '#18191b';
        ctx.fillRect(42, 266, 516, 2.5);

        // Parallel accordion folded architectural relief planes spanning y=296..756
        const folds = 8;
        const margin = 36;
        const fw = (W - margin * 2) / folds; // 66px per facet
        const yTopHigh = 294;
        const yTopLow = 342;
        const yBotHigh = 694;
        const yBotLow = 742;

        const litCols = ['#eae3d4', pal.p1, '#e8e0cf', pal.p2, '#eae3d4', '#dfa316', '#e8e0cf', pal.p1];
        const shdCols = ['#b8afa0', '#8f2218', '#aea596', '#133361', '#b8afa0', '#a3740a', '#aea596', '#8f2218'];

        for (let i = 0; i < folds; i++) {
          const x0 = margin + i * fw;
          const x1 = x0 + fw;
          const isEven = i % 2 === 0;
          const yt0 = isEven ? yTopLow : yTopHigh;
          const yt1 = isEven ? yTopHigh : yTopLow;
          const yb0 = isEven ? yBotLow : yBotHigh;
          const yb1 = isEven ? yBotHigh : yBotLow;

          drawPoly(ctx, [
            [x0, yt0], [x1, yt1], [x1, yb1], [x0, yb0],
          ], isEven ? litCols[i] : shdCols[i], '#18191b', 1.4);

          // Crisp horizontal shadow fold crease halfway down each pleated sheet
          const ym0 = (yt0 + yb0) * 0.52;
          const ym1 = (yt1 + yb1) * 0.52;
          ctx.strokeStyle = isEven ? 'rgba(24,25,27,0.22)' : 'rgba(255,255,255,0.16)';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(x0, ym0); ctx.lineTo(x1, ym1); ctx.stroke();

          // Architectural drop shadow cast under lower sawtooth edge
          drawPoly(ctx, [
            [x0, yb0], [x1, yb1], [x1, H], [x0, H],
          ], isEven ? '#18191b' : '#2a2c31');
        }

        // Crisp vertical ridge highlights on sunlit fold peaks
        ctx.strokeStyle = 'rgba(255,255,255,0.55)';
        ctx.lineWidth = 1.5;
        for (let i = 1; i < folds; i += 2) {
          const rx = margin + i * fw;
          ctx.beginPath(); ctx.moveTo(rx, yTopHigh); ctx.lineTo(rx, yBotHigh); ctx.stroke();
        }

        finishPoster(ctx, pal, { regMark: [554, 48] });
      },
    },

    // ── 24. Constructivist Radio Tower / Truss Mast ─────────────────────────
    {
      id: 'bauhaus_24',
      name: 'Constructivist Mast',
      family: 'radio_mast',
      layout: 'bottom_right',
      pal: makeDarkPal('#121720', '#eb4b3b', '#e04132', '#f2bd24', '#f2ede2'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Constructivist diagonal cream spotlight broadcast cone radiating from mast apex across upper-right!
        drawPoly(ctx, [[108, 72], [600, 0], [600, 396], [108, 290]], '#ece7dc');
        drawPoly(ctx, [[108, 126], [600, 74], [600, 174], [108, 192]], pal.p2);

        // Bold crimson & charcoal horizontal Constructivist radio signal beams slicing across the bright cone
        ctx.fillStyle = pal.p1;
        ctx.fillRect(108, 78, 460, 42);
        ctx.fillStyle = '#121720';
        ctx.fillRect(228, 184, 340, 34);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(108, 240, 376, 28);
        ctx.fillStyle = '#1f2b3f';
        ctx.fillRect(280, 294, 288, 56);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(108, 376, 460, 48);
        ctx.fillStyle = '#121720';
        ctx.fillRect(384, 376, 184, 48);

        // Stark white architectural concrete foundation plinth on lower-left (strictly x: 0..112)
        ctx.fillStyle = pal.p3;
        ctx.fillRect(0, 562, 114, 194);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(0, 562, 114, 20);

        // Tapered Constructivist lattice steel radio mast rising along left side (x: 16..114)
        const xL0 = 18, xR0 = 112, yBot = 744;
        const xL1 = 94, xR1 = 114, yTop = 68;
        const bays = 11;

        // Mast structural legs & X-truss cross-bracing
        ctx.strokeStyle = '#121720';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(xL0, yBot); ctx.lineTo(xL1, yTop);
        ctx.moveTo(xR0, yBot); ctx.lineTo(xR1, yTop);
        ctx.stroke();

        for (let i = 0; i < bays; i++) {
          const t0 = i / bays;
          const t1 = (i + 1) / bays;
          const ly0 = yBot + (yTop - yBot) * t0;
          const ly1 = yBot + (yTop - yBot) * t1;
          const lx0 = xL0 + (xL1 - xL0) * t0;
          const rx0 = xR0 + (xR1 - xR0) * t0;
          const lx1 = xL0 + (xL1 - xL0) * t1;
          const rx1 = xR0 + (xR1 - xR0) * t1;
          const overLight = ly0 > 562;
          ctx.strokeStyle = overLight ? '#121720' : pal.p3;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(lx0, ly0); ctx.lineTo(rx0, ly0);
          ctx.moveTo(lx0, ly0); ctx.lineTo(rx1, ly1);
          ctx.moveTo(rx0, ly0); ctx.lineTo(lx1, ly1);
          ctx.stroke();
        }
        // Bright steel rails above pedestal
        ctx.strokeStyle = pal.p3;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(xL0 + (xL1 - xL0) * 0.27, 562); ctx.lineTo(xL1, yTop);
        ctx.moveTo(xR0 + (xR1 - xR0) * 0.27, 562); ctx.lineTo(xR1, yTop);
        ctx.stroke();

        // Spire lightning needle
        ctx.fillStyle = pal.p1;
        ctx.fillRect(102, 18, 6, 54);

        // Clean bottom-right architectural datum line
        ctx.fillStyle = pal.p3;
        ctx.fillRect(132, 472, 426, 2.5);

        finishPoster(ctx, pal);
      },
    },

    // ── 25. Split-Arch Twin Portal ──────────────────────────────────────────
    {
      id: 'bauhaus_25',
      name: 'Split-Arch Portal',
      family: 'split_arch_portal',
      layout: 'bottom',
      pal: makeLightPal('#f0eade', '#19427a', '#1c4a8a', '#cc5724', '#dfd6c5'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        const seamX = 328;
        const yTop = 36, yBot = 464;

        // Left opposing architectural quarter-arch vault sweeping from seamX toward left margin
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(seamX, yTop);
        ctx.lineTo(36, yTop);
        ctx.lineTo(36, yBot);
        ctx.lineTo(seamX, yBot);
        ctx.closePath();
        ctx.clip();

        ctx.fillStyle = pal.p3;
        ctx.fillRect(36, yTop, seamX - 36, yBot - yTop);
        // Outer cobalt quarter-arch
        ctx.beginPath();
        ctx.moveTo(seamX, yBot);
        ctx.arc(seamX, yBot, 292, Math.PI, Math.PI * 1.5, false);
        ctx.closePath();
        ctx.fillStyle = pal.p1;
        ctx.fill();
        // Stepped cream inner archivolt band
        ctx.beginPath();
        ctx.moveTo(seamX, yBot);
        ctx.arc(seamX, yBot, 198, Math.PI, Math.PI * 1.5, false);
        ctx.closePath();
        ctx.fillStyle = pal.bg;
        ctx.fill();
        // Deep charcoal inner portal void
        ctx.beginPath();
        ctx.moveTo(seamX, yBot);
        ctx.arc(seamX, yBot, 134, Math.PI, Math.PI * 1.5, false);
        ctx.closePath();
        ctx.fillStyle = '#16171a';
        ctx.fill();
        ctx.restore();

        // Right opposing architectural quarter-arch vault inverted at upper right (seamX..564)
        ctx.save();
        ctx.beginPath();
        ctx.rect(seamX, yTop, 564 - seamX, yBot - yTop);
        ctx.clip();

        ctx.fillStyle = '#e6dfd0';
        ctx.fillRect(seamX, yTop, 564 - seamX, yBot - yTop);
        ctx.beginPath();
        ctx.moveTo(seamX, yTop);
        ctx.arc(seamX, yTop, 236, 0, Math.PI * 0.5, false);
        ctx.closePath();
        ctx.fillStyle = pal.p2;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(seamX, yTop);
        ctx.arc(seamX, yTop, 152, 0, Math.PI * 0.5, false);
        ctx.closePath();
        ctx.fillStyle = pal.bg;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(seamX, yTop);
        ctx.arc(seamX, yTop, 92, 0, Math.PI * 0.5, false);
        ctx.closePath();
        ctx.fillStyle = '#e2a614';
        ctx.fill();
        // Lower right stepped plinth blocks balancing the inverted arch
        ctx.fillStyle = '#16171a';
        ctx.fillRect(seamX, 344, 156, 120);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(seamX + 156, 396, 80, 68);
        ctx.restore();

        // Razor-sharp offset vertical shadow seam & outer architectural box rule
        ctx.fillStyle = '#16171a';
        ctx.fillRect(seamX - 4, yTop, 8, yBot - yTop);
        ctx.strokeStyle = '#16171a';
        ctx.lineWidth = 2.4;
        ctx.strokeRect(36, yTop, 528, yBot - yTop);

        finishPoster(ctx, pal, { regMark: [554, 728] });
      },
    },

    // ── 26. Geometric Hourglass / Bowtie Tension ────────────────────────────
    {
      id: 'bauhaus_26',
      name: 'Hourglass Tension',
      family: 'bowtie_tension',
      layout: 'center',
      pal: makeLightPal('#f3eee3', '#b8281c', '#cc3124', '#1d4b8c', '#dfa114'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Upper descending faceted architectural wedge (y: 0..248)
        drawPoly(ctx, [[0, 0], [300, 0], [300, 246]], '#141416');
        drawPoly(ctx, [[300, 0], [600, 0], [300, 246]], pal.p2);
        // Stepped cream precision geometric cut inside upper wedge
        drawPoly(ctx, [[128, 0], [300, 140], [472, 0], [434, 0], [300, 110], [166, 0]], pal.bg);

        // Lower ascending opposing architectural wedge (y: 510..756)
        drawPoly(ctx, [[0, 756], [300, 756], [300, 510]], pal.p1);
        drawPoly(ctx, [[300, 756], [600, 756], [300, 510]], pal.p3);
        drawPoly(ctx, [[128, 756], [300, 616], [472, 756], [434, 756], [300, 646], [166, 756]], pal.bg);

        // Crisp opposing horizontal structural tension bars framing the center title chamber
        ctx.fillStyle = '#141416';
        ctx.fillRect(42, 244, 516, 8);
        ctx.fillRect(42, 504, 516, 8);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(244, 240, 112, 16);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(244, 500, 112, 16);

        // Left & right crisp hairline vertical calibration rails outside safe zone
        drawRulerTicks(ctx, 32, 252, 32, 504, 14, 5, '#141416', 0.5, 1);
        drawRulerTicks(ctx, 568, 252, 568, 504, 14, 5, '#141416', 0.5, -1);

        finishPoster(ctx, pal);
      },
    },

    // ── 27. Stepped Pyramid Ziggurat Silhouette ─────────────────────────────
    {
      id: 'bauhaus_27',
      name: 'Stepped Ziggurat',
      family: 'stepped_ziggurat',
      layout: 'top',
      pal: makeDarkPal('#161514', '#f0b929', '#e5aa1a', '#d94030', '#2b67bf', { p4: '#f0e9db' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Clean hairline rule below top title zone
        ctx.fillStyle = 'rgba(240,233,219,0.28)';
        ctx.fillRect(42, 266, 516, 1.5);

        // Symmetric 7-tier stepped Bauhaus architectural ziggurat (y: 282..756)
        const tiers = [
          { y: 282, h: 46, w: 96,  col: pal.p2 },
          { y: 328, h: 54, w: 184, col: pal.p4 },
          { y: 382, h: 62, w: 272, col: pal.p1 },
          { y: 444, h: 68, w: 360, col: pal.p3 },
          { y: 512, h: 74, w: 448, col: '#2d2b28' },
          { y: 586, h: 80, w: 528, col: pal.p2 },
          { y: 666, h: 90, w: 600, col: pal.p4 },
        ];

        // Faint symmetrical plumb-lines behind ziggurat
        ctx.strokeStyle = 'rgba(240,233,219,0.1)';
        ctx.lineWidth = 1;
        for (const t of tiers) {
          const lx = 300 - t.w / 2, rx = 300 + t.w / 2;
          ctx.beginPath();
          ctx.moveTo(lx, 268); ctx.lineTo(lx, t.y);
          ctx.moveTo(rx, 268); ctx.lineTo(rx, t.y);
          ctx.stroke();
        }

        for (let i = 0; i < tiers.length; i++) {
          const t = tiers[i];
          const x = 300 - t.w / 2;
          ctx.fillStyle = t.col;
          ctx.fillRect(x, t.y, t.w, t.h);
          // Subtle right-half shadow plane for crisp architectural relief
          ctx.fillStyle = 'rgba(14,13,12,0.18)';
          ctx.fillRect(300, t.y, t.w / 2, t.h);
          // Crisp dark tier ledge shadow
          ctx.fillStyle = '#121110';
          ctx.fillRect(x, t.y, t.w, 3);
        }

        // Central axial stepped ceremonial stairway cutting cleanly up the ziggurat
        ctx.fillStyle = '#161514';
        ctx.fillRect(280, 328, 40, 428);
        ctx.fillStyle = pal.p1;
        for (let sy = 342; sy < 744; sy += 24) {
          ctx.fillRect(284, sy, 32, 6);
        }

        finishPoster(ctx, pal, { regMark: [554, 48] });
      },
    },

    // ── 28. Swiss Diagonal Typography Grid Matrix ───────────────────────────
    {
      id: 'bauhaus_28',
      name: 'Swiss 45° Matrix',
      family: 'diamond_matrix',
      layout: 'bottom',
      pal: makeLightPal('#f4f1ea', '#175a45', '#1b6850', '#cc3526', '#1e4d8c', { p4: '#dfa418' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        const bx = 36, by = 34, bw = 528, bh = 434;
        ctx.save();
        ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();

        ctx.fillStyle = '#ece8de';
        ctx.fillRect(bx, by, bw, bh);

        // 45°-rotated Swiss precision hairline diamond grid matrix
        const cell = 54;
        ctx.translate(300, 250);
        ctx.rotate((45 * Math.PI) / 180);

        const filledCells = new Map([
          ['-3,-2', '#161719'], ['-2,-2', pal.p1], ['-1,-3', pal.p2],
          ['-2,-1', pal.p4],    ['-1,-1', '#161719'], ['0,-2', pal.p3],
          ['1,-2', pal.p1],     ['2,-1', pal.p2],     ['0,-1', pal.p2],
          ['-3,0', pal.p3],     ['-1,0', pal.p1],     ['0,0', pal.p4],
          ['1,0', '#161719'],   ['2,0', pal.p3],      ['-2,1', pal.p2],
          ['0,1', '#161719'],   ['1,1', pal.p4],      ['3,-1', pal.p1],
          ['-1,2', pal.p3],     ['1,2', pal.p2],      ['2,1', pal.p1],
          ['-2,2', '#161719'],  ['0,2', pal.p1],      ['-3,1', pal.p4],
        ]);

        for (let gx = -6; gx <= 6; gx++) {
          for (let gy = -6; gy <= 6; gy++) {
            const key = `${gx},${gy}`;
            const px = gx * cell;
            const py = gy * cell;
            if (filledCells.has(key)) {
              ctx.fillStyle = filledCells.get(key);
              ctx.fillRect(px, py, cell, cell);
            }
            ctx.strokeStyle = 'rgba(22,23,25,0.28)';
            ctx.lineWidth = 1.1;
            ctx.strokeRect(px, py, cell, cell);
          }
        }
        ctx.restore();

        // Crisp black architectural framing rule around the 45° exhibition bay
        ctx.strokeStyle = '#161719';
        ctx.lineWidth = 2.6;
        ctx.strokeRect(bx, by, bw, bh);

        finishPoster(ctx, pal, { regMark: [554, 728] });
      },
    },

    // ── 29. Bauhaus Color-Wheel Quarter-Cut Fan ─────────────────────────────
    {
      id: 'bauhaus_29',
      name: 'Compass Quarter-Fan',
      family: 'quarter_fan',
      layout: 'bottom_right',
      pal: makeDarkPal('#101928', '#f0b929', '#de4232', '#edb420', '#278a6a', { p4: '#2c6ac2' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Strictly top-left corner-anchored Bauhaus architectural protractor quarter-fan
        // Origin at (0,0), outer radius 452 -> at x=132, y=sqrt(452^2-132^2)=432 < 492! Zero safe-zone touch!
        const rings = [
          { rOut: 452, rIn: 360, cols: [pal.p1, '#1b2c47', pal.p2, pal.p4, pal.p3, '#f2ede2'] },
          { rOut: 344, rIn: 252, cols: ['#f2ede2', pal.p3, pal.p1, '#1b2c47', pal.p2, pal.p4] },
          { rOut: 236, rIn: 146, cols: [pal.p4, pal.p2, '#1b2c47', pal.p1, '#f2ede2', pal.p3] },
          { rOut: 130, rIn: 56,  cols: [pal.p2, pal.p1, pal.p3, pal.p4, '#1b2c47', pal.p1] },
        ];

        const sectors = 6;
        const stepAng = (Math.PI / 2) / sectors;

        for (const ring of rings) {
          for (let s = 0; s < sectors; s++) {
            const a0 = s * stepAng;
            const a1 = (s + 1) * stepAng;
            ctx.beginPath();
            ctx.arc(0, 0, ring.rOut, a0, a1, false);
            ctx.arc(0, 0, ring.rIn, a1, a0, true);
            ctx.closePath();
            ctx.fillStyle = ring.cols[s];
            ctx.fill();
            ctx.strokeStyle = '#101928';
            ctx.lineWidth = 2.5;
            ctx.stroke();
          }
        }

        // Radial hairline protractor degree rays & outer compass arc ticks
        ctx.strokeStyle = 'rgba(242,237,226,0.34)';
        ctx.lineWidth = 1;
        for (let deg = 0; deg <= 90; deg += 5) {
          const a = (deg * Math.PI) / 180;
          const isMaj = deg % 15 === 0;
          const r0 = isMaj ? 44 : 454;
          const r1 = isMaj ? 474 : 464;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
          ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
          ctx.stroke();
        }

        // Crisp architectural left & top axis index scales + luminous ivory drafting column along far left
        ctx.fillStyle = '#f2ede2';
        ctx.fillRect(0, 478, 86, 278);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(0, 478, 86, 36);
        drawRulerTicks(ctx, 86, 478, 86, 738, 16, 8, '#101928', 0.72, -1);
        drawRulerTicks(ctx, 476, 22, 578, 22, 16, 6, '#f2ede2', 0.45, 1);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(0, 0, 56, 56);

        finishPoster(ctx, pal);
      },
    },

    // ── 30. Intersecting L-Angle Maze Frame ─────────────────────────────────
    {
      id: 'bauhaus_30',
      name: 'L-Angle Corridor',
      family: 'l_angle_corridor',
      layout: 'center',
      pal: makeLightPal('#efeadf', '#b8291e', '#c93326', '#1d4d8f', '#d99b18'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Nested alternating architectural L-brackets creating an asymmetric gallery corridor
        // Outer L from top-left
        ctx.fillStyle = '#161719';
        ctx.fillRect(0, 0, 540, 52);
        ctx.fillRect(0, 0, 52, 610);

        // Outer L from bottom-right
        ctx.fillStyle = pal.p1;
        ctx.fillRect(60, 704, 540, 52);
        ctx.fillRect(548, 146, 52, 610);

        // Second nested L from top-left (cobalt)
        ctx.fillStyle = pal.p2;
        ctx.fillRect(72, 72, 424, 42);
        ctx.fillRect(72, 72, 42, 152);
        ctx.fillRect(0, 628, 42, 128);

        // Second nested L from bottom-right (ochre)
        ctx.fillStyle = pal.p3;
        ctx.fillRect(104, 642, 424, 42);
        ctx.fillRect(486, 532, 42, 152);
        ctx.fillRect(558, 0, 42, 128);

        // Third nested L framing top & bottom of center title zone cleanly
        ctx.fillStyle = '#161719';
        ctx.fillRect(136, 136, 360, 32);
        ctx.fillRect(136, 136, 32, 92);

        ctx.fillStyle = pal.p2;
        ctx.fillRect(104, 588, 360, 32);
        ctx.fillRect(432, 528, 32, 92);

        // Innermost crisp architectural crimson/ochre stepped bracket bars
        ctx.fillStyle = pal.p1;
        ctx.fillRect(192, 192, 304, 24);
        ctx.fillStyle = '#161719';
        ctx.fillRect(104, 540, 304, 24);

        // Crisp hairline gallery inner chamber frame (x: 74..526, y: 256..500)
        ctx.strokeStyle = 'rgba(22,23,25,0.32)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(74, 256, 452, 244);

        finishPoster(ctx, pal);
      },
    },

    // ── 31. Horizontal Louver Shutter Progression ───────────────────────────
    {
      id: 'bauhaus_31',
      name: 'Louver Progression',
      family: 'louver_shutter',
      layout: 'bottom',
      pal: makeDarkPal('#151618', '#f2bd24', '#dd4130', '#f2bd24', '#2d6bc4', { p4: '#f3eee2' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        const splitX = 368;
        // High-contrast inverted right louver bay: blazing Bauhaus yellow architectural panel sliced by dark shutter slits!
        ctx.fillStyle = pal.p2;
        ctx.fillRect(splitX + 8, 28, 566 - (splitX + 8), 440);

        // Systematically thickening architectural louver bars across y=30..468
        let curY = 30;
        const heights = [3, 4, 5, 7, 9, 12, 15, 19, 24, 29, 35, 42];
        const gap = 14;

        heights.forEach((bh, idx) => {
          if (curY + bh > 468) return;
          // Left bank: stark luminous gallery-ivory & cobalt bars thickening against matte charcoal
          ctx.fillStyle = idx % 4 === 3 ? pal.p3 : pal.p4;
          ctx.fillRect(34, curY, splitX - 42, bh);

          // Right bank: thickening black & crimson louver shadows cutting across vivid yellow bay
          ctx.fillStyle = idx % 3 === 1 ? pal.p1 : '#151618';
          ctx.fillRect(splitX + 8, Math.min(468 - bh, curY + 6), 566 - (splitX + 8), Math.max(3, bh * 0.72));

          curY += bh + gap;
        });

        // Crisp vertical architectural mullion divider between louver banks
        ctx.fillStyle = '#0a0b0d';
        ctx.fillRect(splitX - 6, 26, 14, 444);
        ctx.fillStyle = pal.p4;
        ctx.fillRect(splitX - 1, 26, 2.5, 444);

        // Clean base rule sealing dark bottom title field
        ctx.fillStyle = pal.p4;
        ctx.fillRect(34, 472, 532, 3);

        finishPoster(ctx, pal, { regMark: [556, 728] });
      },
    },

    // ── 32. De Stijl Diagonal Counter-Composition (Theo van Doesburg) ───────
    {
      id: 'bauhaus_32',
      name: 'Van Doesburg Tilt',
      family: 'doesburg_counter',
      layout: 'center',
      pal: makeLightPal('#f3f1ea', '#c22a1e', '#d13224', '#1d4d8f', '#e5ac14'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Full-bleed Theo van Doesburg 45° tilted Neo-Plastic counter-composition
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.rotate((-45 * Math.PI) / 180);

        // Faceted diagonal primary color fields
        ctx.fillStyle = pal.p1;
        ctx.fillRect(-540, -540, 420, 340);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(140, -540, 400, 460);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(-540, 120, 380, 420);
        ctx.fillStyle = '#dad7ce';
        ctx.fillRect(-120, -200, 260, 320);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(140, 120, 400, 420);
        ctx.fillStyle = '#18191b';
        ctx.fillRect(-120, 340, 260, 200);

        // Heavy 14px black diagonal De Stijl structural bars
        const bw = 14;
        ctx.fillStyle = '#141416';
        ctx.fillRect(-127, -600, bw, 1200);
        ctx.fillRect(133, -600, bw, 1200);
        ctx.fillRect(-600, -207, 1200, bw);
        ctx.fillRect(-600, 113, 1200, bw);
        ctx.fillRect(-600, 333, 1200, bw);
        ctx.restore();

        // Crisp 0px museum gallery plaque centered cleanly for high-contrast typography
        drawBauhausPlaque(ctx, 'center', pal, {
          padX: 20,
          padY: 16,
          fill: pal.bg,
          border: '#141416',
          borderWidth: 3.5,
          shadowOffset: 9,
          shadowColor: '#141416',
        });

        finishPoster(ctx, pal);
      },
    },

    // ── 33. Bauhaus Ceramic & Metal Vessel Silhouette (Marianne Brandt) ─────
    {
      id: 'bauhaus_33',
      name: 'Brandt Vessel Form',
      family: 'brandt_vessel',
      layout: 'top',
      pal: makeLightPal('#f1eee6', '#b3381f', '#1c1e22', '#d49a1a', '#c44428'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Architectural elevation drafting datum below clean top title zone
        ctx.fillStyle = '#1c1e22';
        ctx.fillRect(42, 266, 516, 2.5);

        // Elevation center axes behind Marianne Brandt MT49 geometric teapot vessel
        ctx.strokeStyle = 'rgba(28,30,34,0.18)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(316, 286); ctx.lineTo(316, 728);
        ctx.moveTo(42, 496); ctx.lineTo(558, 496);
        ctx.stroke();

        // Architectural pedestal shelf
        ctx.fillStyle = '#dcd7ca';
        ctx.fillRect(42, 668, 516, 56);
        ctx.fillStyle = '#1c1e22';
        ctx.fillRect(42, 668, 516, 4);

        // Marianne Brandt iconic 1924 hemispherical Bauhaus metal teapot elevation!
        const cx = 316, topY = 494, R = 148;

        // Crisp angular geometric pouring spout (left)
        drawPoly(ctx, [[cx - R + 12, topY + 72], [cx - R - 92, topY + 2], [cx - R - 74, topY - 12], [cx - R + 44, topY + 12]], pal.p3);
        // Ebony vertical D-strap handle (right)
        ctx.save();
        ctx.strokeStyle = '#1c1e22';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.moveTo(cx + R - 10, topY + 16);
        ctx.lineTo(cx + R + 42, topY + 16);
        ctx.arc(cx + R + 42, topY + 72, 56, -Math.PI / 2, Math.PI / 2, false);
        ctx.lineTo(cx + R - 26, topY + 128);
        ctx.stroke();
        ctx.restore();

        // Main hemispherical pewter/silver flat-plane vessel body
        ctx.beginPath();
        ctx.arc(cx, topY, R, 0, Math.PI, false);
        ctx.closePath();
        ctx.fillStyle = '#c9c4b8';
        ctx.fill();
        // Split crisp modernist specular vs shadow hemisphere
        ctx.beginPath();
        ctx.arc(cx, topY, R, 0, Math.PI * 0.5, false);
        ctx.lineTo(cx, topY);
        ctx.closePath();
        ctx.fillStyle = '#8b877d';
        ctx.fill();
        ctx.strokeStyle = '#1c1e22';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx, topY, R, 0, Math.PI, false);
        ctx.closePath();
        ctx.stroke();

        // Offset flat brass lid deck + iconic semicircular vertical ebony lid fin!
        ctx.fillStyle = pal.p2;
        ctx.fillRect(cx - R, topY - 14, R * 2, 16);
        ctx.strokeRect(cx - R, topY - 14, R * 2, 16);
        // Ebony lid fin & brass finial bar
        ctx.beginPath();
        ctx.arc(cx - 24, topY - 14, 52, Math.PI, 0, false);
        ctx.closePath();
        ctx.fillStyle = '#1c1e22';
        ctx.fill();
        ctx.fillStyle = pal.p3;
        ctx.fillRect(cx + 42, topY - 82, 22, 68);

        // Iconic Bauhaus intersecting cross-strip feet lifting hemisphere off pedestal
        ctx.fillStyle = '#1c1e22';
        ctx.fillRect(cx - 88, topY + R - 4, 176, 30);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(cx - 14, topY + R - 4, 28, 30);

        // Architectural dimension caliper ticks along right margin
        drawRulerTicks(ctx, 548, topY - 82, 548, 668, 22, 5, '#1c1e22', 0.45, -1);

        finishPoster(ctx, pal, { regMark: [554, 48] });
      },
    },

    // ── 34. Twin-Pillar Bridge & Arch Span ──────────────────────────────────
    {
      id: 'bauhaus_34',
      name: 'Twin-Pillar Bridge',
      family: 'bridge_vault',
      layout: 'top',
      pal: makeDarkPal('#121c19', '#eb7a3d', '#db5e28', '#f1ece0', '#ebb322', { p4: '#266b5c' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Crisp horizon hairline separating top dark forest sky from bridge architecture
        ctx.fillStyle = 'rgba(241,236,224,0.28)';
        ctx.fillRect(42, 266, 516, 1.5);

        // Bold horizontal multi-layered Bauhaus bridge lintel deck (y: 286..368)
        ctx.fillStyle = pal.p1;
        ctx.fillRect(0, 286, W, 56);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(0, 342, W, 24);
        ctx.fillStyle = '#0b1210';
        ctx.fillRect(0, 366, W, 6);

        // Two unequal architectural piers flanking a dramatic semicircular structural vault
        // Wide left cream pier (x: 34..186)
        ctx.fillStyle = pal.p2;
        ctx.fillRect(34, 372, 152, 384);
        // Diagonal steel X-bracing carved inside left pier window
        ctx.fillStyle = '#121c19';
        ctx.fillRect(58, 424, 104, 224);
        ctx.strokeStyle = pal.p3;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(58, 424); ctx.lineTo(162, 648);
        ctx.moveTo(162, 424); ctx.lineTo(58, 648);
        ctx.stroke();

        // Slender right ochre-striped pier (x: 454..566)
        ctx.fillStyle = pal.p3;
        ctx.fillRect(454, 372, 112, 384);
        ctx.fillStyle = '#121c19';
        for (let py = 414; py < 730; py += 44) {
          ctx.fillRect(454, py, 112, 14);
        }

        // Semicircular structural vault spandrel spanning gap x=186..454 (width 268, R=134)
        const vCx = 320, vSpring = 526, vR = 134;
        ctx.save();
        ctx.beginPath();
        ctx.rect(186, 372, 268, vSpring - 372);
        ctx.moveTo(vCx - vR, vSpring);
        ctx.arc(vCx, vSpring, vR, Math.PI, 0, false);
        ctx.closePath();
        ctx.fillStyle = pal.p4;
        ctx.fill('evenodd');
        ctx.restore();

        // Crisp concentric vault arch rib
        ctx.strokeStyle = pal.p2;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(vCx, vSpring, vR, Math.PI, 0, false);
        ctx.stroke();

        // Architectural horizontal water/datum reflections beneath bridge vault
        ctx.fillStyle = pal.p4;
        ctx.fillRect(186, 686, 268, 12);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(216, 712, 208, 8);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(248, 732, 144, 6);

        finishPoster(ctx, pal, { regMark: [554, 48] });
      },
    },

    // ── 35. Optical Moire Parallel Line Interference ────────────────────────
    {
      id: 'bauhaus_35',
      name: 'Optical Moire Grid',
      family: 'moire_interference',
      layout: 'center',
      pal: makeLightPal('#f4f1ea', '#b8291e', '#1d4d8f', '#c93326', '#16171a'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Set 1: ultra-crisp vertical parallel architectural lines in deep ink/cobalt
        ctx.save();
        ctx.beginPath(); ctx.rect(24, 24, W - 48, H - 48); ctx.clip();

        ctx.strokeStyle = U.rgba(pal.p1, 0.72);
        ctx.lineWidth = 2.2;
        for (let x = 24; x <= W - 24; x += 9) {
          ctx.beginPath(); ctx.moveTo(x, 24); ctx.lineTo(x, H - 24); ctx.stroke();
        }

        // Set 2: slightly rotated (4.6°) parallel architectural lines creating genuine moiré waves!
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.rotate((4.6 * Math.PI) / 180);
        ctx.strokeStyle = U.rgba('#16171a', 0.78);
        ctx.lineWidth = 2.0;
        for (let x = -460; x <= 460; x += 9.4) {
          ctx.beginPath(); ctx.moveTo(x, -520); ctx.lineTo(x, 520); ctx.stroke();
        }
        ctx.restore();

        // Accent vertical crimson optical interference band on outer third
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.rotate((-3.2 * Math.PI) / 180);
        ctx.strokeStyle = U.rgba(pal.p2, 0.58);
        ctx.lineWidth = 1.6;
        for (let x = -280; x <= 280; x += 14) {
          ctx.beginPath(); ctx.moveTo(x, -520); ctx.lineTo(x, 520); ctx.stroke();
        }
        ctx.restore();
        ctx.restore();

        // Crisp black outer framing border
        ctx.strokeStyle = '#16171a';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(24, 24, W - 48, H - 48);

        // Immaculate gallery-cream architectural plaque for the centered title
        drawBauhausPlaque(ctx, 'center', pal, {
          padX: 20,
          padY: 16,
          fill: pal.bg,
          border: '#16171a',
          borderWidth: 3,
          shadowOffset: 8,
          shadowColor: '#16171a',
          doubleInner: true,
        });

        finishPoster(ctx, pal);
      },
    },

    // ── 36. Modular Domino / Block Balance Scale ────────────────────────────
    {
      id: 'bauhaus_36',
      name: 'Fulcrum Balance',
      family: 'balance_scale',
      layout: 'bottom',
      pal: makeLightPal('#f2ece0', '#b82a1e', '#ce3426', '#1d4d8f', '#e2a814'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal, { subtleGrid: true, gridStep: 52 });

        // Crisp horizontal architectural ground datum line at y=462
        ctx.fillStyle = '#141517';
        ctx.fillRect(42, 462, 516, 4);

        // Razor-sharp matte black fulcrum triangle positioned off-center at x=242
        const fx = 242, fy = 296;
        drawPoly(ctx, [[fx, fy], [fx - 76, 462], [fx + 76, 462]], '#141517');
        // Crisp geometric vertical plumb-axis rising through fulcrum apex
        ctx.strokeStyle = 'rgba(20,21,23,0.34)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(fx, 34); ctx.lineTo(fx, 462); ctx.stroke();

        // Tilted steel balance lever beam pivoting at (fx, fy)
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate((-11.5 * Math.PI) / 180);

        // Main steel lever beam
        ctx.fillStyle = '#141517';
        ctx.fillRect(-194, -10, 496, 20);

        // Short left arm counterweights: heavy stacked cobalt & ochre modular blocks
        ctx.fillStyle = pal.p2;
        ctx.fillRect(-182, -104, 134, 94);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(-156, -172, 108, 68);
        ctx.fillStyle = '#141517';
        ctx.fillRect(-132, -196, 60, 24);

        // Long right arm precision dense crimson cube perched near far tip
        ctx.fillStyle = pal.p1;
        ctx.fillRect(198, -118, 96, 108);
        // Subtle crisp white crosshair calibration mark inside crimson block
        ctx.fillStyle = '#f2ece0';
        ctx.fillRect(243, -92, 6, 56);
        ctx.fillRect(218, -67, 56, 6);

        // Small sliding brass balance poises along beam
        ctx.fillStyle = pal.p3;
        ctx.fillRect(48, 10, 34, 24);
        ctx.fillRect(114, 10, 22, 16);
        ctx.restore();

        // Vertical drop hairline indicating equilibrium displacement on right
        ctx.strokeStyle = U.rgba(pal.p1, 0.55);
        ctx.lineWidth = 1.2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(494, 250); ctx.lineTo(494, 462); ctx.stroke();
        ctx.setLineDash([]);

        finishPoster(ctx, pal, { regMark: [554, 728] });
      },
    },

    // ── 37. Bauhaus Metal Workshop Geometric Cross-Section ──────────────────
    {
      id: 'bauhaus_37',
      name: 'Metal Cross-Section',
      family: 'metal_section',
      layout: 'top_right',
      pal: makeDarkPal('#17181b', '#f2bd24', '#3b78cf', '#e04332', '#f0b822', { steel: '#f1ede4' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal, { subtleGrid: true, gridStep: 42 });

        // Left full-height luminous machined aluminum/ivory extruded U-channel (strictly x: 22..112)
        const uPts = [
          [22, 30], [112, 30], [112, 86], [66, 86],
          [66, 670], [112, 670], [112, 726], [22, 726],
        ];
        drawPoly(ctx, uPts, pal.steel, '#111215', 2.2);
        drawHatchPoly(ctx, uPts, 45, 9, '#17181b', 0.28, 1.2);

        // Luminous warm-stone technical engineering plate behind lower steel sections (y: 280..726)
        ctx.fillStyle = '#252932';
        ctx.fillRect(132, 280, 444, 446);

        // Massive bright machined ochre/brass extruded I-beam cross-section (y: 306..626)
        const iPts = [
          [154, 306], [434, 306], [434, 360], [322, 360],
          [322, 572], [434, 572], [434, 626], [154, 626],
          [154, 572], [266, 572], [266, 360], [154, 360],
        ];
        drawPoly(ctx, iPts, pal.p3, '#141518', 2.4);
        drawHatchPoly(ctx, iPts, -45, 10, '#141518', 0.22, 1.3);

        // Interlocking crisp brushed-ivory L-angle steel flange wrapping right & bottom
        const lPts = [
          [512, 286], [570, 286], [570, 726], [148, 726],
          [148, 668], [512, 668],
        ];
        drawPoly(ctx, lPts, pal.steel, '#141518', 2.4);
        drawHatchPoly(ctx, lPts, 45, 10, pal.p1, 0.34, 1.3);

        // Bold crimson gusset bracket nested inside I-beam web
        ctx.fillStyle = pal.p2;
        ctx.fillRect(334, 376, 164, 180);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(154, 376, 98, 180);

        // Precision machined bolt-head squares & dimension axes
        ctx.fillStyle = '#141518';
        for (const [bx, by] of [[190, 333], [398, 333], [190, 599], [398, 599], [540, 697], [190, 697]]) {
          ctx.fillRect(bx - 9, by - 9, 18, 18);
          ctx.fillStyle = pal.steel;
          ctx.fillRect(bx - 3, by - 3, 6, 6);
          ctx.fillStyle = '#141518';
        }

        // Engineering section datum line below clean dark top_right safe zone
        ctx.strokeStyle = pal.p3;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(132, 266); ctx.lineTo(570, 266); ctx.stroke();
        drawPoly(ctx, [[132, 266], [148, 258], [148, 274]], pal.p3);
        drawPoly(ctx, [[570, 266], [554, 258], [554, 274]], pal.p3);

        finishPoster(ctx, pal);
      },
    },

    // ── 38. Corner-Cut Stepped Frame Gallery Poster ─────────────────────────
    {
      id: 'bauhaus_38',
      name: 'Stepped Corner Frame',
      family: 'corner_notch_frame',
      layout: 'center',
      pal: makeLightPal('#f3eee2', '#175a45', '#1b6850', '#cc3426', '#dfa216'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // 4 dramatic architectural stepped corner-notch cascades framing a cruciform museum window
        function drawCornerSteps(sx, sy) {
          ctx.save();
          ctx.translate(sx < 0 ? W : 0, sy < 0 ? H : 0);
          ctx.scale(sx, sy);

          // Step 1 (outermost charcoal corner block)
          ctx.fillStyle = '#151618';
          ctx.fillRect(0, 0, 176, 84);
          ctx.fillRect(0, 0, 62, 224);

          // Step 2 (emerald architectural step)
          ctx.fillStyle = pal.p1;
          ctx.fillRect(0, 84, 134, 68);
          ctx.fillRect(176, 0, 74, 52);

          // Step 3 (vermilion inner corner notch)
          ctx.fillStyle = pal.p2;
          ctx.fillRect(0, 152, 86, 54);
          ctx.fillRect(134, 84, 52, 42);

          // Step 4 (ochre jewel accent step)
          ctx.fillStyle = pal.p3;
          ctx.fillRect(86, 152, 48, 34);
          ctx.fillRect(186, 52, 44, 32);

          ctx.restore();
        }

        drawCornerSteps(1, 1);    // Top-left
        drawCornerSteps(-1, 1);   // Top-right
        drawCornerSteps(1, -1);   // Bottom-left
        drawCornerSteps(-1, -1);  // Bottom-right

        // Crisp architectural hairline cruciform axis rules connecting the 4 stepped corners
        ctx.strokeStyle = 'rgba(21,22,24,0.34)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(250, 26); ctx.lineTo(350, 26);
        ctx.moveTo(250, H - 26); ctx.lineTo(350, H - 26);
        ctx.moveTo(26, 224); ctx.lineTo(26, H - 224);
        ctx.moveTo(W - 26, 224); ctx.lineTo(W - 26, H - 224);
        ctx.stroke();

        // Crisp top & bottom framing brackets for centered title
        ctx.fillStyle = '#151618';
        ctx.fillRect(136, 240, 328, 3);
        ctx.fillRect(136, 513, 328, 3);

        finishPoster(ctx, pal);
      },
    },

    // ── 39. Kinetic Vertical Slit-Bar Rhythm ────────────────────────────────
    {
      id: 'bauhaus_39',
      name: 'Kinetic Slit Pillars',
      family: 'slit_pillars',
      layout: 'bottom',
      pal: makeLightPal('#f4f0e6', '#184582', '#1d4d8f', '#cf3526', '#e2a816', { p4: '#1b6951' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Musical syncopation barcode of uneven vertical architectural color pillars (y: 32..464)
        const pillars = [
          { w: 12, y0: 44,  y1: 462, col: '#151618' },
          { w: 6,  y0: 88,  y1: 420, col: pal.p2 },
          { w: 38, y0: 32,  y1: 462, col: pal.p1 },
          { w: 10, y0: 124, y1: 462, col: '#151618' },
          { w: 22, y0: 56,  y1: 396, col: pal.p3 },
          { w: 8,  y0: 32,  y1: 462, col: '#151618' },
          { w: 48, y0: 76,  y1: 462, col: pal.p2 },
          { w: 6,  y0: 32,  y1: 364, col: pal.p1 },
          { w: 16, y0: 112, y1: 462, col: pal.p4 },
          { w: 30, y0: 32,  y1: 432, col: '#151618' },
          { w: 10, y0: 68,  y1: 462, col: pal.p3 },
          { w: 54, y0: 42,  y1: 462, col: pal.p1 },
          { w: 8,  y0: 146, y1: 462, col: pal.p2 },
          { w: 24, y0: 32,  y1: 412, col: pal.p3 },
          { w: 14, y0: 84,  y1: 462, col: '#151618' },
          { w: 42, y0: 32,  y1: 462, col: pal.p4 },
          { w: 8,  y0: 102, y1: 390, col: pal.p2 },
          { w: 28, y0: 52,  y1: 462, col: '#151618' },
          { w: 18, y0: 32,  y1: 440, col: pal.p2 },
        ];

        let cx = 38;
        const gap = 7;
        for (const p of pillars) {
          if (cx + p.w > 564) break;
          ctx.fillStyle = p.col;
          ctx.fillRect(cx, p.y0, p.w, p.y1 - p.y0);
          cx += p.w + gap;
        }

        // Crisp horizontal rhythmic counter-cut piercing across the pillars at y=288
        ctx.fillStyle = pal.bg;
        ctx.fillRect(36, 286, 528, 12);
        ctx.fillStyle = '#151618';
        ctx.fillRect(36, 466, 528, 4);

        finishPoster(ctx, pal, { regMark: [554, 728] });
      },
    },

    // ── 40. Isometric Stairwell Descending into Darkness ────────────────────
    {
      id: 'bauhaus_40',
      name: 'Isometric Stairwell',
      family: 'iso_stairwell',
      layout: 'top_right',
      pal: makeDarkPal('#131416', '#eb5244', '#dd4130', '#1e549e', '#f5f1e6'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Sunlit Bauhaus limestone-cream stairwell tower wall along far left (strictly x: 0..114)
        ctx.fillStyle = pal.p3;
        ctx.fillRect(0, 0, 114, H);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(86, 0, 28, H);
        // Crisp horizontal architectural concrete floor-level bands on tower wall
        ctx.fillStyle = '#131416';
        for (let y = 78; y < 740; y += 84) {
          ctx.fillRect(0, y, 86, 6);
        }
        ctx.fillStyle = pal.p1;
        ctx.fillRect(0, 246, 114, 24);

        // Sunlit 3D isometric stairwell descending diagonally from mid-left (y=282) into deep bottom-right darkness
        const steps = 9;
        const stepDx = 48;
        const stepDy = 46;
        const treadW = 216;
        const treadSkewY = 54;

        for (let i = 0; i < steps; i++) {
          const x = 114 + i * stepDx;
          const y = 282 + i * stepDy;
          const fade = Math.max(0.22, 1 - i * 0.082);
          const topCol = U.mixHex('#22252b', '#f8f5ec', fade);
          const riserCol = U.mixHex('#121418', '#9ea3ad', fade);
          const sideCol = U.mixHex('#0d0e11', '#253959', fade);

          // Blazing sunlit isometric horizontal stair tread top
          drawPoly(ctx, [
            [x, y],
            [x + treadW, y + treadSkewY],
            [x + treadW + stepDx, y + treadSkewY],
            [x + stepDx, y],
          ], topCol, '#111214', 1.2);

          // Vertical front riser face
          drawPoly(ctx, [
            [x, y],
            [x + treadW, y + treadSkewY],
            [x + treadW, y + treadSkewY + stepDy],
            [x, y + stepDy],
          ], riserCol, '#111214', 1.2);

          // Stepped architectural stringer drop underneath each stair
          drawPoly(ctx, [
            [x, y + stepDy],
            [x + treadW, y + treadSkewY + stepDy],
            [x + treadW, H],
            [x, H],
          ], sideCol);
        }

        // Bold sunlit diagonal architectural balustrade wall (ochre & crimson double ribbon)
        drawPoly(ctx, [
          [114, 246], [114 + treadW, 246 + treadSkewY],
          [114 + treadW + steps * stepDx, 246 + treadSkewY + steps * stepDy],
          [114 + treadW + steps * stepDx, 272 + treadSkewY + steps * stepDy],
          [114 + treadW, 272 + treadSkewY],
          [114, 272],
        ], pal.p1);
        drawPoly(ctx, [
          [114, 272], [114 + treadW, 272 + treadSkewY],
          [114 + treadW + steps * stepDx, 272 + treadSkewY + steps * stepDy],
          [114 + treadW + steps * stepDx, 282 + treadSkewY + steps * stepDy],
          [114 + treadW, 282 + treadSkewY],
          [114, 282],
        ], '#f2bd24');

        // Clean dark obsidian top_right header datum
        ctx.fillStyle = pal.p3;
        ctx.fillRect(132, 262, 426, 2.5);

        finishPoster(ctx, pal);
      },
    },

    // ── 41. Swiss Exhibition Numerals & Structural Bars (I / II / III) ──────
    {
      id: 'bauhaus_41',
      name: 'Monolith I II III',
      family: 'monolith_numerals',
      layout: 'bottom',
      pal: makeDarkPal('#8f2119', '#f5cb42', '#f4efe4', '#141416', '#ebb322'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Deep architectural exhibition stage bay on museum crimson paper (y: 34..468)
        ctx.fillStyle = '#141416';
        ctx.fillRect(36, 34, 528, 434);

        // 3 structural bays containing monumental cropped geometric Roman numerals I / II / III
        const bayW = 164;
        const gap = 18;
        const bx = [36, 36 + bayW + gap, 36 + (bayW + gap) * 2];

        // Bay 1: Giant geometric monolith `I`
        ctx.fillStyle = '#201e1d';
        ctx.fillRect(bx[0], 34, bayW, 434);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(bx[0] + 54, 62, 56, 378);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(bx[0] + 24, 62, 116, 28);
        ctx.fillRect(bx[0] + 24, 412, 116, 28);

        // Bay 2: Giant geometric monolith `II`
        ctx.fillStyle = '#1d222b';
        ctx.fillRect(bx[1], 34, bayW, 434);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(bx[1] + 26, 62, 44, 378);
        ctx.fillRect(bx[1] + 94, 62, 44, 378);
        ctx.fillStyle = '#c93326';
        ctx.fillRect(bx[1] + 14, 62, 136, 24);
        ctx.fillRect(bx[1] + 14, 416, 136, 24);

        // Bay 3: Giant geometric monolith `III`
        ctx.fillStyle = '#1c2621';
        ctx.fillRect(bx[2], 34, bayW, 434);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(bx[2] + 16, 62, 32, 378);
        ctx.fillRect(bx[2] + 66, 62, 32, 378);
        ctx.fillRect(bx[2] + 116, 62, 32, 378);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(bx[2] + 8, 62, 148, 22);
        ctx.fillRect(bx[2] + 8, 418, 148, 22);

        // Crisp cream & black structural bar anchoring the bottom title stage
        ctx.fillStyle = pal.p1;
        ctx.fillRect(36, 474, 528, 4);

        finishPoster(ctx, pal, { regMark: [554, 728] });
      },
    },

    // ── 42. Interlocking Puzzle-Key Rectangles ──────────────────────────────
    {
      id: 'bauhaus_42',
      name: 'Interlocking Keys',
      family: 'puzzle_keys',
      layout: 'top',
      pal: makeLightPal('#ece6d9', '#174480', '#1c4a8c', '#cc5624', '#dfa216'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Crisp hairline datum below top title zone
        ctx.fillStyle = '#141517';
        ctx.fillRect(42, 266, 516, 3);

        // Left notched cobalt architectural mortise-and-tenon C-key block
        const leftKey = [
          [42, 288], [322, 288], [322, 368], [218, 368],
          [218, 456], [374, 456], [374, 558], [218, 558],
          [218, 646], [322, 646], [322, 724], [42, 724],
        ];
        drawPoly(ctx, leftKey, pal.p1, '#141517', 2.4);

        // Right opposing burnt-orange architectural key locking tightly with 14px tolerance seam
        const rightKey = [
          [336, 288], [558, 288], [558, 724], [336, 724],
          [336, 632], [232, 632], [232, 572], [388, 572],
          [388, 442], [232, 442], [232, 382], [336, 382],
        ];
        drawPoly(ctx, rightKey, pal.p2, '#141517', 2.4);

        // Precision ochre & black alignment dowels embedded in the interlocking keys
        ctx.fillStyle = pal.p3;
        ctx.fillRect(72, 326, 98, 98);
        ctx.fillStyle = '#141517';
        ctx.fillRect(430, 588, 98, 98);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(72, 588, 98, 36);
        ctx.fillRect(430, 326, 98, 36);

        // Crisp architectural axis crosshairs
        ctx.strokeStyle = 'rgba(20,21,23,0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(42, 507); ctx.lineTo(558, 507); ctx.stroke();

        finishPoster(ctx, pal, { regMark: [554, 48] });
      },
    },

    // ── 43. Diagonal Guillotine Color Cut ───────────────────────────────────
    {
      id: 'bauhaus_43',
      name: 'Guillotine Diagonal',
      family: 'guillotine_cut',
      layout: 'bottom_right',
      pal: makeDarkPal('#141517', '#eb4d3c', '#dd3f2e', '#eab318', '#f2ede1'),
      render(ctx, rng, pal) {
        // Deep matte obsidian base covering entire bottom_right safe zone cleanly
        paintGround(ctx, pal);

        // Razor-sharp 60° diagonal guillotine cut slicing from (372, 0) to (0, 622)
        // At y=492, cut is at x=77.8 — 54px clear of bottom_right safe zone (x>=132)!
        drawPoly(ctx, [[0, 0], [372, 0], [0, 622]], pal.p3);

        // Fine Bauhaus drafting grid etched strictly onto the luminous cream triangle
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(372, 0); ctx.lineTo(0, 622); ctx.closePath();
        ctx.clip();
        ctx.strokeStyle = 'rgba(20,21,23,0.1)';
        ctx.lineWidth = 1;
        for (let x = 36; x < 380; x += 36) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 622); ctx.stroke();
        }
        for (let y = 36; y < 622; y += 36) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(372, y); ctx.stroke();
        }
        // Crisp matte black architectural step embedded inside top-left cream field
        ctx.fillStyle = '#141517';
        ctx.fillRect(36, 36, 108, 108);
        ctx.restore();

        // Bold perpendicular structural accent bars locking both halves along the 30° normal
        // Centered at cut point (216, 260), angle ~31°
        ctx.save();
        ctx.translate(216, 260);
        ctx.rotate((31 * Math.PI) / 180);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(-156, -34, 464, 54);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(-102, 34, 342, 22);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(198, -74, 46, 130);
        ctx.restore();

        // Crisp hairline tracing the guillotine edge
        ctx.strokeStyle = pal.p1;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(372, 0); ctx.lineTo(0, 622); ctx.stroke();

        finishPoster(ctx, pal, { regMark: [558, 48] });
      },
    },

    // ── 44. Bauhaus Theater Triadic Ballet (Oskar Schlemmer Tribute) ────────
    {
      id: 'bauhaus_44',
      name: 'Triadic Ballet',
      family: 'triadic_ballet',
      layout: 'top_right',
      pal: makeLightPal('#f3eee2', '#b8291e', '#c93326', '#1d4d8f', '#e2a814'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Tall Bauhaus theatrical stage proscenium wing on far left (strictly x: 0..108)
        ctx.fillStyle = '#161719';
        ctx.fillRect(0, 0, 102, 756);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(28, 42, 46, 196);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(0, 264, 102, 24);

        // Bauhaus theatrical checkerboard stage floor strip along bottom
        for (let c = 0; c < 10; c++) {
          ctx.fillStyle = c % 2 === 0 ? '#161719' : pal.p3;
          ctx.fillRect(102 + c * 50, 712, 50, 44);
        }

        // Oskar Schlemmer Triadic Ballet geometric stage figure centered at x=344 (y: 280..712)
        const cx = 344;
        // Stage plumb-line structural axis
        ctx.strokeStyle = 'rgba(22,23,25,0.28)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(cx, 270); ctx.lineTo(cx, 712); ctx.stroke();

        // Geometric head prism (square + crimson crown triangle — zero floating orb!)
        ctx.fillStyle = '#161719';
        ctx.fillRect(cx - 26, 294, 52, 52);
        drawPoly(ctx, [[cx - 26, 294], [cx + 26, 294], [cx, 264]], pal.p1);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(cx - 12, 314, 24, 6);

        // Hinged mechanical Bauhaus marionette arms (angular bent beams)
        drawPoly(ctx, [[cx - 64, 366], [cx - 164, 336], [cx - 188, 434], [cx - 166, 440], [cx - 146, 362], [cx - 58, 390]], '#161719');
        drawPoly(ctx, [[cx + 64, 366], [cx + 168, 412], [cx + 194, 326], [cx + 172, 318], [cx + 150, 386], [cx + 58, 390]], pal.p2);

        // Inverted conical metallic torso
        drawPoly(ctx, [[cx - 72, 358], [cx + 72, 358], [cx + 24, 488], [cx - 24, 488]], pal.p1, '#161719', 2);

        // Iconic Oskar Schlemmer stepped architectural horizontal waist discs
        ctx.fillStyle = pal.p3;
        ctx.fillRect(cx - 118, 478, 236, 22);
        ctx.fillStyle = '#161719';
        ctx.fillRect(cx - 138, 500, 276, 16);

        // Wide pleated geometric triangular Triadic ballet skirt
        drawPoly(ctx, [[cx - 42, 516], [cx + 42, 516], [cx + 154, 648], [cx - 154, 648]], pal.p2, '#161719', 2);
        // Faceted vertical pleat divisions on skirt
        drawPoly(ctx, [[cx - 18, 516], [cx + 18, 516], [cx + 64, 648], [cx - 64, 648]], pal.p3);
        drawPoly(ctx, [[cx, 516], [cx + 18, 516], [cx + 64, 648], [cx, 648]], pal.p1);

        // Crisp twin vertical dancer stilts standing on checkerboard stage
        ctx.fillStyle = '#161719';
        ctx.fillRect(cx - 44, 648, 16, 64);
        ctx.fillRect(cx + 28, 648, 16, 64);

        // Clean datum bar framing top_right title bay
        ctx.fillStyle = '#161719';
        ctx.fillRect(132, 260, 426, 2.5);

        finishPoster(ctx, pal, { regMark: [560, 48] });
      },
    },

    // ── 45. Stepped Corner Fan of 4 Overlapping Cards ───────────────────────
    {
      id: 'bauhaus_45',
      name: 'Cascading Cards',
      family: 'cascading_cards',
      layout: 'bottom',
      pal: makeDarkPal('#141b26', '#f2bd24', '#df4231', '#f2bd24', '#218a6c', { p4: '#2e6fd1', cream: '#f4efe3' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // 4 dramatic high-contrast cascading overlapping architectural color sheets (y: 30..464)
        const sheets = [
          { x: 32,  y: 30,  w: 374, h: 284, col: pal.cream, tick: '#141b26' },
          { x: 86,  y: 80,  w: 374, h: 284, col: pal.p2,    tick: '#141b26' },
          { x: 140, y: 130, w: 374, h: 284, col: pal.p4,    tick: pal.cream },
          { x: 194, y: 180, w: 374, h: 284, col: pal.p1,    tick: pal.cream },
        ];

        for (let i = 0; i < sheets.length; i++) {
          const s = sheets[i];
          // Crisp zero-blur architectural drop shadow
          ctx.fillStyle = 'rgba(7,10,15,0.7)';
          ctx.fillRect(s.x + 10, s.y + 10, s.w, s.h);
          // Main solid exhibition sheet
          ctx.fillStyle = s.col;
          ctx.fillRect(s.x, s.y, s.w, s.h);
          ctx.strokeStyle = '#0c1119';
          ctx.lineWidth = 2;
          ctx.strokeRect(s.x, s.y, s.w, s.h);
          // Exposed top-left stepped corner index marks
          ctx.fillStyle = s.tick;
          ctx.fillRect(s.x + 12, s.y + 12, 26, 5);
          ctx.fillRect(s.x + 12, s.y + 12, 5, 26);
        }

        // Front sheet stark white & charcoal Swiss graphic inlay
        ctx.fillStyle = pal.cream;
        ctx.fillRect(228, 222, 306, 200);
        ctx.fillStyle = '#141b26';
        ctx.fillRect(228, 222, 102, 200);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(346, 350, 172, 56);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(346, 240, 172, 92);

        // Clean horizontal rule above dark Prussian bottom title zone
        ctx.fillStyle = pal.cream;
        ctx.fillRect(32, 476, 536, 3);

        finishPoster(ctx, pal, { regMark: [554, 728] });
      },
    },

    // ── 46. Orthogonal Labyrinth Blueprint ──────────────────────────────────
    {
      id: 'bauhaus_46',
      name: 'Labyrinth Blueprint',
      family: 'labyrinth_plan',
      layout: 'bottom',
      pal: makeDarkPal('#163663', '#f5cb42', '#f4efe3', '#eb4b3b', '#8db7e8'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        const bx = 36, by = 32, bw = 528, bh = 432;
        // Luminous architectural floorplan paper bay set sharply on deep blueprint cobalt cover!
        ctx.fillStyle = '#e7edf4';
        ctx.fillRect(bx, by, bw, bh);

        // Highlighted Bauhaus gallery exhibition rooms inside the architectural floorplan
        ctx.fillStyle = pal.p1;
        ctx.fillRect(46, 42, 102, 158);
        ctx.fillStyle = '#f2c12e';
        ctx.fillRect(156, 42, 134, 158);
        ctx.fillStyle = '#c8dbf0';
        ctx.fillRect(358, 204, 92, 152);
        ctx.fillStyle = '#1d4982';
        ctx.fillRect(46, 336, 198, 118);

        // Fine blueprint drafting grid lines across floorplan
        ctx.save();
        ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
        ctx.strokeStyle = 'rgba(22,54,99,0.14)';
        ctx.lineWidth = 1;
        for (let x = bx; x <= bx + bw; x += 26.4) {
          ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(x, by + bh); ctx.stroke();
        }
        for (let y = by; y <= by + bh; y += 27) {
          ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke();
        }
        ctx.restore();

        // Heavy architectural Prussian-navy masonry floorplan walls with crisp doorways
        ctx.fillStyle = '#122c52';
        const walls = [
          [36, 32, 224, 12], [316, 32, 248, 12],
          [36, 452, 156, 12], [248, 452, 316, 12],
          [36, 32, 12, 184], [36, 272, 12, 192],
          [552, 32, 12, 294], [552, 382, 12, 82],
          [144, 32, 12, 172],
          [144, 194, 156, 12],
          [288, 94, 12, 196],
          [288, 94, 168, 12],
          [446, 94, 12, 218],
          [36, 326, 214, 12],
          [242, 260, 12, 142],
          [348, 194, 12, 260],
          [348, 356, 136, 12],
          [144, 386, 110, 12],
        ];
        for (const [wx, wy, ww, wh] of walls) {
          ctx.fillRect(wx, wy, ww, wh);
        }

        // Razor-sharp signal-red architectural circulation path winding through the gallery rooms!
        ctx.strokeStyle = pal.p2;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(288, 14);
        ctx.lineTo(288, 66);
        ctx.lineTo(202, 66);
        ctx.lineTo(202, 148);
        ctx.lineTo(94, 148);
        ctx.lineTo(94, 264);
        ctx.lineTo(202, 264);
        ctx.lineTo(202, 296);
        ctx.lineTo(400, 296);
        ctx.lineTo(400, 148);
        ctx.lineTo(500, 148);
        ctx.lineTo(500, 412);
        ctx.lineTo(220, 412);
        ctx.lineTo(220, 474);
        ctx.stroke();

        // Crisp entry square & exit arrow on circulation line
        drawPoly(ctx, [[220, 478], [210, 462], [230, 462]], pal.p2);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(280, 10, 16, 16);

        // Clean white blueprint rule framing bottom dark cobalt title zone
        ctx.fillStyle = pal.p1;
        ctx.fillRect(36, 474, 162, 3);
        ctx.fillRect(248, 474, 316, 3);

        finishPoster(ctx, pal, { regMark: [554, 728] });
      },
    },

    // ── 47. Symmetrical Totem Stack ─────────────────────────────────────────
    {
      id: 'bauhaus_47',
      name: 'Symmetrical Totem',
      family: 'symmetrical_totem',
      layout: 'top',
      pal: makeLightPal('#f1ebe0', '#b8291e', '#c93326', '#1d4d8f', '#dfa114', { p4: '#1b664f' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Clean hairline datum below top title zone
        ctx.fillStyle = '#141517';
        ctx.fillRect(42, 266, 516, 2.5);

        // Flanking symmetrical vertical drafting caliper rails
        drawRulerTicks(ctx, 76, 286, 76, 726, 20, 6, '#141517', 0.38, 1);
        drawRulerTicks(ctx, 524, 286, 524, 726, 20, 6, '#141517', 0.38, -1);

        // Central axial spine line
        ctx.strokeStyle = 'rgba(20,21,23,0.24)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(300, 272); ctx.lineTo(300, 736); ctx.stroke();

        // Strict architectural symmetrical totem stack centered at x=300 (y: 286..726)
        // 1. Crown: sharp inverted black & emerald chevron cap
        drawPoly(ctx, [[192, 286], [408, 286], [300, 368]], '#141517');
        drawPoly(ctx, [[236, 286], [364, 286], [300, 336]], pal.p4);

        // 2. Crimson precision central square block
        ctx.fillStyle = pal.p1;
        ctx.fillRect(228, 376, 144, 114);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(284, 376, 32, 114);

        // 3. Twin cantilevered ochre architectural collar beams
        ctx.fillStyle = pal.p3;
        ctx.fillRect(142, 500, 316, 24);
        ctx.fillStyle = '#141517';
        ctx.fillRect(178, 534, 244, 18);

        // 4. Bold cobalt upward architectural trapezoid plinth
        drawPoly(ctx, [[204, 562], [396, 562], [446, 668], [154, 668]], pal.p2);
        drawPoly(ctx, [[262, 562], [338, 562], [358, 668], [242, 668]], '#133566');

        // 5. Massive matte black wide foundation slab
        ctx.fillStyle = '#141517';
        ctx.fillRect(108, 678, 384, 48);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(256, 678, 88, 48);

        finishPoster(ctx, pal, { regMark: [554, 48] });
      },
    },

    // ── 48. Dual-Axis Coordinate Plane Composition ──────────────────────────
    {
      id: 'bauhaus_48',
      name: 'Coordinate Plane',
      family: 'coordinate_plane',
      layout: 'bottom_right',
      pal: makeLightPal('#f4f1e8', '#b82a1e', '#ce3426', '#1d4d8f', '#e0a316'),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        const ox = 114; // Y-axis cleanly left of bottom_right safe zone (x>=132)
        const oy = 468; // X-axis cleanly above bottom_right safe zone (y>=492)

        // Subtle pale graph paper grid across quadrants I, II, III
        ctx.strokeStyle = 'rgba(21,22,24,0.08)';
        ctx.lineWidth = 1;
        for (let x = ox % 34; x < W; x += 34) {
          ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, oy); ctx.stroke();
        }
        for (let y = oy % 34; y < oy; y += 34) {
          ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke();
        }

        // Quadrant II (top-left): Crimson & ochre stacked datum blocks
        ctx.fillStyle = pal.p1;
        ctx.fillRect(26, 48, 88, 176);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(46, 250, 68, 146);

        // Quadrant I (top-right): Interlocking cobalt/black geometric stepped vector diagram
        ctx.fillStyle = pal.p2;
        ctx.fillRect(156, 64, 212, 148);
        ctx.fillStyle = '#151618';
        ctx.fillRect(368, 142, 168, 146);
        ctx.fillStyle = pal.p3;
        ctx.fillRect(236, 288, 198, 96);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(468, 322, 88, 146);

        // Diagonal coordinate vector ray piercing cleanly from origin (ox, oy) through Quadrant I
        ctx.strokeStyle = '#151618';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(548, 42); ctx.stroke();
        drawPoly(ctx, [[554, 36], [534, 42], [546, 56]], '#151618');

        // Quadrant III (bottom-left): Bold charcoal architectural counterweight pillar
        ctx.fillStyle = '#151618';
        ctx.fillRect(32, 502, 56, 214);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(32, 468, 82, 34);

        // Ultra-crisp Cartesian X & Y axes with graduated millimeter ticks
        drawRulerTicks(ctx, 18, oy, W - 18, oy, 18, 5, '#151618', 0.72, -1);
        drawRulerTicks(ctx, ox, 18, ox, H - 18, 18, 5, '#151618', 0.72, -1);
        ctx.fillStyle = '#151618';
        ctx.fillRect(18, oy - 1.5, W - 36, 3);
        ctx.fillRect(ox - 1.5, 18, 3, H - 36);
        // Origin crisp registration square
        ctx.fillStyle = pal.p1;
        ctx.fillRect(ox - 7, oy - 7, 14, 14);

        finishPoster(ctx, pal);
      },
    },

    // ── 49. Folded Origami Triangle Tessellation ────────────────────────────
    {
      id: 'bauhaus_49',
      name: 'Origami Facet Band',
      family: 'origami_facets',
      layout: 'center',
      pal: makeDarkPal('#151618', '#ebb120', '#dd4130', '#2864b8', '#ebb120', { cream: '#f0eadc' }),
      render(ctx, rng, pal) {
        paintGround(ctx, pal);

        // Triangulated architectural origami facet band helper
        function drawFacetBand(y0, y1, seedOffset) {
          const r = U.makeRng(seedOffset);
          const cols = 6;
          const rows = 2;
          const cw = W / cols;
          const rh = (y1 - y0) / rows;
          const pts = [];
          for (let j = 0; j <= rows; j++) {
            const row = [];
            for (let i = 0; i <= cols; i++) {
              let px = i * cw;
              let py = y0 + j * rh;
              if (i > 0 && i < cols) px += (r() - 0.5) * 34;
              if (j > 0 && j < rows) py += (r() - 0.5) * 38;
              row.push([px, py]);
            }
            pts.push(row);
          }

          const facetColors = [
            pal.p1, '#9c2a20', pal.p2, '#1a3d73', pal.p3, '#a67a0d',
            pal.cream, '#b8b2a5', '#2a2d33', pal.p1, pal.p2, pal.p3,
          ];
          let cIdx = 0;
          for (let j = 0; j < rows; j++) {
            for (let i = 0; i < cols; i++) {
              const p00 = pts[j][i], p10 = pts[j][i + 1];
              const p01 = pts[j + 1][i], p11 = pts[j + 1][i + 1];
              const flip = (i + j) % 2 === 0;
              if (flip) {
                drawPoly(ctx, [p00, p10, p11], facetColors[cIdx++ % facetColors.length], '#151618', 1.5);
                drawPoly(ctx, [p00, p11, p01], facetColors[cIdx++ % facetColors.length], '#151618', 1.5);
              } else {
                drawPoly(ctx, [p00, p10, p01], facetColors[cIdx++ % facetColors.length], '#151618', 1.5);
                drawPoly(ctx, [p10, p11, p01], facetColors[cIdx++ % facetColors.length], '#151618', 1.5);
              }
            }
          }
        }

        // Upper & lower triangulated origami facet bands framing clean center stage (y: 252..504)
        drawFacetBand(0, 242, 4901);
        drawFacetBand(514, H, 4989);

        // Razor-sharp cream & crimson horizontal fold beams sealing the center chamber
        ctx.fillStyle = pal.cream;
        ctx.fillRect(0, 242, W, 5);
        ctx.fillRect(0, 509, W, 5);
        ctx.fillStyle = pal.p1;
        ctx.fillRect(78, 247, 144, 4);
        ctx.fillRect(378, 505, 144, 4);

        finishPoster(ctx, pal);
      },
    },

    // ── 50. Dessau Atelier Balcony Elevation (Prellerhaus Tribute) ──────────
    {
      id: 'bauhaus_50',
      name: 'Dessau Balconies',
      family: 'dessau_balconies',
      layout: 'top_right',
      pal: makeDarkPal('#14161a', '#eb5244', '#f2efe8', '#d93d2c', '#1e549e'),
      render(ctx, rng, pal) {
        // Deep exhibition night sky behind top_right title zone!
        paintGround(ctx, pal);

        // Iconic Walter Gropius 1926 Prellerhaus STARK WHITE-STUCCO Concrete Elevation!
        // Left full-height white concrete studio tower (strictly x: 0..114)
        ctx.fillStyle = '#e8e4da';
        ctx.fillRect(0, 0, 114, H);
        ctx.fillStyle = '#c9c4b8';
        ctx.fillRect(102, 0, 12, H);

        // Main lower 4-story stark sunlit white stucco Prellerhaus studio wing (y: 274..756)
        ctx.fillStyle = pal.p1;
        ctx.fillRect(114, 274, W - 114, H - 274);
        // Subtle architectural concrete expansion joints
        ctx.strokeStyle = 'rgba(20,22,26,0.12)';
        ctx.lineWidth = 1;
        for (const jx of [276, 424]) {
          ctx.beginPath(); ctx.moveTo(jx, 274); ctx.lineTo(jx, H); ctx.stroke();
        }

        // Helper: iconic projecting cantilevered Prellerhaus concrete balcony + deep black shadow + painted door
        function drawBalcony(x, y, w, hDoor, accentCol) {
          // Deep recessed jet-black studio doorway behind balcony
          ctx.fillStyle = '#14161a';
          ctx.fillRect(x + 14, y - hDoor, w - 28, hDoor);
          // Bauhaus painted interior studio door panel
          ctx.fillStyle = accentCol;
          ctx.fillRect(x + 18, y - hDoor + 4, 18, hDoor - 4);
          // Crisp cast diagonal architectural shadow on white stucco below projecting concrete slab!
          drawPoly(ctx, [[x, y + 18], [x + w, y + 18], [x + w + 16, y + 40], [x + 16, y + 40]], '#23262e');
          // Projecting stark cantilevered concrete balcony slab with dark underside lip
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(x, y, w, 16);
          ctx.strokeStyle = '#14161a';
          ctx.lineWidth = 1.8;
          ctx.strokeRect(x, y, w, 16);
          // Iconic Bauhaus red/black underside soffit accent strip
          ctx.fillStyle = accentCol;
          ctx.fillRect(x, y + 16, w, 4);
          // Crisp black tubular steel guardrail above balcony slab
          ctx.strokeStyle = '#14161a';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(x + 2, y - 22); ctx.lineTo(x + w - 2, y - 22);
          ctx.moveTo(x + 2, y - 11); ctx.lineTo(x + w - 2, y - 11);
          ctx.moveTo(x + 2, y - 22); ctx.lineTo(x + 2, y);
          ctx.moveTo(x + w - 2, y - 22); ctx.lineTo(x + w - 2, y);
          ctx.stroke();
        }

        // Left tower vertical column of 6 cantilevered balconies (x: 12..98)
        for (let r = 0; r < 6; r++) {
          const by = 112 + r * 116;
          drawBalcony(12, by, 86, 62, r % 2 === 0 ? pal.p2 : pal.p3);
        }

        // Main Prellerhaus 4-row × 3-column rhythmic grid of projecting concrete balconies (y: 356..704)
        const bxCols = [148, 294, 440];
        const byRows = [356, 472, 588, 704];
        byRows.forEach((by, r) => {
          bxCols.forEach((bx, c) => {
            const acc = ((r + c) % 3 === 0) ? pal.p2 : ((r + c) % 3 === 1 ? pal.p3 : '#e0a314');
            drawBalcony(bx, by, 112, 56, acc);
          });
        });

        // Bold crimson & charcoal modernist roof parapet capping the wing below dark top_right sky!
        ctx.fillStyle = '#14161a';
        ctx.fillRect(114, 266, W - 114, 12);
        ctx.fillStyle = pal.p2;
        ctx.fillRect(114, 266, 156, 12);

        finishPoster(ctx, pal, { regMark: [560, 48] });
      },
    },
  ];

  window.COVER_ARTISTS.bauhaus = { plates };
})();
