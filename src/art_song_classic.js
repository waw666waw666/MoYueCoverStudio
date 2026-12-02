/* ═══════════════════════════════════════════════════════════════════════════
 * MoYue Cover Studio v6 · `song_classic` (中式线装古籍 · 宋明典藏 50 帧)
 * 50 Bespoke Classical Chinese Bookbinding, Garden Lattice, Song Ceramic,
 * Scholar's Object, Woodblock & Literati Ink-Wash Compositions (Zero Orbs!)
 * Canvas: 600 x 756 -> 300 x 378 crisp WebP
 * ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const W = 600;
  const H = 756;

  /* ─────────────────────────────────────────────────────────────────────────
   * SHARED CLASSICAL CRAFT PRIMITIVES
   * ───────────────────────────────────────────────────────────────────────── */

  function fillBaseGround(ctx, pal, rng, U, kind = 'xuan') {
    const bg = pal.bg;
    ctx.save();
    if (kind === 'lacquer') {
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, U.adjustHex(bg, 10));
      g.addColorStop(0.5, bg);
      g.addColorStop(1, U.adjustHex(bg, -12));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      U.drawPaperGrain(ctx, 0.035, true);
    } else if (kind === 'ceramic') {
      const g = ctx.createRadialGradient(W * 0.46, H * 0.42, 60, W * 0.5, H * 0.5, 480);
      g.addColorStop(0, U.adjustHex(bg, 12));
      g.addColorStop(0.65, bg);
      g.addColorStop(1, U.adjustHex(bg, -20));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      U.drawPaperGrain(ctx, 0.04, Boolean(pal.dark));
    } else if (kind === 'silk') {
      const g = ctx.createLinearGradient(0, 0, W * 0.9, H);
      g.addColorStop(0, U.adjustHex(bg, pal.dark ? 9 : 5));
      g.addColorStop(0.55, bg);
      g.addColorStop(1, U.adjustHex(bg, pal.dark ? -9 : -8));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      U.drawLinenWeave(ctx, pal.dark ? 0.045 : 0.04, Boolean(pal.dark));
      U.drawPaperGrain(ctx, 0.03, Boolean(pal.dark));
    } else if (kind === 'stone') {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      // Subtle limestone rubbing mottling
      for (let i = 0; i < 240; i++) {
        const x = rng() * W, y = rng() * H;
        const r = 1.5 + rng() * 11;
        ctx.fillStyle = pal.dark
          ? `rgba(255,250,238,${0.012 + rng() * 0.028})`
          : `rgba(50,44,38,${0.015 + rng() * 0.025})`;
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * (0.5 + rng() * 0.7), rng() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      U.drawPaperGrain(ctx, 0.06, Boolean(pal.dark));
    } else {
      // Authentic aged xuan paper subtle warmth gradient
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, U.adjustHex(bg, pal.dark ? 6 : 4));
      g.addColorStop(0.5, bg);
      g.addColorStop(1, U.adjustHex(bg, pal.dark ? -8 : -7));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      U.drawXuanTexture(ctx, Math.floor(rng() * 99999), Boolean(pal.dark));
    }
    ctx.restore();
  }

  // Authentic classical vertical paper title slip (题签条) fully enclosing SAFE_ZONES[layout]
  function drawTitleSlip(ctx, layout, opts, U, rng) {
    const z = U.SAFE_ZONES[layout] || U.SAFE_ZONES.vertical_left;
    const padX = opts.padX ?? 14;
    const padY = opts.padY ?? 20;
    const x = z.x - padX;
    const y = z.y - padY;
    const w = z.w + padX * 2;
    const h = z.h + padY * 2;
    const fill = opts.bg || '#F4EFE2';
    const border = opts.border || '#2B241E';
    const inner = opts.inner || U.rgba(border, 0.55);

    ctx.save();
    // Realistic pasted-slip shadow
    ctx.fillStyle = opts.shadow || 'rgba(0,0,0,0.22)';
    ctx.fillRect(x + 4, y + 5, w, h);

    // Slip body
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);

    // Subtle paper fibers clipped inside slip
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    const isLightSlip = !opts.darkSlip;
    for (let i = 0; i < 36; i++) {
      const fx = x + rng() * w, fy = y + rng() * h;
      const len = 6 + rng() * 14, ang = rng() * Math.PI * 2;
      ctx.strokeStyle = isLightSlip ? 'rgba(120,96,68,0.06)' : 'rgba(240,226,195,0.05)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + Math.cos(ang) * len, fy + Math.sin(ang) * len);
      ctx.stroke();
    }
    ctx.restore();

    // Outer edge bevel highlight
    ctx.strokeStyle = isLightSlip ? 'rgba(255,255,255,0.55)' : 'rgba(255,245,220,0.14)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

    // Classical double hairline border (四周双边) sitting strictly outside SAFE_ZONES
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.9;
    ctx.strokeRect(x + 6, y + 6, w - 12, h - 12);

    ctx.strokeStyle = inner;
    ctx.lineWidth = 0.85;
    ctx.strokeRect(x + 10.5, y + 10.5, w - 21, h - 21);

    // Optional corner ornament ticks (outside safe zone)
    if (opts.corners) {
      ctx.strokeStyle = opts.cornerCol || border;
      ctx.lineWidth = 1.2;
      const cs = 10;
      const corners = [
        [x + 10.5, y + 10.5, 1, 1],
        [x + w - 10.5, y + 10.5, -1, 1],
        [x + 10.5, y + h - 10.5, 1, -1],
        [x + w - 10.5, y + h - 10.5, -1, -1],
      ];
      for (const [cx, cy, dx, dy] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx + dx * cs, cy);
        ctx.lineTo(cx + dx * cs, cy + dy * 5);
        ctx.lineTo(cx + dx * 5, cy + dy * 5);
        ctx.lineTo(cx + dx * 5, cy + dy * cs);
        ctx.lineTo(cx, cy + dy * cs);
        ctx.stroke();
      }
    }
    ctx.restore();
    return { x, y, w, h };
  }

  // Classical double-border frame (四周双边)
  function drawDoubleFrame(ctx, x, y, w, h, colOuter, colInner, outerW = 2.8, gap = 5) {
    ctx.save();
    ctx.strokeStyle = colOuter;
    ctx.lineWidth = outerW;
    ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = colInner || colOuter;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + gap, y + gap, w - gap * 2, h - gap * 2);
    ctx.restore();
  }

  // Chamfered classical lacquer plaque (委角匾额)
  function traceChamferRect(ctx, x, y, w, h, c) {
    ctx.beginPath();
    ctx.moveTo(x + c, y);
    ctx.lineTo(x + w - c, y);
    ctx.lineTo(x + w, y + c);
    ctx.lineTo(x + w, y + h - c);
    ctx.lineTo(x + w - c, y + h);
    ctx.lineTo(x + c, y + h);
    ctx.lineTo(x, y + h - c);
    ctx.lineTo(x, y + c);
    ctx.closePath();
  }

  // Authentic Chinese 4-hole / 6-hole thread-bound spine (四眼订 / 康熙六眼订) + brocade corner guards (包角)
  function drawThreadBinding(ctx, side, holes, opts, U) {
    const isRight = side === 'right';
    const spineW = opts.spineW ?? 62;
    const sx = isRight ? W - spineW : 0;
    const creaseX = isRight ? W - spineW : spineW;
    const threadCol = opts.threadCol || '#F0EAD8';
    const cornerCol = opts.cornerCol || '#2A3A4E';
    const cornerEdge = opts.cornerEdge || 'rgba(255,255,255,0.18)';

    ctx.save();
    // Optional distinct spine strip tone
    if (opts.spineStrip) {
      ctx.fillStyle = opts.spineStrip;
      ctx.fillRect(sx, 0, spineW, H);
    }

    // Pressed book-hinge crease groove
    const g = ctx.createLinearGradient(creaseX - 10, 0, creaseX + 10, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.42, 'rgba(0,0,0,0.22)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.12)');
    g.addColorStop(0.75, 'rgba(0,0,0,0.15)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(creaseX - 10, 0, 20, H);

    // Subtle vertical spine blind rule
    ctx.strokeStyle = opts.ruleCol || 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(creaseX, 0);
    ctx.lineTo(creaseX, H);
    ctx.stroke();

    // Brocade triangular/stepped corner guards (包角)
    if (opts.corners !== false) {
      const cw = opts.cornerW ?? 88;
      const ch = opts.cornerH ?? 84;
      const drawCorner = (top) => {
        ctx.save();
        ctx.beginPath();
        if (isRight) {
          if (top) {
            ctx.moveTo(W, 0); ctx.lineTo(W - cw, 0); ctx.lineTo(W - cw + 14, ch * 0.45);
            ctx.lineTo(W - spineW + 4, ch); ctx.lineTo(W, ch);
          } else {
            ctx.moveTo(W, H); ctx.lineTo(W - cw, H); ctx.lineTo(W - cw + 14, H - ch * 0.45);
            ctx.lineTo(W - spineW + 4, H - ch); ctx.lineTo(W, H - ch);
          }
        } else {
          if (top) {
            ctx.moveTo(0, 0); ctx.lineTo(cw, 0); ctx.lineTo(cw - 14, ch * 0.45);
            ctx.lineTo(spineW - 4, ch); ctx.lineTo(0, ch);
          } else {
            ctx.moveTo(0, H); ctx.lineTo(cw, H); ctx.lineTo(cw - 14, H - ch * 0.45);
            ctx.lineTo(spineW - 4, H - ch); ctx.lineTo(0, H - ch);
          }
        }
        ctx.closePath();
        ctx.fillStyle = cornerCol;
        ctx.fill();
        ctx.strokeStyle = cornerEdge;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      };
      drawCorner(true);
      drawCorner(false);
    }

    // Punch hole positions
    const holeX = isRight ? W - spineW + 14 : spineW - 14;
    const edgeX = isRight ? W : 0;
    let ys;
    if (holes === 6) {
      // Kangxi 6-hole binding (康熙六眼订: 4 main + 2 corner lock holes)
      ys = [52, 118, 286, 470, 638, 704];
    } else {
      // Classic 4-hole binding (四眼线装)
      ys = [126, 294, 462, 630];
    }

    // Draw silk thread with realistic shadow
    const drawStrand = (x1, y1, x2, y2) => {
      ctx.strokeStyle = 'rgba(0,0,0,0.34)';
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(x1 + 1.5, y1 + 1.8); ctx.lineTo(x2 + 1.5, y2 + 1.8); ctx.stroke();
      ctx.strokeStyle = threadCol;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(x1 - 0.5, y1 - 0.5); ctx.lineTo(x2 - 0.5, y2 - 0.5); ctx.stroke();
    };

    ctx.lineCap = 'round';
    // Vertical spine thread line between holes
    for (let i = 0; i < ys.length - 1; i++) {
      drawStrand(holeX, ys[i], holeX, ys[i + 1]);
    }
    // Horizontal wrap-around stitches to book edge
    for (const y of ys) {
      drawStrand(holeX, y - 1.2, edgeX, y - 1.2);
      drawStrand(holeX, y + 1.4, edgeX, y + 1.4);
    }
    // Top & bottom headcap wraps
    drawStrand(holeX, ys[0], holeX, 0);
    drawStrand(holeX, ys[ys.length - 1], holeX, H);

    // Punched needle holes
    for (const y of ys) {
      ctx.fillStyle = 'rgba(0,0,0,0.68)';
      ctx.beginPath();
      ctx.arc(holeX, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Authentic carved Chinese chop seal (朱文/白文篆印)
  function drawChopSeal(ctx, x, y, w, h, color, style = 'baiwen', rng) {
    ctx.save();
    const isSolid = style === 'baiwen';
    if (isSolid) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    } else {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(x + 1.2, y + 1.2, w - 2.4, h - 2.4);
    }

    // Archaic geometric seal-script glyph strokes inside
    const strokeCol = isSolid ? 'rgba(248,243,232,0.92)' : color;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(1.4, Math.min(w, h) * 0.068);
    ctx.lineCap = 'square';

    const pad = Math.max(4, Math.min(w, h) * 0.16);
    const ix = x + pad, iy = y + pad, iw = w - pad * 2, ih = h - pad * 2;
    const cols = w >= h ? 2 : 1;
    const rows = h > w * 1.3 ? 3 : 2;
    const cw = iw / cols, ch = ih / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = ix + c * cw + 1.5;
        const by = iy + r * ch + 1.5;
        const bw = cw - 3, bh = ch - 3;
        const pat = Math.floor(rng() * 5);
        ctx.beginPath();
        if (pat === 0) {
          ctx.moveTo(bx, by); ctx.lineTo(bx + bw, by);
          ctx.moveTo(bx + bw * 0.5, by); ctx.lineTo(bx + bw * 0.5, by + bh);
          ctx.moveTo(bx, by + bh * 0.5); ctx.lineTo(bx + bw, by + bh * 0.5);
          ctx.moveTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh);
        } else if (pat === 1) {
          ctx.rect(bx + 1, by + 1, bw - 2, bh * 0.45);
          ctx.moveTo(bx, by + bh * 0.72); ctx.lineTo(bx + bw, by + bh * 0.72);
          ctx.moveTo(bx + bw * 0.3, by + bh * 0.45); ctx.lineTo(bx + bw * 0.3, by + bh);
          ctx.moveTo(bx + bw * 0.7, by + bh * 0.45); ctx.lineTo(bx + bw * 0.7, by + bh);
        } else if (pat === 2) {
          ctx.moveTo(bx, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + bh);
          ctx.moveTo(bx, by + bh * 0.35); ctx.lineTo(bx + bw * 0.65, by + bh * 0.35);
          ctx.lineTo(bx + bw * 0.65, by + bh);
          ctx.moveTo(bx, by + bh); ctx.lineTo(bx + bw * 0.65, by + bh);
        } else if (pat === 3) {
          ctx.moveTo(bx + bw * 0.5, by); ctx.lineTo(bx + bw * 0.5, by + bh);
          ctx.moveTo(bx, by + bh * 0.25); ctx.lineTo(bx + bw, by + bh * 0.25);
          ctx.moveTo(bx, by + bh * 0.25); ctx.lineTo(bx, by + bh * 0.85);
          ctx.moveTo(bx + bw, by + bh * 0.25); ctx.lineTo(bx + bw, by + bh * 0.85);
          ctx.moveTo(bx + bw * 0.2, by + bh * 0.62); ctx.lineTo(bx + bw * 0.8, by + bh * 0.62);
        } else {
          ctx.moveTo(bx, by + bh * 0.2); ctx.lineTo(bx + bw, by + bh * 0.2);
          ctx.moveTo(bx + bw * 0.22, by); ctx.lineTo(bx + bw * 0.22, by + bh);
          ctx.moveTo(bx + bw * 0.78, by); ctx.lineTo(bx + bw * 0.78, by + bh);
          ctx.moveTo(bx + bw * 0.22, by + bh * 0.58); ctx.lineTo(bx + bw * 0.78, by + bh * 0.58);
          ctx.moveTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh);
        }
        ctx.stroke();
      }
    }

    // Subtle stone-edge chipping specks for authentic carved-seal look
    ctx.fillStyle = isSolid ? 'rgba(248,243,232,0.5)' : 'rgba(248,243,232,0.6)';
    for (let i = 0; i < 8; i++) {
      const edge = Math.floor(rng() * 4);
      const t = rng();
      const px = edge === 0 ? x + t * w : edge === 1 ? x + t * w : edge === 2 ? x : x + w - 2;
      const py = edge === 0 ? y : edge === 1 ? y + h - 2 : y + t * h;
      ctx.fillRect(px, py, 1.5 + rng() * 1.5, 1.5 + rng() * 1.5);
    }
    ctx.restore();
  }

  // Variable-width calligraphic brush stroke (起笔-行笔-收笔)
  function drawBrushStroke(ctx, pts, widths, color, alpha = 1) {
    if (pts.length < 2) return;
    const left = [], right = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const prev = pts[Math.max(0, i - 1)];
      const next = pts[Math.min(pts.length - 1, i + 1)];
      const dx = next[0] - prev[0], dy = next[1] - prev[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const hw = (widths[i] ?? widths[widths.length - 1]) * 0.5;
      left.push([p[0] + nx * hw, p[1] + ny * hw]);
      right.push([p[0] - nx * hw, p[1] - ny * hw]);
    }
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(left[0][0], left[0][1]);
    for (let i = 1; i < left.length; i++) ctx.lineTo(left[i][0], left[i][1]);
    for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Tapered bamboo/orchid leaf built from quadratic spine
  function drawCalligraphicLeaf(ctx, x0, y0, cx, cy, x1, y1, maxW, color, alpha = 1) {
    const steps = 14;
    const pts = [], ws = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const mt = 1 - t;
      const px = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
      const py = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
      pts.push([px, py]);
      // Bulge around t=0.28 then taper cleanly to sharp needle tip
      const profile = Math.sin(Math.pow(t, 0.72) * Math.PI);
      ws.push(maxW * profile);
    }
    drawBrushStroke(ctx, pts, ws, color, alpha);
  }

  // Half-plane clipped Voronoi polygon generator for authentic 冰裂纹 & 宋瓷开片
  function computeVoronoiCells(x0, y0, w, h, sites) {
    const box = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]];
    const clipHalf = (poly, ax, ay, nx, ny) => {
      const out = [];
      for (let i = 0; i < poly.length; i++) {
        const p1 = poly[i], p2 = poly[(i + 1) % poly.length];
        const d1 = (p1[0] - ax) * nx + (p1[1] - ay) * ny;
        const d2 = (p2[0] - ax) * nx + (p2[1] - ay) * ny;
        if (d1 >= 0) {
          out.push(p1);
          if (d2 < 0) {
            const t = d1 / (d1 - d2);
            out.push([p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t]);
          }
        } else if (d2 >= 0) {
          const t = d1 / (d1 - d2);
          out.push([p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t]);
        }
      }
      return out;
    };
    return sites.map((s, idx) => {
      let poly = box;
      for (let j = 0; j < sites.length; j++) {
        if (j === idx) continue;
        const o = sites[j];
        const mx = (s[0] + o[0]) * 0.5, my = (s[1] + o[1]) * 0.5;
        const nx = s[0] - o[0], ny = s[1] - o[1];
        poly = clipHalf(poly, mx, my, nx, ny);
        if (poly.length < 3) break;
      }
      return poly;
    });
  }

  function makeJitterSites(x0, y0, w, h, cols, rows, rng, jitter = 0.78) {
    const sites = [];
    const cw = w / cols, ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const sx = x0 + (c + 0.5 + (rng() - 0.5) * jitter) * cw;
        const sy = y0 + (r + 0.5 + (rng() - 0.5) * jitter) * ch;
        sites.push([sx, sy]);
      }
    }
    return sites;
  }

  // Geometric classical brocade / lattice patterns
  function drawWanziGrid(ctx, x, y, w, h, unit, color, lw = 2.4) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'square';
    const u = unit;
    for (let gy = y - u; gy < y + h + u; gy += u * 2) {
      for (let gx = x - u; gx < x + w + u; gx += u * 2) {
        const cx = gx + u, cy = gy + u;
        const r = u * 0.5;
        ctx.beginPath();
        // Interlocking swastika-fret (万字不到头)
        ctx.moveTo(cx - u, cy); ctx.lineTo(cx + u, cy);
        ctx.moveTo(cx, cy - u); ctx.lineTo(cx, cy + u);
        ctx.moveTo(cx + r, cy); ctx.lineTo(cx + r, cy - r); ctx.lineTo(cx + u, cy - r);
        ctx.moveTo(cx - r, cy); ctx.lineTo(cx - r, cy + r); ctx.lineTo(cx - u, cy + r);
        ctx.moveTo(cx, cy - r); ctx.lineTo(cx - r, cy - r); ctx.lineTo(cx - r, cy - u);
        ctx.moveTo(cx, cy + r); ctx.lineTo(cx + r, cy + r); ctx.lineTo(cx + r, cy + u);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawHuiwenBorderBand(ctx, x, y, w, h, step, color, lw = 1.6) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'square';
    const n = Math.max(2, Math.floor(w / step));
    const sw = w / n;
    for (let i = 0; i < n; i++) {
      const bx = x + i * sw;
      const p = sw * 0.16;
      const q = h * 0.22;
      ctx.beginPath();
      ctx.moveTo(bx, y + h);
      ctx.lineTo(bx, y);
      ctx.lineTo(bx + sw - p, y);
      ctx.lineTo(bx + sw - p, y + h - q);
      ctx.lineTo(bx + p * 1.6, y + h - q);
      ctx.lineTo(bx + p * 1.6, y + q * 1.3);
      ctx.lineTo(bx + sw - p * 2.5, y + q * 1.3);
      ctx.lineTo(bx + sw - p * 2.5, y + h * 0.56);
      ctx.lineTo(bx + p * 3, y + h * 0.56);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHexLattice(ctx, x, y, w, h, rad, color, lw = 2.2) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    const dx = rad * 1.5;
    const dy = rad * Math.sqrt(3);
    for (let col = -1; col <= Math.ceil(w / dx) + 1; col++) {
      for (let row = -1; row <= Math.ceil(h / dy) + 1; row++) {
        const cx = x + col * dx;
        const cy = y + row * dy + (col % 2 ? dy * 0.5 : 0);
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3;
          const px = cx + Math.cos(a) * rad;
          const py = cy + Math.sin(a) * rad;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Faceted Song mineral mountain silhouette (ZERO sun/moon!)
  function drawSongPeaks(ctx, x0, x1, baseY, peaks, fillTop, fillBot, ridgeCol, shadowCol) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x0, baseY);
    for (const [px, py] of peaks) ctx.lineTo(px, py);
    ctx.lineTo(x1, baseY);
    ctx.closePath();
    const minY = Math.min(...peaks.map(p => p[1]));
    const g = ctx.createLinearGradient(0, minY, 0, baseY);
    g.addColorStop(0, fillTop);
    g.addColorStop(1, fillBot);
    ctx.fillStyle = g;
    ctx.fill();

    // Faceted shaded mountain slopes (斧劈皴 feeling)
    if (shadowCol) {
      ctx.save();
      ctx.clip();
      ctx.fillStyle = shadowCol;
      for (let i = 1; i < peaks.length - 1; i++) {
        const [px, py] = peaks[i];
        const prev = peaks[i - 1], next = peaks[i + 1];
        if (py < prev[1] && py < next[1]) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(next[0], next[1]);
          ctx.lineTo(px + (next[0] - px) * 0.35, baseY);
          ctx.lineTo(px - 12, baseY);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
    }

    if (ridgeCol) {
      ctx.strokeStyle = ridgeCol;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      peaks.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 50 BESPOKE `song_classic` PLATES
   * ───────────────────────────────────────────────────────────────────────── */

  const PLATES = [

    /* ── 01: 四眼线装·磁青白签 (vertical_left, dark) ── */
    {
      id: 'song_01',
      name: '四眼线装·磁青白签',
      layout: 'vertical_left',
      shape: 'binding_4hole',
      pal: { bg: '#1B2D47', ink: '#1D1814', muted: '#52493F', acc: '#C44530', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'silk');

        // Subtle imperial diamond silk damask across cover
        ctx.save();
        ctx.strokeStyle = 'rgba(218,200,158,0.09)';
        ctx.lineWidth = 1;
        for (let y = -40; y < H + 40; y += 36) {
          for (let x = -40; x < W + 40; x += 36) {
            ctx.beginPath();
            ctx.moveTo(x + 18, y); ctx.lineTo(x + 36, y + 18);
            ctx.lineTo(x + 18, y + 36); ctx.lineTo(x, y + 18);
            ctx.closePath();
            ctx.stroke();
          }
        }
        ctx.restore();

        // Woven indigo-gold horizontal sash band across lower third for distinctive tonal massing
        ctx.fillStyle = '#253D5E';
        ctx.fillRect(0, 560, W - 64, 144);
        drawHuiwenBorderBand(ctx, 18, 566, W - 94, 18, 22, 'rgba(224,198,138,0.45)', 1.2);
        drawHuiwenBorderBand(ctx, 18, 682, W - 94, 18, 22, 'rgba(224,198,138,0.45)', 1.2);

        // Blind-embossed classical cartouche emblem on center-right
        ctx.strokeStyle = 'rgba(226,204,154,0.28)';
        ctx.lineWidth = 1.6;
        traceChamferRect(ctx, 248, 182, 210, 290, 22);
        ctx.stroke();
        ctx.lineWidth = 0.9;
        traceChamferRect(ctx, 258, 192, 190, 270, 17);
        ctx.stroke();
        // Delicate gilded ruyi diamond inside center-right emblem
        ctx.strokeStyle = 'rgba(226,204,154,0.34)';
        ctx.beginPath();
        ctx.moveTo(353, 248); ctx.lineTo(405, 327); ctx.lineTo(353, 406); ctx.lineTo(301, 327);
        ctx.closePath(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(353, 270); ctx.lineTo(388, 327); ctx.lineTo(353, 384); ctx.lineTo(318, 327);
        ctx.closePath(); ctx.stroke();

        // Authentic 4-hole thread-bound spine on the right with brocade corner guards
        drawThreadBinding(ctx, 'right', 4, {
          spineW: 64,
          spineStrip: '#142338',
          threadCol: '#F3ECE0',
          cornerCol: '#2E4668',
          cornerEdge: 'rgba(232,212,166,0.42)',
        }, U);

        // Iconic pasted antique ivory xuan paper title slip on vertical_left
        drawTitleSlip(ctx, 'vertical_left', {
          bg: '#F4EDE0',
          border: '#1E2D45',
          inner: '#7C6E58',
          corners: true,
        }, U, rng);

        // Small collector seal in bottom-left margin below slip
        drawChopSeal(ctx, 100, 608, 34, 34, '#C44530', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 02: 康熙六眼·茶宣包角 (vertical_right, light) ── */
    {
      id: 'song_02',
      name: '康熙六眼·茶宣包角',
      layout: 'vertical_right',
      shape: 'binding_6hole',
      pal: { bg: '#EAE0CB', ink: '#221B14', muted: '#5F5343', acc: '#A83828', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Subtle warm aged page-edge border wash
        const edgeG = ctx.createLinearGradient(0, 0, W, 0);
        edgeG.addColorStop(0, 'rgba(130,98,58,0.12)');
        edgeG.addColorStop(0.16, 'rgba(130,98,58,0)');
        edgeG.addColorStop(0.88, 'rgba(130,98,58,0)');
        edgeG.addColorStop(1, 'rgba(130,98,58,0.14)');
        ctx.fillStyle = edgeG;
        ctx.fillRect(0, 0, W, H);

        // Vertical faint woodblock ruled column marks in center field
        ctx.strokeStyle = 'rgba(116,92,62,0.22)';
        ctx.lineWidth = 1;
        for (let x = 140; x <= 368; x += 38) {
          ctx.beginPath(); ctx.moveTo(x, 76); ctx.lineTo(x, 680); ctx.stroke();
        }
        drawDoubleFrame(ctx, 114, 62, 268, 632, 'rgba(92,72,48,0.45)', 'rgba(92,72,48,0.24)', 2.2, 5);

        // Subtle horizontal column divider & archaic collector stamp at lower-center
        ctx.strokeStyle = 'rgba(92,72,48,0.34)';
        ctx.beginPath(); ctx.moveTo(120, 520); ctx.lineTo(376, 520); ctx.stroke();
        drawChopSeal(ctx, 162, 558, 42, 42, '#A83828', 'zhuwen', rng);
        drawChopSeal(ctx, 218, 566, 28, 52, '#A83828', 'baiwen', rng);

        // Authentic Kangxi 6-hole thread binding on LEFT edge with olive-bronze silk corners
        drawThreadBinding(ctx, 'left', 6, {
          spineW: 66,
          spineStrip: '#DFD2B6',
          threadCol: '#7B2F23',
          cornerCol: '#4B5542',
          cornerEdge: 'rgba(242,232,208,0.4)',
          cornerW: 96,
          cornerH: 92,
        }, U);

        // Cream-white xuan title slip on vertical_right with cinnabar double rules
        drawTitleSlip(ctx, 'vertical_right', {
          bg: '#F7F3E8',
          border: '#A83828',
          inner: 'rgba(168,56,40,0.45)',
          corners: true,
        }, U, rng);
        ctx.restore();
      },
    },

    /* ── 03: 函套骨签·织锦书匣 (center, dark) ── */
    {
      id: 'song_03',
      name: '函套骨签·织锦书匣',
      layout: 'center',
      shape: 'bookcase_clasp',
      pal: { bg: '#2B1D21', ink: '#22171A', muted: '#5D4A4F', acc: '#A83B2A', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'silk');

        // Rich damask brocade wrap flaps top and bottom with warm gold woven fret
        ctx.fillStyle = '#3C252B';
        ctx.fillRect(0, 0, W, 212);
        ctx.fillRect(0, 544, W, 212);
        drawWanziGrid(ctx, 16, 16, W - 32, 180, 24, 'rgba(232,196,122,0.28)', 1.6);
        drawWanziGrid(ctx, 16, 560, W - 32, 180, 24, 'rgba(232,196,122,0.28)', 1.6);

        // Horizontal silk flap seam trims with double gilded piping
        ctx.fillStyle = '#1D1215';
        ctx.fillRect(0, 208, W, 10);
        ctx.fillRect(0, 538, W, 10);
        ctx.strokeStyle = '#E5BE70';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 208); ctx.lineTo(W, 208);
        ctx.moveTo(0, 548); ctx.lineTo(W, 548);
        ctx.stroke();

        // Twin carved ivory bone toggle clasps (函套骨签) with radiant silk cords
        const drawBoneClasp = (cy) => {
          ctx.save();
          // Braided ivory-gold silk cord coming from left flap edge
          ctx.strokeStyle = '#EBD08E';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(0, cy - 4); ctx.lineTo(426, cy - 4);
          ctx.moveTo(0, cy + 4); ctx.lineTo(426, cy + 4);
          ctx.stroke();

          // Embroidered silk anchoring tab on left
          ctx.fillStyle = '#6A3840';
          ctx.strokeStyle = '#EBD08E';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(0, cy - 20); ctx.lineTo(98, cy - 20);
          ctx.lineTo(122, cy); ctx.lineTo(98, cy + 20); ctx.lineTo(0, cy + 20);
          ctx.closePath(); ctx.fill(); ctx.stroke();

          // Silk loop around toggle waist
          ctx.strokeStyle = '#E5BE70';
          ctx.lineWidth = 5.5;
          ctx.beginPath();
          ctx.ellipse(448, cy, 26, 12, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Carved ivory bone toggle (象牙别子)
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          U.drawRoundedRect(ctx, 446, cy - 48, 22, 102, 9);
          ctx.fill();
          const boneG = ctx.createLinearGradient(442, cy, 464, cy);
          boneG.addColorStop(0, '#FFFDF5');
          boneG.addColorStop(0.55, '#F2E7CF');
          boneG.addColorStop(1, '#D2C09C');
          ctx.fillStyle = boneG;
          U.drawRoundedRect(ctx, 442, cy - 52, 22, 104, 9);
          ctx.fill();
          ctx.strokeStyle = '#8F7B5B';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          // Cinnabar tie wrap at bone toggle center
          ctx.fillStyle = '#C44530';
          ctx.fillRect(441, cy - 5, 24, 10);
          ctx.restore();
        };
        drawBoneClasp(114);
        drawBoneClasp(642);

        // Authentic pasted antique ivory-xuan slipcase title plaque (函套白纸题签) cleanly enclosing `center`!
        ctx.fillStyle = 'rgba(0,0,0,0.42)';
        traceChamferRect(ctx, 56, 246, 496, 268, 16);
        ctx.fill();

        ctx.fillStyle = '#F5EFE0';
        traceChamferRect(ctx, 48, 238, 504, 274, 16);
        ctx.fill();

        // Crisp double border (外粗内细四周双边) on pasted slipcase plaque
        ctx.strokeStyle = '#382227';
        ctx.lineWidth = 2.6;
        traceChamferRect(ctx, 56, 246, 488, 258, 13);
        ctx.stroke();
        ctx.strokeStyle = '#B84230';
        ctx.lineWidth = 1.1;
        traceChamferRect(ctx, 64, 254, 472, 242, 10);
        ctx.stroke();

        // Tiny subtle vermilion seal mark tucked at bottom-left inside outer plaque frame (outside text center)
        drawChopSeal(ctx, 80, 444, 28, 28, '#A83B2A', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 04: 宋版雕页·黑口鱼尾 (bottom, light) ── */
    {
      id: 'song_04',
      name: '宋版雕页·黑口鱼尾',
      layout: 'bottom',
      shape: 'song_woodblock',
      pal: { bg: '#F2EAD7', ink: '#1B1713', muted: '#5A4F42', acc: '#B83828', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Outer Song woodblock border (四周双边)
        drawDoubleFrame(ctx, 28, 30, W - 56, H - 60, '#221C16', '#221C16', 4.2, 7);

        // Upper printed woodblock register (y=37..468) leaving clean lower colophon space for `bottom`
        const topY = 37, midY = 466;
        ctx.strokeStyle = '#221C16';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(35, midY); ctx.lineTo(W - 35, midY);
        ctx.stroke();

        // Authentic central page-fold spine column (版心: x=276..324)
        ctx.strokeStyle = '#221C16';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(276, topY); ctx.lineTo(276, midY);
        ctx.moveTo(324, topY); ctx.lineTo(324, midY);
        ctx.stroke();

        // Bold Black Mouth (大黑口) at top and bottom of 版心
        ctx.fillStyle = '#1E1915';
        ctx.fillRect(293, topY, 14, 72);
        ctx.fillRect(293, midY - 64, 14, 64);

        // Twin classical Black Fishtails (黑鱼尾) pointing inward
        const drawFishtail = (y, down) => {
          ctx.fillStyle = '#1E1915';
          ctx.beginPath();
          if (down) {
            ctx.moveTo(276, y); ctx.lineTo(324, y);
            ctx.lineTo(324, y + 26); ctx.lineTo(300, y + 14); ctx.lineTo(276, y + 26);
          } else {
            ctx.moveTo(276, y); ctx.lineTo(324, y);
            ctx.lineTo(324, y - 26); ctx.lineTo(300, y - 14); ctx.lineTo(276, y - 26);
          }
          ctx.closePath(); ctx.fill();
        };
        drawFishtail(118, true);
        drawFishtail(392, false);

        // Fine vertical column lines (乌丝栏) left & right of 版心
        const colsL = [76, 116, 156, 196, 236];
        const colsR = [364, 404, 444, 484, 524];
        ctx.strokeStyle = 'rgba(34,28,22,0.52)';
        ctx.lineWidth = 0.9;
        for (const cx of [...colsL, ...colsR]) {
          ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx, midY); ctx.stroke();
        }

        // Crisp stylized Song woodblock carved-glyph impressions inside vertical columns (abstract calligraphy cadence)
        ctx.fillStyle = 'rgba(28,23,18,0.82)';
        const colCenters = [56, 96, 136, 176, 216, 256, 344, 384, 424, 464, 504, 544];
        for (let ci = 0; ci < colCenters.length; ci++) {
          const cx = colCenters[ci];
          const count = 5 + Math.floor(rng() * 6);
          const startRow = ci % 3 === 0 ? 1 : 0;
          for (let r = startRow; r < startRow + count && r < 11; r++) {
            const gy = 62 + r * 34;
            const kind = Math.floor(rng() * 4);
            ctx.fillRect(cx - 8, gy, 16, 2.6);
            if (kind === 0) {
              ctx.fillRect(cx - 1.5, gy - 2, 3, 18);
              ctx.fillRect(cx - 7, gy + 7, 14, 2.2);
              ctx.fillRect(cx - 9, gy + 14, 18, 2.4);
            } else if (kind === 1) {
              ctx.fillRect(cx - 7, gy + 3, 2.4, 12);
              ctx.fillRect(cx + 4.5, gy + 3, 2.4, 12);
              ctx.fillRect(cx - 7, gy + 13, 14, 2.2);
              ctx.fillRect(cx - 3, gy + 7, 6, 2);
            } else if (kind === 2) {
              ctx.fillRect(cx - 6, gy + 5, 12, 2.2);
              ctx.fillRect(cx - 5, gy + 10, 10, 2);
              ctx.fillRect(cx - 1.2, gy + 2, 2.4, 15);
            } else {
              ctx.fillRect(cx - 7, gy + 5, 6, 10);
              ctx.fillRect(cx + 2, gy + 2, 5, 2.2);
              ctx.fillRect(cx + 2, gy + 8, 5, 8);
            }
          }
        }

        // Vermilion Song-edition collector seal tucked neatly in right column base
        drawChopSeal(ctx, 514, 412, 32, 44, '#B83828', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 05: 立轴装裱·青绿绢绫 (top, light) ── */
    {
      id: 'song_05',
      name: '立轴装裱·青绿绢绫',
      layout: 'top',
      shape: 'hanging_scroll',
      pal: { bg: '#DDE6DC', ink: '#1B2822', muted: '#4E6056', acc: '#A94432', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'silk');

        // Upper poetic header panel (诗堂) in clean warm ivory-celadon for `top` safe zone
        ctx.fillStyle = '#F2F0E6';
        ctx.fillRect(28, 22, W - 56, 240);
        ctx.strokeStyle = '#7E9185';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(28, 22, W - 56, 240);

        // Twin silk mounting strips (惊燕带) hanging gracefully at top-left & top-right edge margins (outside text!)
        ctx.fillStyle = '#C7D3C5';
        ctx.fillRect(10, 0, 12, 168);
        ctx.fillRect(W - 22, 0, 12, 168);

        // Silk brocade separator band (隔水) between 诗堂 and painting core
        ctx.fillStyle = '#C2D1C4';
        ctx.fillRect(28, 266, W - 56, 22);
        ctx.strokeStyle = '#6E8376';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(28, 266, W - 56, 22);

        // Inset Song silk landscape painting core (画心: y=296..684) — ZERO SUN/MOON!
        const px = 42, py = 296, pw = W - 84, ph = 386;
        ctx.save();
        ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
        const skyG = ctx.createLinearGradient(0, py, 0, py + ph);
        skyG.addColorStop(0, '#E7E4D3');
        skyG.addColorStop(0.55, '#D7DFD2');
        skyG.addColorStop(1, '#C1D0C4');
        ctx.fillStyle = skyG;
        ctx.fillRect(px, py, pw, ph);

        // Distant faceted mineral blue-green Song peaks (3 overlapping atmospheric planes)
        drawSongPeaks(ctx, px, px + pw, py + 286,
          [[px, py + 230], [115, py + 148], [185, py + 178], [268, py + 96], [344, py + 162], [435, py + 114], [520, py + 176], [px + pw, py + 210]],
          '#5F8885', '#A9BFB5', 'rgba(42,68,66,0.45)', 'rgba(36,64,66,0.28)');

        drawSongPeaks(ctx, px, px + pw, py + 318,
          [[px, py + 252], [94, py + 188], [164, py + 225], [228, py + 168], [312, py + 240], [414, py + 180], [492, py + 212], [px + pw, py + 258]],
          '#375E5B', '#7A998E', 'rgba(26,48,46,0.6)', 'rgba(20,42,42,0.34)');

        // Calm horizontal water ripples at painting base
        ctx.strokeStyle = 'rgba(44,72,68,0.34)';
        ctx.lineWidth = 1.1;
        for (let r = 0; r < 9; r++) {
          const wy = py + 324 + r * 7;
          const x1 = px + 36 + rng() * 140;
          ctx.beginPath(); ctx.moveTo(x1, wy); ctx.lineTo(x1 + 90 + rng() * 160, wy); ctx.stroke();
        }
        // Tiny lakeside timber pavilion silhouette at foot of left peak
        ctx.fillStyle = '#253835';
        ctx.beginPath();
        ctx.moveTo(126, py + 292); ctx.lineTo(148, py + 279); ctx.lineTo(170, py + 292); ctx.closePath(); ctx.fill();
        ctx.fillRect(136, py + 292, 2.5, 16); ctx.fillRect(157, py + 292, 2.5, 16);
        ctx.fillRect(130, py + 306, 36, 3);

        // Tiny vermilion artist seal inside lower-right corner of painting core
        drawChopSeal(ctx, px + pw - 36, py + ph - 44, 22, 30, '#A94432', 'baiwen', rng);
        ctx.restore();

        // Crisp double silk border around painting core
        drawDoubleFrame(ctx, px - 4, py - 4, pw + 8, ph + 8, '#5E7266', '#8DA093', 2, 4);

        // Authentic bottom wooden scroll roller (地轴) with ivory end caps (轴头)
        const rodY = 708;
        const rodG = ctx.createLinearGradient(0, rodY, 0, rodY + 26);
        rodG.addColorStop(0, '#5B3D2C');
        rodG.addColorStop(0.45, '#3E281C');
        rodG.addColorStop(1, '#23150E');
        ctx.fillStyle = rodG;
        ctx.fillRect(36, rodY, W - 72, 24);
        // Ivory end knobs
        ctx.fillStyle = '#EFE6D2';
        U.drawRoundedRect(ctx, 12, rodY - 2, 26, 28, 4); ctx.fill();
        U.drawRoundedRect(ctx, W - 38, rodY - 2, 26, 28, 4); ctx.fill();
        ctx.strokeStyle = '#9C8D74'; ctx.lineWidth = 1;
        ctx.strokeRect(12, rodY - 2, 26, 28);
        ctx.strokeRect(W - 38, rodY - 2, 26, 28);
        ctx.restore();
      },
    },

    /* ── 06: 磁青洒金·写经折本 (vertical_left, dark) ── */
    {
      id: 'song_06',
      name: '磁青洒金·写经折本',
      layout: 'vertical_left',
      shape: 'sutra_gold',
      pal: { bg: '#132038', ink: '#F6E8BE', muted: '#D4C194', acc: '#EDC772', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Luminous gilded accordion-fold sutra leaf panels on right two-thirds (经折泥金叶)
        const folds = [
          { x: 214, w: 118, g0: '#2A4166', g1: '#182A46' },
          { x: 332, w: 118, g0: '#D9BA75', g1: '#B59049' },
          { x: 450, w: 118, g0: '#263C5E', g1: '#162742' },
        ];
        for (let i = 0; i < folds.length; i++) {
          const f = folds[i];
          const fg = ctx.createLinearGradient(f.x, 0, f.x + f.w, 0);
          fg.addColorStop(0, f.g0);
          fg.addColorStop(0.82, f.g1);
          fg.addColorStop(1, '#0D1729');
          ctx.fillStyle = fg;
          ctx.fillRect(f.x, 42, f.w, H - 84);
        }

        // Rich bright gold-leaf flakes (洒金金箔) scattered across indigo zones & gold leaf
        for (let i = 0; i < 240; i++) {
          const fx = rng() * W, fy = rng() * H;
          if (fx > 52 && fx < 184 && fy > 60 && fy < 530 && rng() < 0.8) continue;
          const sz = 2.2 + rng() * 6.5;
          ctx.save();
          ctx.translate(fx, fy);
          ctx.rotate(rng() * Math.PI);
          ctx.fillStyle = rng() < 0.55
            ? `rgba(246,216,136,${0.48 + rng() * 0.45})`
            : `rgba(255,240,192,${0.32 + rng() * 0.48})`;
          ctx.beginPath();
          ctx.moveTo(-sz * 0.6, -sz * 0.3);
          ctx.lineTo(sz * 0.5, -sz * 0.5);
          ctx.lineTo(sz * 0.6, sz * 0.4);
          ctx.lineTo(-sz * 0.4, sz * 0.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Radiant golden carved lotus-petal canopies at top & bottom of right sutra pages
        const drawLotusCanopy = (y0, dir) => {
          ctx.save();
          ctx.fillStyle = '#E8C678';
          ctx.fillRect(218, y0, 346, dir * 74);
          ctx.strokeStyle = '#132038';
          ctx.lineWidth = 2;
          for (let x = 222; x < 556; x += 38) {
            ctx.beginPath();
            ctx.moveTo(x, y0 + dir * 74);
            ctx.quadraticCurveTo(x + 19, y0 + dir * 12, x + 38, y0 + dir * 74);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + 8, y0 + dir * 74);
            ctx.quadraticCurveTo(x + 19, y0 + dir * 34, x + 30, y0 + dir * 74);
            ctx.stroke();
          }
          ctx.restore();
        };
        drawLotusCanopy(48, 1);
        drawLotusCanopy(708, -1);

        // Crisp gilded vertical sutra columns (金丝栏) + bright calligraphy rhythm across right 3 folds
        drawDoubleFrame(ctx, 214, 42, 354, H - 84, '#F2D082', '#132038', 2.8, 6);
        for (let x = 252; x <= 534; x += 38) {
          const isMidGold = x >= 332 && x <= 448;
          ctx.strokeStyle = isMidGold ? 'rgba(20,32,56,0.48)' : 'rgba(242,208,130,0.58)';
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.moveTo(x, 126); ctx.lineTo(x, 630); ctx.stroke();
        }
        for (let x = 233; x <= 550; x += 38) {
          const isMidGold = x >= 332 && x <= 448;
          ctx.fillStyle = isMidGold ? 'rgba(18,30,52,0.78)' : 'rgba(248,224,158,0.82)';
          for (let r = 0; r < 13; r++) {
            if (rng() < 0.12) continue;
            const gy = 142 + r * 36;
            ctx.fillRect(x - 7, gy, 14, 2.2);
            ctx.fillRect(x - 4, gy + 6, 8, 1.8);
            ctx.fillRect(x - 1.2, gy - 1, 2.4, 14);
            ctx.fillRect(x - 6, gy + 12, 12, 2);
          }
        }

        // Deep lapis gold-bordered title slip (泥金题签) on vertical_left
        drawTitleSlip(ctx, 'vertical_left', {
          bg: '#0E192D',
          border: '#EDC772',
          inner: 'rgba(237,199,114,0.52)',
          darkSlip: true,
          corners: true,
        }, U, rng);
        drawChopSeal(ctx, 100, 598, 34, 34, '#C84734', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 07: 竹简编绳·韦编三绝 (bottom_right, light) ── */
    {
      id: 'song_07',
      name: '竹简编绳·韦编三绝',
      layout: 'bottom_right',
      shape: 'bamboo_slips',
      pal: { bg: '#ECE0C9', ink: '#251B11', muted: '#604F3C', acc: '#A43A28', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // 13 vertical carved bamboo slips suspended across upper & left regions
        const slipW = 36, gap = 7;
        const startX = 22;
        for (let i = 0; i < 13; i++) {
          const sx = startX + i * (slipW + gap);
          // Left 2 slips reach almost full height; right slips end cleanly above bottom_right safe zone (y < 462)
          const sh = i < 2 ? 660 + (i % 2) * 18 : 374 + Math.sin(i * 0.7) * 32;
          const sy = 30 + (i % 3) * 5;
          const tone = i % 3 === 0 ? '#D4BA8B' : (i % 3 === 1 ? '#DFC89C' : '#C8AC7B');

          // Cast shadow
          ctx.fillStyle = 'rgba(42,28,12,0.16)';
          ctx.fillRect(sx + 3, sy + 4, slipW, sh);

          // Cylindrical bamboo slat shading
          const bg = ctx.createLinearGradient(sx, 0, sx + slipW, 0);
          bg.addColorStop(0, U.adjustHex(tone, -18));
          bg.addColorStop(0.28, U.adjustHex(tone, 14));
          bg.addColorStop(0.76, tone);
          bg.addColorStop(1, U.adjustHex(tone, -24));
          ctx.fillStyle = bg;
          U.drawRoundedRect(ctx, sx, sy, slipW, sh, 3);
          ctx.fill();
          ctx.strokeStyle = 'rgba(84,60,34,0.45)';
          ctx.lineWidth = 0.9;
          ctx.stroke();

          // Subtle vertical bamboo grain
          ctx.strokeStyle = 'rgba(92,66,38,0.14)';
          for (let g = 7; g < slipW - 5; g += 7) {
            ctx.beginPath(); ctx.moveTo(sx + g, sy + 8); ctx.lineTo(sx + g, sy + sh - 8); ctx.stroke();
          }

          // Archaic dark ink brush ticks inscribed along each slip
          ctx.fillStyle = 'rgba(38,27,17,0.72)';
          const maxRow = Math.floor((sh - 110) / 26);
          for (let r = 0; r < maxRow; r++) {
            const gy = sy + 46 + r * 26;
            if (Math.abs(gy - 122) < 22 || Math.abs(gy - 332) < 22) continue;
            if (rng() < 0.2) continue;
            ctx.fillRect(sx + 10, gy, 16, 2.2);
            ctx.fillRect(sx + 15, gy - 2, 2.5, 11);
            ctx.fillRect(sx + 12, gy + 7, 12, 1.8);
          }
        }

        // Twin braided hemp/silk binding cords (韦编) weaving over all 13 slips
        for (const cordY of [122, 332]) {
          // Cord shadow
          ctx.strokeStyle = 'rgba(30,18,8,0.34)';
          ctx.lineWidth = 7;
          ctx.beginPath(); ctx.moveTo(14, cordY + 3); ctx.lineTo(W - 14, cordY + 3); ctx.stroke();
          // Braided cross-loops at each slip
          for (let i = 0; i < 13; i++) {
            const sx = startX + i * (slipW + gap);
            ctx.strokeStyle = '#6F3324';
            ctx.lineWidth = 4.2;
            ctx.beginPath();
            ctx.moveTo(sx - 4, cordY - 4); ctx.lineTo(sx + slipW + 4, cordY + 4);
            ctx.stroke();
            ctx.strokeStyle = '#8F4734';
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(sx - 4, cordY + 4); ctx.lineTo(sx + slipW + 4, cordY - 4);
            ctx.stroke();
          }
        }

        // Subtle seal and horizontal antique divider above bottom_right safe zone
        ctx.strokeStyle = 'rgba(116,86,52,0.42)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(132, 474); ctx.lineTo(558, 474); ctx.stroke();
        drawChopSeal(ctx, 134, 492, 30, 30, '#A43A28', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 08: 经折屏风·四扇山水 (top_right, dark) ── */
    {
      id: 'song_08',
      name: '经折屏风·四扇山水',
      layout: 'top_right',
      shape: 'folding_screen',
      pal: { bg: '#1B2320', ink: '#F1E8D5', muted: '#B8C2B8', acc: '#D4AC63', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Subtle dark corner timber molding on upper-left flanking top_right safe zone
        ctx.strokeStyle = 'rgba(212,172,99,0.28)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(32, 240); ctx.lineTo(32, 34); ctx.lineTo(102, 34);
        ctx.stroke();
        drawChopSeal(ctx, 50, 56, 30, 44, '#C44B37', 'baiwen', rng);

        // Four-panel folding Chinese scholar screen (四扇围屏) across lower two-thirds (y=280..726)
        const panels = [
          { x0: 28,  x1: 164, yt0: 300, yt1: 278, yb0: 718, yb1: 696, shade: 0 },
          { x0: 164, x1: 300, yt0: 278, yt1: 304, yb0: 696, yb1: 724, shade: -14 },
          { x0: 300, x1: 436, yt0: 304, yt1: 278, yb0: 724, yb1: 696, shade: 6 },
          { x0: 436, x1: 572, yt0: 278, yt1: 302, yb0: 696, yb1: 720, shade: -16 },
        ];

        for (let i = 0; i < panels.length; i++) {
          const p = panels[i];
          ctx.save();
          // Outer rosewood lacquer frame panel
          ctx.beginPath();
          ctx.moveTo(p.x0, p.yt0); ctx.lineTo(p.x1, p.yt1);
          ctx.lineTo(p.x1, p.yb1); ctx.lineTo(p.x0, p.yb0);
          ctx.closePath();
          ctx.fillStyle = U.adjustHex('#33241C', p.shade);
          ctx.fill();
          ctx.strokeStyle = '#C9A45C';
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Inset silk painting face inside each folding leaf
          const ins = 12;
          const iyt0 = p.yt0 + 18, iyt1 = p.yt1 + 18;
          const iyb0 = p.yb0 - 46, iyb1 = p.yb1 - 46;
          ctx.beginPath();
          ctx.moveTo(p.x0 + ins, iyt0); ctx.lineTo(p.x1 - ins, iyt1);
          ctx.lineTo(p.x1 - ins, iyb1); ctx.lineTo(p.x0 + ins, iyb0);
          ctx.closePath();
          ctx.fillStyle = U.adjustHex('#C9C2A8', p.shade);
          ctx.fill();
          ctx.save();
          ctx.clip();

          // Continuous celadon-ink ridge silhouette flowing seamlessly across all 4 panels (NO sun!)
          drawSongPeaks(ctx, 20, 580, 680,
            [[20, 520], [110, 412], [190, 454], [268, 368], [362, 434], [464, 384], [580, 488]],
            U.adjustHex('#3A5952', p.shade), U.adjustHex('#8CA092', p.shade),
            'rgba(232,204,132,0.55)', 'rgba(24,42,38,0.28)');

          // Water horizontal strokes at panel lower third
          ctx.strokeStyle = 'rgba(34,54,48,0.34)';
          ctx.lineWidth = 1;
          for (let wy = 590; wy < 665; wy += 12) {
            ctx.beginPath(); ctx.moveTo(p.x0 + 18, wy); ctx.lineTo(p.x1 - 18, wy); ctx.stroke();
          }
          ctx.restore();

          // Bottom carved apron panel on each screen leaf
          ctx.strokeStyle = 'rgba(212,172,99,0.5)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x0 + ins, iyb0 + 8); ctx.lineTo(p.x1 - ins, iyb1 + 8);
          ctx.stroke();

          // Brass butterfly hinges between adjacent panels
          if (i > 0) {
            ctx.fillStyle = '#D4AC63';
            ctx.fillRect(p.x0 - 5, p.yt0 + 68, 10, 18);
            ctx.fillRect(p.x0 - 5, p.yb0 - 94, 10, 18);
          }
          ctx.restore();
        }
        ctx.restore();
      },
    },

    /* ── 09: 包背金镶玉·双色装 (vertical_right, light) ── */
    {
      id: 'song_09',
      name: '包背金镶玉·双色装',
      layout: 'vertical_right',
      shape: 'gold_in_jade',
      pal: { bg: '#F4F1E8', ink: '#1E211E', muted: '#565A54', acc: '#B23A2A', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Left exposed book-block folded page edges (包背装 spine & layered leaf edges)
        for (let i = 0; i < 6; i++) {
          ctx.strokeStyle = `rgba(110,96,74,${0.14 + i * 0.05})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(10 + i * 4, 16); ctx.lineTo(10 + i * 4, H - 16); ctx.stroke();
        }

        // Iconic Jin-Xiang-Yu (金镶玉): aged amber-gold antique leaf inlaid inside snow-white jade xuan margin!
        const ix = 54, iy = 88, iw = 332, ih = 580;
        // Subtle paste ridge shadow around inlaid antique leaf
        ctx.fillStyle = 'rgba(92,72,42,0.16)';
        ctx.fillRect(ix + 3, iy + 3, iw, ih);

        const inlayG = ctx.createLinearGradient(ix, iy, ix + iw, iy + ih);
        inlayG.addColorStop(0, '#E3CFA4');
        inlayG.addColorStop(0.5, '#D8BF8E');
        inlayG.addColorStop(1, '#CCAF7A');
        ctx.fillStyle = inlayG;
        ctx.fillRect(ix, iy, iw, ih);

        // Delicate antique hairline woodblock border inside the golden inlaid leaf
        drawDoubleFrame(ctx, ix + 18, iy + 18, iw - 36, ih - 36, '#4D3C27', '#7A6344', 2.4, 5);

        // Antique Song printed columns & subtle wormhole/aging beauty marks inside inlaid leaf
        ctx.strokeStyle = 'rgba(77,60,39,0.34)';
        ctx.lineWidth = 0.9;
        for (let cx = ix + 56; cx < ix + iw - 36; cx += 40) {
          ctx.beginPath(); ctx.moveTo(cx, iy + 24); ctx.lineTo(cx, iy + ih - 24); ctx.stroke();
        }
        // Subtle engraved central fishtail fold mark on the inlaid leaf
        ctx.fillStyle = 'rgba(77,60,39,0.55)';
        ctx.fillRect(ix + iw * 0.5 - 3, iy + 24, 6, 48);
        ctx.beginPath();
        ctx.moveTo(ix + iw * 0.5 - 12, iy + 86);
        ctx.lineTo(ix + iw * 0.5 + 12, iy + 86);
        ctx.lineTo(ix + iw * 0.5 + 12, iy + 102);
        ctx.lineTo(ix + iw * 0.5, iy + 94);
        ctx.lineTo(ix + iw * 0.5 - 12, iy + 102);
        ctx.closePath(); ctx.fill();

        // Collector red seals stamped right across the "gold & jade" boundary (骑缝鉴藏印!)
        drawChopSeal(ctx, ix + 10, iy + ih - 72, 34, 34, '#B23A2A', 'baiwen', rng);
        drawChopSeal(ctx, ix + iw - 22, iy + ih - 52, 36, 28, '#B23A2A', 'zhuwen', rng);

        // Crisp jade-white classical title slip on vertical_right
        drawTitleSlip(ctx, 'vertical_right', {
          bg: '#FBF9F2',
          border: '#2B2A26',
          inner: '#8A8476',
          corners: true,
        }, U, rng);
        ctx.restore();
      },
    },

    /* ── 10: 百衲碑帖·乌金拓本 (bottom, dark) ── */
    {
      id: 'song_10',
      name: '百衲碑帖·乌金拓本',
      layout: 'bottom',
      shape: 'stele_rubbing',
      pal: { bg: '#18191B', ink: '#F3ECE0', muted: '#C2B9A7', acc: '#DC533D', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'stone');

        // High-contrast antique Song Wujin Stone Rubbing mounted in pale xuan rubbing-album mat in upper 62%!
        // Broad antique paper album border around the black stone rubbing slab (剪裱拓片装裱!)
        ctx.fillStyle = '#DDD5C4';
        ctx.fillRect(28, 28, W - 56, 434);
        ctx.strokeStyle = '#3A3834';
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, W - 56, 434);

        // Jet-black rubbed limestone stele slab mounted inside the cream album mat (y=50..440)
        const sx = 54, sy = 50, sw = W - 108, sh = 390;
        ctx.fillStyle = '#1B1C1E';
        ctx.fillRect(sx, sy, sw, sh);

        // Weathered white limestone rubbing texture specks inside black stele slab
        for (let i = 0; i < 280; i++) {
          ctx.fillStyle = `rgba(244,238,224,${0.05 + rng() * 0.14})`;
          ctx.fillRect(sx + rng() * sw, sy + rng() * sh, 1.5 + rng() * 5, 1.2 + rng() * 3.5);
        }

        // Bold white-on-black carved Cloud-and-Thunder (云雷纹) stone frieze at top & bottom of slab
        drawHuiwenBorderBand(ctx, sx + 14, sy + 14, sw - 28, 36, 36, '#EFE7D6', 2.6);
        drawHuiwenBorderBand(ctx, sx + 14, sy + sh - 50, sw - 28, 36, 36, '#EFE7D6', 2.6);

        // Carved stele tablet inscription grid (阳文石刻碑文) with crisp white-stone strokes!
        ctx.strokeStyle = '#E8DFCC';
        ctx.lineWidth = 2;
        ctx.strokeRect(sx + 14, sy + 62, sw - 28, sh - 124);

        for (let c = 0; c < 6; c++) {
          const rx = sx + 24 + c * 74;
          ctx.strokeStyle = 'rgba(239,231,214,0.45)';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(rx, sy + 72, 62, sh - 144);
          // Bold carved stone strokes
          ctx.strokeStyle = '#F5EFE0';
          ctx.lineWidth = 3.2;
          for (let r = 0; r < 5; r++) {
            const ry = sy + 84 + r * 44;
            const bx = rx + 12, bw = 38, bh = 30;
            ctx.beginPath();
            ctx.moveTo(bx, ry + 6); ctx.lineTo(bx + bw, ry + 6);
            ctx.moveTo(bx + bw * 0.5, ry); ctx.lineTo(bx + bw * 0.5, ry + bh);
            if ((c + r) % 2 === 0) {
              ctx.rect(bx + 6, ry + 12, bw - 12, 11);
              ctx.moveTo(bx + 2, ry + bh); ctx.lineTo(bx + bw - 2, ry + bh);
            } else {
              ctx.moveTo(bx + 5, ry + 16); ctx.lineTo(bx + bw - 5, ry + 16);
              ctx.moveTo(bx + 8, ry + 6); ctx.lineTo(bx + 8, ry + bh);
              ctx.moveTo(bx + bw - 8, ry + 6); ctx.lineTo(bx + bw - 8, ry + bh);
            }
            ctx.stroke();
          }
        }

        // Dramatic jagged antique white stone fissure cutting cleanly across the black stele
        ctx.strokeStyle = '#EDE5D4';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(156, sy); ctx.lineTo(178, sy + 96); ctx.lineTo(162, sy + 188);
        ctx.lineTo(202, sy + 286); ctx.lineTo(186, sy + sh);
        ctx.stroke();

        // Vermilion collector's chop seals stamped on the cream album margin (骑缝收藏印!)
        drawChopSeal(ctx, 496, 396, 36, 36, '#C83B28', 'baiwen', rng);
        drawChopSeal(ctx, 452, 412, 32, 32, '#C83B28', 'zhuwen', rng);
        ctx.restore();
      },
    },

    /* ── 11: 冰裂花窗·粉墙漏影 (bottom, light) ── */
    {
      id: 'song_11',
      name: '冰裂花窗·粉墙漏影',
      layout: 'bottom',
      shape: 'window_icecrackle',
      pal: { bg: '#F2EFE7', ink: '#1D2022', muted: '#575C5E', acc: '#3B6859', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Subtle Suzhou plaster wall architectural molding line separating upper window bay & lower wall
        ctx.strokeStyle = 'rgba(56,62,64,0.18)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(36, 472); ctx.lineTo(W - 36, 472); ctx.stroke();

        // Wide octagonal Suzhou garden window opening (八角漏窗) in upper half (y=40..448)
        const wx = 58, wy = 42, ww = 484, wh = 402, wc = 66;
        // Deep plaster wall thickness shadow
        ctx.fillStyle = 'rgba(28,34,36,0.14)';
        traceChamferRect(ctx, wx + 6, wy + 8, ww, wh, wc);
        ctx.fill();

        // Dark charcoal-tile window frame rim
        ctx.fillStyle = '#2B3134';
        traceChamferRect(ctx, wx, wy, ww, wh, wc);
        ctx.fill();

        // Inner garden aperture
        ctx.save();
        traceChamferRect(ctx, wx + 18, wy + 18, ww - 36, wh - 36, wc - 10);
        ctx.clip();

        // Soft luminous misty garden courtyard backdrop visible through window
        const g = ctx.createLinearGradient(wx, wy, wx, wy + wh);
        g.addColorStop(0, '#D3E0D6');
        g.addColorStop(0.6, '#BDD0C2');
        g.addColorStop(1, '#9EB5A5');
        ctx.fillStyle = g;
        ctx.fillRect(wx, wy, ww, wh);

        // Delicate bamboo shoots glimpsed behind the ice-crackle window
        ctx.strokeStyle = 'rgba(42,68,56,0.34)';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(190, wy + wh); ctx.quadraticCurveTo(212, 240, 242, wy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(410, wy + wh); ctx.quadraticCurveTo(388, 250, 364, wy); ctx.stroke();
        drawCalligraphicLeaf(ctx, 214, 246, 152, 224, 118, 258, 12, 'rgba(38,66,54,0.38)');
        drawCalligraphicLeaf(ctx, 222, 212, 286, 174, 336, 196, 11, 'rgba(38,66,54,0.36)');
        drawCalligraphicLeaf(ctx, 384, 218, 444, 198, 488, 234, 12, 'rgba(38,66,54,0.34)');

        // Precision Voronoi Ice-Crackle (冰裂纹) wooden lattice bars!
        const sites = makeJitterSites(wx + 12, wy + 12, ww - 24, wh - 24, 6, 5, rng, 0.82);
        const cells = computeVoronoiCells(wx + 12, wy + 12, ww - 24, wh - 24, sites);
        ctx.strokeStyle = '#2B3134';
        ctx.lineWidth = 6.2;
        ctx.lineJoin = 'miter';
        for (const poly of cells) {
          if (poly.length < 3) continue;
          ctx.beginPath();
          poly.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.closePath();
          ctx.stroke();
        }
        // Subtle sunlit timber edge highlight on crackle bars
        ctx.strokeStyle = 'rgba(235,232,222,0.22)';
        ctx.lineWidth = 1.2;
        for (const poly of cells) {
          if (poly.length < 3) continue;
          ctx.beginPath();
          poly.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0] - 1, p[1] - 1) : ctx.lineTo(p[0] - 1, p[1] - 1)));
          ctx.closePath();
          ctx.stroke();
        }
        ctx.restore();

        // Crisp inner bevel trim on octagonal window frame
        ctx.strokeStyle = '#535B5E';
        ctx.lineWidth = 2;
        traceChamferRect(ctx, wx + 18, wy + 18, ww - 36, wh - 36, wc - 10);
        ctx.stroke();
        ctx.restore();
      },
    },

    /* ── 12: 海棠花窗·黛瓦青影 (top, light) ── */
    {
      id: 'song_12',
      name: '海棠花窗·黛瓦青影',
      layout: 'top',
      shape: 'window_begonia',
      pal: { bg: '#EAEBE6', ink: '#1D2224', muted: '#555E61', acc: '#9E3E33', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Architectural horizontal brick drip-course dividing upper wall (top safe zone) & lower garden wall
        ctx.fillStyle = '#31373A';
        ctx.fillRect(0, 268, W, 6);
        ctx.fillStyle = '#D5D8D1';
        ctx.fillRect(0, 274, W, H - 274);

        // Four-lobed classical Begonia Window (海棠花窗) centered in lower bay (cx=300, cy=508)
        const traceBegonia = (cx, cy, rx, ry) => {
          ctx.beginPath();
          const steps = 160;
          for (let i = 0; i <= steps; i++) {
            const a = (i / steps) * Math.PI * 2;
            // Classic 4-lobe quatrefoil modulation with crisp pointed corner cusps
            const lobe = 0.84 + 0.19 * Math.abs(Math.cos(2 * a));
            const px = cx + Math.cos(a) * rx * lobe;
            const py = cy + Math.sin(a) * ry * lobe;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
        };

        // Deep carved plaster recess shadow
        ctx.fillStyle = 'rgba(26,32,34,0.18)';
        traceBegonia(306, 514, 212, 188);
        ctx.fill();

        // Dark grey-tile quatrefoil outer rim
        ctx.fillStyle = '#2B3134';
        traceBegonia(300, 508, 212, 188);
        ctx.fill();

        ctx.save();
        traceBegonia(300, 508, 192, 168);
        ctx.clip();

        // Warm rice-paper backlit interior
        const g = ctx.createLinearGradient(110, 340, 490, 680);
        g.addColorStop(0, '#F5F0E3');
        g.addColorStop(1, '#DDD6C3');
        ctx.fillStyle = g;
        ctx.fillRect(90, 320, 420, 380);

        // Slender silhouette plum branch outside window paper
        drawBrushStroke(ctx,
          [[115, 585], [202, 540], [285, 498], [372, 466], [442, 422]],
          [11, 8.5, 6.2, 4, 1.8], '#3D4447', 0.55);
        drawBrushStroke(ctx,
          [[246, 516], [282, 462], [312, 405]],
          [5.5, 3.6, 1.6], '#3D4447', 0.5);
        // Tiny muted cinnabar blossom accents
        for (const [bx, by] of [[288, 456], [308, 418], [362, 468], [412, 438], [435, 424]]) {
          ctx.fillStyle = 'rgba(158,62,51,0.72)';
          for (let p = 0; p < 5; p++) {
            const pa = (p * Math.PI * 2) / 5;
            ctx.beginPath();
            ctx.arc(bx + Math.cos(pa) * 4.5, by + Math.sin(pa) * 4.5, 3.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Precision timber window mullions (井字细棂) over the paper
        ctx.strokeStyle = '#2B3134';
        ctx.lineWidth = 4;
        for (let gx = 156; gx <= 444; gx += 48) {
          ctx.beginPath(); ctx.moveTo(gx, 320); ctx.lineTo(gx, 696); ctx.stroke();
        }
        for (let gy = 388; gy <= 628; gy += 48) {
          ctx.beginPath(); ctx.moveTo(96, gy); ctx.lineTo(504, gy); ctx.stroke();
        }
        ctx.restore();

        // Crisp inner molding border
        ctx.strokeStyle = '#60686C';
        ctx.lineWidth = 2;
        traceBegonia(300, 508, 192, 168);
        ctx.stroke();
        ctx.restore();
      },
    },

    /* ── 13: 万字锦窗·紫檀雕格 (center, dark) ── */
    {
      id: 'song_13',
      name: '万字锦窗·紫檀雕格',
      layout: 'center',
      shape: 'window_wanzi',
      pal: { bg: '#2B1816', ink: '#F6EAD4', muted: '#D5C0A0', acc: '#E6BC6B', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Luminous warm backlit oiled-window paper glowing brightly behind carved rosewood 万字锦 lattice!
        const glow = ctx.createRadialGradient(300, 378, 90, 300, 378, 430);
        glow.addColorStop(0, '#FAF0D4');
        glow.addColorStop(0.58, '#E7C885');
        glow.addColorStop(1, '#BE904C');
        ctx.fillStyle = glow;
        ctx.fillRect(28, 28, W - 56, H - 56);

        // Crisp dark rosewood carved 万字不到头 interlocking fretwork silhouetted against glowing paper!
        drawWanziGrid(ctx, 28, 28, W - 56, H - 56, 32, '#2C1513', 7.2);
        drawWanziGrid(ctx, 28, 28, W - 56, H - 56, 32, '#78482B', 1.4);

        // Heavy outer ebony-rosewood window sash frame
        drawDoubleFrame(ctx, 20, 20, W - 40, H - 40, '#1B0C0B', '#E6BC6B', 10, 10);

        // Recessed solid ebony-lacquer imperial plaque (紫檀匾额) cleanly enclosing `center` safe zone!
        ctx.fillStyle = 'rgba(0,0,0,0.48)';
        traceChamferRect(ctx, 64, 254, 480, 256, 22);
        ctx.fill();

        ctx.fillStyle = '#20100E';
        traceChamferRect(ctx, 56, 246, 488, 264, 22);
        ctx.fill();

        // Gilded corner scroll brackets & double border on central plaque
        ctx.strokeStyle = '#E6BC6B';
        ctx.lineWidth = 2.6;
        traceChamferRect(ctx, 56, 246, 488, 264, 22);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(230,188,107,0.52)';
        ctx.lineWidth = 1.1;
        traceChamferRect(ctx, 66, 256, 468, 244, 16);
        ctx.stroke();

        // Four gilded brass corner studs on plaque
        for (const [bx, by] of [[78, 268], [522, 268], [78, 488], [522, 488]]) {
          ctx.fillStyle = '#E6BC6B';
          ctx.fillRect(bx - 3.5, by - 3.5, 7, 7);
        }
        ctx.restore();
      },
    },

    /* ── 14: 龟背六角·竹青纱窗 (vertical_left, light) ── */
    {
      id: 'song_14',
      name: '龟背六角·竹青纱窗',
      layout: 'vertical_left',
      shape: 'window_hexagon',
      pal: { bg: '#DDE6DA', ink: '#1A271E', muted: '#4D6153', acc: '#9E402E', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Asymmetric sliding timber lattice door occupying right 2/3 (x=216..568, y=38..718)
        const dx = 216, dy = 38, dw = 352, dh = 680;
        // Door timber frame
        ctx.fillStyle = '#26362C';
        ctx.fillRect(dx, dy, dw, dh);

        // Translucent sunlit silk-screen inside upper & mid door bay (y=56..556)
        const bx = dx + 16, by = dy + 16, bw = dw - 32, bh = 504;
        const g = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
        g.addColorStop(0, '#F3F5EC');
        g.addColorStop(0.65, '#DDE8DA');
        g.addColorStop(1, '#BDD0BD');
        ctx.fillStyle = g;
        ctx.fillRect(bx, by, bw, bh);

        // Soft cast diagonal shadow of garden pine leaves across lower-right screen paper
        ctx.save();
        ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
        drawCalligraphicLeaf(ctx, 560, 420, 440, 385, 330, 445, 22, 'rgba(38,60,46,0.22)');
        drawCalligraphicLeaf(ctx, 550, 468, 430, 452, 315, 510, 20, 'rgba(38,60,46,0.18)');
        drawCalligraphicLeaf(ctx, 540, 360, 455, 315, 368, 345, 16, 'rgba(38,60,46,0.18)');

        // Precision 六角龟背锦 (hexagonal tortoiseshell wooden lattice)
        drawHexLattice(ctx, bx, by, bw, bh, 34, '#26362C', 4.6);
        drawHexLattice(ctx, bx, by, bw, bh, 34, 'rgba(220,234,218,0.28)', 1);
        ctx.restore();

        // Lower carved dark wooden wainscot panel (裙板: y=576..700) with mitered double recess
        ctx.fillStyle = '#1E2C23';
        ctx.fillRect(bx, dy + 536, bw, 128);
        ctx.strokeStyle = 'rgba(196,214,196,0.34)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(bx + 14, dy + 550, bw - 28, 100);
        ctx.strokeRect(bx + 22, dy + 558, bw - 44, 84);

        // Classical ivory-celadon vertical title slip on vertical_left
        drawTitleSlip(ctx, 'vertical_left', {
          bg: '#F4F6EE',
          border: '#26362C',
          inner: '#6A8172',
          corners: true,
        }, U, rng);

        // Subtle red scholar seal below slip
        drawChopSeal(ctx, 100, 600, 34, 34, '#9E402E', 'zhuwen', rng);
        ctx.restore();
      },
    },

    /* ── 15: 步步锦棂·朱漆宫窗 (bottom_right, dark) ── */
    {
      id: 'song_15',
      name: '步步锦棂·朱漆宫窗',
      layout: 'bottom_right',
      shape: 'window_bubujin',
      pal: { bg: '#561D19', ink: '#F7ECD5', muted: '#DEC8A6', acc: '#E6BD6A', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Palace cinnabar window bay occupying top band (y=26..442) & left flank (x=26..108, y=442..724)
        // Step-by-step interlocking Bubujin (步步锦) golden backlit mullions
        const cells = [
          [34, 34, 168, 128], [202, 34, 214, 78], [416, 34, 150, 178],
          [34, 162, 92, 162], [126, 162, 162, 104], [288, 112, 128, 154],
          [202, 112, 86, 50], [126, 266, 214, 82], [340, 266, 112, 164],
          [452, 212, 114, 122], [452, 334, 114, 96], [34, 324, 92, 106],
          [126, 348, 214, 82], [34, 430, 68, 140], [34, 570, 68, 146],
        ];

        // Warm golden palace oil-paper window glow inside each Bubujin cell
        for (let i = 0; i < cells.length; i++) {
          const [cx, cy, cw, ch] = cells[i];
          const g = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
          g.addColorStop(0, i % 2 === 0 ? '#E8C57B' : '#DBB467');
          g.addColorStop(1, '#B8843E');
          ctx.fillStyle = g;
          ctx.fillRect(cx, cy, cw, ch);

          // Inner stepped red lacquer sub-frame inside larger cells (classic 步步锦 double miter)
          ctx.strokeStyle = '#6E231D';
          ctx.lineWidth = 6;
          ctx.strokeRect(cx + 3, cy + 3, cw - 6, ch - 6);
          if (cw > 110 && ch > 80) {
            ctx.strokeStyle = '#4B1612';
            ctx.lineWidth = 3.5;
            ctx.strokeRect(cx + 16, cy + 16, cw - 32, ch - 32);
          }
          // Fine gold pinstripe highlight
          ctx.strokeStyle = 'rgba(247,232,190,0.45)';
          ctx.lineWidth = 1;
          ctx.strokeRect(cx + 8, cy + 8, cw - 16, ch - 16);
        }

        // Heavy carved cinnabar mullion dividers
        ctx.strokeStyle = '#3B110E';
        ctx.lineWidth = 5;
        for (const [cx, cy, cw, ch] of cells) ctx.strokeRect(cx, cy, cw, ch);

        // Deep lacquered palace wainscot sill framing `bottom_right` safe zone cleanly (x=114..574, y=452..728)
        ctx.fillStyle = '#421411';
        ctx.fillRect(114, 452, 460, 276);
        drawDoubleFrame(ctx, 122, 460, 444, 260, '#E6BD6A', 'rgba(230,189,106,0.42)', 2, 5);
        ctx.restore();
      },
    },

    /* ── 16: 秋叶漏窗·银杏疏影 (top_right, light) ── */
    {
      id: 'song_16',
      name: '秋叶漏窗·银杏疏影',
      layout: 'top_right',
      shape: 'window_autumnleaf',
      pal: { bg: '#EFE6D4', ink: '#282017', muted: '#625645', acc: '#B67B28', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Subtle garden wall corner shadow & fine architectural hairline at top-left
        ctx.strokeStyle = 'rgba(84,70,52,0.28)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(36, 36); ctx.lineTo(108, 36); ctx.moveTo(36, 36); ctx.lineTo(36, 150); ctx.stroke();
        drawChopSeal(ctx, 50, 56, 32, 32, '#A63A2A', 'baiwen', rng);

        // Pointed Autumn-Leaf classical Suzhou aperture (秋叶漏窗) positioned in lower-left (cx=268, cy=488)
        const traceLeafWindow = (cx, cy, s) => {
          ctx.beginPath();
          // Tilted slender pointed willow/autumn leaf silhouette
          ctx.moveTo(cx + 158 * s, cy - 178 * s); // upper-right pointed tip
          ctx.bezierCurveTo(cx + 22 * s, cy - 208 * s, cx - 190 * s, cy - 58 * s, cx - 176 * s, cy + 168 * s); // left arc to stem base
          ctx.bezierCurveTo(cx + 28 * s, cy + 196 * s, cx + 206 * s, cy + 48 * s, cx + 158 * s, cy - 178 * s); // right arc back to tip
          ctx.closePath();
        };

        // Cast shadow & dark grey tile rim
        ctx.fillStyle = 'rgba(42,34,24,0.16)';
        traceLeafWindow(264, 496, 1.05);
        ctx.fill();
        ctx.fillStyle = '#38342E';
        traceLeafWindow(256, 488, 1.05);
        ctx.fill();

        // Interior sunlit autumn foliage aperture
        ctx.save();
        traceLeafWindow(256, 488, 0.94);
        ctx.clip();
        const g = ctx.createLinearGradient(80, 320, 440, 680);
        g.addColorStop(0, '#F7EBD0');
        g.addColorStop(0.55, '#E4CA8D');
        g.addColorStop(1, '#C59A4B');
        ctx.fillStyle = g;
        ctx.fillRect(60, 290, 410, 410);

        // Radial carved leaf-vein wrought latticework inside the leaf window
        ctx.strokeStyle = '#38342E';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        // Central curved midrib from bottom-left to upper-right tip
        ctx.moveTo(86, 652);
        ctx.quadraticCurveTo(256, 488, 410, 314);
        ctx.stroke();

        // Branching symmetrical side ribs (叶脉窗棂)
        ctx.lineWidth = 2.8;
        const veinTs = [0.22, 0.4, 0.58, 0.76];
        for (const t of veinTs) {
          const mx = 86 + (410 - 86) * t;
          const my = 652 + (314 - 652) * t;
          const spread = 135 * Math.sin(t * Math.PI);
          ctx.beginPath();
          ctx.moveTo(mx, my); ctx.quadraticCurveTo(mx - spread * 0.45, my - spread * 0.75, mx - spread, my - spread * 0.35);
          ctx.moveTo(mx, my); ctx.quadraticCurveTo(mx + spread * 0.75, my + spread * 0.45, mx + spread * 0.4, my + spread);
          ctx.stroke();
        }

        // Delicate floating ochre ginkgo fan-leaves silhouetted inside
        const drawGinkgo = (gx, gy, sz, rot, col) => {
          ctx.save();
          ctx.translate(gx, gy); ctx.rotate(rot);
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, sz, -Math.PI * 0.85, -Math.PI * 0.54);
          ctx.lineTo(0, -sz * 0.62);
          ctx.arc(0, 0, sz, -Math.PI * 0.46, -Math.PI * 0.15);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = col; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, sz * 0.55); ctx.stroke();
          ctx.restore();
        };
        drawGinkgo(182, 466, 30, -0.5, 'rgba(138,88,24,0.45)');
        drawGinkgo(322, 540, 26, 0.4, 'rgba(138,88,24,0.4)');
        drawGinkgo(266, 396, 22, -0.2, 'rgba(138,88,24,0.36)');
        ctx.restore();

        // Crisp inner molding border
        ctx.strokeStyle = '#736B5E';
        ctx.lineWidth = 2;
        traceLeafWindow(256, 488, 0.94);
        ctx.stroke();

        // Scattered crisp fallen ginkgo leaves on lower-right courtyard ground (well below top_right!)
        ctx.save();
        ctx.fillStyle = '#B88130';
        const fallen = [[466, 560, 24, 0.8], [516, 624, 20, -0.4], [430, 658, 18, 1.3]];
        for (const [fx, fy, fs, fr] of fallen) {
          ctx.save(); ctx.translate(fx, fy); ctx.rotate(fr);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, fs, -Math.PI * 0.85, -Math.PI * 0.54);
          ctx.lineTo(0, -fs * 0.6);
          ctx.arc(0, 0, fs, -Math.PI * 0.46, -Math.PI * 0.15);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        ctx.restore();
        ctx.restore();
      },
    },

    /* ── 17: 菱花扇窗·姑苏水榭 (bottom, dark) ── */
    {
      id: 'song_17',
      name: '菱花扇窗·姑苏水榭',
      layout: 'bottom',
      shape: 'window_fan',
      pal: { bg: '#16282C', ink: '#F0F3EA', muted: '#AFC2BE', acc: '#DFB668', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Suzhou lakeside pavilion folding-fan shaped illuminated aperture (扇形花窗) in upper half
        const cx = 300, cy = 444, rOut = 344, rIn = 126;
        const a0 = -Math.PI * 0.84, a1 = -Math.PI * 0.16;

        const traceFanWindow = (ro, ri) => {
          ctx.beginPath();
          ctx.arc(cx, cy, ro, a0, a1, false);
          ctx.arc(cx, cy, ri, a1, a0, true);
          ctx.closePath();
        };

        // Sculpted teal-jade timber outer molding
        ctx.fillStyle = '#2A474B';
        traceFanWindow(rOut + 16, rIn - 16);
        ctx.fill();
        ctx.strokeStyle = '#DFB668';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Warm glowing lantern-lit rice-paper window interior
        ctx.save();
        traceFanWindow(rOut, rIn);
        ctx.clip();
        const g = ctx.createRadialGradient(cx, cy - 160, 20, cx, cy - 180, 320);
        g.addColorStop(0, '#F5E7C1');
        g.addColorStop(0.65, '#DEC488');
        g.addColorStop(1, '#AE8D52');
        ctx.fillStyle = g;
        ctx.fillRect(0, 40, W, 420);

        // Radiating carved fan-rib wooden mullions (12 ribs + 3 concentric stepped arcs)
        ctx.strokeStyle = '#182B2F';
        ctx.lineWidth = 4.6;
        const ribs = 12;
        for (let i = 1; i < ribs; i++) {
          const a = a0 + ((a1 - a0) * i) / ribs;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
          ctx.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
          ctx.stroke();
        }
        // Concentric arc crossbars with classical stepped diamond cutouts
        ctx.lineWidth = 3.2;
        for (const r of [186, 250, 304]) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, a0, a1, false);
          ctx.stroke();
        }
        // Subtle inner rhombic (菱花) motifs between mid arcs
        ctx.lineWidth = 2;
        for (let i = 0; i < ribs; i++) {
          const am = a0 + ((a1 - a0) * (i + 0.5)) / ribs;
          const aL = a0 + ((a1 - a0) * i) / ribs;
          const aR = a0 + ((a1 - a0) * (i + 1)) / ribs;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(am) * 186, cy + Math.sin(am) * 186);
          ctx.lineTo(cx + Math.cos(aR) * 218, cy + Math.sin(aR) * 218);
          ctx.lineTo(cx + Math.cos(am) * 250, cy + Math.sin(am) * 250);
          ctx.lineTo(cx + Math.cos(aL) * 218, cy + Math.sin(aL) * 218);
          ctx.closePath();
          ctx.stroke();
        }
        ctx.restore();

        // Crisp inner fan outline
        ctx.strokeStyle = '#122024';
        ctx.lineWidth = 5;
        traceFanWindow(rOut, rIn);
        ctx.stroke();

        // Horizontal pavilion timber balustrade beam above `bottom` safe zone (y=454..470)
        ctx.fillStyle = '#0F1C1F';
        ctx.fillRect(32, 452, W - 64, 14);
        ctx.strokeStyle = 'rgba(223,182,104,0.52)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(32, 452, W - 64, 14);
        ctx.restore();
      },
    },

    /* ── 18: 回纹套方·青砖门框 (vertical_right, light) ── */
    {
      id: 'song_18',
      name: '回纹套方·青砖门框',
      layout: 'vertical_right',
      shape: 'window_huiwen',
      pal: { bg: '#E7E3D8', ink: '#1F1F1D', muted: '#575752', acc: '#A23B2B', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'stone');

        // Monumental carved Ming grey-brick doorway bay on left two-thirds (x=34..394, y=42..714)
        const dx = 36, dy = 44, dw = 354, dh = 668;
        ctx.fillStyle = '#4B4F50';
        ctx.fillRect(dx, dy, dw, dh);

        // Stepped carved grey-brick architrave & 回纹 key-fret lintel
        ctx.fillStyle = '#6A6E6D';
        ctx.fillRect(dx + 14, dy + 14, dw - 28, 62);
        drawHuiwenBorderBand(ctx, dx + 22, dy + 24, dw - 44, 42, 34, '#E7E3D8', 2.2);

        // Lower nested 套方锦 (interlocking nested square courtyard door panels)
        const py = dy + 92, ph = dh - 108;
        ctx.fillStyle = '#333738';
        ctx.fillRect(dx + 14, py, dw - 28, ph);

        // Twin closed wooden door leaves with subtle center seam
        const leafW = (dw - 36) * 0.5;
        for (let side = 0; side < 2; side++) {
          const lx = dx + 16 + side * (leafW + 4);
          ctx.fillStyle = side === 0 ? '#595D5B' : '#505452';
          ctx.fillRect(lx, py + 6, leafW, ph - 12);

          // Stepped nested rectangular 套方 carved moldings on each door leaf
          ctx.strokeStyle = '#D9D4C7';
          ctx.lineWidth = 2;
          ctx.strokeRect(lx + 14, py + 24, leafW - 28, 200);
          ctx.strokeRect(lx + 26, py + 36, leafW - 52, 176);
          ctx.strokeRect(lx + 38, py + 58, leafW - 76, 132);

          ctx.strokeRect(lx + 14, py + 250, leafW - 28, 282);
          ctx.strokeRect(lx + 26, py + 262, leafW - 52, 258);
          // Interlocking central diamond medallion inside lower door bay
          const mx = lx + leafW * 0.5, my = py + 391;
          ctx.beginPath();
          ctx.moveTo(mx, my - 56); ctx.lineTo(mx + 38, my);
          ctx.lineTo(mx, my + 56); ctx.lineTo(mx - 38, my);
          ctx.closePath(); ctx.stroke();

          // Antique brass pull plate & square lock-ring near center seam
          const rx = side === 0 ? lx + leafW - 22 : lx + 22;
          ctx.fillStyle = '#C9A258';
          ctx.fillRect(rx - 8, py + 230, 16, 16);
          ctx.strokeStyle = '#C9A258';
          ctx.lineWidth = 2.2;
          ctx.strokeRect(rx - 6, py + 244, 12, 18);
        }

        // Crisp ivory paper title slip on vertical_right
        drawTitleSlip(ctx, 'vertical_right', {
          bg: '#F8F5EC',
          border: '#333738',
          inner: '#7C7F7D',
          corners: true,
        }, U, rng);

        // Vermilion seal below slip on right
        drawChopSeal(ctx, 466, 594, 34, 34, '#A23B2B', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 19: 粉墙黛瓦·马头墙影 (top, light) ── */
    {
      id: 'song_19',
      name: '粉墙黛瓦·马头墙影',
      layout: 'top',
      shape: 'huizhou_gable',
      pal: { bg: '#F4F1EA', ink: '#1B1E21', muted: '#565C61', acc: '#A83C2C', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Helper to draw authentic stepped Huizhou horse-head gable wall (马头墙)
        const drawGableLayer = (steps, wallCol, tileCol, winCol) => {
          ctx.save();
          // Whitewashed plaster gable wall body
          ctx.beginPath();
          ctx.moveTo(steps[0][0], H);
          for (const [sx, sy] of steps) ctx.lineTo(sx, sy);
          ctx.lineTo(steps[steps.length - 1][0], H);
          ctx.closePath();
          ctx.fillStyle = wallCol;
          ctx.fill();

          // Crisp dark charcoal-ink overhanging tile eaves caps (黛瓦翘檐) at every horizontal step!
          ctx.fillStyle = tileCol;
          for (let i = 0; i < steps.length - 1; i++) {
            const [x1, y1] = steps[i];
            const [x2, y2] = steps[i + 1];
            if (Math.abs(y1 - y2) < 2) {
              ctx.beginPath();
              ctx.moveTo(x1 - 12, y1 + 4);
              ctx.lineTo(x1 - 5, y1 - 10);
              ctx.lineTo(x2 + 5, y2 - 10);
              ctx.lineTo(x2 + 12, y2 + 4);
              ctx.closePath();
              ctx.fill();
              // Under-eave crisp shadow band
              ctx.fillStyle = 'rgba(20,24,28,0.16)';
              ctx.fillRect(x1, y1 + 4, x2 - x1, 9);
              ctx.fillStyle = tileCol;
            }
          }

          // Subtle vertical plaster seam lines
          ctx.strokeStyle = 'rgba(30,36,42,0.14)';
          ctx.lineWidth = 1.2;
          for (let i = 0; i < steps.length - 1; i++) {
            if (Math.abs(steps[i][0] - steps[i + 1][0]) < 2) {
              ctx.beginPath();
              ctx.moveTo(steps[i][0], Math.max(steps[i][1], steps[i + 1][1]));
              ctx.lineTo(steps[i][0], H);
              ctx.stroke();
            }
          }

          // Tiny authentic high Huizhou courtyard windows
          if (winCol) {
            ctx.fillStyle = winCol;
            for (const [wx, wy, ww, wh] of winCol.list) {
              ctx.fillRect(wx, wy, ww, wh);
              ctx.strokeStyle = wallCol; ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(wx + ww * 0.5, wy); ctx.lineTo(wx + ww * 0.5, wy + wh);
              ctx.moveTo(wx, wy + wh * 0.5); ctx.lineTo(wx + ww, wy + wh * 0.5);
              ctx.stroke();
            }
          }
          ctx.restore();
        };

        // Far misty slate-grey courtyard gables (y=298..756)
        drawGableLayer([
          [0, 392], [110, 392], [110, 344], [228, 344], [228, 302], [358, 302],
          [358, 356], [472, 356], [472, 316], [600, 316],
        ], '#D5D8D9', '#5A636A', null);

        // Mid-ground darker courtyard gables
        drawGableLayer([
          [0, 444], [86, 444], [86, 396], [198, 396], [198, 456], [312, 456],
          [312, 392], [442, 392], [442, 448], [600, 448],
        ], '#E4E2DB', '#2F363B', {
          list: [[124, 448, 22, 32], [362, 438, 26, 34]],
        });

        // Foreground dramatic sunlit lime-white Huizhou wall with deep jet-black tile caps
        drawGableLayer([
          [0, 566], [134, 566], [134, 514], [276, 514], [276, 470], [418, 470],
          [418, 536], [526, 536], [526, 588], [600, 588],
        ], '#F5F2EB', '#181C20', {
          list: [[332, 536, 30, 44], [192, 580, 26, 38], [456, 608, 24, 34]],
        });

        // Subtle crimson collector seal in lower-left courtyard wall
        drawChopSeal(ctx, 48, 672, 32, 32, '#A83C2C', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 20: 飞檐斗拱·宋式屋脊 (bottom, dark) ── */
    {
      id: 'song_20',
      name: '飞檐斗拱·宋式屋脊',
      layout: 'bottom',
      shape: 'pavilion_eaves',
      pal: { bg: '#151D2B', ink: '#F3EAD7', muted: '#BCC6D2', acc: '#E5BD6A', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Dramatic dawn-lit pale-celadon sky wedge above the sweeping upturned Song pavilion eaves (y=28..356)
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(28, 28); ctx.lineTo(W - 28, 28); ctx.lineTo(W - 28, 174);
        ctx.lineTo(548, 172); ctx.lineTo(496, 134);
        ctx.quadraticCurveTo(224, 286, 28, 324);
        ctx.closePath();
        const skyG = ctx.createLinearGradient(0, 28, 0, 324);
        skyG.addColorStop(0, '#DCE4DF');
        skyG.addColorStop(0.65, '#C4D0CC');
        skyG.addColorStop(1, '#A3B4B5');
        ctx.fillStyle = skyG;
        ctx.fill();
        // Fine horizontal woodblock sky striations inside pale dawn wedge
        ctx.strokeStyle = 'rgba(28,42,58,0.12)';
        ctx.lineWidth = 1;
        for (let sy = 44; sy < 310; sy += 14) {
          ctx.beginPath(); ctx.moveTo(28, sy); ctx.lineTo(W - 28, sy); ctx.stroke();
        }
        ctx.restore();

        // Dramatic Song upturned pavilion roof silhouette sweeping diagonally across upper half (y=86..420)
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(28, 324);
        ctx.quadraticCurveTo(224, 286, 496, 134);
        ctx.lineTo(552, 172);
        ctx.quadraticCurveTo(324, 332, 28, 384);
        ctx.closePath();
        const roofG = ctx.createLinearGradient(60, 140, 480, 380);
        roofG.addColorStop(0, '#3D546B');
        roofG.addColorStop(0.55, '#25384B');
        roofG.addColorStop(1, '#192636');
        ctx.fillStyle = roofG;
        ctx.fill();
        ctx.strokeStyle = '#E5BD6A';
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Crisp gilded cylindrical roof tile lines (筒瓦垄线) fanning along roof curve
        ctx.strokeStyle = 'rgba(242,212,148,0.68)';
        ctx.lineWidth = 1.4;
        for (let i = 1; i <= 16; i++) {
          const t = i / 17;
          const xTop = 28 + (496 - 28) * t;
          const yTop = (1 - t) * (1 - t) * 324 + 2 * (1 - t) * t * 286 + t * t * 134;
          const xBot = 28 + (552 - 28) * t;
          const yBot = (1 - t) * (1 - t) * 384 + 2 * (1 - t) * t * 332 + t * t * 172;
          ctx.beginPath(); ctx.moveTo(xTop, yTop); ctx.lineTo(xBot, yBot); ctx.stroke();
        }

        // Upturned gilded dragon-ridge finial (鸱吻) on upper-right eave tip
        ctx.fillStyle = '#E5BD6A';
        ctx.beginPath();
        ctx.moveTo(494, 134); ctx.lineTo(516, 92); ctx.lineTo(528, 106);
        ctx.lineTo(518, 128); ctx.lineTo(552, 148); ctx.lineTo(546, 168);
        ctx.closePath(); ctx.fill();

        // Tiered bright-ivory & gold Song Dougong timber bracket sets (斗拱) beneath the eave overhang
        const bracketPts = [[116, 366], [234, 342], [352, 298], [454, 240]];
        for (const [bx, by] of bracketPts) {
          ctx.fillStyle = '#D9B66D';
          ctx.strokeStyle = '#151D2B';
          ctx.lineWidth = 1.6;
          ctx.fillRect(bx - 32, by, 64, 11); ctx.strokeRect(bx - 32, by, 64, 11);
          ctx.fillRect(bx - 22, by + 11, 44, 11); ctx.strokeRect(bx - 22, by + 11, 44, 11);
          ctx.fillRect(bx - 13, by + 22, 26, 11); ctx.strokeRect(bx - 13, by + 22, 26, 11);
          // Supporting vermilion-lacquer temple pillar descending cleanly to y=448
          ctx.fillStyle = '#7A2E25';
          ctx.fillRect(bx - 8, by + 33, 16, 448 - (by + 33));
          ctx.strokeStyle = '#E5BD6A';
          ctx.strokeRect(bx - 8, by + 33, 16, 448 - (by + 33));
        }

        // Hanging gilded bronze wind-bell (惊鸟铃) suspended from upturned corner!
        ctx.strokeStyle = '#E5BD6A';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(546, 174); ctx.lineTo(546, 232); ctx.stroke();
        ctx.fillStyle = '#E5BD6A';
        ctx.beginPath();
        ctx.moveTo(535, 258); ctx.lineTo(540, 232); ctx.lineTo(552, 232); ctx.lineTo(557, 258);
        ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(546, 258); ctx.lineTo(546, 298); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(546, 294); ctx.lineTo(556, 318); ctx.lineTo(546, 342); ctx.lineTo(536, 318);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        // Crisp gilded architectural border & plinth rule above `bottom` safe zone
        ctx.strokeStyle = 'rgba(229,189,106,0.68)';
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, W - 56, 424);
        drawChopSeal(ctx, 56, 54, 32, 32, '#B63A28', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 21: 汝窑天青·金丝开片 (vertical_left, light) ── */
    {
      id: 'song_21',
      name: '汝窑天青·金丝开片',
      layout: 'vertical_left',
      shape: 'ru_celadon',
      pal: { bg: '#B4CBC9', ink: '#142224', muted: '#43585A', acc: '#A34832', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'ceramic');

        // Kiln-fired Ru-ware pooled glaze depth vignette (天青釉积釉感)
        const poolG = ctx.createRadialGradient(390, 360, 40, 340, 378, 460);
        poolG.addColorStop(0, 'rgba(224,238,236,0.34)');
        poolG.addColorStop(0.6, 'rgba(130,168,166,0.08)');
        poolG.addColorStop(1, 'rgba(54,82,84,0.34)');
        ctx.fillStyle = poolG;
        ctx.fillRect(0, 0, W, H);

        // Two-tier Voronoi Song ceramic craquelure: primary iron-line (铁线) + secondary gold-thread (金丝)
        const primarySites = makeJitterSites(-20, -20, W + 40, H + 40, 5, 6, rng, 0.85);
        const primaryCells = computeVoronoiCells(-20, -20, W + 40, H + 40, primarySites);

        const secSites = makeJitterSites(-20, -20, W + 40, H + 40, 9, 11, rng, 0.88);
        const secCells = computeVoronoiCells(-20, -20, W + 40, H + 40, secSites);

        // Fine secondary warm-gold craze lines (金丝)
        ctx.strokeStyle = 'rgba(176,136,74,0.38)';
        ctx.lineWidth = 0.85;
        for (const poly of secCells) {
          if (poly.length < 3) continue;
          ctx.beginPath();
          poly.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.closePath();
          ctx.stroke();
        }

        // Bold primary charcoal-iron glaze fissures (铁线开片) with faint translucent glaze bevel
        for (const poly of primaryCells) {
          if (poly.length < 3) continue;
          // Pale glaze highlight beside crack
          ctx.strokeStyle = 'rgba(244,250,248,0.38)';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          poly.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0] + 1.2, p[1] + 1.2) : ctx.lineTo(p[0] + 1.2, p[1] + 1.2)));
          ctx.closePath(); ctx.stroke();

          // Dark iron crack line
          ctx.strokeStyle = 'rgba(42,58,60,0.68)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          poly.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.closePath(); ctx.stroke();
        }

        // Subtle kiln-fired sesame-spur rim marks (芝麻钉支烧印) tucked along right porcelain rim
        ctx.fillStyle = 'rgba(128,108,82,0.52)';
        for (const [sx, sy] of [[492, 650], [528, 662], [508, 686]]) {
          ctx.beginPath(); ctx.ellipse(sx, sy, 4.5, 2.2, 0.4, 0, Math.PI * 2); ctx.fill();
        }

        // Crisp pale moon-white porcelain slip title cartouche on vertical_left
        drawTitleSlip(ctx, 'vertical_left', {
          bg: '#F4F6F1',
          border: '#385456',
          inner: '#7C9798',
          corners: true,
        }, U, rng);

        // Collector red chop seal below slip
        drawChopSeal(ctx, 100, 598, 34, 34, '#A34832', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 22: 哥窑米黄·铁线开片 (center, light) ── */
    {
      id: 'song_22',
      name: '哥窑米黄·铁线开片',
      layout: 'center',
      shape: 'ge_craquelure',
      pal: { bg: '#E2D4B7', ink: '#221B13', muted: '#5D5040', acc: '#9E3C2B', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'ceramic');

        // Ge-ware iron-mouth and iron-foot rim bands (紫口铁足) at very top & bottom edges
        ctx.fillStyle = '#3B322A';
        ctx.fillRect(0, 0, W, 38);
        ctx.fillRect(0, H - 44, W, 44);
        ctx.fillStyle = '#6A5B4B';
        ctx.fillRect(0, 38, W, 6);
        ctx.fillRect(0, H - 50, W, 6);

        // Dense Ge-ware Jin-Si Tie-Xian (金丝铁线) polygonal crackle across body
        const pSites = makeJitterSites(0, 44, W, H - 94, 5, 7, rng, 0.84);
        const pCells = computeVoronoiCells(0, 44, W, H - 94, pSites);
        const gSites = makeJitterSites(0, 44, W, H - 94, 10, 12, rng, 0.86);
        const gCells = computeVoronoiCells(0, 44, W, H - 94, gSites);

        // Amber-gold fine craze network (金丝)
        ctx.strokeStyle = 'rgba(176,120,42,0.52)';
        ctx.lineWidth = 0.9;
        for (const poly of gCells) {
          if (poly.length < 3) continue;
          ctx.beginPath();
          poly.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.closePath(); ctx.stroke();
        }
        // Bold deep charcoal-iron fissures (铁线)
        ctx.strokeStyle = 'rgba(34,27,20,0.72)';
        ctx.lineWidth = 1.9;
        for (const poly of pCells) {
          if (poly.length < 3) continue;
          ctx.beginPath();
          poly.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.closePath(); ctx.stroke();
        }

        // Glazed cream-ivory collector plaque cleanly enclosing `center` safe zone
        ctx.fillStyle = 'rgba(38,28,18,0.22)';
        traceChamferRect(ctx, 64, 256, 480, 252, 20);
        ctx.fill();
        ctx.fillStyle = '#F6F0E1';
        traceChamferRect(ctx, 56, 248, 488, 258, 20);
        ctx.fill();
        ctx.strokeStyle = '#3B322A';
        ctx.lineWidth = 2.4;
        traceChamferRect(ctx, 56, 248, 488, 258, 20);
        ctx.stroke();
        ctx.strokeStyle = '#B88940';
        ctx.lineWidth = 1.1;
        traceChamferRect(ctx, 65, 257, 470, 240, 14);
        ctx.stroke();

        // Top & bottom small collector kiln stamps centered on outer border
        drawChopSeal(ctx, 282, 118, 36, 36, '#9E3C2B', 'zhuwen', rng);
        ctx.restore();
      },
    },

    /* ── 23: 宋梅瓶影·影青瓷韵 (vertical_right, dark) ── */
    {
      id: 'song_23',
      name: '宋梅瓶影·影青瓷韵',
      layout: 'vertical_right',
      shape: 'song_meiping',
      pal: { bg: '#171F24', ink: '#EEF3EE', muted: '#B0C0BC', acc: '#CFE0D5', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Luminous museum-vitrine arched backdrop niche behind the Song Meiping plum vase on left 2/3!
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(46, 676); ctx.lineTo(46, 224);
        ctx.arc(210, 224, 164, Math.PI, 0, false);
        ctx.lineTo(374, 676); ctx.closePath();
        const nicheG = ctx.createLinearGradient(0, 60, 0, 676);
        nicheG.addColorStop(0, '#3D5258');
        nicheG.addColorStop(0.65, '#2B3B41');
        nicheG.addColorStop(1, '#1E2A2F');
        ctx.fillStyle = nicheG;
        ctx.fill();
        ctx.strokeStyle = 'rgba(207,224,213,0.45)';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.restore();

        // Carved rosewood museum display stand beneath vase
        ctx.fillStyle = '#4B3226';
        ctx.fillRect(96, 622, 228, 26);
        ctx.fillRect(114, 648, 24, 28);
        ctx.fillRect(282, 648, 24, 28);
        ctx.strokeStyle = '#DFC48C';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(96, 622, 228, 26);

        // Graceful Song dynasty Meiping (梅瓶) silhouette centered at cx=210, y=214..622
        const cx = 210;
        const traceMeiping = () => {
          ctx.beginPath();
          ctx.moveTo(cx - 26, 214);
          ctx.lineTo(cx + 26, 214);
          ctx.lineTo(cx + 20, 234);
          ctx.bezierCurveTo(cx + 128, 250, cx + 144, 340, cx + 108, 448);
          ctx.bezierCurveTo(cx + 82, 528, cx + 66, 578, cx + 74, 622);
          ctx.lineTo(cx - 74, 622);
          ctx.bezierCurveTo(cx - 66, 578, cx - 82, 528, cx - 108, 448);
          ctx.bezierCurveTo(cx - 144, 340, cx - 128, 250, cx - 20, 234);
          ctx.closePath();
        };

        // Brilliant Qingbai (影青) luminous celadon-white porcelain glaze shading
        const vaseG = ctx.createLinearGradient(cx - 134, 260, cx + 134, 420);
        vaseG.addColorStop(0, '#AEC8C2');
        vaseG.addColorStop(0.26, '#EBF4F0');
        vaseG.addColorStop(0.54, '#FAFDFB');
        vaseG.addColorStop(0.82, '#C2D8D2');
        vaseG.addColorStop(1, '#7D9995');
        ctx.fillStyle = vaseG;
        traceMeiping();
        ctx.fill();

        // Incised Song lotus-petal relief band (刻花仰莲瓣) around lower body of Meiping
        ctx.save();
        traceMeiping();
        ctx.clip();
        ctx.strokeStyle = 'rgba(64,96,94,0.48)';
        ctx.lineWidth = 1.5;
        for (let i = -3; i <= 3; i++) {
          const px = cx + i * 28;
          ctx.beginPath();
          ctx.moveTo(px - 15, 616);
          ctx.quadraticCurveTo(px, 532, px + 15, 616);
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(64,96,94,0.36)';
        ctx.beginPath();
        ctx.moveTo(cx - 125, 290); ctx.quadraticCurveTo(cx, 308, cx + 125, 290);
        ctx.moveTo(cx - 128, 314); ctx.quadraticCurveTo(cx, 332, cx + 128, 314);
        ctx.stroke();
        ctx.restore();

        // Crisp slender silver-ivory winter plum twig emerging from narrow mouth
        drawBrushStroke(ctx,
          [[cx, 214], [cx + 8, 168], [cx - 18, 122], [cx + 14, 76]],
          [5.5, 4.2, 3.2, 1.5], '#EDF4EE', 0.94);
        drawBrushStroke(ctx,
          [[cx - 8, 138], [cx - 68, 108], [cx - 104, 124]],
          [3.6, 2.4, 1.2], '#EDF4EE', 0.9);
        for (const [bx, by] of [[cx + 12, 82], [cx - 24, 118], [cx - 74, 110], [cx - 98, 122]]) {
          ctx.fillStyle = '#E0604A';
          ctx.beginPath(); ctx.arc(bx, by, 4.8, 0, Math.PI * 2); ctx.fill();
        }

        // Deep obsidian celadon-bordered vertical title slip on vertical_right
        drawTitleSlip(ctx, 'vertical_right', {
          bg: '#12191E',
          border: '#CFE0D5',
          inner: 'rgba(207,224,213,0.48)',
          darkSlip: true,
          corners: true,
        }, U, rng);
        drawChopSeal(ctx, 466, 598, 34, 34, '#C84834', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 24: 玉壶春瓶·官窑粉青 (bottom, light) ── */
    {
      id: 'song_24',
      name: '玉壶春瓶·官窑粉青',
      layout: 'bottom',
      shape: 'song_yuhuchun',
      pal: { bg: '#EFEAE0', ink: '#1E2321', muted: '#575E5A', acc: '#4A736A', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Minimalist museum exhibition double hairline frame in upper showcase bay
        ctx.strokeStyle = 'rgba(74,115,106,0.28)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(36, 36, W - 72, 424);

        // Long stepped Ming dark rosewood display stand (长几案) across y=412..444
        ctx.fillStyle = '#2B211B';
        ctx.fillRect(62, 412, 476, 16);
        ctx.fillRect(88, 428, 22, 32);
        ctx.fillRect(490, 428, 22, 32);
        ctx.fillStyle = '#4B392E';
        ctx.fillRect(62, 412, 476, 4);

        // Left vessel: Song pear-shaped Yuhuchun Vase (玉壶春瓶) at cx=226, y=104..412
        const vx = 226;
        ctx.beginPath();
        ctx.moveTo(vx - 44, 108); // flared trumpet mouth left
        ctx.bezierCurveTo(vx - 20, 128, vx - 20, 186, vx - 30, 222); // slender neck
        ctx.bezierCurveTo(vx - 54, 272, vx - 92, 306, vx - 82, 358); // sagging pear belly
        ctx.bezierCurveTo(vx - 76, 386, vx - 52, 400, vx - 50, 412); // flared ring foot
        ctx.lineTo(vx + 50, 412);
        ctx.bezierCurveTo(vx + 52, 400, vx + 76, 386, vx + 82, 358);
        ctx.bezierCurveTo(vx + 92, 306, vx + 54, 272, vx + 30, 222);
        ctx.bezierCurveTo(vx + 20, 186, vx + 20, 128, vx + 44, 108);
        ctx.closePath();

        const g1 = ctx.createLinearGradient(vx - 84, 180, vx + 84, 340);
        g1.addColorStop(0, '#729A91');
        g1.addColorStop(0.32, '#B6CFC8');
        g1.addColorStop(0.65, '#8EB2A9');
        g1.addColorStop(1, '#4E726B');
        ctx.fillStyle = g1;
        ctx.fill();
        ctx.strokeStyle = '#2A433E';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Subtle Guan-ware pale glaze rim & single crackle vein on vase
        ctx.strokeStyle = 'rgba(250,252,248,0.52)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(vx - 40, 111); ctx.lineTo(vx + 40, 111); ctx.stroke();

        // Right vessel: Low Song Guan-ware tripod censer (官窑弦纹三足奁炉) at cx=410, y=312..412
        const cx = 410;
        // Three sculpted cabriole feet
        ctx.fillStyle = '#5F847C';
        ctx.fillRect(cx - 50, 388, 14, 24);
        ctx.fillRect(cx - 7, 392, 14, 20);
        ctx.fillRect(cx + 36, 388, 14, 24);
        // Cylindrical body with classic horizontal bowstring ribs (弦纹)
        const g2 = ctx.createLinearGradient(cx - 64, 316, cx + 64, 392);
        g2.addColorStop(0, '#7AA198');
        g2.addColorStop(0.35, '#C0D6CF');
        g2.addColorStop(0.8, '#81A59D');
        g2.addColorStop(1, '#50726B');
        ctx.fillStyle = g2;
        U.drawRoundedRect(ctx, cx - 64, 318, 128, 74, 8);
        ctx.fill();
        ctx.strokeStyle = '#2A433E';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        // Three carved horizontal bowstring ribs
        ctx.strokeStyle = 'rgba(244,248,244,0.58)';
        ctx.lineWidth = 1.6;
        for (const ry of [336, 354, 372]) {
          ctx.beginPath(); ctx.moveTo(cx - 62, ry); ctx.lineTo(cx + 62, ry); ctx.stroke();
        }

        // Small red catalog seal in upper-right frame corner
        drawChopSeal(ctx, 496, 62, 34, 34, '#A83B2A', 'zhuwen', rng);
        ctx.restore();
      },
    },

    /* ── 25: 太湖供石·皱漏瘦透 (vertical_left, light) ── */
    {
      id: 'song_25',
      name: '太湖供石·皱漏瘦透',
      layout: 'vertical_left',
      shape: 'taihu_rock',
      pal: { bg: '#EBE4D5', ink: '#1F1B17', muted: '#595146', acc: '#A53A2A', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Carved Ming dark rosewood pedestal (几座) on right two-thirds
        ctx.fillStyle = '#31231B';
        ctx.fillRect(268, 616, 232, 26);
        ctx.fillRect(284, 642, 26, 36);
        ctx.fillRect(458, 642, 26, 36);
        ctx.fillRect(298, 654, 172, 10);
        ctx.strokeStyle = '#735B48'; ctx.lineWidth = 1.2;
        ctx.strokeRect(268, 616, 232, 26);

        // Dramatic sculpted Scholar's Taihu Rock (太湖供石 — 皱漏瘦透) on right two-thirds (x=226..556, y=104..618)
        ctx.save();
        ctx.beginPath();
        // Tall, twisting, slender waisted top-heavy Taihu limestone silhouette!
        ctx.moveTo(354, 616);
        ctx.lineTo(318, 566); ctx.lineTo(336, 512); ctx.lineTo(286, 466);
        ctx.lineTo(246, 404); ctx.lineTo(234, 330); ctx.lineTo(278, 276);
        ctx.lineTo(256, 212); ctx.lineTo(308, 152); ctx.lineTo(372, 108);
        ctx.lineTo(426, 134); ctx.lineTo(494, 168); ctx.lineTo(542, 224);
        ctx.lineTo(518, 294); ctx.lineTo(548, 356); ctx.lineTo(492, 412);
        ctx.lineTo(458, 464); ctx.lineTo(480, 526); ctx.lineTo(446, 574);
        ctx.lineTo(424, 616);
        ctx.closePath();

        // Rich mineral ink-wash shading (墨分五色)
        const rockG = ctx.createLinearGradient(236, 120, 540, 600);
        rockG.addColorStop(0, '#4E5150');
        rockG.addColorStop(0.38, '#2F3334');
        rockG.addColorStop(0.75, '#464947');
        rockG.addColorStop(1, '#232627');
        ctx.fillStyle = rockG;
        ctx.fill();

        // Faceted angular light planes & woodcut chisel lines inside rock (皱 / 斧劈皴)
        ctx.save();
        ctx.clip();
        ctx.fillStyle = 'rgba(235,228,213,0.22)';
        const facets = [
          [[308, 152], [372, 108], [398, 206], [326, 232]],
          [[246, 404], [286, 330], [342, 366], [296, 456]],
          [[426, 220], [494, 168], [526, 256], [456, 286]],
          [[388, 462], [458, 464], [472, 540], [394, 526]],
        ];
        for (const f of facets) {
          ctx.beginPath();
          f.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.closePath(); ctx.fill();
        }
        // Crisp angular woodcut contour facets
        ctx.strokeStyle = 'rgba(235,228,213,0.34)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(372, 108); ctx.lineTo(356, 240); ctx.lineTo(410, 326); ctx.lineTo(378, 468); ctx.lineTo(404, 614);
        ctx.moveTo(278, 276); ctx.lineTo(356, 240); ctx.lineTo(494, 168);
        ctx.moveTo(286, 466); ctx.lineTo(378, 468); ctx.lineTo(492, 412);
        ctx.stroke();
        ctx.restore();

        // Iconic hollowed-out through-pores (漏 / 透) punched back to clean xuan paper color!
        const holes = [
          [[348, 254], [386, 236], [404, 272], [374, 298], [336, 284]],
          [[434, 318], [472, 298], [488, 338], [454, 366], [422, 344]],
          [[312, 368], [344, 352], [358, 392], [322, 412], [298, 392]],
          [[388, 496], [418, 488], [424, 526], [392, 538], [376, 514]],
        ];
        for (const hole of holes) {
          ctx.beginPath();
          hole.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.closePath();
          ctx.fillStyle = pal.bg;
          ctx.fill();
          ctx.strokeStyle = '#1F1B17';
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }
        ctx.restore();

        // Authentic parchment title slip on vertical_left
        drawTitleSlip(ctx, 'vertical_left', {
          bg: '#F6F1E6',
          border: '#2A2723',
          inner: '#7A7266',
          corners: true,
        }, U, rng);

        // Vermilion collector seal below slip
        drawChopSeal(ctx, 100, 604, 34, 34, '#A53A2A', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 26: 博古多宝·明式花架 (top, dark) ── */
    {
      id: 'song_26',
      name: '博古多宝·明式花架',
      layout: 'top',
      shape: 'curio_cabinet',
      pal: { bg: '#1D1815', ink: '#F4E8CF', muted: '#C8B89A', acc: '#E5B460', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Asymmetric interlocking Ming scholar's curio cabinet (博古架 / 多宝格) across lower 61% (y=282..724)
        const cx = 34, cy = 282, cw = 532, ch = 440;

        // Warm museum gallery-lit silk backing inside each staggered shelf bay!
        const bayBacks = [
          [cx, cy, 192, 130, '#EAE0C6'],
          [226, cy, 176, 180, '#E2D4B4'],
          [402, cy, 164, 130, '#EFE6CE'],
          [cx, 412, 192, 164, '#DFD0AE'],
          [226, 462, 176, 114, '#EDE3CA'],
          [402, 412, 164, 202, '#E5D8B8'],
          [cx, 576, 132, 146, '#EAE0C6'],
          [166, 576, 236, 146, '#F2EBD6'],
          [402, 614, 164, 108, '#DFD0AE'],
        ];
        for (const [bx, by, bw, bh, bcol] of bayBacks) {
          ctx.fillStyle = bcol;
          ctx.fillRect(bx, by, bw, bh);
        }

        // Crisp dark bronze, celadon, & lacquer curio silhouettes standing cleanly against lit silk bays!
        // Bay 1 (top-left): Song celadon footed bowl
        ctx.fillStyle = '#3B635C';
        ctx.beginPath();
        ctx.moveTo(86, 404); ctx.quadraticCurveTo(80, 360, 132, 360);
        ctx.quadraticCurveTo(184, 360, 178, 404); ctx.closePath(); ctx.fill();
        ctx.fillRect(112, 404, 40, 8);

        // Bay 2 (top-mid): Archaic dark-bronze Gu beaker (青铜觚)
        ctx.fillStyle = '#2B3A35';
        ctx.beginPath();
        ctx.moveTo(282, 316); ctx.lineTo(344, 316);
        ctx.quadraticCurveTo(326, 370, 326, 406); ctx.lineTo(342, 456);
        ctx.lineTo(284, 456); ctx.lineTo(300, 406);
        ctx.quadraticCurveTo(300, 370, 282, 316); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#C99E54'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(298, 386); ctx.lineTo(328, 386); ctx.moveTo(296, 404); ctx.lineTo(330, 404); ctx.stroke();

        // Bay 3 (top-right): Stacked thread-bound classic volumes
        ctx.fillStyle = '#213854'; ctx.fillRect(424, 384, 118, 24);
        ctx.fillStyle = '#8F3226'; ctx.fillRect(432, 360, 104, 22);
        ctx.fillStyle = '#384A3E'; ctx.fillRect(442, 340, 88, 18);

        // Bay 4 (mid-left): Archaic tripod bronze Ding censer (三足鼎)
        ctx.fillStyle = '#332B24';
        ctx.fillRect(98, 536, 11, 36); ctx.fillRect(156, 536, 11, 36);
        U.drawRoundedRect(ctx, 84, 490, 96, 52, 14); ctx.fill();
        ctx.strokeStyle = '#332B24'; ctx.lineWidth = 5;
        ctx.strokeRect(100, 466, 14, 24); ctx.strokeRect(150, 466, 14, 24);

        // Bay 5 (mid-center): Sculpted inkstone & miniature scholar rock
        ctx.fillStyle = '#2A2F32';
        ctx.beginPath();
        ctx.moveTo(268, 572); ctx.lineTo(286, 514); ctx.lineTo(318, 498);
        ctx.lineTo(348, 526); ctx.lineTo(362, 572); ctx.closePath(); ctx.fill();

        // Bay 6 (mid-right): Porcelain scroll jar (画缸) with colorful rolled silk scrolls!
        ctx.fillStyle = '#3B635C'; ctx.fillRect(446, 522, 74, 88);
        ctx.fillStyle = '#9C3828';
        ctx.save(); ctx.translate(466, 456); ctx.rotate(-0.18); ctx.fillRect(0, 0, 16, 78); ctx.restore();
        ctx.fillStyle = '#243C58';
        ctx.save(); ctx.translate(494, 444); ctx.rotate(0.14); ctx.fillRect(0, 0, 16, 90); ctx.restore();

        // Bay 7 & 8 (bottom): Dark Zisha teapot & carved wood brush pot
        ctx.fillStyle = '#522920';
        ctx.beginPath(); ctx.ellipse(288, 672, 42, 32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(270, 634, 36, 10);
        ctx.strokeStyle = '#522920'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(328, 672); ctx.quadraticCurveTo(354, 650, 352, 634); ctx.stroke();
        ctx.beginPath(); ctx.arc(246, 672, 16, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();

        ctx.fillStyle = '#3A281E';
        ctx.fillRect(68, 636, 64, 80);

        // Heavy carved rosewood & brass mitered cabinet frame bars over all bays
        const bars = [
          [cx, 412, 226, 412], [402, 412, cx + cw, 412],
          [226, 462, 402, 462],
          [cx, 576, 402, 576], [402, 614, cx + cw, 614],
          [226, cy, 226, 576], [402, cy, 402, cy + ch],
          [166, 576, 166, cy + ch],
        ];
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#2A1812';
        ctx.strokeRect(cx, cy, cw, ch);
        for (const [x1, y1, x2, y2] of bars) {
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#E5B460';
        ctx.strokeRect(cx, cy, cw, ch);
        for (const [x1, y1, x2, y2] of bars) {
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
        ctx.restore();
      },
    },

    /* ── 27: 古琴七弦·十三徽位 (top, dark) ── */
    {
      id: 'song_27',
      name: '古琴七弦·十三徽位',
      layout: 'top',
      shape: 'guqin_zither',
      pal: { bg: '#221712', ink: '#F4E7CE', muted: '#CCB998', acc: '#E8BF6B', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Subtle classical gold hairline framing upper Qin-room wall (`top` safe zone) & lower Qin table
        drawDoubleFrame(ctx, 22, 22, W - 44, H - 44, 'rgba(232,191,107,0.34)', 'rgba(232,191,107,0.16)', 1.8, 5);

        // Authentic HORIZONTAL Song Zhongni-style Guqin (横置仲尼式枯桐古琴) across middle-lower band (y=356..556)!
        const cy = 456;
        ctx.save();
        ctx.beginPath();
        // Right head (额, x=578) -> notched neck waist (项) -> broad soundboard -> notched waist (腰) -> left tail (凤尾, x=22)
        ctx.moveTo(576, cy - 82);
        ctx.lineTo(506, cy - 88);
        ctx.quadraticCurveTo(494, cy - 72, 466, cy - 72);
        ctx.quadraticCurveTo(438, cy - 72, 424, cy - 94);
        ctx.lineTo(180, cy - 86);
        ctx.quadraticCurveTo(166, cy - 68, 138, cy - 68);
        ctx.quadraticCurveTo(110, cy - 68, 96, cy - 80);
        ctx.lineTo(24, cy - 68);
        ctx.lineTo(24, cy + 68);
        ctx.lineTo(96, cy + 80);
        ctx.quadraticCurveTo(110, cy + 68, 138, cy + 68);
        ctx.quadraticCurveTo(166, cy + 68, 180, cy + 86);
        ctx.lineTo(424, cy + 94);
        ctx.quadraticCurveTo(438, cy + 72, 466, cy + 72);
        ctx.quadraticCurveTo(494, cy + 72, 506, cy + 88);
        ctx.lineTo(576, cy + 82);
        ctx.closePath();

        // Deep drop shadow onto dark lacquer Qin table
        ctx.save();
        ctx.translate(0, 12);
        ctx.fillStyle = 'rgba(0,0,0,0.48)';
        ctx.fill();
        ctx.restore();

        // Luminous burnished golden-paulownia lacquer curved soundboard!
        const qinG = ctx.createLinearGradient(0, cy - 94, 0, cy + 94);
        qinG.addColorStop(0, '#784A24');
        qinG.addColorStop(0.24, '#C89254');
        qinG.addColorStop(0.5, '#E6BA7A');
        qinG.addColorStop(0.76, '#BA8244');
        qinG.addColorStop(1, '#683D1C');
        ctx.fillStyle = qinG;
        ctx.fill();
        ctx.strokeStyle = '#F2DCA0';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Vertical snake-belly lacquer crackle lines (蛇腹断纹) across horizontal paulownia soundboard!
        ctx.save();
        ctx.clip();
        ctx.strokeStyle = 'rgba(40,18,8,0.42)';
        ctx.lineWidth = 1.1;
        for (let cx = 44; cx < 564; cx += 20) {
          ctx.beginPath();
          ctx.moveTo(cx, cy - 100);
          for (let sy = cy - 72; sy <= cy + 100; sy += 26) {
            ctx.lineTo(cx + (rng() - 0.5) * 4.5, sy);
          }
          ctx.stroke();
        }
        ctx.restore();

        // Raised ebony bridge (岳山) on right & dragon-gums tail bridge (龙龈) on left
        ctx.fillStyle = '#23140E';
        ctx.fillRect(534, cy - 68, 14, 136);
        ctx.fillStyle = '#F7F1E2';
        ctx.fillRect(539, cy - 64, 4, 128);
        ctx.fillStyle = '#23140E';
        ctx.fillRect(56, cy - 52, 10, 104);

        // SEVEN taut lustrous ivory-silk strings (冰弦七弦) stretched horizontally across the soundboard!
        for (let s = 0; s < 7; s++) {
          const syR = cy - 45 + s * 15;
          const syL = cy - 36 + s * 12;
          ctx.strokeStyle = 'rgba(24,12,6,0.42)';
          ctx.lineWidth = 2.8 - s * 0.14;
          ctx.beginPath(); ctx.moveTo(66, syL + 2); ctx.lineTo(534, syR + 2); ctx.stroke();

          ctx.strokeStyle = '#FFF9E8';
          ctx.lineWidth = 2.2 - s * 0.14;
          ctx.beginPath(); ctx.moveTo(66, syL); ctx.lineTo(534, syR); ctx.stroke();
        }

        // THIRTEEN authentic mother-of-pearl Hui harmonic studs (十三徽) running along upper soundboard edge!
        const huiRatios = [1/8, 1/6, 1/5, 1/4, 1/3, 2/5, 1/2, 3/5, 2/3, 3/4, 4/5, 5/6, 7/8];
        const strLen = 534 - 66;
        for (let i = 0; i < huiRatios.length; i++) {
          const hx = 534 - strLen * huiRatios[i];
          const hy = cy - 64 + (i * 0.45);
          const r = i === 6 ? 5.4 : 3.8;
          ctx.fillStyle = '#FFFDF5';
          ctx.beginPath(); ctx.arc(hx, hy, r, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#4A2C16'; ctx.lineWidth = 1.2; ctx.stroke();
        }

        // Graceful crimson silk tuning tassels (七枚绒扣流苏) hanging below right forehead of the Guqin!
        for (let t = 0; t < 4; t++) {
          const tx = 488 + t * 18;
          ctx.strokeStyle = '#E8BF6B'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(tx, cy + 84); ctx.lineTo(tx, cy + 122); ctx.stroke();
          ctx.fillStyle = '#D64C36';
          ctx.fillRect(tx - 4, cy + 120, 8, 56 + (t % 2) * 14);
          ctx.fillStyle = '#E8BF6B';
          ctx.fillRect(tx - 5, cy + 116, 10, 7);
        }
        ctx.restore();

        // Vermilion collector seal tucked in lower-left corner below Guqin tail
        drawChopSeal(ctx, 50, 650, 36, 36, '#C84834', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 28: 手谈纹枰·星位落子 (bottom_right, light) ── */
    {
      id: 'song_28',
      name: '手谈纹枰·星位落子',
      layout: 'bottom_right',
      shape: 'go_board',
      pal: { bg: '#E6D1A3', ink: '#221A11', muted: '#5D4D37', acc: '#A33A2A', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Authentic Japanese/Chinese Kaya-wood straight vertical timber grain (榧木直纹棋盘)
        ctx.save();
        for (let x = 0; x < W; x += 6) {
          ctx.strokeStyle = x % 18 === 0 ? 'rgba(136,96,42,0.14)' : 'rgba(136,96,42,0.06)';
          ctx.lineWidth = 1.2 + (x % 12 === 0 ? 0.8 : 0);
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
        }
        ctx.restore();

        // Precision 19-line Go board corner grid spanning upper-left & top (step = 44px)
        const gx0 = 46, gy0 = 46, step = 44;
        const cols = 11, rows = 15;
        ctx.strokeStyle = '#2A2016';
        ctx.lineWidth = 1.4;
        // Horizontal lines (shorter on lower rows so bottom_right safe zone stays spotless!)
        for (let r = 0; r <= rows; r++) {
          const y = gy0 + r * step;
          const maxX = y > 454 ? gx0 + 1.4 * step : gx0 + cols * step;
          ctx.beginPath(); ctx.moveTo(gx0, y); ctx.lineTo(maxX, y); ctx.stroke();
        }
        // Vertical lines (shorter on right columns so bottom_right safe zone stays spotless!)
        for (let c = 0; c <= cols; c++) {
          const x = gx0 + c * step;
          const maxY = x > 110 ? gy0 + 9 * step : gy0 + rows * step;
          ctx.beginPath(); ctx.moveTo(x, gy0); ctx.lineTo(x, maxY); ctx.stroke();
        }
        // Outer board heavy edge rule on top and left
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(gx0, gy0 + rows * step); ctx.lineTo(gx0, gy0); ctx.lineTo(gx0 + cols * step, gy0);
        ctx.stroke();

        // Star points (星位: 3-3, 3-9, 9-3, 9-9)
        ctx.fillStyle = '#231A12';
        for (const [sc, sr] of [[3, 3], [9, 3], [3, 9]]) {
          ctx.beginPath();
          ctx.arc(gx0 + sc * step, gy0 + sr * step, 4.4, 0, Math.PI * 2);
          ctx.fill();
        }

        // Authentic classic Joseki (定式) Go stones — glossy matte black slate & warm shell-white stones
        const stones = [
          [3, 3, 'B'], [5, 2, 'W'], [2, 5, 'W'], [3, 5, 'B'], [2, 4, 'B'],
          [4, 4, 'W'], [5, 4, 'B'], [4, 3, 'W'], [4, 2, 'B'], [6, 3, 'W'],
          [8, 3, 'B'], [9, 4, 'W'], [7, 5, 'B'], [2, 8, 'B'], [3, 8, 'W'],
          [1, 10, 'W'], [1, 12, 'B'],
        ];
        for (const [c, r, side] of stones) {
          const sx = gx0 + c * step, sy = gy0 + r * step, sr = 18.5;
          // Soft cast shadow on wood board
          ctx.fillStyle = 'rgba(34,22,8,0.28)';
          ctx.beginPath(); ctx.arc(sx + 3.2, sy + 4, sr, 0, Math.PI * 2); ctx.fill();

          if (side === 'B') {
            const bg = ctx.createRadialGradient(sx - 6, sy - 6, 2, sx, sy, sr);
            bg.addColorStop(0, '#4E5254');
            bg.addColorStop(0.38, '#232628');
            bg.addColorStop(1, '#101214');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
          } else {
            const wg = ctx.createRadialGradient(sx - 6, sy - 6, 2, sx, sy, sr);
            wg.addColorStop(0, '#FFFDF7');
            wg.addColorStop(0.65, '#EFEAD9');
            wg.addColorStop(1, '#C8BFA8');
            ctx.fillStyle = wg;
            ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(130,116,92,0.45)';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Clean warm framed parchment colophon reserve at `bottom_right`
        U.drawSafePlaque(ctx, 'bottom_right', '#F2E5C4', {
          padX: 16, padY: 16,
          stroke: '#5C482C',
          lineWidth: 1.8,
        });
        ctx.strokeStyle = 'rgba(92,72,44,0.4)';
        ctx.lineWidth = 0.9;
        ctx.strokeRect(122, 482, 446, 238);
        ctx.restore();
      },
    },

    /* ── 29: 博山香炉·篆烟袅袅 (top_right, dark) ── */
    {
      id: 'song_29',
      name: '博山香炉·篆烟袅袅',
      layout: 'top_right',
      shape: 'boshan_censer',
      pal: { bg: '#1A2322', ink: '#F1E8D5', muted: '#BCCAC4', acc: '#E5BC68', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Luminous pale-celadon stone altar table & vertical left silk screen strip (clear of top_right!)
        ctx.fillStyle = '#CAD6CC';
        ctx.fillRect(0, 686, W, 70);
        ctx.fillStyle = '#2D3C39';
        ctx.fillRect(0, 682, W, 6);

        // Sculpted pale-ivory calligraphic incense cloud plumes sweeping gracefully up the entire LEFT flank!
        ctx.save();
        const smokePaths = [
          [[220, 356], [176, 302], [234, 240], [116, 178], [76, 108], [108, 36]],
          [[204, 358], [134, 294], [156, 224], [72, 162], [110, 92], [58, 28]],
          [[236, 354], [254, 296], [192, 246], [96, 212], [54, 146], [82, 66]],
        ];
        for (let p = 0; p < smokePaths.length; p++) {
          const pts = smokePaths[p];
          ctx.strokeStyle = p === 0 ? 'rgba(244,238,220,0.82)' : (p === 1 ? 'rgba(216,228,218,0.58)' : 'rgba(232,196,120,0.45)');
          ctx.lineWidth = p === 0 ? 11 : (p === 1 ? 6 : 3);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length - 1; i++) {
            const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
            const my = (pts[i][1] + pts[i + 1][1]) * 0.5;
            ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
          }
          ctx.stroke();
        }
        ctx.restore();

        // Han/Song Gold-Inlaid Boshanlu (错金博山炉) in lower-left (cx=238, y=336..684)
        const cx = 238;
        const bronzeG = ctx.createLinearGradient(cx - 150, 340, cx + 150, 680);
        bronzeG.addColorStop(0, '#7AA092');
        bronzeG.addColorStop(0.32, '#C8DED4');
        bronzeG.addColorStop(0.65, '#86AA9B');
        bronzeG.addColorStop(1, '#4B6B60');

        // Wide bronze catchment saucer base (承盘)
        ctx.fillStyle = bronzeG;
        ctx.beginPath();
        ctx.moveTo(cx - 172, 640); ctx.lineTo(cx + 172, 640);
        ctx.lineTo(cx + 144, 684); ctx.lineTo(cx - 144, 684);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#E5BC68'; ctx.lineWidth = 2; ctx.stroke();

        // Slender waisted pedestal stem (炉柄)
        ctx.fillStyle = bronzeG;
        ctx.beginPath();
        ctx.moveTo(cx - 30, 548); ctx.lineTo(cx + 30, 548);
        ctx.quadraticCurveTo(cx + 22, 602, cx + 52, 640);
        ctx.lineTo(cx - 52, 640);
        ctx.quadraticCurveTo(cx - 22, 602, cx - 30, 548);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Deep carved hemispherical furnace bowl (炉腹)
        ctx.fillStyle = bronzeG;
        ctx.beginPath();
        ctx.moveTo(cx - 134, 474);
        ctx.bezierCurveTo(cx - 126, 546, cx - 64, 562, cx, 562);
        ctx.bezierCurveTo(cx + 64, 562, cx + 126, 546, cx + 134, 474);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Sculpted tiered conical Penglai mountain lid (博山峰盖) with crisp gilded relief!
        ctx.fillStyle = bronzeG;
        ctx.beginPath();
        ctx.moveTo(cx - 130, 474);
        ctx.lineTo(cx - 102, 430); ctx.lineTo(cx - 84, 442);
        ctx.lineTo(cx - 58, 384); ctx.lineTo(cx - 38, 400);
        ctx.lineTo(cx, 324);
        ctx.lineTo(cx + 38, 400); ctx.lineTo(cx + 58, 384);
        ctx.lineTo(cx + 84, 442); ctx.lineTo(cx + 102, 430);
        ctx.lineTo(cx + 130, 474);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Gold-inlaid mountain contour relief lines & bronze frieze
        ctx.strokeStyle = '#F2D68B';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx - 100, 468); ctx.lineTo(cx - 58, 408); ctx.lineTo(cx - 16, 468);
        ctx.moveTo(cx - 42, 468); ctx.lineTo(cx, 354); ctx.lineTo(cx + 42, 468);
        ctx.moveTo(cx + 16, 468); ctx.lineTo(cx + 58, 408); ctx.lineTo(cx + 100, 468);
        ctx.stroke();

        drawHuiwenBorderBand(ctx, cx - 112, 486, 224, 20, 26, '#233630', 1.6);

        // Tall luminous jade-inlaid antique bronze incense-tool cylinder (箸瓶) standing on right side of table!
        ctx.fillStyle = '#B8CEBE';
        U.drawRoundedRect(ctx, 474, 526, 58, 158, 6); ctx.fill();
        ctx.strokeStyle = '#E5BC68'; ctx.lineWidth = 1.8; ctx.stroke();
        // Brass incense shovel & tongs emerging neatly from cylinder
        ctx.strokeStyle = '#F2D68B'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(494, 526); ctx.lineTo(482, 424); ctx.moveTo(514, 526); ctx.lineTo(524, 438); ctx.stroke();

        drawChopSeal(ctx, 496, 698, 36, 36, '#B83A28', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 30: 葵花铜镜·铭文瑞纹 (top, dark) ── */
    {
      id: 'song_30',
      name: '葵花铜镜·铭文瑞纹',
      layout: 'top',
      shape: 'bronze_mirror',
      pal: { bg: '#162723', ink: '#F2E7CD', muted: '#B8C9C0', acc: '#E5BC68', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Crisp gilded museum showcase box framing lower artifact bay (y=280..726), leaving `top` safe zone spacious!
        drawDoubleFrame(ctx, 28, 280, W - 56, 446, '#DFB664', 'rgba(223,182,104,0.42)', 2.2, 6);

        // Tang/Song Silvered-Bronze Eight-Lobed Malva Mirror (水银沁八出葵花镜) centered in lower bay at (300, 504)
        const cx = 300, cy = 504;
        const traceOctaFlower = (rBase, amp) => {
          ctx.beginPath();
          const steps = 240;
          for (let i = 0; i <= steps; i++) {
            const a = (i / steps) * Math.PI * 2;
            const r = rBase + amp * Math.abs(Math.sin(4 * a));
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
        };

        // Cast drop shadow
        ctx.fillStyle = 'rgba(0,0,0,0.48)';
        traceOctaFlower(186, 28);
        ctx.fill();

        // Luminous polished silvered-bronze mirror outer body (白铜水银沁!)
        const mirG = ctx.createLinearGradient(110, 316, 490, 696);
        mirG.addColorStop(0, '#DCD3B8');
        mirG.addColorStop(0.32, '#F7F1DE');
        mirG.addColorStop(0.65, '#CFC4A4');
        mirG.addColorStop(1, '#989074');
        ctx.fillStyle = mirG;
        traceOctaFlower(180, 27);
        ctx.fill();
        ctx.strokeStyle = '#4B4838';
        ctx.lineWidth = 2.4;
        ctx.stroke();

        // Inner antique verdigris-silver recessed mirror field
        const inG = ctx.createRadialGradient(cx - 24, cy - 24, 18, cx, cy, 168);
        inG.addColorStop(0, '#D4DFD4');
        inG.addColorStop(0.65, '#9AB0A3');
        inG.addColorStop(1, '#587064');
        ctx.fillStyle = inG;
        traceOctaFlower(152, 20);
        ctx.fill();
        ctx.strokeStyle = '#2B3B34';
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Crisp dark-patina sawtooth archaic band (锯齿纹)
        ctx.strokeStyle = '#24342E';
        ctx.lineWidth = 1.8;
        const teeth = 48;
        ctx.beginPath();
        for (let i = 0; i <= teeth; i++) {
          const a = (i / teeth) * Math.PI * 2;
          const r = i % 2 === 0 ? 142 : 126;
          const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.stroke();

        // Octagonal inner auspicious relief frame & 8 cardinal cloud-scroll reliefs
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4 + Math.PI / 8;
          const px = cx + Math.cos(a) * 110, py = cy + Math.sin(a) * 110;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = '#1C2C27'; ctx.lineWidth = 2.6; ctx.stroke();

        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4;
          const x1 = cx + Math.cos(a) * 38, y1 = cy + Math.sin(a) * 38;
          const x2 = cx + Math.cos(a) * 104, y2 = cy + Math.sin(a) * 104;
          ctx.strokeStyle = '#24342E'; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
          const ax = cx + Math.cos(a) * 72, ay = cy + Math.sin(a) * 72;
          const nx = -Math.sin(a) * 15, ny = Math.cos(a) * 15;
          ctx.fillStyle = '#24342E';
          ctx.beginPath(); ctx.arc(ax + nx, ay + ny, 5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(ax - nx, ay - ny, 5, 0, Math.PI * 2); ctx.fill();
        }

        // Central square-framed gilded tortoise-knob mirror boss (镜钮)
        ctx.fillStyle = '#24342E';
        traceChamferRect(ctx, cx - 28, cy - 28, 56, 56, 9);
        ctx.fill();
        ctx.fillStyle = '#EBD08A';
        ctx.fillRect(cx - 14, cy - 14, 28, 28);
        ctx.fillStyle = '#1E2F2A';
        ctx.fillRect(cx - 6, cy - 6, 12, 12);

        // Collector red chop seal tucked in lower-right corner of showcase box
        drawChopSeal(ctx, 514, 668, 34, 34, '#C84834', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 31: 风竹修篁·水墨疏节 (vertical_right, light) ── */
    {
      id: 'song_31',
      name: '风竹修篁·水墨疏节',
      layout: 'vertical_right',
      shape: 'ink_bamboo',
      pal: { bg: '#F3F1E8', ink: '#191D1A', muted: '#535C56', acc: '#B23A2A', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Helper to draw authentic Song calligraphic bamboo culm with crisp nodes (竹节)
        const drawCulm = (xBot, yBot, leanX, segs, segH, thick, col, alpha) => {
          let x = xBot, y = yBot;
          const nodes = [];
          for (let i = 0; i < segs; i++) {
            const nx = x + leanX * (0.75 + i * 0.12);
            const ny = y - segH;
            const w = thick * (1 - i * 0.08);
            // Bamboo internode segment
            drawBrushStroke(ctx, [[x, y], [nx, ny]], [w, w * 0.94], col, alpha);
            // Crisp dark bamboo node ring (竹节)
            ctx.save();
            ctx.globalAlpha = Math.min(1, alpha + 0.15);
            ctx.strokeStyle = col;
            ctx.lineWidth = Math.max(1.8, w * 0.24);
            ctx.beginPath();
            ctx.moveTo(nx - w * 0.72, ny + 2);
            ctx.quadraticCurveTo(nx, ny - 3, nx + w * 0.72, ny + 2);
            ctx.stroke();
            ctx.restore();
            nodes.push([nx, ny]);
            x = nx; y = ny - 3;
          }
          return nodes;
        };

        // Background misty pale-ink stalk (淡墨远竹)
        const farNodes = drawCulm(142, 756, 16, 7, 108, 12, '#6A736D', 0.42);
        // Mid-ground medium-ink stalk
        const midNodes = drawCulm(256, 756, -12, 7, 106, 14, '#363D38', 0.72);
        // Foreground rich dark-ink main culm (焦墨近竹)
        const mainNodes = drawCulm(78, 756, 26, 7, 108, 18, '#1B201D', 0.95);

        // Sweeping wind-blown bamboo leaf clusters (个字/介字点叶) leaning briskly right in autumn breeze!
        const drawBambooCluster = (ox, oy, scale, col, alpha) => {
          // Fine woody twig
          drawBrushStroke(ctx, [[ox, oy], [ox + 48 * scale, oy - 24 * scale]], [2.4 * scale, 1], col, alpha);
          const bx = ox + 36 * scale, by = oy - 18 * scale;
          drawCalligraphicLeaf(ctx, bx, by, bx + 54 * scale, by - 22 * scale, bx + 114 * scale, by + 6 * scale, 14 * scale, col, alpha);
          drawCalligraphicLeaf(ctx, bx, by, bx + 42 * scale, by + 10 * scale, bx + 92 * scale, by + 48 * scale, 13 * scale, col, alpha);
          drawCalligraphicLeaf(ctx, bx + 6 * scale, by - 4 * scale, bx + 60 * scale, by - 44 * scale, bx + 124 * scale, by - 28 * scale, 11 * scale, col, alpha * 0.92);
          drawCalligraphicLeaf(ctx, bx - 6 * scale, by + 4 * scale, bx + 14 * scale, by + 34 * scale, bx + 38 * scale, by + 76 * scale, 11 * scale, col, alpha * 0.85);
        };

        // Place expressive asymmetric leaf clusters across left two-thirds (keeping vertical_right clean!)
        drawBambooCluster(farNodes[3][0], farNodes[3][1], 0.9, '#6A736D', 0.42);
        drawBambooCluster(farNodes[5][0], farNodes[5][1], 0.85, '#6A736D', 0.38);

        drawBambooCluster(midNodes[2][0], midNodes[2][1], 0.95, '#363D38', 0.74);
        drawBambooCluster(midNodes[4][0], midNodes[4][1], 1.0, '#363D38', 0.76);

        drawBambooCluster(mainNodes[1][0], mainNodes[1][1], 1.05, '#1A1F1C', 0.94);
        drawBambooCluster(mainNodes[3][0], mainNodes[3][1], 1.15, '#1A1F1C', 0.96);
        drawBambooCluster(mainNodes[5][0], mainNodes[5][1], 1.0, '#1A1F1C', 0.92);

        // Collector red chop seal tucked near lower-left culm base
        drawChopSeal(ctx, 44, 654, 34, 34, '#B23A2A', 'baiwen', rng);

        // Classical ivory title slip on vertical_right with cinnabar double frame
        drawTitleSlip(ctx, 'vertical_right', {
          bg: '#FAF8F0',
          border: '#1E2420',
          inner: '#B23A2A',
          corners: true,
        }, U, rng);
        ctx.restore();
      },
    },

    /* ── 32: 寒梅老干·朱砂点蕊 (vertical_left, light) ── */
    {
      id: 'song_32',
      name: '寒梅老干·朱砂点蕊',
      layout: 'vertical_left',
      shape: 'winter_plum',
      pal: { bg: '#F0ECE3', ink: '#1E1A18', muted: '#5A524C', acc: '#BA3628', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Gnarled calligraphic winter plum trunk sweeping angularly from right edge across right 2/3!
        drawBrushStroke(ctx,
          [[600, 560], [510, 492], [442, 466], [362, 390], [326, 304], [252, 232], [220, 148]],
          [26, 21, 16, 13, 9.5, 6.5, 2.8], '#221E1B', 0.94);

        // Sharp angular upward & downward secondary plum shoots (铁干铜枝)
        drawBrushStroke(ctx,
          [[442, 466], [488, 362], [534, 254], [556, 152]],
          [11, 7.8, 4.6, 1.8], '#25201D', 0.9);
        drawBrushStroke(ctx,
          [[362, 390], [298, 458], [244, 540], [224, 616]],
          [9.5, 6.4, 3.8, 1.5], '#282320', 0.86);
        drawBrushStroke(ctx,
          [[326, 304], [386, 246], [428, 168], [456, 94]],
          [7.2, 4.8, 2.8, 1.2], '#2B2522', 0.84);
        drawBrushStroke(ctx,
          [[488, 362], [412, 336], [374, 344]],
          [5.2, 3.2, 1.4], '#2E2824', 0.8);
        drawBrushStroke(ctx,
          [[298, 458], [358, 524], [416, 588], [472, 650]],
          [5.8, 4.0, 2.4, 1.2], '#332C28', 0.78);

        // Crisp 5-petal cinnabar plum blossoms & tiny crimson buds (朱砂点梅 — crisp tiny blossoms, zero orbs!)
        const drawPlumFlower = (bx, by, sz, open) => {
          ctx.save();
          if (open) {
            for (let p = 0; p < 5; p++) {
              const a = (p * Math.PI * 2) / 5 - Math.PI * 0.5;
              ctx.fillStyle = p % 2 === 0 ? '#BA3628' : '#CA4736';
              ctx.beginPath();
              ctx.arc(bx + Math.cos(a) * sz * 0.72, by + Math.sin(a) * sz * 0.72, sz * 0.54, 0, Math.PI * 2);
              ctx.fill();
            }
            // Pale gold stamen dot in flower center
            ctx.fillStyle = '#F2DCA6';
            ctx.beginPath(); ctx.arc(bx, by, sz * 0.28, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = '#B83224';
            ctx.beginPath(); ctx.arc(bx, by, sz * 0.55, 0, Math.PI * 2); ctx.fill();
            // Dark calyx cup
            ctx.fillStyle = '#251E1A';
            ctx.fillRect(bx - sz * 0.4, by + sz * 0.25, sz * 0.8, sz * 0.35);
          }
          ctx.restore();
        };

        const blooms = [
          [242, 198, 11, true], [224, 154, 8, false], [282, 260, 12, true],
          [382, 242, 10, true], [430, 168, 11, true], [454, 108, 8, false],
          [492, 344, 12, true], [534, 256, 10, true], [552, 168, 8, false],
          [512, 298, 9, false], [268, 502, 11, true], [234, 568, 9, true],
          [226, 610, 7, false], [374, 538, 10, true], [442, 618, 9, true],
          [396, 338, 9, true], [344, 412, 8, false],
        ];
        for (const [bx, by, sz, open] of blooms) drawPlumFlower(bx, by, sz, open);

        // Snow-xuan bordered title slip on vertical_left
        drawTitleSlip(ctx, 'vertical_left', {
          bg: '#F8F5EE',
          border: '#251F1C',
          inner: '#BA3628',
          corners: true,
        }, U, rng);

        // Collector red chop seal below slip
        drawChopSeal(ctx, 100, 598, 34, 34, '#BA3628', 'zhuwen', rng);
        ctx.restore();
      },
    },

    /* ── 33: 青绿叠嶂·千里江山 (top, light) ── */
    {
      id: 'song_33',
      name: '青绿叠嶂·千里江山',
      layout: 'top',
      shape: 'bluegreen_peaks',
      pal: { bg: '#EAE1CA', ink: '#1B2526', muted: '#525E5B', acc: '#28646E', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'silk');

        // Subtle antique scroll silk framing lines
        drawDoubleFrame(ctx, 20, 20, W - 40, H - 40, 'rgba(92,78,54,0.34)', 'rgba(92,78,54,0.18)', 1.8, 5);

        // Homage to Wang Ximeng's Blue-Green Landscape (千里江山图) — ZERO SUN, ZERO MOON!
        // Layer 1 (far mineral azurite ridge, y=282..540)
        drawSongPeaks(ctx, 25, W - 25, 560,
          [[25, 420], [92, 338], [164, 376], [254, 286], [336, 358], [424, 294], [508, 366], [W - 25, 396]],
          '#2E667A', '#8DA79D', '#C9A862', 'rgba(22,56,70,0.28)');

        // Layer 2 (mid malachite-green & warm ochre-foot ridge, y=346..630)
        drawSongPeaks(ctx, 25, W - 25, 636,
          [[25, 488], [76, 412], [148, 466], [218, 362], [304, 444], [388, 354], [478, 428], [546, 384], [W - 25, 444]],
          '#2E7464', '#C4A876', '#D4B26A', 'rgba(20,66,56,0.32)');

        // Winding pale silk river inlet between mid & foreground cliffs
        ctx.fillStyle = '#E6DFC9';
        ctx.beginPath();
        ctx.moveTo(25, 566);
        ctx.quadraticCurveTo(220, 524, 392, 578);
        ctx.quadraticCurveTo(494, 606, W - 25, 562);
        ctx.lineTo(W - 25, 650); ctx.lineTo(25, 650);
        ctx.closePath(); ctx.fill();

        // Layer 3 (foreground rich azurite + ochre rocky promontory on left & right banks)
        drawSongPeaks(ctx, 25, 370, H - 25,
          [[25, 540], [88, 496], [164, 546], [248, 524], [334, 602], [370, H - 25]],
          '#1F4D5C', '#B6915E', '#D8B76E', 'rgba(14,38,48,0.36)');

        drawSongPeaks(ctx, 358, W - 25, H - 25,
          [[358, H - 25], [428, 588], [496, 542], [546, 570], [W - 25, 520]],
          '#255E54', '#BA9864', '#D8B76E', 'rgba(16,46,40,0.36)');

        // Tiny delicate wooden arched bridge connecting the two banks across the river inlet!
        ctx.strokeStyle = '#3B281B';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(318, 594); ctx.quadraticCurveTo(368, 566, 418, 596); ctx.stroke();
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(324, 586); ctx.quadraticCurveTo(368, 560, 412, 588); ctx.stroke();

        // Fine golden water ripples in lower river
        ctx.strokeStyle = 'rgba(72,96,94,0.34)';
        ctx.lineWidth = 1;
        for (let wy = 638; wy <= 708; wy += 14) {
          ctx.beginPath(); ctx.moveTo(270, wy); ctx.lineTo(445, wy); ctx.stroke();
        }

        // Tiny collector red seal tucked in bottom-right corner
        drawChopSeal(ctx, 514, 672, 30, 30, '#A83A28', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 34: 孤舟蓑笠·寒江横波 (bottom, light) ── */
    {
      id: 'song_34',
      name: '孤舟蓑笠·寒江横波',
      layout: 'bottom',
      shape: 'lone_skiff',
      pal: { bg: '#E9EDE8', ink: '#1A2224', muted: '#525F62', acc: '#A53D2C', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Ma Yuan "One-Corner" (马一角) sweeping dark ink cliff descending from upper-left!
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(316, 0);
        ctx.lineTo(256, 72); ctx.lineTo(212, 134); ctx.lineTo(148, 212);
        ctx.lineTo(114, 296); ctx.lineTo(66, 332); ctx.lineTo(0, 344);
        ctx.closePath();
        const cliffG = ctx.createLinearGradient(0, 0, 260, 320);
        cliffG.addColorStop(0, '#1C2427');
        cliffG.addColorStop(0.6, '#364348');
        cliffG.addColorStop(1, '#68767A');
        ctx.fillStyle = cliffG;
        ctx.fill();

        // Axe-cut rock facet strokes (斧劈皴) along the cliff edge
        ctx.strokeStyle = 'rgba(233,237,232,0.34)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(220, 26); ctx.lineTo(140, 128);
        ctx.moveTo(168, 86); ctx.lineTo(84, 198);
        ctx.moveTo(120, 174); ctx.lineTo(44, 272);
        ctx.stroke();

        // Overhanging gnarled pine limb reaching out from the cliff toward right
        drawBrushStroke(ctx,
          [[136, 178], [218, 166], [308, 186], [374, 176]],
          [11, 7.5, 4.5, 1.8], '#1D2528', 0.9);
        // Subtle pine needle tufts along overhanging bough
        for (const [nx, ny] of [[246, 166], [298, 182], [344, 174], [372, 174]]) {
          ctx.strokeStyle = '#232C30';
          ctx.lineWidth = 1.3;
          for (let a = -2.3; a <= -0.8; a += 0.25) {
            ctx.beginPath(); ctx.moveTo(nx, ny);
            ctx.lineTo(nx + Math.cos(a) * 26, ny + Math.sin(a) * 24);
            ctx.stroke();
          }
        }
        ctx.restore();

        // Vast tranquil horizontal river ripple brushstrokes across middle expanse (y=320..448)
        ctx.strokeStyle = 'rgba(54,68,72,0.28)';
        ctx.lineWidth = 1.3;
        const waves = [
          [156, 336, 310], [340, 354, 520], [88, 378, 240], [280, 396, 548],
          [110, 418, 412], [440, 424, 560], [186, 444, 484],
        ];
        for (const [x1, wy, x2] of waves) {
          ctx.beginPath(); ctx.moveTo(x1, wy); ctx.lineTo(x2, wy); ctx.stroke();
        }

        // Crisp iconic solitary wooden fishing skiff with hooded fisherman (孤舟蓑笠) at (382, 384)
        const bx = 382, by = 384;
        ctx.fillStyle = '#1B2326';
        ctx.beginPath();
        ctx.moveTo(bx - 66, by - 4);
        ctx.quadraticCurveTo(bx - 52, by + 12, bx - 30, by + 13);
        ctx.lineTo(bx + 36, by + 13);
        ctx.quadraticCurveTo(bx + 56, by + 10, bx + 72, by - 8); // upturned wooden bow!
        ctx.quadraticCurveTo(bx + 42, by + 2, bx, by + 3);
        ctx.quadraticCurveTo(bx - 42, by + 2, bx - 66, by - 4);
        ctx.closePath();
        ctx.fill();

        // Hooded straw-cloak fisherman silhouette (蓑笠翁) seated at stern with fishing rod!
        ctx.beginPath();
        ctx.moveTo(bx - 24, by + 2);
        ctx.quadraticCurveTo(bx - 16, by - 22, bx - 4, by - 22);
        ctx.quadraticCurveTo(bx + 8, by - 22, bx + 12, by + 2);
        ctx.closePath(); ctx.fill();
        // Conical bamboo rain hat (斗笠)
        ctx.beginPath();
        ctx.moveTo(bx - 24, by - 20); ctx.lineTo(bx - 5, by - 34); ctx.lineTo(bx + 14, by - 20);
        ctx.closePath(); ctx.fill();
        // Slender bamboo fishing pole extending gracefully forward
        ctx.strokeStyle = '#1B2326';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(bx + 4, by - 12); ctx.quadraticCurveTo(bx + 58, by - 36, bx + 104, by - 28); ctx.stroke();
        ctx.strokeStyle = 'rgba(27,35,38,0.45)';
        ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(bx + 104, by - 28); ctx.lineTo(bx + 104, by + 18); ctx.stroke();

        // Vermilion collector seal in upper-right sky
        drawChopSeal(ctx, 514, 58, 32, 44, '#A53D2C', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 35: 古松虬枝·版画针影 (bottom_right, dark) ── */
    {
      id: 'song_35',
      name: '古松虬枝·版画针影',
      layout: 'bottom_right',
      shape: 'woodcut_pine',
      pal: { bg: '#18211E', ink: '#F1EAD8', muted: '#B8C6BC', acc: '#E5BC68', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Bold Ming Hui-school Woodblock Print (徽派阳刻松柏版画): luminous upper-left woodcut pine canopy!
        drawDoubleFrame(ctx, 22, 22, W - 44, H - 44, '#DFB664', 'rgba(223,182,100,0.34)', 2.4, 5);

        // Luminous carved ivory-parchment ancient pine trunk & overarching gnarled limbs!
        drawBrushStroke(ctx,
          [[52, 728], [84, 580], [66, 434], [108, 286], [198, 200], [332, 174], [456, 148], [546, 176]],
          [52, 42, 34, 26, 20, 14, 9, 4], '#DFD3B6', 1);
        // Carved dark woodcut bark scales (松鳞刀痕) etched into the bright ivory pine bark
        ctx.strokeStyle = '#1B2521';
        ctx.lineWidth = 2.4;
        const barkPts = [
          [66, 680], [76, 610], [72, 540], [70, 470], [82, 396], [96, 326],
          [138, 248], [202, 202], [278, 186], [358, 170], [434, 156],
        ];
        for (const [bx, by] of barkPts) {
          ctx.beginPath(); ctx.arc(bx, by, 12, -0.6, 2.5); ctx.stroke();
          ctx.beginPath(); ctx.arc(bx + 8, by + 16, 9, 0.2, 3.0); ctx.stroke();
        }
        // Lower-left overarching pine limb
        drawBrushStroke(ctx,
          [[82, 360], [176, 332], [282, 346], [336, 320]],
          [18, 13, 8, 3], '#D4C7A8', 1);

        // High-contrast luminous carved pine-needle starburst fans (白描阳刻松针扇面)
        const drawNeedleFan = (fx, fy, rad, fillCol, lineCol) => {
          ctx.save();
          // Bright carved woodblock cushion with crisp dark outline
          ctx.fillStyle = fillCol;
          ctx.beginPath();
          ctx.arc(fx, fy, rad, Math.PI * 1.02, Math.PI * 1.98);
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#151E1B'; ctx.lineWidth = 2.4; ctx.stroke();

          // Dark carved radial needle grooves inside bright fan cushion
          ctx.strokeStyle = lineCol;
          ctx.lineWidth = 2;
          const count = 15;
          for (let i = 1; i < count; i++) {
            const a = Math.PI * 1.04 + (i / count) * Math.PI * 0.92;
            ctx.beginPath();
            ctx.moveTo(fx, fy);
            ctx.lineTo(fx + Math.cos(a) * rad * 0.96, fy + Math.sin(a) * rad * 0.96);
            ctx.stroke();
          }
          ctx.restore();
        };

        const fans = [
          [194, 184, 72, '#D8E3CE', '#1F2C26'], [274, 144, 86, '#EEF2E4', '#1F2C26'],
          [364, 162, 78, '#D8E3CE', '#1F2C26'], [452, 132, 82, '#F2E5BF', '#1F2C26'],
          [522, 174, 62, '#D8E3CE', '#1F2C26'], [148, 328, 70, '#DCE6D2', '#1F2C26'],
          [236, 340, 80, '#EEF2E4', '#1F2C26'], [322, 314, 66, '#F2E5BF', '#1F2C26'],
          [110, 240, 62, '#C8D8C0', '#1F2C26'], [138, 466, 54, '#C8D8C0', '#1F2C26'],
        ];
        for (const [fx, fy, r, fc, lc] of fans) drawNeedleFan(fx, fy, r, fc, lc);

        // Vermilion woodblock seal in lower-left corner beside trunk base
        drawChopSeal(ctx, 48, 664, 36, 36, '#C84934', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 36: 幽兰吐芳·飞白长叶 (vertical_left, dark) ── */
    {
      id: 'song_36',
      name: '幽兰吐芳·飞白长叶',
      layout: 'vertical_left',
      shape: 'ink_orchid',
      pal: { bg: '#1A2029', ink: '#F3EBD9', muted: '#B8C4D0', acc: '#E5C57C', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'silk');

        // Sculpted pale-celadon cliff ledge anchoring the orchid roots in lower-right (x=290..600, y=548..756)
        ctx.beginPath();
        ctx.moveTo(298, H); ctx.lineTo(324, 654); ctx.lineTo(394, 608);
        ctx.lineTo(466, 562); ctx.lineTo(548, 548); ctx.lineTo(W, 566); ctx.lineTo(W, H);
        ctx.closePath();
        const cliffG = ctx.createLinearGradient(320, 548, 580, H);
        cliffG.addColorStop(0, '#CBD5CD');
        cliffG.addColorStop(0.5, '#96A6A2');
        cliffG.addColorStop(1, '#58696D');
        ctx.fillStyle = cliffG;
        ctx.fill();
        ctx.strokeStyle = '#E5C57C'; ctx.lineWidth = 1.6; ctx.stroke();

        // Bold luminous silver-ivory & pale-gold calligraphic orchid ribbons soaring diagonally from rock ledge!
        const ox = 478, oy = 612;
        const leaves = [
          [312, 444, 212, 74,  22, '#F4F6EE', 0.96],
          [380, 392, 266, 46,  20, '#F5ECD2', 0.92],
          [428, 424, 356, 86,  21, '#D8E6DF', 0.88],
          [282, 488, 200, 304, 18, '#EDF2EC', 0.88],
          [504, 412, 578, 128, 19, '#DCE8E0', 0.84],
          [402, 504, 224, 476, 17, '#CADBD2', 0.8],
          [526, 486, 588, 312, 16, '#CADBD2', 0.76],
        ];
        for (const [cx, cy, x1, y1, mw, col, al] of leaves) {
          drawCalligraphicLeaf(ctx, ox, oy, cx, cy, x1, y1, mw, col, al);
        }

        // Slender golden flower stalk rising gracefully among ribbons
        drawBrushStroke(ctx,
          [[464, 600], [428, 468], [404, 326], [430, 196]],
          [5.2, 4.2, 3.2, 1.8], '#E5C57C', 0.96);

        // Three large poised luminous jade-white calligraphic orchid blossoms (素心兰)
        const drawOrchidBloom = (bx, by, sc, rot) => {
          ctx.save();
          ctx.translate(bx, by); ctx.rotate(rot);
          const petals = [
            [-4, -2, -30 * sc, -34 * sc, -58 * sc, -20 * sc, 11 * sc],
            [4, -2,  30 * sc, -36 * sc,  60 * sc, -18 * sc, 11 * sc],
            [0, -4,  -6 * sc, -42 * sc,   4 * sc, -68 * sc, 10 * sc],
            [-2, 2, -28 * sc,  24 * sc, -40 * sc,  52 * sc, 10 * sc],
            [2, 2,   26 * sc,  26 * sc,  38 * sc,  54 * sc, 10 * sc],
          ];
          for (const [x0, y0, c1, c2, x1, y1, mw] of petals) {
            drawCalligraphicLeaf(ctx, x0, y0, c1, c2, x1, y1, mw, '#FAF5E4', 0.98);
          }
          ctx.fillStyle = '#D9563F';
          ctx.beginPath(); ctx.ellipse(0, 4, 6 * sc, 8 * sc, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        };
        drawOrchidBloom(428, 204, 1.05, 0.25);
        drawOrchidBloom(404, 326, 1.15, -0.3);
        drawOrchidBloom(446, 434, 0.96, 0.35);

        // Deep slate-indigo gold-bordered vertical title slip on vertical_left
        drawTitleSlip(ctx, 'vertical_left', {
          bg: '#131820',
          border: '#E5C57C',
          inner: 'rgba(229,197,124,0.48)',
          darkSlip: true,
          corners: true,
        }, U, rng);

        drawChopSeal(ctx, 100, 600, 34, 34, '#C84834', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 37: 残荷清供·水墨折茎 (top_right, light) ── */
    {
      id: 'song_37',
      name: '残荷清供·水墨折茎',
      layout: 'top_right',
      shape: 'autumn_lotus',
      pal: { bg: '#EDE9E0', ink: '#1E201D', muted: '#575B54', acc: '#A63F2E', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Crisp angular broken autumn lotus stems (折茎残荷) rising across bottom & left (clear of top_right!)
        drawBrushStroke(ctx, [[156, 740], [178, 520], [164, 394], [254, 480]], [7, 5.8, 4.8, 3.2], '#292A25', 0.92);
        drawBrushStroke(ctx, [[304, 740], [282, 586], [326, 444], [386, 368]], [6.2, 5, 4.2, 2.8], '#3B3D36', 0.85);
        drawBrushStroke(ctx, [[96, 740], [82, 560], [108, 344], [88, 194]], [5.4, 4.6, 3.8, 2.6], '#2D2E28', 0.88);
        drawBrushStroke(ctx, [[454, 740], [434, 594], [472, 494]], [5, 4, 2.8], '#4D4F46', 0.78);

        // Sculpted folded serrated autumn lotus leaf silhouettes (organic bell/wavy folded shapes — ZERO circular orbs!)
        const drawFoldedLotusLeaf = (lx, ly, sc, flip, colA, colB) => {
          ctx.save();
          ctx.translate(lx, ly);
          ctx.scale(flip ? -sc : sc, sc);
          ctx.beginPath();
          // Folded ruffled autumn lotus umbrella profile
          ctx.moveTo(-108, 16);
          ctx.quadraticCurveTo(-78, -58, -12, -52);
          ctx.quadraticCurveTo(44, -64, 114, -6);
          ctx.lineTo(86, 26); ctx.lineTo(54, 8); ctx.lineTo(24, 38);
          ctx.lineTo(-10, 12); ctx.lineTo(-42, 42); ctx.lineTo(-76, 14);
          ctx.closePath();
          const lg = ctx.createLinearGradient(-100, -56, 90, 40);
          lg.addColorStop(0, colA);
          lg.addColorStop(1, colB);
          ctx.fillStyle = lg;
          ctx.fill();
          // Radiating dried leaf ribs
          ctx.strokeStyle = 'rgba(237,233,224,0.34)';
          ctx.lineWidth = 1.4;
          for (const [rx, ry] of [[-78, 12], [-42, 36], [-10, 8], [24, 34], [56, 6], [88, 22]]) {
            ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(rx, ry); ctx.stroke();
          }
          ctx.restore();
        };

        drawFoldedLotusLeaf(220, 492, 1.15, false, '#464C42', '#736C5B');
        drawFoldedLotusLeaf(420, 566, 0.92, true, '#5E5B4C', '#8C816C');

        // Pointed upright crimson-tipped lotus bud (荷花苞) on left tall stem (x=88, y=194)
        ctx.save();
        ctx.translate(88, 194); ctx.rotate(-0.12);
        const budG = ctx.createLinearGradient(0, -48, 0, 8);
        budG.addColorStop(0, '#B84434');
        budG.addColorStop(0.55, '#D48A78');
        budG.addColorStop(1, '#E2DDD0');
        ctx.fillStyle = budG;
        ctx.beginPath();
        ctx.moveTo(0, -48);
        ctx.quadraticCurveTo(22, -16, 12, 8);
        ctx.lineTo(-12, 8);
        ctx.quadraticCurveTo(-22, -16, 0, -48);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#383832'; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.restore();

        // Conical dried lotus seedpod (莲蓬) tilting gracefully on center stem (x=386, y=368)
        ctx.save();
        ctx.translate(386, 368); ctx.rotate(0.42);
        ctx.fillStyle = '#3E3A30';
        ctx.beginPath();
        ctx.moveTo(-22, -18); ctx.lineTo(22, -18); ctx.lineTo(8, 10); ctx.lineTo(-8, 10);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#6A6250';
        ctx.beginPath(); ctx.ellipse(0, -18, 22, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Subtle horizontal pond-water ink strokes along bottom edge
        ctx.strokeStyle = 'rgba(56,62,54,0.28)';
        ctx.lineWidth = 1.1;
        for (const [x1, wy, x2] of [[42, 686, 260], [294, 704, 540], [116, 722, 420]]) {
          ctx.beginPath(); ctx.moveTo(x1, wy); ctx.lineTo(x2, wy); ctx.stroke();
        }
        ctx.restore();
      },
    },

    /* ── 38: 雨打芭蕉·墨绿纱帘 (vertical_right, dark) ── */
    {
      id: 'song_38',
      name: '雨打芭蕉·墨绿纱帘',
      layout: 'vertical_right',
      shape: 'banana_leaf',
      pal: { bg: '#15241D', ink: '#16251C', muted: '#486051', acc: '#B84734', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'silk');

        // Broad expressive Song banana leaves (芭蕉宽叶) sweeping upward & diagonally across left 2/3!
        const drawBananaLeaf = (x0, y0, x1, y1, w, curve, col1, col2, ribCol) => {
          ctx.save();
          const dx = x1 - x0, dy = y1 - y0;
          const len = Math.hypot(dx, dy);
          const ang = Math.atan2(dy, dx);
          ctx.translate(x0, y0);
          ctx.rotate(ang);

          // Leaf blade with authentic natural wind-splits along margin
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(len * 0.35, -w + curve, len * 0.62, -w * 0.85 + curve);
          ctx.lineTo(len * 0.56, -w * 0.32 + curve); // wind notch!
          ctx.lineTo(len * 0.68, -w * 0.78 + curve);
          ctx.quadraticCurveTo(len * 0.88, -w * 0.45 + curve, len, 0);
          ctx.quadraticCurveTo(len * 0.82, w * 0.52 + curve, len * 0.46, w * 0.84 + curve);
          ctx.lineTo(len * 0.42, w * 0.38 + curve); // lower wind notch!
          ctx.lineTo(len * 0.34, w * 0.86 + curve);
          ctx.quadraticCurveTo(len * 0.14, w * 0.6 + curve, 0, 0);
          ctx.closePath();

          const g = ctx.createLinearGradient(0, -w, len, w);
          g.addColorStop(0, col1);
          g.addColorStop(1, col2);
          ctx.fillStyle = g;
          ctx.fill();

          // Central luminous midrib & crisp parallel diagonal lateral leaf veins (芭蕉筋脉)
          ctx.strokeStyle = ribCol;
          ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.5, curve * 0.5, len * 0.96, 0); ctx.stroke();

          ctx.lineWidth = 1.1;
          ctx.globalAlpha = 0.55;
          for (let t = 0.12; t <= 0.88; t += 0.065) {
            const mx = len * t, my = curve * 0.5 * Math.sin(t * Math.PI);
            const span = w * 0.76 * Math.sin(t * Math.PI);
            ctx.beginPath();
            ctx.moveTo(mx, my); ctx.lineTo(mx + 22, my - span);
            ctx.moveTo(mx, my); ctx.lineTo(mx + 22, my + span);
            ctx.stroke();
          }
          ctx.restore();
        };

        // Layered emerald & celadon banana foliage on left 2/3
        drawBananaLeaf(42, 740, 326, 78, 92, -16, '#2A4E3B', '#5E8A6E', '#C4DEC8');
        drawBananaLeaf(-20, 560, 368, 286, 86, 18, '#3B6850', '#7BA889', '#DCECD8');
        drawBananaLeaf(96, 756, 396, 488, 74, -12, '#213E2E', '#4C7A60', '#B6D4BC');

        // Crisp slanted silver-ivory evening rain streaks across left foliage (夜雨芭蕉)
        ctx.strokeStyle = 'rgba(224,238,226,0.28)';
        ctx.lineWidth = 1.1;
        for (let i = 0; i < 42; i++) {
          const rx = 20 + rng() * 380;
          const ry = 20 + rng() * 680;
          const rlen = 28 + rng() * 52;
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - rlen * 0.24, ry + rlen); ctx.stroke();
        }

        // Crisp pale sage-ivory pasted title slip on vertical_right (dark ink #16251C on #EDF2E6 -> >12:1 contrast!)
        drawTitleSlip(ctx, 'vertical_right', {
          bg: '#EDF2E6',
          border: '#1F3A2B',
          inner: '#5C7C67',
          corners: true,
        }, U, rng);

        // Cinnabar collector seal below slip
        drawChopSeal(ctx, 466, 598, 34, 34, '#B84734', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 39: 石拱柳影·江南小桥 (top, light) ── */
    {
      id: 'song_39',
      name: '石拱柳影·江南小桥',
      layout: 'top',
      shape: 'stone_bridge',
      pal: { bg: '#EFECE0', ink: '#1D2522', muted: '#54615B', acc: '#4A735E', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Delicate Jiangnan canal water reflection plane below y=534
        const waterG = ctx.createLinearGradient(0, 534, 0, H);
        waterG.addColorStop(0, '#D7DFD7');
        waterG.addColorStop(1, '#BCCBC2');
        ctx.fillStyle = waterG;
        ctx.fillRect(0, 534, W, H - 534);

        // Graceful Song single-arch stone canal bridge (单孔石拱桥) spanning x=0..600 across y=418..536
        const bx = 324, archR = 104, waterY = 534;
        // Mirrored water reflection of stone bridge arch below waterline
        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = '#33423E';
        ctx.beginPath();
        ctx.moveTo(0, waterY); ctx.lineTo(W, waterY);
        ctx.lineTo(W, waterY + 42);
        ctx.quadraticCurveTo(bx, waterY + 136, 0, waterY + 52);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#E6EAE4';
        ctx.beginPath();
        ctx.arc(bx, waterY, archR - 6, 0, Math.PI, false);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        // Main solid cut-stone bridge silhouette above water
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, waterY);
        ctx.lineTo(0, 488);
        ctx.quadraticCurveTo(bx, 386, W, 488); // arched stone parapet crest!
        ctx.lineTo(W, waterY);
        ctx.lineTo(bx + archR, waterY);
        ctx.arc(bx, waterY, archR, 0, Math.PI, true); // semicircular stone arch void!
        ctx.closePath();
        const stG = ctx.createLinearGradient(0, 400, 0, waterY);
        stG.addColorStop(0, '#5A6361');
        stG.addColorStop(0.5, '#3A4342');
        stG.addColorStop(1, '#262E2E');
        ctx.fillStyle = stG;
        ctx.fill();

        // Cut-stone arch voussoir wedge seams (拱券石缝) & stone balustrade posts (石望柱)
        ctx.strokeStyle = 'rgba(239,236,224,0.36)';
        ctx.lineWidth = 1.4;
        for (let k = 0; k <= 12; k++) {
          const a = Math.PI + (k / 12) * Math.PI;
          ctx.beginPath();
          ctx.moveTo(bx + Math.cos(a) * archR, waterY + Math.sin(a) * archR);
          ctx.lineTo(bx + Math.cos(a) * (archR + 18), waterY + Math.sin(a) * (archR + 18));
          ctx.stroke();
        }
        // Stone parapet railing & carved stone finials along the arched crest
        ctx.strokeStyle = '#242C2C';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(0, 474); ctx.quadraticCurveTo(bx, 372, W, 474); ctx.stroke();
        for (let t = 0.08; t <= 0.92; t += 0.14) {
          const px = W * t;
          const py = (1 - t) * (1 - t) * 488 + 2 * (1 - t) * t * 386 + t * t * 488;
          ctx.fillStyle = '#242C2C';
          ctx.fillRect(px - 3, py - 20, 6, 20);
        }
        ctx.restore();

        // Cascading weeping willow strands (垂柳丝) draped along far-left & right-lower canal bank (well below top safe zone!)
        ctx.save();
        drawBrushStroke(ctx, [[0, 326], [56, 316], [122, 330]], [10, 6.5, 2.5], '#2D3C34', 0.88);
        const strands = [24, 48, 72, 96, 118];
        for (let i = 0; i < strands.length; i++) {
          const sx = strands[i];
          const len = 180 + (i % 3) * 46;
          ctx.strokeStyle = 'rgba(62,92,76,0.68)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(sx, 322);
          ctx.quadraticCurveTo(sx + 16, 322 + len * 0.5, sx + 8, 322 + len);
          ctx.stroke();
          // Tiny pointed calligraphic willow leaves along each hanging strand
          for (let ly = 342; ly < 316 + len; ly += 22) {
            const side = ((ly + i) % 2 === 0) ? 1 : -1;
            drawCalligraphicLeaf(ctx, sx + 10, ly, sx + 10 + side * 8, ly + 8, sx + 10 + side * 12, ly + 18, 3.6, '#486F5B', 0.72);
          }
        }
        ctx.restore();

        // Shimmering horizontal canal water strokes below bridge
        ctx.strokeStyle = 'rgba(46,64,58,0.28)';
        ctx.lineWidth = 1.2;
        for (let wy = 564; wy < H - 24; wy += 16) {
          const x1 = 44 + ((wy * 37) % 160);
          ctx.beginPath(); ctx.moveTo(x1, wy); ctx.lineTo(x1 + 140 + ((wy * 19) % 140), wy); ctx.stroke();
        }
        ctx.restore();
      },
    },

    /* ── 40: 云端孤鸿·秋雁斜行 (center, light) ── */
    {
      id: 'song_40',
      name: '云端孤鸿·秋雁斜行',
      layout: 'center',
      shape: 'wild_geese',
      pal: { bg: '#EDE3D1', ink: '#221C16', muted: '#5D5346', acc: '#A63D2B', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Antique Song poem-paper double frame with stepped cloud corners (四隅回纹诗笺)
        drawDoubleFrame(ctx, 26, 26, W - 52, H - 52, '#574B3C', 'rgba(87,75,60,0.42)', 2.2, 6);
        // Horizontal pale-ochre decorative poem-paper header & footer rule bands
        ctx.fillStyle = 'rgba(156,128,86,0.12)';
        ctx.fillRect(32, 32, W - 64, 212);
        ctx.fillRect(32, 524, W - 64, 200);
        ctx.strokeStyle = 'rgba(87,75,60,0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(32, 244); ctx.lineTo(W - 32, 244);
        ctx.moveTo(32, 524); ctx.lineTo(W - 32, 524);
        ctx.stroke();

        // Crisp V-shaped diagonal flight formation of ink wild geese (秋雁斜行) across upper sky (y=68..218)
        const drawWildGoose = (gx, gy, sc, col) => {
          ctx.save();
          ctx.translate(gx, gy);
          ctx.fillStyle = col;
          // Slender horizontal torso & outstretched neck
          ctx.beginPath();
          ctx.moveTo(-18 * sc, 2 * sc);
          ctx.quadraticCurveTo(0, -3 * sc, 22 * sc, -2 * sc);
          ctx.quadraticCurveTo(4 * sc, 5 * sc, -18 * sc, 2 * sc);
          ctx.closePath(); ctx.fill();
          // Sweeping arched calligraphic wings
          ctx.beginPath();
          ctx.moveTo(-4 * sc, -1 * sc);
          ctx.quadraticCurveTo(-18 * sc, -20 * sc, -36 * sc, -12 * sc);
          ctx.quadraticCurveTo(-16 * sc, -11 * sc, 2 * sc, 0);
          ctx.closePath(); ctx.fill();
          ctx.beginPath();
          ctx.moveTo(0, -1 * sc);
          ctx.quadraticCurveTo(8 * sc, -18 * sc, 26 * sc, -24 * sc);
          ctx.quadraticCurveTo(10 * sc, -10 * sc, 5 * sc, 0);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        };

        const flock = [
          [442, 114, 1.05, '#221C16'], [382, 134, 0.96, '#2B241D'], [326, 158, 0.9, '#3A3229'],
          [268, 184, 0.82, '#4E443A'], [216, 206, 0.72, '#6A5E51'],
          [398, 92,  0.84, '#42392F'], [342, 78,  0.72, '#5F5448'],
        ];
        for (const [gx, gy, sc, col] of flock) drawWildGoose(gx, gy, sc, col);

        // Slender swaying autumn river reeds & plumes (秋苇摇曳) across bottom register (y=536..724)
        const reedBase = [[94, 724, 134, 558], [136, 724, 198, 576], [192, 724, 246, 610], [412, 724, 376, 566], [468, 724, 424, 548], [510, 724, 488, 594]];
        for (const [x0, y0, x1, y1] of reedBase) {
          drawBrushStroke(ctx, [[x0, y0], [(x0 + x1) * 0.5 + 8, (y0 + y1) * 0.5], [x1, y1]], [4.2, 2.8, 1.2], '#3B342B', 0.85);
          // Arching reed leaves
          drawCalligraphicLeaf(ctx, (x0 + x1) * 0.5, (y0 + y1) * 0.5 + 24, x1 + 26, y1 + 42, x1 + 56, y1 + 88, 7, '#4B4338', 0.72);
          // Feathery reed tassel plume at tip
          ctx.strokeStyle = '#6E614E';
          ctx.lineWidth = 1.2;
          for (let k = -4; k <= 4; k++) {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x1 + k * 4.5 + 8, y1 - 14 - Math.abs(k) * 2);
            ctx.stroke();
          }
        }

        // Subtle collector seal tucked at bottom-left corner inside frame
        drawChopSeal(ctx, 56, 658, 32, 32, '#A63D2B', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 41: 印谱九宫·朱白篆章 (bottom, light) ── */
    {
      id: 'song_41',
      name: '印谱九宫·朱白篆章',
      layout: 'bottom',
      shape: 'seal_catalog',
      pal: { bg: '#F5F0E3', ink: '#1E1815', muted: '#5D5045', acc: '#BA3325', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Classic Ming/Qing Seal Catalog Page (印谱朱丝栏) with vermilion double border
        drawDoubleFrame(ctx, 28, 28, W - 56, H - 56, '#BA3325', 'rgba(186,51,37,0.52)', 2.4, 6);

        // Vermilion-ruled 3×2 showcase grid in upper half (y=46..452)
        const gx0 = 46, gy0 = 46, gw = 508, gh = 406;
        const cw = gw / 3, ch = gh / 2;
        ctx.strokeStyle = 'rgba(186,51,37,0.58)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(gx0, gy0, gw, gh);
        ctx.beginPath();
        ctx.moveTo(gx0 + cw, gy0); ctx.lineTo(gx0 + cw, gy0 + gh);
        ctx.moveTo(gx0 + cw * 2, gy0); ctx.lineTo(gx0 + cw * 2, gy0 + gh);
        ctx.moveTo(gx0, gy0 + ch); ctx.lineTo(gx0 + gw, gy0 + ch);
        ctx.stroke();

        // Six distinct authentic antique carved chop seal impressions (alternating 朱文/白文 & shapes)
        const specs = [
          { r: 0, c: 0, w: 94, h: 94, style: 'baiwen', col: '#BA3325' },
          { r: 0, c: 1, w: 84, h: 112, style: 'zhuwen', col: '#C43B2B' },
          { r: 0, c: 2, w: 98, h: 98, style: 'baiwen', col: '#A82E22' },
          { r: 1, c: 0, w: 102, h: 78, style: 'zhuwen', col: '#BA3325' },
          { r: 1, c: 1, w: 94, h: 94, style: 'baiwen', col: '#C43B2B' },
          { r: 1, c: 2, w: 72, h: 118, style: 'zhuwen', col: '#A82E22' },
        ];
        for (const sp of specs) {
          const cx = gx0 + sp.c * cw + (cw - sp.w) * 0.5;
          const cy = gy0 + sp.r * ch + (ch - sp.h) * 0.5;
          drawChopSeal(ctx, cx, cy, sp.w, sp.h, sp.col, sp.style, rng);
          // Delicate catalog marginalia tick mark beside each seal cell
          ctx.fillStyle = 'rgba(30,24,21,0.42)';
          ctx.fillRect(gx0 + sp.c * cw + 10, gy0 + sp.r * ch + 14, 4, 24);
          ctx.fillRect(gx0 + sp.c * cw + 10, gy0 + sp.r * ch + 44, 4, 10);
        }

        // Crisp vermilion divider separating catalog seals from open bottom colophon space
        ctx.strokeStyle = '#BA3325';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(46, 468); ctx.lineTo(W - 46, 468); ctx.stroke();
        ctx.restore();
      },
    },

    /* ── 42: 六角宫灯·流苏剪影 (vertical_left, dark) ── */
    {
      id: 'song_42',
      name: '六角宫灯·流苏剪影',
      layout: 'vertical_left',
      shape: 'palace_lantern',
      pal: { bg: '#2A1418', ink: '#F6EBD4', muted: '#D4BEA0', acc: '#EDC26D', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Radiant warm candlelit architectural alcove behind the large hexagonal palace lantern on right 2/3!
        const cx = 398, cy = 326;
        const glow = ctx.createRadialGradient(cx, cy, 40, cx, cy, 280);
        glow.addColorStop(0, 'rgba(255,220,136,0.52)');
        glow.addColorStop(0.55, 'rgba(218,136,64,0.22)');
        glow.addColorStop(1, 'rgba(42,20,24,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(194, 0, 406, H);

        // Golden suspension silk cord & decorative knot hanging from top edge
        ctx.strokeStyle = '#F2CE7E';
        ctx.lineWidth = 3.6;
        ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, 128); ctx.stroke();
        ctx.fillStyle = '#D94B35';
        ctx.beginPath();
        ctx.moveTo(cx, 54); ctx.lineTo(cx + 20, 76); ctx.lineTo(cx, 98); ctx.lineTo(cx - 20, 76);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#F2CE7E'; ctx.lineWidth = 2; ctx.stroke();

        // Grand upturned hexagonal palace lantern canopy roof (六角攒尖灯顶)
        ctx.fillStyle = '#752922';
        ctx.beginPath();
        ctx.moveTo(cx, 118);
        ctx.lineTo(cx + 114, 184); ctx.lineTo(cx + 162, 168);
        ctx.lineTo(cx + 132, 206); ctx.lineTo(cx - 132, 206);
        ctx.lineTo(cx - 162, 168); ctx.lineTo(cx - 114, 184);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#F2CE7E'; ctx.lineWidth = 2.6; ctx.stroke();

        // Three radiant glowing candlelit silk facets of the oversized hexagonal lantern body (y=206..478)!
        const facets = [
          { x0: cx - 122, x1: cx - 58, col0: '#F2CA74', col1: '#D4983E' },
          { x0: cx - 58,  x1: cx + 58, col0: '#FFF6D4', col1: '#F4CE78' },
          { x0: cx + 58,  x1: cx + 122, col0: '#F2CA74', col1: '#D4983E' },
        ];
        for (const f of facets) {
          const g = ctx.createLinearGradient(f.x0, 206, f.x0, 478);
          g.addColorStop(0, f.col0);
          g.addColorStop(1, f.col1);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(f.x0, 206); ctx.lineTo(f.x1, 206);
          ctx.lineTo(f.x1 - (f.x1 - cx) * 0.14, 478);
          ctx.lineTo(f.x0 - (f.x0 - cx) * 0.14, 478);
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#4B1C17';
          ctx.lineWidth = 5;
          ctx.stroke();
          ctx.strokeStyle = '#F2CE7E';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Delicate carved latticework & painted floral silhouette inside center glowing silk panel
        ctx.strokeStyle = 'rgba(104,42,26,0.52)';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - 42, 226, 84, 230);
        ctx.beginPath();
        ctx.moveTo(cx - 42, 272); ctx.lineTo(cx + 42, 272);
        ctx.moveTo(cx - 42, 412); ctx.lineTo(cx + 42, 412);
        ctx.moveTo(cx, 272); ctx.lineTo(cx, 412);
        ctx.stroke();

        // Sculpted lower hexagonal lantern pedestal base (灯座)
        ctx.fillStyle = '#752922';
        ctx.beginPath();
        ctx.moveTo(cx - 114, 478); ctx.lineTo(cx + 114, 478);
        ctx.lineTo(cx + 126, 502); ctx.lineTo(cx + 80, 522);
        ctx.lineTo(cx - 80, 522); ctx.lineTo(cx - 126, 502);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#F2CE7E'; ctx.lineWidth = 2.2; ctx.stroke();

        // Lush cascading crimson & burnished-gold silk tassels (流苏)
        const drawTassel = (tx, ty, len, col) => {
          ctx.strokeStyle = '#F2CE7E'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + 24); ctx.stroke();
          ctx.fillStyle = '#F2CE7E';
          ctx.fillRect(tx - 6, ty + 22, 12, 10);
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.8;
          for (let s = -5; s <= 5; s++) {
            ctx.beginPath();
            ctx.moveTo(tx + s * 1.2, ty + 32);
            ctx.lineTo(tx + s * 2.5, ty + 32 + len);
            ctx.stroke();
          }
        };
        drawTassel(cx - 126, 206, 92, '#F2CE7E');
        drawTassel(cx + 126, 206, 92, '#F2CE7E');
        drawTassel(cx, 522, 178, '#F2CE7E');
        drawTassel(cx - 72, 522, 114, '#E85D43');
        drawTassel(cx + 72, 522, 114, '#E85D43');

        // Deep claret gold-trimmed title slip on vertical_left
        drawTitleSlip(ctx, 'vertical_left', {
          bg: '#1E0D10',
          border: '#EDC26D',
          inner: 'rgba(237,194,109,0.52)',
          darkSlip: true,
          corners: true,
        }, U, rng);
        drawChopSeal(ctx, 100, 598, 34, 34, '#D64F38', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 43: 木塔剪影·应县层檐 (vertical_right, dark) ── */
    {
      id: 'song_43',
      name: '木塔剪影·应县层檐',
      layout: 'vertical_right',
      shape: 'wooden_pagoda',
      pal: { bg: '#17232B', ink: '#F2EAD8', muted: '#B8C6CE', acc: '#E8C06A', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Crisp architectural elevation plate framing left two-thirds with subtle pale-gold horizontal mist bands!
        ctx.strokeStyle = 'rgba(232,192,106,0.42)';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(30, 32, 360, 692);

        // Luminous stepped mist bands behind the lower-mid wooden pagoda (营造法式立面图韵!)
        const mistBands = [[34, 486, 352, 46], [34, 396, 352, 34], [34, 594, 352, 126]];
        for (let m = 0; m < mistBands.length; m++) {
          const [mx, my, mw, mh] = mistBands[m];
          ctx.fillStyle = m === 2 ? '#2B3E4C' : 'rgba(220,214,192,0.16)';
          ctx.fillRect(mx, my, mw, mh);
        }

        // Iconic Liao/Song Five-Story Wooden Pagoda (应县木塔) rendered in luminous ivory-gold & sandalwood!
        const cx = 210;
        ctx.strokeStyle = '#F4D894';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, 54); ctx.lineTo(cx, 174); ctx.stroke();
        ctx.lineWidth = 2.2;
        for (let r = 0; r < 7; r++) {
          const ry = 84 + r * 9;
          const rw = 10 + r * 2.1;
          ctx.beginPath(); ctx.moveTo(cx - rw, ry); ctx.lineTo(cx + rw, ry); ctx.stroke();
        }
        ctx.fillStyle = '#F4D894';
        ctx.beginPath();
        ctx.moveTo(cx - 26, 174); ctx.lineTo(cx - 14, 150); ctx.lineTo(cx + 14, 150); ctx.lineTo(cx + 26, 174);
        ctx.closePath(); ctx.fill();

        const stories = [
          { y: 174, eaveW: 78,  bodyW: 52,  h: 66 },
          { y: 244, eaveW: 98,  bodyW: 66,  h: 72 },
          { y: 320, eaveW: 118, bodyW: 82,  h: 78 },
          { y: 402, eaveW: 140, bodyW: 98,  h: 86 },
          { y: 492, eaveW: 164, bodyW: 116, h: 104 },
        ];

        for (let i = 0; i < stories.length; i++) {
          const s = stories[i];
          const roofH = 27 + i * 3;
          // Bright luminous ivory-parchment timber gallery body with crisp dark wood columns
          ctx.fillStyle = '#DFD1AE';
          ctx.fillRect(cx - s.bodyW, s.y + roofH, s.bodyW * 2, s.h - roofH);
          ctx.strokeStyle = '#1C2932';
          ctx.lineWidth = 2.2;
          ctx.strokeRect(cx - s.bodyW, s.y + roofH, s.bodyW * 2, s.h - roofH);

          // Dark timber structural pillars & recessed central archway on each story
          for (let c = -2; c <= 2; c++) {
            const px = cx + c * (s.bodyW * 0.42);
            ctx.beginPath(); ctx.moveTo(px, s.y + roofH); ctx.lineTo(px, s.y + s.h); ctx.stroke();
          }
          ctx.fillStyle = '#2B3E4C';
          ctx.fillRect(cx - s.bodyW * 0.18, s.y + roofH + 10, s.bodyW * 0.36, s.h - roofH - 12);

          // Luminous gilded upturned pagoda eaves (层檐起翘)
          ctx.fillStyle = '#F2D692';
          ctx.beginPath();
          ctx.moveTo(cx - s.bodyW * 0.88, s.y);
          ctx.lineTo(cx + s.bodyW * 0.88, s.y);
          ctx.quadraticCurveTo(cx + s.eaveW * 0.82, s.y + roofH * 0.72, cx + s.eaveW, s.y + roofH - 6);
          ctx.lineTo(cx + s.eaveW - 10, s.y + roofH + 5);
          ctx.lineTo(cx - s.eaveW + 10, s.y + roofH + 5);
          ctx.lineTo(cx - s.eaveW, s.y + roofH - 6);
          ctx.quadraticCurveTo(cx - s.eaveW * 0.82, s.y + roofH * 0.72, cx - s.bodyW * 0.88, s.y);
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#17232B'; ctx.lineWidth = 1.8; ctx.stroke();

          // Balcony railing under each story
          ctx.fillStyle = '#C8A458';
          ctx.fillRect(cx - s.bodyW - 8, s.y + s.h - 10, (s.bodyW + 8) * 2, 10);
          ctx.strokeStyle = '#17232B'; ctx.lineWidth = 1.2;
          ctx.strokeRect(cx - s.bodyW - 8, s.y + s.h - 10, (s.bodyW + 8) * 2, 10);
        }

        // Bright carved limestone two-tiered Sumeru plinth base (须弥座台基)
        ctx.fillStyle = '#D9D2C0';
        ctx.fillRect(cx - 148, 598, 296, 36);
        ctx.fillStyle = '#EAE4D5';
        ctx.fillRect(cx - 168, 634, 336, 48);
        ctx.strokeStyle = '#1C2932'; ctx.lineWidth = 2;
        ctx.strokeRect(cx - 148, 598, 296, 36);
        ctx.strokeRect(cx - 168, 634, 336, 48);

        // Deep night-slate gold-ruled vertical title slip on vertical_right
        drawTitleSlip(ctx, 'vertical_right', {
          bg: '#101A21',
          border: '#E8C06A',
          inner: 'rgba(232,192,106,0.48)',
          darkSlip: true,
          corners: true,
        }, U, rng);

        drawChopSeal(ctx, 466, 598, 34, 34, '#C84734', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 44: 铜铺首环·朱门兽衔 (top, dark) ── */
    {
      id: 'song_44',
      name: '铜铺首环·朱门兽衔',
      layout: 'top',
      shape: 'door_knocker',
      pal: { bg: '#461A17', ink: '#F7ECD5', muted: '#DFC5A6', acc: '#F0C972', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'lacquer');

        // Radiant burnished-gold carved palace lintel beam & square Door-Beam Bosses (金漆门簪: y=262..306)
        const linG = ctx.createLinearGradient(0, 262, 0, 306);
        linG.addColorStop(0, '#E8C26E');
        linG.addColorStop(0.5, '#C49442');
        linG.addColorStop(1, '#8C6226');
        ctx.fillStyle = linG;
        ctx.fillRect(0, 264, W, 34);
        ctx.strokeStyle = '#2B0E0D'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(0, 264); ctx.lineTo(W, 264); ctx.moveTo(0, 298); ctx.lineTo(W, 298); ctx.stroke();
        // Four hexagonal carved imperial door-beam bosses (四枚门簪)
        for (const mx of [92, 224, 376, 508]) {
          ctx.fillStyle = '#F7E5AE';
          traceChamferRect(ctx, mx - 20, 268, 40, 26, 7); ctx.fill();
          ctx.strokeStyle = '#4B2216'; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = '#7A2C22';
          ctx.fillRect(mx - 8, 276, 16, 10);
        }

        // Rich vermilion palace double-door leaves below lintel (y=298..680)
        ctx.fillStyle = '#6B221C';
        ctx.fillRect(0, 298, W, 382);
        // Center vertical seam shadow
        ctx.fillStyle = '#240B09';
        ctx.fillRect(295, 298, 10, 382);

        // Radiant oversized gilded palace door studs (九九门钉 array: 3×3 per wing!)
        const drawStud = (sx, sy) => {
          ctx.fillStyle = 'rgba(0,0,0,0.42)';
          ctx.beginPath(); ctx.arc(sx + 3.5, sy + 4.5, 19, 0, Math.PI * 2); ctx.fill();
          const g = ctx.createRadialGradient(sx - 6, sy - 6, 2, sx, sy, 19);
          g.addColorStop(0, '#FFF8DC');
          g.addColorStop(0.5, '#E8BC5E');
          g.addColorStop(1, '#986B24');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(sx, sy, 19, 0, Math.PI * 2); ctx.fill();
        };
        for (const rowY of [342, 404, 466]) {
          for (const colX of [60, 128, 196, 404, 472, 540]) {
            drawStud(colX, rowY);
          }
        }

        // Monumental burnished-gold Bronze Cloud-Shield Door Knockers (双铜铺首) flanking the center seam!
        const drawPushou = (px, py) => {
          ctx.save();
          const g = ctx.createLinearGradient(px - 68, py - 74, px + 68, py + 74);
          g.addColorStop(0, '#FFF0BA');
          g.addColorStop(0.48, '#DFB054');
          g.addColorStop(1, '#8E6222');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(px, py - 74);
          ctx.lineTo(px + 50, py - 48); ctx.lineTo(px + 64, py - 4);
          ctx.lineTo(px + 42, py + 48); ctx.lineTo(px, py + 64);
          ctx.lineTo(px - 42, py + 48); ctx.lineTo(px - 64, py - 4);
          ctx.lineTo(px - 50, py - 48);
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#381510'; ctx.lineWidth = 2.6; ctx.stroke();

          ctx.strokeStyle = '#381510'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(px - 40, py - 24); ctx.lineTo(px - 12, py - 36); ctx.lineTo(px - 12, py - 10); ctx.lineTo(px - 34, py - 10);
          ctx.moveTo(px + 40, py - 24); ctx.lineTo(px + 12, py - 36); ctx.lineTo(px + 12, py - 10); ctx.lineTo(px + 34, py - 10);
          ctx.stroke();
          ctx.fillStyle = '#381510';
          ctx.fillRect(px - 6, py - 44, 12, 52);

          // Heavy radiant octagonal beveled brass ring knocker (八棱金环)
          const traceOctRing = (r) => {
            ctx.beginPath();
            for (let k = 0; k < 8; k++) {
              const a = (k * Math.PI) / 4 + Math.PI / 8;
              const rx = px + Math.cos(a) * r, ry = py + 72 + Math.sin(a) * r;
              if (k === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
            }
            ctx.closePath();
          };
          ctx.strokeStyle = 'rgba(0,0,0,0.44)'; ctx.lineWidth = 17;
          traceOctRing(58); ctx.stroke();
          ctx.strokeStyle = '#F0C76E'; ctx.lineWidth = 13;
          traceOctRing(56); ctx.stroke();
          ctx.strokeStyle = '#FFF7D6'; ctx.lineWidth = 2.4;
          traceOctRing(56); ctx.stroke();

          ctx.fillStyle = '#F4D27E';
          ctx.fillRect(px - 12, py + 12, 24, 28);
          ctx.strokeStyle = '#381510'; ctx.lineWidth = 1.8;
          ctx.strokeRect(px - 12, py + 12, 24, 28);
          ctx.restore();
        };

        drawPushou(206, 548);
        drawPushou(394, 548);

        // Burnished brass palace door base kick-plate (包铜门槛板: y=676..756)
        const baseG = ctx.createLinearGradient(0, 676, 0, H);
        baseG.addColorStop(0, '#E8C26E');
        baseG.addColorStop(0.55, '#C49644');
        baseG.addColorStop(1, '#8C6226');
        ctx.fillStyle = baseG;
        ctx.fillRect(0, 678, W, H - 678);
        drawHuiwenBorderBand(ctx, 20, 694, W - 40, 38, 34, '#3B1814', 2);
        ctx.restore();
      },
    },

    /* ── 45: 宋代点茶·黑釉建盏 (bottom_right, light) ── */
    {
      id: 'song_45',
      name: '宋代点茶·黑釉建盏',
      layout: 'bottom_right',
      shape: 'song_tea',
      pal: { bg: '#EFE8D9', ink: '#211B15', muted: '#5D5144', acc: '#9E3E2C', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Framed serene Song tea-ceremony tabletop still life across upper half & left flank!
        // Low black-lacquered rectangular Song tea tray (茶托盘) at y=366..414
        ctx.fillStyle = '#2B211C';
        ctx.beginPath();
        ctx.moveTo(42, 374); ctx.lineTo(548, 374);
        ctx.lineTo(526, 404); ctx.lineTo(64, 404);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#8C6B46'; ctx.lineWidth = 1.6; ctx.stroke();
        // Tray curved feet
        ctx.fillStyle = '#1E1612';
        ctx.fillRect(92, 404, 24, 18); ctx.fillRect(474, 404, 24, 18);

        // Centerpiece: Iconic Song Jian-ware Conical Tea Bowl (建窑兔毫束口盏) at cx=222, y=224..374!
        const cx = 222;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx - 118, 232); // wide rim
        ctx.lineTo(cx - 110, 250); // iconic constricted "shu-kou" lip groove (束口)!
        ctx.lineTo(cx - 48, 356);  // steep conical sides
        ctx.lineTo(cx - 46, 374);  // ring foot
        ctx.lineTo(cx + 46, 374);
        ctx.lineTo(cx + 48, 356);
        ctx.lineTo(cx + 110, 250);
        ctx.lineTo(cx + 118, 232);
        ctx.closePath();
        const jianG = ctx.createLinearGradient(cx - 118, 232, cx + 118, 360);
        jianG.addColorStop(0, '#181617');
        jianG.addColorStop(0.35, '#2E2825');
        jianG.addColorStop(0.7, '#1B191A');
        jianG.addColorStop(1, '#3A2E25');
        ctx.fillStyle = jianG;
        ctx.fill();

        // Signature silvery-rust "Hare's Fur" vertical glaze streaks (兔毫釉纹) running down bowl!
        ctx.save();
        ctx.clip();
        for (let i = -14; i <= 14; i++) {
          const sx = cx + i * 8;
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(184,142,96,0.34)' : 'rgba(220,214,198,0.22)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(sx, 232);
          ctx.lineTo(cx + i * 3.4, 354);
          ctx.stroke();
        }
        // Thick unglazed iron-clay foot rim (铁胎露足)
        ctx.fillStyle = '#4B3E35';
        ctx.fillRect(cx - 56, 354, 112, 22);
        ctx.restore();

        // Creamy whisked Song matcha froth meniscus (咬盏茶沫) crowning the bowl lip!
        ctx.fillStyle = '#E8ECDC';
        ctx.beginPath();
        ctx.ellipse(cx, 232, 118, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#332C28'; ctx.lineWidth = 2; ctx.stroke();
        // Delicate pale green-jade tea foam swirl inside ellipse
        ctx.fillStyle = '#CBD6BE';
        ctx.beginPath(); ctx.ellipse(cx, 233, 98, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Beside bowl on right: Carved Bamboo Song Tea Whisk (百本立茶筅) standing upright at cx=424, y=184..374!
        const wx = 424;
        // Natural bamboo handle grip
        const bhG = ctx.createLinearGradient(wx - 22, 0, wx + 22, 0);
        bhG.addColorStop(0, '#B59258'); bhG.addColorStop(0.45, '#DFC48C'); bhG.addColorStop(1, '#9A7842');
        ctx.fillStyle = bhG;
        U.drawRoundedRect(ctx, wx - 22, 312, 44, 62, 4); ctx.fill();
        ctx.strokeStyle = '#5E4624'; ctx.lineWidth = 1.4; ctx.stroke();
        // Black silk binding thread collar around whisk waist
        ctx.fillStyle = '#251E19';
        ctx.fillRect(wx - 24, 304, 48, 10);
        // Fine flared carved bamboo whisk tines arching gracefully upward!
        ctx.strokeStyle = '#9A7842';
        ctx.lineWidth = 1.6;
        for (let t = -9; t <= 9; t++) {
          const topX = wx + t * 4.4;
          const midX = wx + t * 5.6;
          ctx.beginPath();
          ctx.moveTo(wx + t * 2.2, 304);
          ctx.quadraticCurveTo(midX, 242, topX, 194 + Math.abs(t) * 1.8);
          ctx.stroke();
        }

        // Subtle rising steam wisp above tea bowl (left side, cleanly away from bottom_right)
        ctx.strokeStyle = 'rgba(130,122,108,0.28)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx - 18, 206); ctx.quadraticCurveTo(cx - 42, 152, cx - 12, 104);
        ctx.moveTo(cx + 22, 202); ctx.quadraticCurveTo(cx + 46, 142, cx + 16, 86);
        ctx.stroke();

        // Vertical carved tea-note border rule & collector red seal on lower-left flank
        ctx.strokeStyle = 'rgba(92,74,54,0.34)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(96, 456); ctx.lineTo(96, 712); ctx.stroke();
        drawChopSeal(ctx, 44, 486, 36, 36, '#9E3E2C', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 46: 云肩织锦·青金纬纹 (center, dark) ── */
    {
      id: 'song_46',
      name: '云肩织锦·青金纬纹',
      layout: 'center',
      shape: 'cloud_collar',
      pal: { bg: '#16243B', ink: '#F6EBD2', muted: '#BCC8D8', acc: '#EBC26C', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'silk');

        // Radiant Ming Embroidered Gold-and-Jade Silk Cloud-Collars (织金青绿如意云肩) at top & bottom!
        const drawCloudCollar = (isTop) => {
          ctx.save();
          if (!isTop) {
            ctx.translate(0, H);
            ctx.scale(1, -1);
          }
          // Outer luminous woven antique-gold scalloped lappets (y=0..234)
          ctx.beginPath();
          ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 146);
          ctx.quadraticCurveTo(525, 224, 450, 160);
          ctx.quadraticCurveTo(375, 240, 300, 170);
          ctx.quadraticCurveTo(225, 240, 150, 160);
          ctx.quadraticCurveTo(75, 224, 0, 146);
          ctx.closePath();
          const goldG = ctx.createLinearGradient(0, 0, 0, 232);
          goldG.addColorStop(0, '#F2DCA2');
          goldG.addColorStop(1, '#D2A858');
          ctx.fillStyle = goldG;
          ctx.fill();
          ctx.strokeStyle = '#7D2824';
          ctx.lineWidth = 3.2;
          ctx.stroke();

          // Inner luminous celadon-jade embroidered silk collar tier
          ctx.beginPath();
          ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 108);
          ctx.quadraticCurveTo(525, 176, 450, 124);
          ctx.quadraticCurveTo(375, 196, 300, 134);
          ctx.quadraticCurveTo(225, 196, 150, 124);
          ctx.quadraticCurveTo(75, 176, 0, 108);
          ctx.closePath();
          ctx.fillStyle = '#C6DED3';
          ctx.fill();
          ctx.strokeStyle = '#1E3A4C';
          ctx.lineWidth = 2.4;
          ctx.stroke();

          // Top crimson-and-indigo woven 回纹 band & embroidered cloud medallions inside lappets
          drawHuiwenBorderBand(ctx, 20, 16, W - 40, 28, 30, '#223B52', 1.8);
          for (const lx of [75, 225, 375, 525]) {
            ctx.strokeStyle = '#9C3226';
            ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.arc(lx, 114, 24, 0, Math.PI, false); ctx.stroke();
            ctx.fillStyle = '#9C3226';
            ctx.beginPath();
            ctx.moveTo(lx, 78); ctx.lineTo(lx + 13, 98); ctx.lineTo(lx, 118); ctx.lineTo(lx - 13, 98);
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#F7E7B8';
            ctx.beginPath(); ctx.arc(lx, 98, 4, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        };

        drawCloudCollar(true);
        drawCloudCollar(false);

        // Crisp gilded double framing rules cradling the royal deep-sapphire satin central waist (`center`)
        ctx.strokeStyle = 'rgba(235,194,108,0.62)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(46, 250); ctx.lineTo(W - 46, 250);
        ctx.moveTo(46, 506); ctx.lineTo(W - 46, 506);
        ctx.stroke();
        ctx.restore();
      },
    },

    /* ── 47: 古钱锦纹·织金暗花 (top_right, light) ── */
    {
      id: 'song_47',
      name: '古钱锦纹·织金暗花',
      layout: 'top_right',
      shape: 'coin_brocade',
      pal: { bg: '#ECE2C9', ink: '#231C13', muted: '#5F5240', acc: '#9E3D2B', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'silk');

        // Diagonal woven Song/Ming Ancient Cash-Coin Brocade (古钱锦) occupying lower-left two-thirds!
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 140);
        ctx.lineTo(W, 430);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.clip();

        // Rich antique bronze-ochre brocade ground
        const broG = ctx.createLinearGradient(0, 180, W, H);
        broG.addColorStop(0, '#C9B17E');
        broG.addColorStop(0.55, '#B69A64');
        broG.addColorStop(1, '#9E814E');
        ctx.fillStyle = broG;
        ctx.fillRect(0, 120, W, H - 120);

        // Interlocking square-hole cash-coin geometric tessellation (连环古钱纹)
        const rad = 42;
        const step = rad * Math.SQRT2;
        ctx.strokeStyle = '#3B2E1E';
        ctx.lineWidth = 2.2;
        for (let gy = 120; gy < H + rad; gy += step) {
          for (let gx = -rad; gx < W + rad; gx += step) {
            // Interlocking rings forming classic 4-petal coin petals
            ctx.beginPath(); ctx.arc(gx, gy, rad, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = 'rgba(248,236,204,0.45)';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(gx, gy, rad - 4, 0, Math.PI * 2); ctx.stroke();
            // Characteristic square hole (方孔) inside every cash-coin center!
            ctx.fillStyle = '#4B3B25';
            ctx.fillRect(gx - 9, gy - 9, 18, 18);
            ctx.strokeStyle = '#E8D5A8';
            ctx.lineWidth = 1.2;
            ctx.strokeRect(gx - 12, gy - 12, 24, 24);
            ctx.strokeStyle = '#3B2E1E';
            ctx.lineWidth = 2.2;
          }
        }
        ctx.restore();

        // Crisp woven diagonal piping sash separating brocade from spotless ivory silk `top_right` zone!
        ctx.strokeStyle = '#3B2E1E';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(0, 140); ctx.lineTo(W, 430); ctx.stroke();
        ctx.strokeStyle = '#F5ECD6';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(0, 146); ctx.lineTo(W, 436); ctx.stroke();
        ctx.strokeStyle = '#9E3D2B';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, 132); ctx.lineTo(W, 422); ctx.stroke();

        // Small collector seal near top-left corner above brocade fold
        drawChopSeal(ctx, 44, 48, 34, 34, '#9E3D2B', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 48: 折扇画骨·竹影清风 (bottom, light) ── */
    {
      id: 'song_48',
      name: '折扇画骨·竹影清风',
      layout: 'bottom',
      shape: 'folding_fan',
      pal: { bg: '#F3EEE2', ink: '#1D1C19', muted: '#59554C', acc: '#A83B2A', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Authentic unfolded Ming/Song Folding Fan (成扇) arched across upper half!
        const cx = 300, cy = 448;
        const rOut = 356, rMid = 176, rPin = 18;
        const a0 = -Math.PI * 0.85, a1 = -Math.PI * 0.15;
        const ribs = 15;

        // Cast drop shadow under unfolded fan
        ctx.save();
        ctx.fillStyle = 'rgba(34,28,20,0.12)';
        ctx.beginPath();
        ctx.arc(cx + 4, cy + 7, rOut, a0, a1, false);
        ctx.lineTo(cx + 4, cy + 7);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        // Carved spotted bamboo fan ribs (湘妃竹扇骨) radiating from bottom brass rivet pin
        for (let i = 0; i <= ribs; i++) {
          const a = a0 + ((a1 - a0) * i) / ribs;
          const isGuard = (i === 0 || i === ribs);
          ctx.strokeStyle = isGuard ? '#3D2B1E' : '#7D5C3B';
          ctx.lineWidth = isGuard ? 9 : 3.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * (isGuard ? rOut + 4 : rOut - 4), cy + Math.sin(a) * (isGuard ? rOut + 4 : rOut - 4));
          ctx.stroke();
          // Subtle spotted-bamboo flecks on guard sticks
          if (isGuard) {
            ctx.strokeStyle = '#C9A56B'; ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * 40, cy + Math.sin(a) * 40);
            ctx.lineTo(cx + Math.cos(a) * (rMid - 10), cy + Math.sin(a) * (rMid - 10));
            ctx.stroke();
          }
        }

        // Paper fan face (扇面: rMid..rOut) with subtle accordion pleat shading & ink bamboo painting!
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, a0, a1, false);
        ctx.arc(cx, cy, rMid, a1, a0, true);
        ctx.closePath();
        ctx.fillStyle = '#F7F2E3';
        ctx.fill();
        ctx.clip();

        // Subtle golden-flecked fan-paper pleat shading between each pair of ribs
        for (let i = 0; i < ribs; i++) {
          const al = a0 + ((a1 - a0) * i) / ribs;
          const ar = a0 + ((a1 - a0) * (i + 1)) / ribs;
          ctx.fillStyle = i % 2 === 0 ? 'rgba(138,116,78,0.08)' : 'rgba(255,255,255,0.22)';
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(al) * rMid, cy + Math.sin(al) * rMid);
          ctx.lineTo(cx + Math.cos(al) * rOut, cy + Math.sin(al) * rOut);
          ctx.lineTo(cx + Math.cos(ar) * rOut, cy + Math.sin(ar) * rOut);
          ctx.lineTo(cx + Math.cos(ar) * rMid, cy + Math.sin(ar) * rMid);
          ctx.closePath(); ctx.fill();
        }

        // Ink landscape & wind-blown bamboo sprig painted gracefully across the curved fan paper!
        drawSongPeaks(ctx, 40, 560, 296,
          [[40, 232], [116, 174], [186, 208], [268, 152], [354, 198], [444, 168], [540, 224]],
          'rgba(58,86,80,0.44)', 'rgba(164,182,172,0.16)', 'rgba(38,60,56,0.52)', null);
        // Crisp ink bamboo sprig on right side of fan paper
        drawBrushStroke(ctx, [[432, 296], [392, 222], [356, 156]], [5.5, 3.8, 1.8], '#1F2622', 0.88);
        drawCalligraphicLeaf(ctx, 396, 232, 444, 212, 488, 224, 9, '#1F2622', 0.85);
        drawCalligraphicLeaf(ctx, 378, 196, 332, 180, 296, 204, 9, '#1F2622', 0.82);
        drawCalligraphicLeaf(ctx, 366, 176, 412, 148, 456, 162, 8, '#1F2622', 0.78);
        // Tiny red painter's chop inside left fan corner
        drawChopSeal(ctx, 134, 206, 20, 26, '#A83B2A', 'baiwen', rng);

        // Crisp radial crease fold lines across paper fan face
        ctx.strokeStyle = 'rgba(72,58,40,0.22)';
        ctx.lineWidth = 1;
        for (let i = 1; i < ribs; i++) {
          const a = a0 + ((a1 - a0) * i) / ribs;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * rMid, cy + Math.sin(a) * rMid);
          ctx.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
          ctx.stroke();
        }
        ctx.restore();

        // Crisp dark outline along fan paper arcs
        ctx.strokeStyle = '#3D2B1E';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(cx, cy, rOut, a0, a1, false); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, rMid, a0, a1, false); ctx.stroke();

        // Brass fan rivet pin (扇钉) at pivot (300, 448)
        ctx.fillStyle = '#3D2B1E';
        ctx.beginPath(); ctx.arc(cx, cy, rPin, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#DFB664';
        ctx.beginPath(); ctx.arc(cx, cy, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      },
    },

    /* ── 49: 文房笔山·青玉砚台 (vertical_left, dark) ── */
    {
      id: 'song_49',
      name: '文房笔山·青玉砚台',
      layout: 'vertical_left',
      shape: 'scholar_desk',
      pal: { bg: '#1A2022', ink: '#F1EAD9', muted: '#B2BEC0', acc: '#D8B36A', dark: true },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'stone');

        // Luminous pale-celadon jade desk inlay mat occupying right two-thirds (distinct macro luminance!)
        ctx.fillStyle = '#C9D3CA';
        ctx.fillRect(216, 44, 348, 668);
        drawDoubleFrame(ctx, 224, 52, 332, 652, '#344242', '#6C7D7B', 2, 5);

        // Sculpted Song Chaoshou Inkstone (抄手歙砚) resting in upper-right mat (x=256..452, y=106..372)
        const ix = 256, iy = 106, iw = 196, ih = 266;
        ctx.fillStyle = 'rgba(20,26,28,0.26)';
        U.drawRoundedRect(ctx, ix + 6, iy + 8, iw, ih, 8); ctx.fill();

        const stG = ctx.createLinearGradient(ix, iy, ix + iw, iy + ih);
        stG.addColorStop(0, '#363E42');
        stG.addColorStop(0.5, '#22282B');
        stG.addColorStop(1, '#161B1D');
        ctx.fillStyle = stG;
        U.drawRoundedRect(ctx, ix, iy, iw, ih, 8); ctx.fill();
        ctx.strokeStyle = '#738286'; ctx.lineWidth = 1.6; ctx.stroke();

        // Sloped recessed ink well (砚池) & flat grinding surface (砚堂)
        const wellG = ctx.createLinearGradient(0, iy + 22, 0, iy + 236);
        wellG.addColorStop(0, '#0D1012'); // deep pooled liquid ink at top well!
        wellG.addColorStop(0.32, '#1A2022');
        wellG.addColorStop(1, '#323A3E');
        ctx.fillStyle = wellG;
        U.drawRoundedRect(ctx, ix + 18, iy + 20, iw - 36, ih - 40, 4); ctx.fill();
        // Subtle glossy sheen on pooled liquid ink
        ctx.fillStyle = 'rgba(220,232,230,0.18)';
        ctx.beginPath(); ctx.ellipse(ix + iw * 0.5, iy + 52, 54, 14, 0, 0, Math.PI * 2); ctx.fill();

        // Hanging Hu-brush calligraphy brush (湖笔) lying vertically along far-right edge (x=504, y=94..658)
        const bx = 504;
        ctx.fillStyle = 'rgba(20,26,28,0.22)';
        ctx.fillRect(bx - 3, 102, 16, 444);
        // Spotted bamboo brush shaft
        const shaftG = ctx.createLinearGradient(bx - 8, 0, bx + 8, 0);
        shaftG.addColorStop(0, '#785A34'); shaftG.addColorStop(0.45, '#C4A068'); shaftG.addColorStop(1, '#5A4123');
        ctx.fillStyle = shaftG;
        ctx.fillRect(bx - 7, 106, 14, 424);
        // Ivory ferrule collar (笔斗)
        ctx.fillStyle = '#EFE6D2';
        ctx.fillRect(bx - 9, 530, 18, 28);
        ctx.strokeStyle = '#6E5E48'; ctx.lineWidth = 1; ctx.strokeRect(bx - 9, 530, 18, 28);
        // Tapered dark wolf-hair ink-dipped brush tip (笔锋)
        ctx.fillStyle = '#181A1C';
        ctx.beginPath();
        ctx.moveTo(bx - 9, 558);
        ctx.quadraticCurveTo(bx - 12, 606, bx, 654);
        ctx.quadraticCurveTo(bx + 12, 606, bx + 9, 558);
        ctx.closePath(); ctx.fill();

        // Sculpted Five-Peak Antique Bronze Brush Rest (五峰笔山) in lower-right bay (x=244..468, y=476..616)!
        ctx.save();
        ctx.fillStyle = '#2A3332';
        ctx.beginPath();
        ctx.moveTo(246, 616);
        ctx.lineTo(266, 556); ctx.lineTo(292, 578);
        ctx.lineTo(318, 514); ctx.lineTo(344, 548);
        ctx.lineTo(362, 472); // tall central peak!
        ctx.lineTo(382, 548); ctx.lineTo(408, 522);
        ctx.lineTo(432, 574); ctx.lineTo(454, 556);
        ctx.lineTo(470, 616);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#DFB664'; ctx.lineWidth = 1.8; ctx.stroke();
        // Gilded ridge highlight lines on 5 peaks
        ctx.strokeStyle = 'rgba(223,182,100,0.55)'; ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(362, 476); ctx.lineTo(362, 612);
        ctx.moveTo(318, 518); ctx.lineTo(318, 612);
        ctx.moveTo(408, 526); ctx.lineTo(408, 612);
        ctx.stroke();
        ctx.restore();

        // Deep She-slate gold-ruled vertical title slip on vertical_left
        drawTitleSlip(ctx, 'vertical_left', {
          bg: '#121719',
          border: '#D8B36A',
          inner: 'rgba(216,179,106,0.44)',
          darkSlip: true,
          corners: true,
        }, U, rng);

        // Vermilion seal below slip
        drawChopSeal(ctx, 100, 600, 34, 34, '#C44532', 'baiwen', rng);
        ctx.restore();
      },
    },

    /* ── 50: 如意卷云·盘长玉佩 (center, light) ── */
    {
      id: 'song_50',
      name: '如意卷云·盘长玉佩',
      layout: 'center',
      shape: 'ruyi_panchang',
      pal: { bg: '#EAE5D8', ink: '#1E2420', muted: '#545F58', acc: '#9E3D2C', dark: false },
      render(ctx, rng, pal, U) {
        ctx.save();
        fillBaseGround(ctx, pal, rng, U, 'xuan');

        // Outer museum silk double frame
        drawDoubleFrame(ctx, 24, 24, W - 48, H - 48, '#3D5248', 'rgba(61,82,72,0.4)', 2.4, 6);

        // Symmetric carved jade Ruyi Cloud Scrolls (如意云头) at top (y=136) and bottom (y=620)
        const drawRuyiCrest = (cy, flip) => {
          ctx.save();
          ctx.translate(300, cy);
          ctx.scale(1, flip ? -1 : 1);

          // Central jade ruyi cloud trefoil (三叶如意云)
          ctx.fillStyle = '#4B6B5F';
          ctx.beginPath();
          ctx.moveTo(0, -68);
          ctx.bezierCurveTo(42, -68, 58, -32, 34, -14);
          ctx.bezierCurveTo(84, -36, 134, -16, 124, 24);
          ctx.bezierCurveTo(114, 52, 62, 44, 42, 22);
          ctx.quadraticCurveTo(0, 48, -42, 22);
          ctx.bezierCurveTo(-62, 44, -114, 52, -124, 24);
          ctx.bezierCurveTo(-134, -16, -84, -36, -34, -14);
          ctx.bezierCurveTo(-58, -32, -42, -68, 0, -68);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#253831'; ctx.lineWidth = 2; ctx.stroke();

          // Inner carved pale-jade scroll contour lines inside ruyi
          ctx.strokeStyle = '#EAE5D8'; ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(0, -34, 18, Math.PI * 0.9, Math.PI * 2.1);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-82, 14, 18, Math.PI * 0.6, Math.PI * 1.9);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(82, 14, 18, Math.PI * 1.1, Math.PI * 2.4);
          ctx.stroke();

          // Extending silk-cord geometric wing lines flanking the ruyi crest
          ctx.strokeStyle = '#9E3D2C'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(-132, 14); ctx.lineTo(-224, 14); ctx.lineTo(-224, 56);
          ctx.moveTo(132, 14); ctx.lineTo(224, 14); ctx.lineTo(224, 56);
          ctx.stroke();
          ctx.restore();
        };

        drawRuyiCrest(136, false);
        drawRuyiCrest(620, true);

        // Twin braided auspicious Endless Knot (盘长结) medallions centered along left & right flanks!
        const drawPanchang = (kx, ky) => {
          ctx.save();
          ctx.translate(kx, ky);
          ctx.strokeStyle = '#9E3D2C';
          ctx.lineWidth = 3;
          ctx.lineJoin = 'miter';
          // Classic interlocking diamond endless knot geometry (盘长纹)
          ctx.rotate(Math.PI / 4);
          ctx.strokeRect(-14, -14, 28, 28);
          ctx.strokeRect(-22, -6, 44, 12);
          ctx.strokeRect(-6, -22, 12, 44);
          ctx.restore();
        };
        drawPanchang(46, 378);
        drawPanchang(554, 378);

        // Crisp recessed central imperial cartouche framing `center` safe zone cleanly!
        ctx.fillStyle = '#F6F2E6';
        traceChamferRect(ctx, 64, 250, 472, 256, 20);
        ctx.fill();
        ctx.strokeStyle = '#3D5248';
        ctx.lineWidth = 2.2;
        traceChamferRect(ctx, 64, 250, 472, 256, 20);
        ctx.stroke();
        ctx.strokeStyle = '#9E3D2C';
        ctx.lineWidth = 1;
        traceChamferRect(ctx, 72, 258, 456, 240, 15);
        ctx.stroke();
        ctx.restore();
      },
    },
  ];

  window.COVER_ARTISTS.song_classic = {
    plates: PLATES,
  };
})();
