/* ═══════════════════════════════════════════════════════════════════════════
 * MoYue Cover Studio v6 · `sketch` (手绘纸本 / Illustrated Notebook & Travel Journal)
 * 50 Bespoke Hand-Inked, Watercolor, Gouache & Craft Journal Plates (01..50)
 * Canvas: 600 x 756 | 32 Light Sketchbooks + 18 Dark Chalk/Indigo Sketchbooks
 * Zero orbs · Zero suns/moons · Zero template clones
 * ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const U = window.CoverCommon;
  const W = U.W;
  const H = U.H;

  /* ─────────────────────────────────────────────────────────────────────────
   * Organic Hand-Drawn Fountain Pen, Pencil, Watercolor & Paper Craft Helpers
   * ───────────────────────────────────────────────────────────────────────── */

  function wobblyLine(ctx, x1, y1, x2, y2, rng, amp = 1.6, segs = null) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const n = segs || Math.max(4, Math.min(28, Math.round(dist / 16)));
    const dx = x2 - x1, dy = y2 - y1;
    const len = dist || 1;
    const nx = -dy / len, ny = dx / len;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const edgeFade = Math.sin(t * Math.PI);
      const jitter = (rng() - 0.5) * 2 * amp * (0.28 + 0.72 * edgeFade);
      const bow = Math.sin(t * Math.PI) * (rng() - 0.5) * amp * 0.45;
      pts.push([x1 + dx * t + nx * (jitter + bow), y1 + dy * t + ny * (jitter + bow)]);
    }
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
      const my = (pts[i][1] + pts[i + 1][1]) * 0.5;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    ctx.stroke();
  }

  function inkLine(ctx, x1, y1, x2, y2, rng, color, lw = 2.0, amp = 1.5, doublePass = true) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    wobblyLine(ctx, x1, y1, x2, y2, rng, amp);
    if (doublePass) {
      ctx.globalAlpha *= 0.34;
      ctx.lineWidth = Math.max(0.8, lw * 0.55);
      wobblyLine(ctx, x1 + (rng() - 0.5) * 1.4, y1 + (rng() - 0.5) * 1.4,
        x2 + (rng() - 0.5) * 1.4, y2 + (rng() - 0.5) * 1.4, rng, amp * 1.15);
    }
    ctx.restore();
  }

  function wobblyPolyPath(ctx, pts, rng, amp = 1.6, close = true) {
    const out = [];
    const count = close ? pts.length : pts.length - 1;
    for (let i = 0; i < count; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % pts.length];
      const dist = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const n = Math.max(2, Math.min(16, Math.round(dist / 22)));
      const nx = -(p2[1] - p1[1]) / (dist || 1);
      const ny = (p2[0] - p1[0]) / (dist || 1);
      for (let k = 0; k < n; k++) {
        const t = k / n;
        const j = (rng() - 0.5) * 2 * amp * (k === 0 ? 0.35 : 1);
        out.push([p1[0] + (p2[0] - p1[0]) * t + nx * j, p1[1] + (p2[1] - p1[1]) * t + ny * j]);
      }
    }
    if (!close) out.push(pts[pts.length - 1]);
    ctx.beginPath();
    ctx.moveTo(out[0][0], out[0][1]);
    for (let i = 1; i < out.length - 1; i++) {
      const mx = (out[i][0] + out[i + 1][0]) * 0.5;
      const my = (out[i][1] + out[i + 1][1]) * 0.5;
      ctx.quadraticCurveTo(out[i][0], out[i][1], mx, my);
    }
    ctx.lineTo(out[out.length - 1][0], out[out.length - 1][1]);
    if (close) ctx.closePath();
  }

  function wobblyRect(ctx, x, y, w, h, rng, amp = 1.7, opts = {}) {
    const ov = opts.overshoot || 0;
    const stroke = opts.stroke;
    const fill = opts.fill;
    if (fill) {
      ctx.save();
      ctx.fillStyle = fill;
      wobblyPolyPath(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], rng, amp, true);
      ctx.fill();
      ctx.restore();
    }
    if (stroke) {
      const lw = opts.lw || 2.0;
      const dbl = opts.doublePass !== false;
      inkLine(ctx, x - ov, y, x + w + ov, y, rng, stroke, lw, amp, dbl);
      inkLine(ctx, x + w, y - ov, x + w, y + h + ov, rng, stroke, lw, amp, dbl);
      inkLine(ctx, x + w + ov, y + h, x - ov, y + h, rng, stroke, lw, amp, dbl);
      inkLine(ctx, x, y + h + ov, x, y - ov, rng, stroke, lw, amp, dbl);
    }
  }

  function wobblyEllipsePath(ctx, cx, cy, rx, ry, rng, amp = 1.5, rot = 0, steps = 36) {
    const pts = [];
    const cr = Math.cos(rot), sr = Math.sin(rot);
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const dr = (rng() - 0.5) * 2 * amp;
      const lx = Math.cos(a) * (rx + dr);
      const ly = Math.sin(a) * (ry + dr);
      pts.push([cx + lx * cr - ly * sr, cy + lx * sr + ly * cr]);
    }
    ctx.beginPath();
    const startX = (pts[steps - 1][0] + pts[0][0]) * 0.5;
    const startY = (pts[steps - 1][1] + pts[0][1]) * 0.5;
    ctx.moveTo(startX, startY);
    for (let i = 0; i < steps; i++) {
      const next = pts[(i + 1) % steps];
      const mx = (pts[i][0] + next[0]) * 0.5;
      const my = (pts[i][1] + next[1]) * 0.5;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    ctx.closePath();
  }

  function wobblyEllipse(ctx, cx, cy, rx, ry, rng, opts = {}) {
    ctx.save();
    if (opts.fill) {
      ctx.fillStyle = opts.fill;
      wobblyEllipsePath(ctx, cx, cy, rx, ry, rng, opts.amp || 1.4, opts.rot || 0);
      ctx.fill();
    }
    if (opts.stroke) {
      ctx.strokeStyle = opts.stroke;
      ctx.lineWidth = opts.lw || 2.0;
      ctx.lineCap = 'round';
      wobblyEllipsePath(ctx, cx, cy, rx, ry, rng, opts.amp || 1.4, opts.rot || 0);
      ctx.stroke();
      if (opts.doublePass !== false) {
        ctx.globalAlpha *= 0.35;
        ctx.lineWidth = (opts.lw || 2.0) * 0.55;
        wobblyEllipsePath(ctx, cx + 0.8, cy + 0.6, rx, ry, rng, (opts.amp || 1.4) * 1.2, opts.rot || 0);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Multi-layer translucent watercolor wash with darker capillary pigment rim
  function watercolorPoly(ctx, pts, hex, rng, alpha = 0.28, amp = 4.5, passes = 3) {
    ctx.save();
    for (let p = 0; p < passes; p++) {
      const jPts = pts.map(([x, y]) => [x + (rng() - 0.5) * amp * 1.4, y + (rng() - 0.5) * amp * 1.4]);
      wobblyPolyPath(ctx, jPts, rng, amp * 0.8, true);
      ctx.fillStyle = U.rgba(hex, alpha * (0.55 + p * 0.16));
      ctx.fill();
    }
    // Delicate capillary pigment edge
    wobblyPolyPath(ctx, pts, rng, amp * 0.6, true);
    ctx.strokeStyle = U.rgba(U.adjustHex(hex, -28), alpha * 0.65);
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  function watercolorWashRect(ctx, x, y, w, h, hex, rng, alpha = 0.25) {
    watercolorPoly(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], hex, rng, alpha, 5.2, 3);
  }

  function watercolorPatch(ctx, cx, cy, rx, ry, hex, rng, alpha = 0.22, rot = 0) {
    const pts = [];
    const n = 14;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const radMod = 0.78 + rng() * 0.36;
      const lx = Math.cos(a) * rx * radMod;
      const ly = Math.sin(a) * ry * radMod;
      pts.push([cx + lx * cr - ly * sr, cy + lx * sr + ly * cr]);
    }
    watercolorPoly(ctx, pts, hex, rng, alpha, 3.6, 3);
  }

  // Colored-pencil or fine-liner diagonal cross-hatch inside any clipping region
  function pencilHatch(ctx, x, y, w, h, angleDeg, step, color, alpha, rng, clipFn) {
    ctx.save();
    if (clipFn) {
      clipFn(ctx);
      ctx.clip();
    } else {
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
    }
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((angleDeg * Math.PI) / 180);
    const diag = Math.hypot(w, h) * 0.68;
    ctx.strokeStyle = U.rgba(color, alpha);
    ctx.lineCap = 'round';
    for (let pos = -diag; pos <= diag; pos += step) {
      ctx.lineWidth = 0.85 + rng() * 0.7;
      wobblyLine(ctx, -diag, pos + (rng() - 0.5) * 1.4, diag, pos + (rng() - 0.5) * 1.4, rng, 1.1, 6);
    }
    ctx.restore();
  }

  // Paint splatter speckles for lively watercolor energy
  function drawSplatter(ctx, cx, cy, spreadX, spreadY, count, hex, rng, alpha = 0.45) {
    ctx.save();
    ctx.fillStyle = U.rgba(hex, alpha);
    for (let i = 0; i < count; i++) {
      const x = cx + (rng() - 0.5) * spreadX * 2;
      const y = cy + (rng() - 0.5) * spreadY * 2;
      const r = 0.9 + rng() * 2.8;
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * (0.7 + rng() * 0.5), rng() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Realistic torn-end Japanese washi tape strip
  function drawWashiTape(ctx, cx, cy, w, h, angleDeg, hex, pattern, rng, alpha = 0.72) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((angleDeg * Math.PI) / 180);
    const x0 = -w / 2, y0 = -h / 2;
    const pts = [];
    // Top edge
    pts.push([x0, y0]);
    pts.push([x0 + w, y0]);
    // Torn right edge
    const teeth = Math.max(4, Math.round(h / 5));
    for (let i = 1; i < teeth; i++) {
      pts.push([x0 + w + (i % 2 === 0 ? -3.5 : 2.5) + (rng() - 0.5) * 2, y0 + (h * i) / teeth]);
    }
    pts.push([x0 + w, y0 + h]);
    pts.push([x0, y0 + h]);
    // Torn left edge
    for (let i = teeth - 1; i >= 1; i--) {
      pts.push([x0 + (i % 2 === 0 ? 3.5 : -2.5) + (rng() - 0.5) * 2, y0 + (h * i) / teeth]);
    }
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.closePath();

    // Subtle lift shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.12)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = U.rgba(hex, alpha);
    ctx.fill();
    ctx.restore();

    // Optional pattern clipped inside tape
    ctx.clip();
    if (pattern === 'stripes') {
      ctx.strokeStyle = 'rgba(255,255,255,0.42)';
      ctx.lineWidth = 3;
      for (let sx = -w; sx < w; sx += 11) {
        ctx.beginPath(); ctx.moveTo(sx, -h); ctx.lineTo(sx + h, h); ctx.stroke();
      }
    } else if (pattern === 'dots') {
      ctx.fillStyle = 'rgba(255,255,255,0.48)';
      for (let sx = x0 + 8; sx < x0 + w - 6; sx += 12) {
        for (let sy = y0 + 6; sy < y0 + h - 4; sy += 10) {
          ctx.beginPath(); ctx.arc(sx, sy, 2.0, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (pattern === 'plaid') {
      ctx.strokeStyle = 'rgba(255,255,255,0.34)';
      ctx.lineWidth = 2;
      for (let sx = x0 + 6; sx < x0 + w; sx += 14) {
        ctx.beginPath(); ctx.moveTo(sx, y0); ctx.lineTo(sx, y0 + h); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0 + w, 0); ctx.stroke();
    } else if (pattern === 'ticks') {
      ctx.strokeStyle = 'rgba(30,25,20,0.22)';
      ctx.lineWidth = 1.4;
      for (let sx = x0 + 8; sx < x0 + w - 6; sx += 9) {
        ctx.beginPath(); ctx.moveTo(sx, y0 + 4); ctx.lineTo(sx, y0 + h - 4); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Hand-torn paper note card
  function drawTornCard(ctx, x, y, w, h, fillHex, strokeHex, rng, opts = {}) {
    const step = 12;
    const amp = opts.rough || 2.4;
    const pts = [];
    for (let px = x; px < x + w; px += step) pts.push([px, y + (rng() - 0.5) * amp]);
    for (let py = y; py < y + h; py += step) pts.push([x + w + (rng() - 0.5) * amp, py]);
    for (let px = x + w; px > x; px -= step) pts.push([px, y + h + (rng() - 0.5) * amp]);
    for (let py = y + h; py > y; py -= step) pts.push([x + (rng() - 0.5) * amp, py]);

    ctx.save();
    if (opts.shadow !== false) {
      ctx.shadowColor = opts.shadowColor || 'rgba(20,16,12,0.16)';
      ctx.shadowBlur = opts.shadowBlur || 12;
      ctx.shadowOffsetX = opts.shadowX || 3;
      ctx.shadowOffsetY = opts.shadowY || 5;
    }
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.closePath();
    ctx.fillStyle = fillHex;
    ctx.fill();
    ctx.restore();

    if (strokeHex) {
      ctx.save();
      ctx.beginPath();
      pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
      ctx.closePath();
      ctx.strokeStyle = strokeHex;
      ctx.lineWidth = opts.lw || 1.2;
      ctx.stroke();
      ctx.restore();
    }
  }

  // Hand-sewn running stitches with tiny needle punch holes
  function drawStitches(ctx, x1, y1, x2, y2, threadCol, holeCol, rng, pitch = 18) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.max(2, Math.floor(dist / pitch));
    ctx.save();
    for (let i = 0; i < n; i++) {
      const t1 = (i + 0.14) / n;
      const t2 = (i + 0.82) / n;
      const ax = x1 + (x2 - x1) * t1, ay = y1 + (y2 - y1) * t1;
      const bx = x1 + (x2 - x1) * t2, by = y1 + (y2 - y1) * t2;
      ctx.fillStyle = holeCol;
      ctx.beginPath(); ctx.arc(ax, ay, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(bx, by, 1.5, 0, Math.PI * 2); ctx.fill();
      inkLine(ctx, ax, ay, bx, by, rng, threadCol, 2.2, 0.7, false);
    }
    ctx.restore();
  }

  // Coffee ring stain
  function drawCoffeeRing(ctx, cx, cy, r, hex, rng, alpha = 0.24) {
    ctx.save();
    for (let k = 0; k < 3; k++) {
      ctx.strokeStyle = U.rgba(hex, alpha * (0.55 + k * 0.25));
      ctx.lineWidth = 1.6 + k * 1.4;
      wobblyEllipsePath(ctx, cx + (rng() - 0.5) * 3, cy + (rng() - 0.5) * 3, r + k * 1.2, r * (0.96 + rng() * 0.08), rng, 2.2, rng(), 44);
      ctx.stroke();
    }
    // Thick coffee pooling arc on one side
    ctx.strokeStyle = U.rgba(U.adjustHex(hex, -22), alpha * 0.9);
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 1.5, 0.3, 1.85);
    ctx.stroke();
    drawSplatter(ctx, cx + r * 0.7, cy + r * 0.6, 22, 18, 7, hex, rng, alpha * 0.8);
    ctx.restore();
  }

  // Faux miniature margin handwriting lines (decorative only, never inside safe zone)
  function drawTinyScript(ctx, x, y, w, lines, color, rng, alpha = 0.35) {
    ctx.save();
    ctx.strokeStyle = U.rgba(color, alpha);
    ctx.lineWidth = 1.2;
    ctx.lineCap = 'round';
    for (let l = 0; l < lines; l++) {
      const ly = y + l * 13;
      const lw = w * (0.55 + rng() * 0.45);
      ctx.beginPath();
      ctx.moveTo(x, ly);
      const steps = Math.max(8, Math.round(lw / 6));
      for (let s = 1; s <= steps; s++) {
        const px = x + (lw * s) / steps;
        const py = ly + (s % 2 === 0 ? -2.2 : 2.0) * (0.4 + rng() * 0.8);
        ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // Hand-drawn botanical leaf with center vein
  function drawLeaf(ctx, x, y, len, wid, angle, fillHex, inkHex, rng, fillAlpha = 0.72) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const pts = [
      [0, 0],
      [len * 0.32, -wid * 0.85],
      [len * 0.72, -wid * 0.58],
      [len, 0],
      [len * 0.72, wid * 0.58],
      [len * 0.32, wid * 0.85],
    ];
    if (fillHex) watercolorPoly(ctx, pts, fillHex, rng, fillAlpha, 2.0, 2);
    ctx.strokeStyle = inkHex;
    ctx.lineWidth = 1.65;
    wobblyPolyPath(ctx, pts, rng, 1.1, true);
    ctx.stroke();
    inkLine(ctx, 2, 0, len * 0.88, 0, rng, inkHex, 1.2, 0.7, false);
    ctx.restore();
  }

  // Hand-drawn pine tree silhouette
  function drawPineTree(ctx, cx, baseY, h, wid, fillHex, inkHex, rng, layers = 4) {
    ctx.save();
    // Trunk
    inkLine(ctx, cx, baseY, cx, baseY - h * 0.25, rng, inkHex, 3.0, 0.8, false);
    for (let i = 0; i < layers; i++) {
      const t = i / layers;
      const topY = baseY - h * (0.42 + t * 0.58);
      const botY = baseY - h * (0.14 + t * 0.54);
      const halfW = wid * 0.5 * (1 - t * 0.62);
      const pts = [[cx, topY], [cx + halfW, botY], [cx - halfW, botY]];
      if (fillHex) watercolorPoly(ctx, pts, fillHex, rng, 0.58, 2.4, 2);
      ctx.strokeStyle = inkHex;
      ctx.lineWidth = 1.6;
      wobblyPolyPath(ctx, pts, rng, 1.6, true);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 8 Authentic Paper & Notebook Substrates
  function drawPaperBase(ctx, rng, pal, kind = 'cotton') {
    const dark = !!pal.dark;
    const g = ctx.createLinearGradient(0, 0, W * 0.3, H);
    g.addColorStop(0, pal.bg);
    g.addColorStop(1, pal.bg2 || U.adjustHex(pal.bg, dark ? -8 : -7));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Soft organic paper edge vignette
    const vg = ctx.createRadialGradient(W * 0.5, H * 0.45, 130, W * 0.5, H * 0.5, 520);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, dark ? 'rgba(0,0,0,0.34)' : 'rgba(92,72,48,0.08)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);

    if (kind === 'dotgrid') {
      ctx.fillStyle = dark ? 'rgba(245,238,224,0.14)' : U.rgba(pal.ink, 0.14);
      for (let y = 26; y < H - 16; y += 22) {
        for (let x = 28; x < W - 16; x += 22) {
          ctx.beginPath(); ctx.arc(x, y, 1.15, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (kind === 'graph') {
      const colMinor = dark ? 'rgba(240,235,220,0.06)' : U.rgba(pal.grid || pal.ink, 0.085);
      const colMajor = dark ? 'rgba(240,235,220,0.12)' : U.rgba(pal.grid || pal.ink, 0.15);
      for (let x = 24; x < W; x += 20) {
        ctx.strokeStyle = ((x - 24) % 100 === 0) ? colMajor : colMinor;
        ctx.lineWidth = ((x - 24) % 100 === 0) ? 1.1 : 0.7;
        ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke();
      }
      for (let y = 24; y < H; y += 20) {
        ctx.strokeStyle = ((y - 24) % 100 === 0) ? colMajor : colMinor;
        ctx.lineWidth = ((y - 24) % 100 === 0) ? 1.1 : 0.7;
        ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke();
      }
    } else if (kind === 'lined') {
      ctx.strokeStyle = dark ? 'rgba(240,235,225,0.10)' : U.rgba(pal.grid || pal.ink, 0.11);
      ctx.lineWidth = 1;
      for (let y = 52; y < H - 24; y += 28) {
        ctx.beginPath(); ctx.moveTo(26, y + 0.5); ctx.lineTo(W - 22, y + 0.5); ctx.stroke();
      }
      // Red/terracotta vertical notebook margin rule
      ctx.strokeStyle = U.rgba(pal.acc, dark ? 0.22 : 0.24);
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(56.5, 18); ctx.lineTo(56.5, H - 18); ctx.stroke();
    } else if (kind === 'kraft') {
      // Recycled paper fibers & organic flecks
      for (let i = 0; i < 240; i++) {
        const fx = rng() * W, fy = rng() * H;
        const flen = 3 + rng() * 11;
        const fang = rng() * Math.PI;
        ctx.strokeStyle = dark
          ? `rgba(230,210,180,${0.04 + rng() * 0.05})`
          : `rgba(88,58,32,${0.06 + rng() * 0.08})`;
        ctx.lineWidth = 0.7 + rng() * 0.8;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx + Math.cos(fang) * flen, fy + Math.sin(fang) * flen);
        ctx.stroke();
      }
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = dark ? 'rgba(255,245,225,0.06)' : 'rgba(65,42,22,0.10)';
        ctx.fillRect(rng() * W, rng() * H, 1.5 + rng() * 2, 1.2 + rng() * 1.6);
      }
    } else if (kind === 'chalkboard') {
      // Soft chalk dust clouds & dark sketchbook tooth
      for (let i = 0; i < 18; i++) {
        const cx = rng() * W, cy = rng() * H, r = 45 + rng() * 110;
        const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
        cg.addColorStop(0, 'rgba(255,252,245,0.025)');
        cg.addColorStop(1, 'rgba(255,252,245,0)');
        ctx.fillStyle = cg;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
    } else if (kind === 'linen_journal') {
      U.drawLinenWeave(ctx, dark ? 0.045 : 0.04, dark);
      // Subtle debossed bookcover border
      ctx.strokeStyle = dark ? 'rgba(248,238,218,0.14)' : U.rgba(pal.ink, 0.14);
      ctx.lineWidth = 1.4;
      ctx.strokeRect(20, 20, W - 40, H - 40);
    } else if (kind === 'vintage_ledger') {
      // Subtle aged double border + faint horizontal ledger rules
      ctx.strokeStyle = U.rgba(pal.ink, dark ? 0.12 : 0.12);
      ctx.lineWidth = 1;
      ctx.strokeRect(20, 20, W - 40, H - 40);
      ctx.strokeRect(26, 26, W - 52, H - 52);
      for (let y = 72; y < H - 40; y += 36) {
        ctx.strokeStyle = U.rgba(pal.ink, 0.055);
        ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(W - 30, y); ctx.stroke();
      }
    }

    U.drawPaperGrain(ctx, dark ? 0.05 : 0.048, dark);
    U.drawSpineCrease(ctx, dark, 18);
  }

  // Subtle hand-inked page margin accent (keeps safe zone super clean!)
  function drawJournalRuleDivider(ctx, y, rng, pal, x1 = 44, x2 = W - 44) {
    inkLine(ctx, x1, y, x2, y, rng, U.rgba(pal.ink, 0.28), 1.3, 1.0, false);
    // Tiny hand-drawn diamond tick at midpoint or edge
    const mx = (x1 + x2) * 0.5;
    ctx.save();
    ctx.fillStyle = U.rgba(pal.acc, 0.72);
    ctx.beginPath();
    ctx.moveTo(mx, y - 4); ctx.lineTo(mx + 4.5, y); ctx.lineTo(mx, y + 4); ctx.lineTo(mx - 4.5, y);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /* ═════════════════════════════════════════════════════════════════════════
   * 50 COMPLETELY DISTINCT HAND-ILLUSTRATED PLATES (01..50)
   * ═════════════════════════════════════════════════════════════════════════ */
  const plates = [

    // ─── 01. Steaming Ceramic Coffee Pour-Over & Hand-Drip Kettle on grid paper
    {
      id: 'sketch_01', name: '手冲咖啡壶', layout: 'bottom', shape: 'coffee_pourover',
      pal: { bg: '#F6F1E7', bg2: '#EDE5D6', ink: '#251D17', muted: '#695B4E', acc: '#B85432', acc2: '#3B6A64', wash: '#D49B6A', grid: '#7A6C5D', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'graph');
        const ink = pal.ink;
        // Soft warm watercolor splash behind kettle & server
        watercolorPatch(ctx, 210, 265, 120, 95, pal.wash, rng, 0.22, -0.15);
        watercolorPatch(ctx, 415, 315, 95, 85, pal.acc2, rng, 0.16, 0.2);

        // Wooden counter line
        inkLine(ctx, 48, 430, 552, 430, rng, ink, 2.2, 1.6);
        inkLine(ctx, 72, 438, 520, 438, rng, U.rgba(ink, 0.28), 1.1, 1.0, false);

        // Gooseneck hand-drip kettle (left)
        const kPts = [[118, 250], [228, 250], [244, 428], [102, 428]];
        watercolorPoly(ctx, kPts, pal.acc, rng, 0.34, 3.0, 3);
        pencilHatch(ctx, 102, 250, 145, 178, -32, 9, pal.acc, 0.22, rng, c => wobblyPolyPath(c, kPts, rng, 1.2, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
        wobblyPolyPath(ctx, kPts, rng, 1.5, true); ctx.stroke();
        // Lid & wooden knob
        wobblyEllipse(ctx, 173, 250, 55, 12, rng, { fill: U.rgba(pal.acc, 0.28), stroke: ink, lw: 2.2 });
        wobblyEllipse(ctx, 173, 232, 16, 10, rng, { fill: U.rgba('#6D452B', 0.68), stroke: ink, lw: 2.0 });
        // Kettle handle (left)
        ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(116, 272); ctx.bezierCurveTo(60, 274, 58, 378, 104, 396); ctx.stroke();
        ctx.strokeStyle = U.rgba('#D49B6A', 0.55); ctx.lineWidth = 2.5; ctx.stroke();
        ctx.restore();
        // Gooseneck S-spout curving toward dripper!
        ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(234, 388); ctx.bezierCurveTo(286, 365, 274, 240, 326, 212); ctx.stroke();
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.restore();
        // Thin stream of hot water pouring down into V60 cone
        inkLine(ctx, 328, 216, 378, 270, rng, U.rgba('#6B8FA3', 0.85), 2.2, 1.8, false);
        inkLine(ctx, 331, 219, 381, 270, rng, U.rgba(ink, 0.32), 1.0, 1.4, false);

        // Glass server (right)
        const sPts = [[348, 324], [442, 324], [468, 428], [322, 428]];
        // Coffee liquid inside bottom half of glass server
        const liqPts = [[334, 376], [456, 376], [466, 426], [324, 426]];
        watercolorPoly(ctx, liqPts, '#5C331A', rng, 0.56, 2.2, 3);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
        wobblyPolyPath(ctx, sPts, rng, 1.4, true); ctx.stroke();
        // Measurement tick marks on server
        for (let ty = 348; ty <= 408; ty += 15) inkLine(ctx, 354, ty, 374, ty, rng, U.rgba(ink, 0.45), 1.2, 0.5, false);
        // Glass server handle
        ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(445, 336); ctx.bezierCurveTo(494, 338, 496, 405, 458, 412); ctx.stroke();
        ctx.restore();

        // Ceramic V60 ribbed dripper cone atop server
        const dPts = [[330, 246], [460, 246], [422, 322], [368, 322]];
        watercolorPoly(ctx, dPts, pal.acc2, rng, 0.45, 2.5, 3);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
        wobblyPolyPath(ctx, dPts, rng, 1.4, true); ctx.stroke();
        // Spiral ribs on ceramic dripper
        for (let rx = 352; rx <= 438; rx += 22) inkLine(ctx, rx, 250, 395 + (rx - 395) * 0.45, 318, rng, U.rgba(ink, 0.45), 1.3, 1.0, false);
        // Paper filter sticking out slightly above dripper
        const fPts = [[340, 246], [358, 224], [434, 226], [450, 246]];
        watercolorPoly(ctx, fPts, '#EFE5D1', rng, 0.72, 1.8, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6;
        wobblyPolyPath(ctx, fPts, rng, 1.2, false); ctx.stroke();
        // Dripper ring plate
        inkLine(ctx, 338, 324, 452, 324, rng, ink, 3.6, 0.8, false);

        // Rising organic hand-drawn steam curls!
        for (let s = 0; s < 4; s++) {
          const sx = 355 + s * 28;
          ctx.save();
          ctx.strokeStyle = U.rgba(ink, 0.34 - s * 0.04);
          ctx.lineWidth = 1.7;
          ctx.beginPath();
          ctx.moveTo(sx, 208);
          ctx.bezierCurveTo(sx - 18, 172, sx + 22, 134, sx - 8, 92 - s * 8);
          ctx.stroke();
          ctx.restore();
        }
        // Coffee beans doodles on counter + subtle notebook date note
        for (const [bx, by, rot] of [[274, 418, 0.4], [296, 422, -0.5], [492, 420, 0.2]]) {
          wobblyEllipse(ctx, bx, by, 9, 6, rng, { fill: '#5C3A21', stroke: ink, lw: 1.5, rot, doublePass: false });
          inkLine(ctx, bx - 5, by - 1, bx + 5, by + 1, rng, pal.bg, 1.1, 0.6, false);
        }
        drawSplatter(ctx, 395, 290, 95, 70, 14, pal.wash, rng, 0.35);
        drawTinyScript(ctx, 56, 76, 135, 3, ink, rng, 0.32);
        drawJournalRuleDivider(ctx, 470, rng, pal);
      },
    },

    // ─── 02. Rainy Arch Windowpane looking out on tilted rooftops (with raindrops!)
    {
      id: 'sketch_02', name: '雨夜拱窗', layout: 'bottom', shape: 'rainy_window',
      pal: { bg: '#1A2334', bg2: '#131B29', ink: '#F4EDE0', muted: '#B0BACB', acc: '#E5A852', acc2: '#6F98B8', wash: '#3A5374', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Arched window cutout backdrop
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(106, 444);
        ctx.lineTo(106, 202);
        ctx.arc(300, 202, 194, Math.PI, 0, false);
        ctx.lineTo(494, 444);
        ctx.closePath();

        // Luminous rainy twilight overcast sky gradient inside arch (backlit glass pop!)
        const sky = ctx.createLinearGradient(0, 20, 0, 444);
        sky.addColorStop(0, '#B9CDE0');
        sky.addColorStop(0.55, '#DCE6EE');
        sky.addColorStop(1, '#9CB5CA');
        ctx.fillStyle = sky;
        ctx.fill();
        ctx.clip();

        // Soft drifting overcast cloud bands (NO moon/sun!)
        for (let c = 0; c < 4; c++) {
          watercolorPatch(ctx, 180 + c * 80, 95 + (c % 2) * 44, 96, 22, '#FFFFFF', rng, 0.45, -0.06);
        }

        // Tilted old-town rooftops silhouette seen through backlit rainy glass
        const houses = [
          { x: 96, w: 94, y: 312, peak: 266, col: '#223146', lit: [[124, 342], [156, 342]] },
          { x: 184, w: 108, y: 288, peak: 236, col: '#1B273A', lit: [[212, 322], [244, 322], [228, 368]] },
          { x: 288, w: 96, y: 320, peak: 274, col: '#26374E', lit: [[320, 354], [350, 354]] },
          { x: 378, w: 122, y: 296, peak: 244, col: '#1C293C', lit: [[408, 330], [442, 330], [408, 376]] },
        ];
        houses.forEach(h => {
          const pts = [[h.x, 450], [h.x, h.y], [h.x + h.w * 0.48, h.peak], [h.x + h.w, h.y], [h.x + h.w, 450]];
          ctx.fillStyle = h.col;
          wobblyPolyPath(ctx, pts, rng, 1.3, true); ctx.fill();
          ctx.strokeStyle = '#141D2C'; ctx.lineWidth = 1.8; ctx.stroke();
          // Chimney
          ctx.fillStyle = h.col;
          ctx.fillRect(h.x + h.w * 0.72, h.peak + 8, 14, 34);
          // Warm glowing attic windows
          h.lit.forEach(([wx, wy]) => {
            watercolorWashRect(ctx, wx - 4, wy - 4, 24, 32, pal.acc, rng, 0.35);
            wobblyRect(ctx, wx, wy, 16, 24, rng, 0.8, { fill: '#F6CA6A', stroke: '#1B273A', lw: 1.2, doublePass: false });
          });
        });

        // Falling diagonal rain streaks across backlit sky
        for (let r = 0; r < 68; r++) {
          const rx = 100 + rng() * 410;
          const ry = 20 + rng() * 420;
          const rl = 14 + rng() * 28;
          inkLine(ctx, rx, ry, rx - rl * 0.35, ry + rl, rng, U.rgba('#3E5872', 0.24 + rng() * 0.22), 1.2, 0.4, false);
        }

        // Hand-drawn glistening raindrops clinging to windowpane
        for (let d = 0; d < 26; d++) {
          const dx = 128 + rng() * 344;
          const dy = 70 + rng() * 346;
          const dr = 2.6 + rng() * 4.2;
          ctx.save();
          ctx.fillStyle = 'rgba(255,255,255,0.58)';
          ctx.strokeStyle = 'rgba(34,52,74,0.58)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(dx, dy - dr * 1.5);
          ctx.bezierCurveTo(dx + dr, dy, dx + dr, dy + dr, dx, dy + dr);
          ctx.bezierCurveTo(dx - dr, dy + dr, dx - dr, dy, dx, dy - dr * 1.5);
          ctx.fill(); ctx.stroke();
          if (rng() > 0.55) {
            ctx.strokeStyle = 'rgba(255,255,255,0.45)';
            ctx.beginPath(); ctx.moveTo(dx, dy - dr * 1.6); ctx.lineTo(dx + 2, dy - dr * 1.6 - 18 - rng() * 22); ctx.stroke();
          }
          ctx.restore();
        }
        ctx.restore();

        // Crisp dark-wood inner arch mullions + luminous cream outer trim
        ctx.save();
        ctx.strokeStyle = ink; ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(106, 444); ctx.lineTo(106, 202);
        ctx.arc(300, 202, 194, Math.PI, 0, false);
        ctx.lineTo(494, 444); ctx.closePath(); ctx.stroke();
        ctx.strokeStyle = U.rgba(ink, 0.45); ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(94, 444); ctx.lineTo(94, 202);
        ctx.arc(300, 202, 206, Math.PI, 0, false);
        ctx.lineTo(506, 444); ctx.stroke();
        ctx.restore();

        // Dark painted wooden window mullions (high contrast against bright sky!)
        inkLine(ctx, 300, 8, 300, 444, rng, '#1D293B', 4.4, 1.0);
        inkLine(ctx, 106, 202, 494, 202, rng, '#1D293B', 4.4, 1.0);
        inkLine(ctx, 106, 326, 494, 326, rng, '#1D293B', 3.4, 1.0);
        for (const ang of [-Math.PI * 0.75, -Math.PI * 0.25]) {
          inkLine(ctx, 300, 202, 300 + Math.cos(ang) * 192, 202 + Math.sin(ang) * 192, rng, '#1D293B', 2.6, 0.9);
        }
        // Window sill ledge with warm cream highlight
        wobblyRect(ctx, 76, 444, 448, 16, rng, 1.4, { fill: '#D9CDB8', stroke: '#1D293B', lw: 2.2 });
        drawJournalRuleDivider(ctx, 474, rng, pal);
      },
    },

    // ─── 03. Pressed Botanical Herbarium Sheet with Ginkgo Fan Leaves & taped strips
    {
      id: 'sketch_03', name: '银杏标本页', layout: 'top', shape: 'ginkgo_herbarium',
      pal: { bg: '#F7F2E4', bg2: '#EEE6D2', ink: '#2B2318', muted: '#6D614B', acc: '#C58B2A', acc2: '#6E8248', wash: '#E2BA58', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Pressed Herbarium inner mounting border (below top safe zone)
        wobblyRect(ctx, 42, 274, 516, 444, rng, 1.8, { fill: U.rgba('#FAF6EC', 0.55), stroke: U.rgba(ink, 0.55), lw: 1.6, overshoot: 4 });
        wobblyRect(ctx, 50, 282, 500, 428, rng, 1.2, { stroke: U.rgba(ink, 0.22), lw: 1.0, doublePass: false });

        // Helper to draw a realistic veined Ginkgo Biloba fan leaf
        function drawGinkgoLeaf(cx, cy, radius, angle, col1, col2) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle);
          // Stem
          inkLine(ctx, 0, 88, 0, 0, rng, ink, 2.3, 1.2);
          // Bilobed fan silhouette (characteristic central cleft!)
          const pts = [[0, 0]];
          const span = 1.22;
          for (let i = 0; i <= 18; i++) {
            const t = i / 18;
            const a = -Math.PI / 2 - span + t * span * 2;
            const cleft = Math.exp(-Math.pow((t - 0.5) * 9, 2)) * radius * 0.26;
            const wave = Math.sin(t * Math.PI * 10) * 3.5;
            const r = radius - cleft + wave;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
          }
          watercolorPoly(ctx, pts, col1, rng, 0.55, 2.4, 3);
          // Inner warm gradient tint near stem
          watercolorPatch(ctx, 0, -radius * 0.45, radius * 0.45, radius * 0.28, col2, rng, 0.26);
          ctx.strokeStyle = ink; ctx.lineWidth = 1.9;
          wobblyPolyPath(ctx, pts, rng, 1.0, true); ctx.stroke();
          // Radiating dichotomous veins!
          for (let v = 0; v < 13; v++) {
            const vt = (v + 0.5) / 13;
            const va = -Math.PI / 2 - span * 0.92 + vt * span * 1.84;
            const vr = radius * (Math.abs(vt - 0.5) < 0.08 ? 0.68 : 0.92);
            inkLine(ctx, 0, -2, Math.cos(va) * vr, Math.sin(va) * vr, rng, U.rgba(ink, 0.42), 0.95, 0.6, false);
          }
          ctx.restore();
        }

        // Compose 4 pressed ginkgo leaves at natural specimen angles
        drawGinkgoLeaf(186, 468, 128, -0.34, '#DFAD3C', '#9AA24C');
        drawGinkgoLeaf(392, 446, 134, 0.28, '#CE8E2B', '#E8C55A');
        drawGinkgoLeaf(278, 594, 114, 0.08, '#909C4A', '#D6AA3D');
        drawGinkgoLeaf(446, 616, 92, 0.64, '#E0B546', '#B97828');

        // Paper mounting strips taped across stems (authentic herbarium tape!)
        drawWashiTape(ctx, 166, 514, 68, 16, 18, '#DFD2B6', 'solid', rng, 0.85);
        drawWashiTape(ctx, 412, 496, 68, 16, -20, '#D8C8A8', 'ticks', rng, 0.85);
        drawWashiTape(ctx, 282, 646, 62, 15, -6, '#DFD2B6', 'solid', rng, 0.85);

        // Herbarium catalog specimen box at bottom-right corner
        wobblyRect(ctx, 368, 636, 166, 60, rng, 1.2, { fill: '#FBF7ED', stroke: ink, lw: 1.4 });
        drawTinyScript(ctx, 382, 652, 126, 3, ink, rng, 0.42);
        // Tiny vermilion catalog stamp dot
        wobblyRect(ctx, 502, 646, 22, 22, rng, 0.9, { fill: U.rgba('#B94532', 0.22), stroke: '#B94532', lw: 1.4, doublePass: false });

        drawSplatter(ctx, 300, 480, 180, 140, 16, pal.acc, rng, 0.3);
        drawJournalRuleDivider(ctx, 258, rng, pal);
      },
    },

    // ─── 04. Cozy Wooden Bookshelf Row (tilted books + potted succulent)
    {
      id: 'sketch_04', name: '满架旧书', layout: 'bottom', shape: 'wooden_bookshelf',
      pal: { bg: '#F4EFE4', bg2: '#EBE3D3', ink: '#261E18', muted: '#695C4E', acc: '#A84836', acc2: '#466B5B', wash: '#C9975B', grid: '#8C7B68', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'lined');
        const ink = pal.ink;

        const bookColors = ['#B24E3B', '#486F5E', '#3A5978', '#C9953D', '#7E5468', '#5B6D4E', '#C47348', '#4E5B6E', '#945B3E', '#677E85'];

        function drawBookRow(shelfY, books) {
          // Wooden plank shelf with woodgrain sketch lines
          wobblyRect(ctx, 48, shelfY, 504, 18, rng, 1.4, { fill: U.rgba('#9B714A', 0.45), stroke: ink, lw: 2.3 });
          inkLine(ctx, 64, shelfY + 9, 280, shelfY + 8, rng, U.rgba(ink, 0.28), 1.0, 0.8, false);
          inkLine(ctx, 330, shelfY + 11, 530, shelfY + 10, rng, U.rgba(ink, 0.28), 1.0, 0.8, false);
          // Shelf brackets underneath
          for (const bx of [82, 518]) {
            const sgn = bx < 300 ? 1 : -1;
            ctx.beginPath(); ctx.moveTo(bx, shelfY + 18); ctx.lineTo(bx, shelfY + 42); ctx.lineTo(bx + sgn * 22, shelfY + 18);
            ctx.fillStyle = U.rgba('#7B5838', 0.35); ctx.fill();
            inkLine(ctx, bx, shelfY + 18, bx, shelfY + 42, rng, ink, 2.0, 0.7, false);
            inkLine(ctx, bx, shelfY + 42, bx + sgn * 22, shelfY + 18, rng, ink, 1.8, 0.7, false);
          }

          let curX = 68;
          books.forEach(b => {
            if (b.type === 'gap') { curX += b.w; return; }
            if (b.type === 'plant') {
              // Terracotta pot & succulent on shelf!
              const px = curX + 26;
              const potPts = [[px - 22, shelfY - 46], [px + 22, shelfY - 46], [px + 16, shelfY], [px - 16, shelfY]];
              watercolorPoly(ctx, potPts, '#C26745', rng, 0.65, 2.0, 2);
              ctx.strokeStyle = ink; ctx.lineWidth = 2.0;
              wobblyPolyPath(ctx, potPts, rng, 1.1, true); ctx.stroke();
              wobblyRect(ctx, px - 25, shelfY - 54, 50, 10, rng, 0.9, { fill: U.rgba('#C26745', 0.65), stroke: ink, lw: 1.8 });
              // Succulent rosette leaves
              for (const [ang, len, wid] of [[-2.4, 34, 10], [-1.95, 42, 11], [-1.57, 46, 11], [-1.18, 40, 10], [-0.72, 32, 9]]) {
                drawLeaf(ctx, px, shelfY - 52, len, wid, ang, '#537D5D', ink, rng, 0.74);
              }
              curX += 64; return;
            }
            if (b.type === 'stack') {
              // Horizontal stack of 3 books with tiny teacup on top
              let sy = shelfY;
              for (let k = 0; k < 3; k++) {
                const bh = 22 + k * 2, bw = 88 - k * 6;
                sy -= bh;
                watercolorWashRect(ctx, curX + k * 3, sy, bw, bh, bookColors[(b.ci + k) % bookColors.length], rng, 0.52);
                wobblyRect(ctx, curX + k * 3, sy, bw, bh, rng, 1.1, { stroke: ink, lw: 1.9 });
                inkLine(ctx, curX + k * 3 + 12, sy + bh * 0.5, curX + k * 3 + bw - 12, sy + bh * 0.5, rng, U.rgba('#F6F1E7', 0.65), 1.6, 0.6, false);
              }
              curX += 96; return;
            }
            // Vertical or leaning book
            ctx.save();
            const tilt = b.tilt || 0;
            ctx.translate(curX + b.w * 0.5, shelfY);
            ctx.rotate(tilt);
            const col = bookColors[b.ci % bookColors.length];
            const bx = -b.w * 0.5, by = -b.h;
            watercolorWashRect(ctx, bx, by, b.w, b.h, col, rng, 0.56);
            pencilHatch(ctx, bx, by, b.w, b.h, 45, 11, ink, 0.10, rng);
            wobblyRect(ctx, bx, by, b.w, b.h, rng, 1.2, { stroke: ink, lw: 2.0 });
            // Spine horizontal decorative bands & cream title label
            inkLine(ctx, bx + 3, by + 16, bx + b.w - 3, by + 16, rng, U.rgba('#F7F1E3', 0.7), 2.0, 0.5, false);
            inkLine(ctx, bx + 3, by + b.h - 18, bx + b.w - 3, by + b.h - 18, rng, U.rgba('#F7F1E3', 0.7), 2.0, 0.5, false);
            if (b.w >= 26) {
              wobblyRect(ctx, bx + 5, by + 28, b.w - 10, 32, rng, 0.7, { fill: U.rgba('#FAF5E8', 0.8), stroke: ink, lw: 1.0, doublePass: false });
            }
            ctx.restore();
            curX += b.w + (tilt ? 14 : 3);
          });
        }

        // Upper shelf (y=214) & Lower shelf (y=414)
        drawBookRow(214, [
          { w: 28, h: 132, ci: 0 }, { w: 22, h: 118, ci: 1 }, { w: 34, h: 142, ci: 2 },
          { w: 24, h: 126, ci: 3 }, { w: 30, h: 136, ci: 4, tilt: 0.16 },
          { type: 'gap', w: 22 }, { type: 'plant' }, { type: 'gap', w: 18 },
          { w: 26, h: 128, ci: 5, tilt: -0.14 }, { w: 32, h: 138, ci: 6 }, { w: 24, h: 122, ci: 7 }, { w: 28, h: 130, ci: 8 },
        ]);
        drawBookRow(414, [
          { w: 34, h: 146, ci: 9 }, { w: 24, h: 132, ci: 3 }, { w: 28, h: 138, ci: 0 },
          { type: 'gap', w: 12 }, { type: 'stack', ci: 2 }, { type: 'gap', w: 14 },
          { w: 26, h: 140, ci: 1 }, { w: 32, h: 150, ci: 6 }, { w: 22, h: 124, ci: 4 },
          { w: 30, h: 136, ci: 7 }, { w: 26, h: 128, ci: 5, tilt: 0.18 }, { w: 24, h: 118, ci: 8 },
        ]);
        drawJournalRuleDivider(ctx, 472, rng, pal);
      },
    },

    // ─── 05. Vintage Film Camera Sketch (lens barrel, viewfinder, neck strap doodles)
    {
      id: 'sketch_05', name: '胶片相机', layout: 'bottom_right', shape: 'film_camera',
      pal: { bg: '#EFF1F3', bg2: '#E2E6EA', ink: '#1E232A', muted: '#57616D', acc: '#B86F2E', acc2: '#3B6E75', wash: '#8AA7B2', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'dotgrid');
        const ink = pal.ink;

        // Soft watercolor wash behind camera
        watercolorPatch(ctx, 310, 260, 195, 118, pal.wash, rng, 0.20, -0.05);

        // Camera neck strap flowing gracefully down left margin (away from bottom_right safe zone!)
        ctx.save();
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 14; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(122, 232); ctx.bezierCurveTo(46, 264, 52, 460, 74, 686); ctx.stroke();
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(116, 226); ctx.bezierCurveTo(38, 258, 44, 460, 66, 686); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(128, 238); ctx.bezierCurveTo(54, 270, 60, 460, 82, 686); ctx.stroke();
        // Decorative stitched dashes along strap
        drawStitches(ctx, 64, 340, 74, 650, '#F5EFE2', ink, rng, 26);
        ctx.restore();

        // Main rangefinder camera body
        const bx = 126, by = 146, bw = 368, bh = 232;
        // Top metallic deck plate
        wobblyRect(ctx, bx, by, bw, 56, rng, 1.5, { fill: U.rgba('#CFD6DC', 0.82), stroke: ink, lw: 2.5 });
        // Lower vulcanite leatherette wrap
        watercolorWashRect(ctx, bx, by + 56, bw, bh - 76, pal.acc2, rng, 0.44);
        pencilHatch(ctx, bx + 4, by + 60, bw - 8, bh - 84, 45, 7, ink, 0.12, rng);
        pencilHatch(ctx, bx + 4, by + 60, bw - 8, bh - 84, -45, 7, ink, 0.10, rng);
        wobblyRect(ctx, bx, by + 56, bw, bh - 76, rng, 1.5, { stroke: ink, lw: 2.4 });
        // Bottom metallic baseplate
        wobblyRect(ctx, bx, by + bh - 20, bw, 20, rng, 1.2, { fill: U.rgba('#C5CDD4', 0.85), stroke: ink, lw: 2.2 });

        // Top dials: rewind crank (left), hot shoe (mid), shutter dial & button (right)
        wobblyRect(ctx, bx + 28, by - 22, 44, 22, rng, 1.0, { fill: U.rgba(pal.acc, 0.55), stroke: ink, lw: 2.0 });
        wobblyRect(ctx, bx + 150, by - 14, 68, 14, rng, 1.0, { fill: '#D5DCE2', stroke: ink, lw: 2.0 });
        wobblyRect(ctx, bx + 274, by - 26, 46, 26, rng, 1.0, { fill: U.rgba(pal.acc, 0.58), stroke: ink, lw: 2.0 });
        wobblyRect(ctx, bx + 332, by - 18, 22, 18, rng, 0.9, { fill: '#C94D3B', stroke: ink, lw: 2.0 });
        // Knurling ticks on dials
        for (let tx = bx + 280; tx <= bx + 314; tx += 6) inkLine(ctx, tx, by - 24, tx, by - 2, rng, ink, 1.1, 0.4, false);

        // Viewfinder & Rangefinder windows on top deck
        wobblyRect(ctx, bx + 30, by + 13, 56, 32, rng, 1.0, { fill: '#263849', stroke: ink, lw: 2.0 });
        inkLine(ctx, bx + 38, by + 20, bx + 54, by + 36, rng, 'rgba(255,255,255,0.65)', 1.8, 0.4, false);
        wobblyRect(ctx, bx + 104, by + 18, 24, 22, rng, 0.9, { fill: '#D9A85B', stroke: ink, lw: 1.7 });
        wobblyRect(ctx, bx + 278, by + 18, 36, 22, rng, 0.9, { fill: '#354A5C', stroke: ink, lw: 1.7 });

        // Prominent multi-ring mechanical lens barrel (centered-right)
        const lx = 324, ly = 282;
        wobblyEllipse(ctx, lx + 5, ly + 7, 94, 94, rng, { fill: 'rgba(20,25,32,0.14)', amp: 1.6 });
        wobblyEllipse(ctx, lx, ly, 92, 92, rng, { fill: '#D8DFE4', stroke: ink, lw: 2.8, amp: 1.6 });
        wobblyEllipse(ctx, lx, ly, 76, 76, rng, { fill: '#2D353F', stroke: ink, lw: 2.3, amp: 1.4 });
        wobblyEllipse(ctx, lx, ly, 58, 58, rng, { fill: '#1D2936', stroke: '#D5DCE2', lw: 1.6, amp: 1.2 });
        wobblyEllipse(ctx, lx, ly, 42, 42, rng, { fill: '#284558', stroke: ink, lw: 1.8, amp: 1.1 });
        // Lens glass specular reflection arcs
        ctx.save();
        ctx.strokeStyle = 'rgba(245,250,255,0.72)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(lx, ly, 29, -2.5, -1.65); ctx.stroke();
        ctx.strokeStyle = U.rgba(pal.acc, 0.72); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(lx, ly, 24, 0.4, 1.1); ctx.stroke();
        ctx.restore();
        // Focus ring grip ticks around outer bezel
        for (let a = 0; a < 24; a++) {
          const ang = (a / 24) * Math.PI * 2;
          inkLine(ctx, lx + Math.cos(ang) * 78, ly + Math.sin(ang) * 78,
            lx + Math.cos(ang) * 89, ly + Math.sin(ang) * 89, rng, ink, 1.5, 0.4, false);
        }

        // Sketch callout arrows & technical note doodles around top/left
        inkLine(ctx, 434, 114, 480, 90, rng, U.rgba(ink, 0.55), 1.3, 0.8, false);
        drawTinyScript(ctx, 484, 78, 72, 2, ink, rng, 0.45);
        inkLine(ctx, 166, 396, 134, 432, rng, U.rgba(ink, 0.55), 1.3, 0.8, false);
        drawTinyScript(ctx, 138, 434, 110, 2, ink, rng, 0.42);
      },
    },

    // ─── 06. Hand-Sewn Kraft Field Notebook (exposed stitched binding + elastic strap!)
    {
      id: 'sketch_06', name: '线装牛皮本', layout: 'center', shape: 'kraft_notebook',
      pal: { bg: '#E3CFAF', bg2: '#D7BF98', ink: '#261A11', muted: '#634D38', acc: '#A8382B', acc2: '#3B5849', wash: '#C8A878', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'kraft');
        const ink = pal.ink;

        // Exposed hand-sewn kettle-stitch binding along left spine!
        ctx.fillStyle = U.rgba('#5E4229', 0.22);
        ctx.fillRect(0, 0, 52, H);
        inkLine(ctx, 52, 0, 52, H, rng, U.rgba(ink, 0.45), 1.6, 0.9, false);
        // Thick crimson waxed-linen binding thread stations
        for (const sy of [84, 198, 378, 558, 672]) {
          // Cross-stitch X over spine edge
          inkLine(ctx, 14, sy - 16, 44, sy + 16, rng, pal.acc, 3.2, 0.7);
          inkLine(ctx, 44, sy - 16, 14, sy + 16, rng, pal.acc, 3.2, 0.7);
          ctx.fillStyle = ink;
          ctx.beginPath(); ctx.arc(44, sy - 16, 2.4, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(44, sy + 16, 2.4, 0, Math.PI * 2); ctx.fill();
        }
        drawStitches(ctx, 44, 24, 44, H - 24, pal.acc, ink, rng, 28);

        // Vertical elastic closure band on far right edge (leaves center safe zone wide open!)
        ctx.save();
        ctx.shadowColor = 'rgba(30,18,8,0.22)'; ctx.shadowBlur = 8; ctx.shadowOffsetX = -3;
        ctx.fillStyle = pal.acc2;
        ctx.fillRect(542, 0, 26, H);
        ctx.restore();
        // Woven ribbed texture on elastic band
        for (let ey = 4; ey < H; ey += 6) {
          ctx.strokeStyle = 'rgba(255,255,255,0.12)';
          ctx.beginPath(); ctx.moveTo(542, ey); ctx.lineTo(568, ey); ctx.stroke();
        }
        inkLine(ctx, 542, 0, 542, H, rng, ink, 1.8, 0.7, false);
        inkLine(ctx, 568, 0, 568, H, rng, ink, 1.8, 0.7, false);

        // Top & Bottom stitched craft pockets + decorative corner rivets
        const topPocket = [[74, 32], [520, 32], [520, 174], [74, 214]];
        watercolorPoly(ctx, topPocket, '#B68F5E', rng, 0.38, 2.2, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0;
        wobblyPolyPath(ctx, topPocket, rng, 1.4, true); ctx.stroke();
        drawStitches(ctx, 84, 44, 510, 44, '#F7EFE0', ink, rng, 20);
        // Little tucked boarding pass / ticket peeking out of top pocket
        drawTornCard(ctx, 310, 56, 174, 94, '#F5EFE2', U.rgba(ink, 0.45), rng, { shadowBlur: 6 });
        drawTinyScript(ctx, 332, 82, 118, 3, ink, rng, 0.45);
        wobblyEllipse(ctx, 446, 112, 18, 18, rng, { stroke: pal.acc, lw: 1.6, doublePass: false });

        // Bottom triangular stitched corner pocket
        const botPocket = [[74, 578], [520, 536], [520, 720], [74, 720]];
        watercolorPoly(ctx, botPocket, '#B68F5E', rng, 0.36, 2.2, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0;
        wobblyPolyPath(ctx, botPocket, rng, 1.4, true); ctx.stroke();
        drawStitches(ctx, 84, 708, 510, 708, '#F7EFE0', ink, rng, 20);
        // Small wooden pencil clipped diagonally at bottom pocket
        ctx.save(); ctx.translate(150, 646); ctx.rotate(-0.16);
        wobblyRect(ctx, 0, -9, 220, 18, rng, 0.9, { fill: '#D49A3E', stroke: ink, lw: 1.8 });
        // Pencil tip
        ctx.beginPath(); ctx.moveTo(220, -9); ctx.lineTo(250, 0); ctx.lineTo(220, 9); ctx.closePath();
        ctx.fillStyle = '#EFE2C6'; ctx.fill(); ctx.strokeStyle = ink; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(240, -3); ctx.lineTo(250, 0); ctx.lineTo(240, 3); ctx.closePath();
        ctx.fillStyle = ink; ctx.fill();
        // Pink eraser & brass ferrule
        wobblyRect(ctx, -26, -9, 18, 18, rng, 0.6, { fill: '#D48A84', stroke: ink, lw: 1.6, doublePass: false });
        wobblyRect(ctx, -8, -9, 10, 18, rng, 0.5, { fill: '#C8A85A', stroke: ink, lw: 1.5, doublePass: false });
        ctx.restore();

        // Crisp pasted cream paper title label centered right over `SAFE_ZONES.center`!
        drawTornCard(ctx, 68, 254, 464, 246, '#FAF4E8', U.rgba(ink, 0.52), rng, { rough: 1.8, shadowBlur: 10 });
        wobblyRect(ctx, 78, 264, 444, 226, rng, 1.1, { stroke: U.rgba(pal.acc, 0.45), lw: 1.3, doublePass: false });
        drawWashiTape(ctx, 300, 254, 96, 22, -2, pal.acc, 'stripes', rng, 0.78);
      },
    },

    // ─── 07. Japanese Teacup, Matcha Bowl & Open Folding Fan Desk Still Life
    {
      id: 'sketch_07', name: '茶碗折扇', layout: 'top', shape: 'teacup_fan',
      pal: { bg: '#F7F3EA', bg2: '#EFE8DA', ink: '#1F2124', muted: '#5F6366', acc: '#C24634', acc2: '#5B7C54', wash: '#8FA88B', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Soft sage & pale indigo watercolor table backdrop
        watercolorPatch(ctx, 290, 530, 235, 165, pal.wash, rng, 0.16, 0.08);
        watercolorPatch(ctx, 430, 420, 115, 90, '#6B85A6', rng, 0.14, -0.2);

        // Open Japanese Folding Fan (Sensu) spreading across upper-right of lower area!
        ctx.save();
        ctx.translate(390, 560);
        const startA = -2.42, endA = -0.32;
        const rOut = 212, rIn = 84;
        // Fan paper crescent polygon
        const fanPts = [];
        for (let i = 0; i <= 14; i++) {
          const a = startA + (endA - startA) * (i / 14);
          fanPts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        for (let i = 14; i >= 0; i--) {
          const a = startA + (endA - startA) * (i / 14);
          fanPts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        watercolorPoly(ctx, fanPts, '#FBF7EE', rng, 0.85, 1.8, 2);
        // Decorative vermilion & indigo wave bands painted onto fan leaf
        const bandPts = [];
        for (let i = 0; i <= 14; i++) {
          const a = startA + (endA - startA) * (i / 14);
          bandPts.push([Math.cos(a) * (rOut - 18), Math.sin(a) * (rOut - 18)]);
        }
        for (let i = 14; i >= 0; i--) {
          const a = startA + (endA - startA) * (i / 14);
          bandPts.push([Math.cos(a) * (rOut - 66), Math.sin(a) * (rOut - 66)]);
        }
        watercolorPoly(ctx, bandPts, pal.acc, rng, 0.42, 2.0, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0;
        wobblyPolyPath(ctx, fanPts, rng, 1.0, true); ctx.stroke();

        // Bamboo fan ribs radiating from rivet
        for (let i = 0; i <= 12; i++) {
          const a = startA + (endA - startA) * (i / 12);
          inkLine(ctx, 0, 0, Math.cos(a) * rOut, Math.sin(a) * rOut, rng,
            i === 0 || i === 12 ? '#6E4F2C' : U.rgba(ink, 0.42), i === 0 || i === 12 ? 4.2 : 1.3, 0.7, false);
        }
        wobblyEllipse(ctx, 0, 0, 7, 7, rng, { fill: '#D4A553', stroke: ink, lw: 1.5, doublePass: false });
        ctx.restore();

        // Hand-thrown ceramic Matcha / Ramen Bowl (bottom-left foreground)
        const bx = 216, by = 576;
        // Soft table shadow
        wobblyEllipse(ctx, bx + 12, by + 98, 118, 24, rng, { fill: 'rgba(30,28,24,0.12)', amp: 2.2 });
        // Bowl outer silhouette
        const bowlPts = [
          [bx - 118, by - 22], [bx + 118, by - 22],
          [bx + 98, by + 58], [bx + 54, by + 90],
          [bx - 54, by + 90], [bx - 98, by + 58],
        ];
        watercolorPoly(ctx, bowlPts, '#3A5168', rng, 0.62, 2.4, 3);
        pencilHatch(ctx, bx - 118, by - 20, 236, 112, 25, 10, '#1B2836', 0.16, rng, c => wobblyPolyPath(c, bowlPts, rng, 1.2, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
        wobblyPolyPath(ctx, bowlPts, rng, 1.4, true); ctx.stroke();
        // Foot ring
        wobblyRect(ctx, bx - 48, by + 88, 96, 14, rng, 1.0, { fill: '#C8B89E', stroke: ink, lw: 2.0 });
        // Hand-painted glaze band around bowl
        inkLine(ctx, bx - 108, by + 16, bx + 108, by + 16, rng, U.rgba('#F6F0E4', 0.75), 3.0, 1.6, false);
        // Bowl rim & frothy green matcha tea inside!
        wobblyEllipse(ctx, bx, by - 22, 118, 26, rng, { fill: '#EFE7D8', stroke: ink, lw: 2.4 });
        wobblyEllipse(ctx, bx, by - 18, 102, 18, rng, { fill: U.rgba(pal.acc2, 0.72), stroke: U.rgba(ink, 0.4), lw: 1.2, doublePass: false });

        // Pair of wooden chopsticks resting diagonally across bowl rim
        inkLine(ctx, bx - 134, by - 58, bx + 148, by - 10, rng, '#6E4B2E', 5.2, 0.8, false);
        inkLine(ctx, bx - 134, by - 58, bx + 148, by - 10, rng, ink, 1.6, 0.8, false);
        inkLine(ctx, bx - 130, by - 44, bx + 150, by - 2, rng, '#7A5435', 4.8, 0.8, false);
        inkLine(ctx, bx - 130, by - 44, bx + 150, by - 2, rng, ink, 1.6, 0.8, false);

        // Smaller Yunomi ceramic teacup on right foreground
        const cx = 448, cy = 626;
        const cupPts = [[cx - 38, cy - 38], [cx + 38, cy - 38], [cx + 32, cy + 44], [cx - 32, cy + 44]];
        watercolorPoly(ctx, cupPts, '#D2A679', rng, 0.58, 2.0, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2;
        wobblyPolyPath(ctx, cupPts, rng, 1.2, true); ctx.stroke();
        wobblyEllipse(ctx, cx, cy - 38, 38, 10, rng, { fill: '#F3EAD8', stroke: ink, lw: 2.0 });
        wobblyEllipse(ctx, cx, cy - 36, 31, 7, rng, { fill: U.rgba('#769262', 0.72), doublePass: false });
        // Steam wisps from teacup
        for (let s = 0; s < 2; s++) {
          ctx.save(); ctx.strokeStyle = U.rgba(ink, 0.34); ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(cx - 10 + s * 20, cy - 54);
          ctx.bezierCurveTo(cx - 22 + s * 20, cy - 82, cx + 6 + s * 20, cy - 104, cx - 6 + s * 20, cy - 130);
          ctx.stroke(); ctx.restore();
        }
        drawJournalRuleDivider(ctx, 260, rng, pal);
      },
    },

    // ─── 08. Vintage City Bicycle parked beside a brick wall
    {
      id: 'sketch_08', name: '砖墙单车', layout: 'top_right', shape: 'vintage_bicycle',
      pal: { bg: '#F4EDE2', bg2: '#EAE0D0', ink: '#261D17', muted: '#6E5E50', acc: '#B85A3F', acc2: '#4B7463', wash: '#D4A582', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Hand-sketched weathered brick wall texture on left column & behind bike (clears top_right safe zone!)
        const brickRows = [
          { y: 66, x0: 28, cols: 2 }, { y: 94, x0: 18, cols: 2 }, { y: 122, x0: 28, cols: 2 },
          { y: 150, x0: 20, cols: 2 }, { y: 178, x0: 28, cols: 2 }, { y: 206, x0: 18, cols: 2 },
          { y: 298, x0: 36, cols: 7 }, { y: 326, x0: 22, cols: 9 }, { y: 354, x0: 44, cols: 8 },
          { y: 382, x0: 28, cols: 9 }, { y: 410, x0: 52, cols: 7 }, { y: 438, x0: 36, cols: 8 },
        ];
        brickRows.forEach(row => {
          for (let c = 0; c < row.cols; c++) {
            if (rng() < 0.28) continue; // Loose airy urban sketcher missing bricks!
            const bx = row.x0 + c * 56;
            const col = rng() > 0.45 ? pal.acc : '#C98A68';
            watercolorWashRect(ctx, bx, row.y, 48, 22, col, rng, 0.16 + rng() * 0.14);
            wobblyRect(ctx, bx, row.y, 48, 22, rng, 0.9, { stroke: U.rgba(ink, 0.34), lw: 1.1, doublePass: false });
          }
        });
        // Cascading tiny ivy sprig hanging down left brick wall edge
        inkLine(ctx, 74, 42, 68, 240, rng, '#4B7463', 1.8, 2.2, false);
        for (let i = 0; i < 6; i++) {
          drawLeaf(ctx, 70, 62 + i * 28, 22, 9, i % 2 === 0 ? 0.5 : 2.6, '#5D8768', ink, rng, 0.65);
        }

        // Cobblestone ground line
        inkLine(ctx, 36, 656, 566, 656, rng, ink, 2.4, 1.5);
        watercolorWashRect(ctx, 56, 658, 488, 24, '#8A7B68', rng, 0.16);

        // Vintage City Bicycle (spoked wheels, step-through sage frame, wicker basket!)
        const wy = 562, r = 92;
        const wx1 = 186, wx2 = 426;

        function drawWheel(cx, cy) {
          wobblyEllipse(ctx, cx, cy, r, r, rng, { stroke: ink, lw: 5.5, amp: 1.5, doublePass: false });
          wobblyEllipse(ctx, cx, cy, r - 8, r - 8, rng, { stroke: '#C8B8A2', lw: 2.0, amp: 1.2, doublePass: false });
          wobblyEllipse(ctx, cx, cy, r - 10, r - 10, rng, { stroke: ink, lw: 1.6, amp: 1.2, doublePass: false });
          for (let s = 0; s < 16; s++) {
            const a = (s / 16) * Math.PI * 2;
            inkLine(ctx, cx, cy, cx + Math.cos(a) * (r - 10), cy + Math.sin(a) * (r - 10), rng, U.rgba(ink, 0.38), 1.0, 0.6, false);
          }
          wobblyEllipse(ctx, cx, cy, 10, 10, rng, { fill: '#D4A85B', stroke: ink, lw: 2.0, doublePass: false });
        }
        drawWheel(wx1, wy);
        drawWheel(wx2, wy);

        // Mudguard fenders
        ctx.save();
        ctx.strokeStyle = pal.acc2; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(wx1, wy, r + 9, -Math.PI * 0.92, -Math.PI * 0.15); ctx.stroke();
        ctx.beginPath(); ctx.arc(wx2, wy, r + 9, -Math.PI * 0.85, -Math.PI * 0.08); ctx.stroke();
        ctx.restore();

        // Sage green step-through tubular frame
        const crankX = 296, crankY = 566;
        const seatX = 250, seatY = 444;
        const headTopX = 390, headTopY = 426;
        const headBotX = 404, headBotY = 478;
        const frameLines = [
          [wx1, wy, crankX, crankY], [wx1, wy, seatX + 8, seatY + 26],
          [crankX, crankY, seatX, seatY], [crankX, crankY, headBotX, headBotY],
          [seatX + 8, seatY + 34, headTopX + 8, headTopY + 22],
          [headTopX, headTopY, wx2, wy],
        ];
        frameLines.forEach(([x1, y1, x2, y2]) => {
          inkLine(ctx, x1, y1, x2, y2, rng, pal.acc2, 7.5, 0.9, false);
          inkLine(ctx, x1, y1, x2, y2, rng, ink, 2.0, 0.9, false);
        });

        // Chainring, pedal & rear luggage rack
        wobblyEllipse(ctx, crankX, crankY, 22, 22, rng, { fill: U.rgba('#D4A85B', 0.45), stroke: ink, lw: 2.2 });
        inkLine(ctx, crankX, crankY, crankX + 18, crankY + 30, rng, ink, 3.0, 0.5, false);
        wobblyRect(ctx, crankX + 8, crankY + 28, 24, 7, rng, 0.6, { fill: ink, stroke: ink, lw: 1.2, doublePass: false });
        // Rear carrier rack
        inkLine(ctx, 118, 456, 250, 456, rng, ink, 2.8, 0.8);
        inkLine(ctx, 134, 456, wx1, wy, rng, ink, 2.0, 0.8);

        // Brooks leather saddle
        ctx.save();
        const sadPts = [[seatX - 42, seatY - 14], [seatX + 32, seatY - 10], [seatX + 14, seatY + 4], [seatX - 36, seatY + 6]];
        watercolorPoly(ctx, sadPts, '#8B4A28', rng, 0.82, 1.2, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, sadPts, rng, 0.8, true); ctx.stroke();
        ctx.restore();

        // Swept-back Dutch handlebars & brown grips
        inkLine(ctx, headTopX, headTopY, headTopX - 10, headTopY - 34, rng, ink, 4.0, 0.7, false);
        ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(headTopX - 10, headTopY - 34);
        ctx.bezierCurveTo(headTopX - 28, headTopY - 46, headTopX - 58, headTopY - 36, headTopX - 66, headTopY - 22);
        ctx.stroke(); ctx.restore();
        // Cute brass bell
        wobblyEllipse(ctx, headTopX - 34, headTopY - 44, 7, 5, rng, { fill: '#D9A84B', stroke: ink, lw: 1.5, doublePass: false });

        // Front woven wicker basket with fresh baguette & eucalyptus stems!
        const bskPts = [[412, 396], [492, 396], [482, 464], [418, 464]];
        watercolorPoly(ctx, bskPts, '#D2A164', rng, 0.66, 1.8, 2);
        pencilHatch(ctx, 412, 396, 80, 68, 0, 9, '#7C5328', 0.35, rng, c => wobblyPolyPath(c, bskPts, rng, 1.0, true));
        pencilHatch(ctx, 412, 396, 80, 68, 90, 11, '#7C5328', 0.28, rng, c => wobblyPolyPath(c, bskPts, rng, 1.0, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.1; wobblyPolyPath(ctx, bskPts, rng, 1.0, true); ctx.stroke();
        // Fresh stems & flowers peeking from basket
        for (let f = 0; f < 5; f++) {
          const fx = 428 + f * 12;
          inkLine(ctx, fx, 396, fx + (f - 2) * 8, 352 + (f % 2) * 10, rng, '#4B7463', 1.8, 1.0, false);
          drawLeaf(ctx, fx + (f - 2) * 5, 368, 18, 7, -1.2 + f * 0.25, '#5E8A6E', ink, rng, 0.72);
        }
        drawSplatter(ctx, 320, 520, 210, 90, 14, pal.wash, rng, 0.26);
      },
    },

    // ─── 09. Watercolor Terraced Old-Town Rooftops & Chimneys skyline
    {
      id: 'sketch_09', name: '水彩老城顶', layout: 'top', shape: 'watercolor_rooftops',
      pal: { bg: '#EFF3F6', bg2: '#E5ECF1', ink: '#1E2A38', muted: '#546476', acc: '#C25B3E', acc2: '#3D6C8E', wash: '#8CB2CC', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Soft blue watercolor sky wash below top safe zone
        watercolorWashRect(ctx, 28, 286, 544, 192, pal.wash, rng, 0.18);
        // Fluffy hand-drawn clouds drifting over roofs
        for (const [cx, cy, rx] of [[156, 336, 72], [430, 318, 86], [295, 366, 62]]) {
          watercolorPatch(ctx, cx, cy, rx, 20, '#FFFFFF', rng, 0.58);
        }

        // Back terrace row of European/Old-Town houses
        const backHouses = [
          { x: 32, y: 406, w: 94, h: 140, wall: '#DFD2BD', roof: '#A65B46', peak: 368 },
          { x: 118, y: 382, w: 88, h: 164, wall: '#D6C4AB', roof: '#6A7B8C', peak: 344 },
          { x: 202, y: 414, w: 102, h: 132, wall: '#E4D6B8', roof: '#B86242', peak: 374 },
          { x: 298, y: 370, w: 84, h: 176, wall: '#CAD5DC', roof: '#4D6982', peak: 324 },
          { x: 376, y: 398, w: 96, h: 148, wall: '#E0C9AE', roof: '#B85C3C', peak: 356 },
          { x: 468, y: 416, w: 100, h: 130, wall: '#D5CBB8', roof: '#7D6858', peak: 380 },
        ];
        // Front steeper colorful terraced houses
        const frontHouses = [
          { x: 26, y: 534, w: 118, h: 196, wall: '#E5CFAF', roof: '#C4583B', peak: 472, dorm: true },
          { x: 138, y: 506, w: 106, h: 224, wall: '#C7D8D0', roof: '#4B6B7C', peak: 452, dorm: false },
          { x: 240, y: 544, w: 124, h: 186, wall: '#EAD6BD', roof: '#B94E35', peak: 478, dorm: true },
          { x: 358, y: 496, w: 104, h: 234, wall: '#DFC5A6', roof: '#6B7E5E', peak: 438, dorm: false },
          { x: 456, y: 538, w: 120, h: 192, wall: '#D4DCE2', roof: '#B65A3D', peak: 476, dorm: true },
        ];

        function drawHouse(h, detail) {
          // Chimney & faint curling smoke
          const chX = h.x + h.w * 0.72, chY = h.peak + 4;
          wobblyRect(ctx, chX, chY, 16, 38, rng, 0.8, { fill: '#A87C64', stroke: ink, lw: 1.6, doublePass: false });
          wobblyRect(ctx, chX - 3, chY - 4, 22, 6, rng, 0.6, { fill: '#8C624C', stroke: ink, lw: 1.4, doublePass: false });
          // Wall facade
          watercolorWashRect(ctx, h.x, h.y, h.w, h.h, h.wall, rng, detail ? 0.72 : 0.45);
          wobblyRect(ctx, h.x, h.y, h.w, h.h, rng, 1.3, { stroke: ink, lw: detail ? 2.1 : 1.5 });
          // Pitched tiled gable roof
          const rPts = [[h.x - 8, h.y + 4], [h.x + h.w * 0.5, h.peak], [h.x + h.w + 8, h.y + 4]];
          watercolorPoly(ctx, rPts, h.roof, rng, detail ? 0.74 : 0.52, 2.2, 3);
          pencilHatch(ctx, h.x - 8, h.peak, h.w + 16, h.y - h.peak + 6, 0, 9, ink, 0.14, rng, c => wobblyPolyPath(c, rPts, rng, 1.0, true));
          ctx.strokeStyle = ink; ctx.lineWidth = detail ? 2.2 : 1.6;
          wobblyPolyPath(ctx, rPts, rng, 1.2, true); ctx.stroke();

          // Arched or shuttered windows
          const cols = detail ? 2 : 2;
          const rows = detail ? 3 : 2;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const wx = h.x + 18 + c * ((h.w - 36) / Math.max(1, cols - 1) - 10);
              const wy = h.y + 24 + r * 48;
              if (wy + 30 > 720) continue;
              wobblyRect(ctx, wx, wy, 20, 28, rng, 0.7, {
                fill: rng() > 0.35 ? '#31475E' : '#E2B464',
                stroke: ink, lw: 1.4, doublePass: false,
              });
              inkLine(ctx, wx + 10, wy, wx + 10, wy + 28, rng, '#F5EFE2', 1.0, 0.3, false);
              inkLine(ctx, wx, wy + 14, wx + 20, wy + 14, rng, '#F5EFE2', 1.0, 0.3, false);
              if (detail) {
                // Tiny flowerbox under window
                wobblyRect(ctx, wx - 3, wy + 28, 26, 6, rng, 0.5, { fill: '#5C8258', stroke: ink, lw: 1.0, doublePass: false });
              }
            }
          }
          if (h.dorm) {
            wobblyEllipse(ctx, h.x + h.w * 0.5, h.peak + 32, 10, 10, rng, { fill: '#2B3E52', stroke: ink, lw: 1.5, doublePass: false });
          }
        }

        backHouses.forEach(h => drawHouse(h, false));
        frontHouses.forEach(h => drawHouse(h, true));

        // Tiny hand-drawn swifts/birds flying over rooftops
        for (const [bx, by, sc] of [[190, 326, 1], [224, 314, 0.8], [412, 344, 0.9]]) {
          ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(bx - 12 * sc, by + 3 * sc);
          ctx.quadraticCurveTo(bx - 5 * sc, by - 6 * sc, bx, by);
          ctx.quadraticCurveTo(bx + 5 * sc, by - 6 * sc, bx + 12 * sc, by + 3 * sc);
          ctx.stroke(); ctx.restore();
        }
        drawSplatter(ctx, 300, 500, 240, 120, 16, pal.acc, rng, 0.24);
        drawJournalRuleDivider(ctx, 262, rng, pal);
      },
    },

    // ─── 10. Potted Monstera / Fiddle-Leaf Fig in terracotta pot with watercolor splashes
    {
      id: 'sketch_10', name: '龟背竹盆栽', layout: 'bottom_right', shape: 'potted_monstera',
      pal: { bg: '#F6F3EB', bg2: '#ECE7DA', ink: '#1D2920', muted: '#526557', acc: '#C4633E', acc2: '#3B7856', wash: '#7EB38B', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Lively loose watercolor wash behind foliage
        watercolorPatch(ctx, 265, 235, 195, 155, pal.wash, rng, 0.20, -0.1);
        watercolorPatch(ctx, 130, 420, 95, 110, '#E2B47A', rng, 0.16, 0.15);

        // Tall sculptural Monstera composition anchored on left-center (leaves bottom_right completely clean!)
        const potX = 164, potY = 438;

        // Helper for fenestrated Monstera leaf
        function drawMonsteraLeaf(ox, oy, tipX, tipY, scale, col) {
          // Curved stem from pot
          ctx.save();
          ctx.strokeStyle = '#316144'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
          const mx = (ox + tipX) * 0.5 + (tipX - ox) * 0.14;
          const my = (oy + tipY) * 0.5 - 24;
          ctx.beginPath(); ctx.moveTo(ox, oy); ctx.quadraticCurveTo(mx, my, tipX, tipY); ctx.stroke();
          ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.restore();

          const ang = Math.atan2(tipY - my, tipX - mx);
          ctx.save();
          ctx.translate(tipX, tipY);
          ctx.rotate(ang);
          // Heart-shaped leaf with deep botanical fenestration slits!
          const L = 128 * scale, Wl = 96 * scale;
          const pts = [
            [-20 * scale, 0],
            [-14 * scale, -Wl * 0.45],
            [18 * scale, -Wl * 0.78],
            [30 * scale, -Wl * 0.36], // slit 1
            [44 * scale, -Wl * 0.82],
            [68 * scale, -Wl * 0.72],
            [70 * scale, -Wl * 0.34], // slit 2
            [86 * scale, -Wl * 0.58],
            [L, 0],
            [86 * scale, Wl * 0.58],
            [70 * scale, Wl * 0.34],
            [68 * scale, Wl * 0.72],
            [44 * scale, Wl * 0.82],
            [30 * scale, Wl * 0.36],
            [18 * scale, Wl * 0.78],
            [-14 * scale, Wl * 0.45],
          ];
          watercolorPoly(ctx, pts, col, rng, 0.62, 2.4, 3);
          ctx.strokeStyle = ink; ctx.lineWidth = 2.0;
          wobblyPolyPath(ctx, pts, rng, 1.2, true); ctx.stroke();
          // Central midrib & lateral veins
          inkLine(ctx, -18 * scale, 0, L * 0.9, 0, rng, U.rgba(ink, 0.62), 1.6, 0.7, false);
          for (const vx of [16, 48, 78]) {
            inkLine(ctx, vx * scale, 0, (vx + 18) * scale, -Wl * 0.52, rng, U.rgba(ink, 0.35), 1.0, 0.5, false);
            inkLine(ctx, vx * scale, 0, (vx + 18) * scale, Wl * 0.52, rng, U.rgba(ink, 0.35), 1.0, 0.5, false);
          }
          ctx.restore();
        }

        // 5 lush overlapping monstera leaves arching across upper half & left!
        drawMonsteraLeaf(potX, potY - 12, 136, 178, 0.92, '#3B7856');
        drawMonsteraLeaf(potX + 12, potY - 14, 286, 126, 1.08, '#4E8F64');
        drawMonsteraLeaf(potX + 24, potY - 10, 424, 224, 0.96, '#2E6648');
        drawMonsteraLeaf(potX - 18, potY - 12, 74, 302, 0.74, '#629E6E');
        drawMonsteraLeaf(potX + 18, potY - 10, 344, 326, 0.76, '#4A885D');

        // Hand-painted terracotta pot sitting on a low wooden plant stand (left side, x: 54..270, y: 430..700 — stays clear of bottom_right safe zone x>=132? Wait! Let's anchor pot strictly at x: 38..118 OR y <= 468 so it NEVER overlaps x:132..558, y:492..710!)
        // GREAT catch! Let's place the terracotta pot at potY = 368..466 (bottom at 468) with trailing pothos vine cascading down x: 40..112 into y: 470..680!
        // Let's draw a sculptural wide-mouth pot from y=370 to y=462, centered at x=168!
        const potTopY = 364, potBotY = 462;
        wobblyEllipse(ctx, potX, potBotY + 4, 72, 12, rng, { fill: 'rgba(30,24,18,0.12)', amp: 1.5 });
        const pPts = [[potX - 66, potTopY], [potX + 66, potTopY], [potX + 50, potBotY], [potX - 50, potBotY]];
        watercolorPoly(ctx, pPts, pal.acc, rng, 0.74, 2.4, 3);
        pencilHatch(ctx, potX, potTopY, 66, 98, -32, 8, '#7A331C', 0.24, rng, c => wobblyPolyPath(c, pPts, rng, 1.0, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
        wobblyPolyPath(ctx, pPts, rng, 1.3, true); ctx.stroke();
        // Thick rolled terracotta rim
        wobblyRect(ctx, potX - 74, potTopY - 18, 148, 22, rng, 1.3, { fill: U.rgba(pal.acc, 0.78), stroke: ink, lw: 2.3 });
        // Hand-painted cream chevron band on pot
        for (let k = -2; k <= 2; k++) {
          const kx = potX + k * 20;
          inkLine(ctx, kx - 10, potTopY + 34, kx, potTopY + 22, rng, '#F6EFE2', 1.8, 0.5, false);
          inkLine(ctx, kx, potTopY + 22, kx + 10, potTopY + 34, rng, '#F6EFE2', 1.8, 0.5, false);
        }

        // Trailing ivy/pothos stem draping gracefully down the LEFT margin (x: 34..108, y: 390..692)
        ctx.save();
        ctx.strokeStyle = '#36684A'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(potX - 56, potTopY - 6);
        ctx.bezierCurveTo(64, 386, 56, 520, 74, 682); ctx.stroke();
        ctx.restore();
        for (let i = 0; i < 8; i++) {
          const ly = 414 + i * 34;
          const lx = 68 + Math.sin(i * 1.1) * 14;
          drawLeaf(ctx, lx, ly, 26, 13, i % 2 === 0 ? 0.55 : 2.55, i % 2 === 0 ? '#508B64' : '#3B7856', ink, rng, 0.74);
        }

        drawSplatter(ctx, 290, 210, 170, 120, 18, pal.acc2, rng, 0.36);
        drawSplatter(ctx, 180, 410, 95, 50, 10, pal.acc, rng, 0.28);
      },
    },

    // ─── 11. Open Spiral Sketchbook with Fountain Pen & Ink Bottle
    {
      id: 'sketch_11', name: '钢笔速写本', layout: 'bottom', shape: 'fountain_pen_journal',
      pal: { bg: '#1D2430', bg2: '#151B24', ink: '#F3ECE0', muted: '#AEB6C4', acc: '#DDA059', acc2: '#6899B8', wash: '#3A4F6B', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Open spiral sketchbook angled gently in upper composition
        ctx.save();
        ctx.translate(294, 240);
        ctx.rotate(-0.07);
        // Book cover shadow & page pages
        wobblyRect(ctx, -238, -166, 476, 316, rng, 1.8, { fill: '#2B3547', stroke: ink, lw: 2.2 });
        // Left & right warm sketchbook sheets
        wobblyRect(ctx, -226, -154, 218, 292, rng, 1.5, { fill: '#EFE6D5', stroke: '#352B22', lw: 1.6 });
        wobblyRect(ctx, 8, -154, 218, 292, rng, 1.5, { fill: '#F5EDE0', stroke: '#352B22', lw: 1.6 });
        // Quick architectural thumbnail & ink swatches drawn inside the open sketchbook!
        watercolorWashRect(ctx, -200, -124, 166, 94, '#5B84A6', rng, 0.42);
        wobblyRect(ctx, -200, -124, 166, 94, rng, 1.2, { stroke: '#252B33', lw: 1.5 });
        // Mini archway sketch inside left page
        ctx.strokeStyle = '#252B33'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-152, -30); ctx.lineTo(-152, -76); ctx.arc(-117, -76, 35, Math.PI, 0); ctx.lineTo(-82, -30); ctx.stroke();
        drawTinyScript(ctx, -198, -6, 152, 6, '#3A322A', rng, 0.52);

        // Right page: expressive fountain-pen ink test loops & color swatch squares
        ctx.save();
        ctx.strokeStyle = '#294866'; ctx.lineWidth = 2.0;
        ctx.beginPath();
        for (let t = 0; t <= 50; t++) {
          const px = 34 + t * 3.1;
          const py = -88 + Math.sin(t * 0.55) * 22 + Math.cos(t * 0.25) * 10;
          if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
        for (const [sx, col] of [[38, '#C86646'], [82, '#DDA059'], [126, '#4F7D6A'], [170, '#3D6288']]) {
          watercolorWashRect(ctx, sx, -36, 32, 32, col, rng, 0.72);
          wobblyRect(ctx, sx, -36, 32, 32, rng, 0.8, { stroke: '#2A2520', lw: 1.1, doublePass: false });
        }
        drawTinyScript(ctx, 36, 22, 160, 5, '#3A322A', rng, 0.46);

        // Twin-wire metal spiral coils down center gutter!
        for (let wy = -134; wy <= 122; wy += 24) {
          ctx.fillStyle = '#1C222D';
          ctx.beginPath(); ctx.arc(-12, wy, 4, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(20, wy, 4, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#D2D8E0'; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.arc(4, wy - 2, 17, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
        }
        ctx.restore();

        // Faceted Glass Ink Bottle resting in bottom-left of upper zone (y~360..448)
        const bx = 132, by = 398;
        const botPts = [[bx - 36, by - 26], [bx + 36, by - 26], [bx + 44, by + 34], [bx - 44, by + 34]];
        watercolorPoly(ctx, botPts, '#2D597B', rng, 0.82, 1.6, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, botPts, rng, 1.0, true); ctx.stroke();
        // Bottle neck & faceted black cap
        wobblyRect(ctx, bx - 18, by - 46, 36, 20, rng, 0.8, { fill: '#151C26', stroke: ink, lw: 2.0 });
        wobblyRect(ctx, bx - 22, by - 6, 44, 24, rng, 0.7, { fill: '#F3ECE0', stroke: ink, lw: 1.2, doublePass: false });
        inkLine(ctx, bx - 14, by + 4, bx + 14, by + 4, rng, '#1D2430', 1.6, 0.5, false);
        inkLine(ctx, bx - 10, by + 11, bx + 10, by + 11, rng, '#1D2430', 1.2, 0.5, false);

        // Classic Fountain Pen lying diagonally across foreground (y~370..438)
        ctx.save();
        ctx.translate(342, 412);
        ctx.rotate(-0.18);
        // Cigar-shaped barrel
        wobblyRect(ctx, -110, -10, 176, 20, rng, 1.0, { fill: '#2B3A4D', stroke: ink, lw: 2.0 });
        // Gold center cap ring & pocket clip
        wobblyRect(ctx, -12, -11, 14, 22, rng, 0.6, { fill: pal.acc, stroke: ink, lw: 1.5, doublePass: false });
        inkLine(ctx, -100, -13, -24, -13, rng, pal.acc, 3.2, 0.5, false);
        // Grip section & engraved golden nib!
        wobblyRect(ctx, 66, -7, 26, 14, rng, 0.7, { fill: '#181F29', stroke: ink, lw: 1.6, doublePass: false });
        const nibPts = [[92, -6], [126, 0], [92, 6]];
        ctx.fillStyle = pal.acc; wobblyPolyPath(ctx, nibPts, rng, 0.5, true); ctx.fill();
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();
        inkLine(ctx, 96, 0, 124, 0, rng, '#181F29', 1.2, 0.2, false);
        ctx.restore();

        drawSplatter(ctx, 470, 395, 55, 35, 10, pal.acc, rng, 0.55);
        drawJournalRuleDivider(ctx, 472, rng, pal);
      },
    },

    // ─── 12. Train Window Framing Passing Utility Poles & Distant Hills (NO sun/moon!)
    {
      id: 'sketch_12', name: '列车窗景', layout: 'bottom', shape: 'train_window',
      pal: { bg: '#F4EFE4', bg2: '#E9E1D0', ink: '#1E2836', muted: '#576474', acc: '#4A7368', acc2: '#C46C42', wash: '#8FAFC6', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'vintage_ledger');
        const ink = pal.ink;

        // Rounded-corner vintage railway compartment window frame
        const wx = 66, wy = 56, ww = 468, wh = 362;
        ctx.save();
        U.drawRoundedRect(ctx, wx, wy, ww, wh, 34);
        // Soft morning mist sky gradient (completely orb-free!)
        const sky = ctx.createLinearGradient(0, wy, 0, wy + wh);
        sky.addColorStop(0, '#D4E4EE');
        sky.addColorStop(0.55, '#EEF3F0');
        sky.addColorStop(1, '#DFE7D8');
        ctx.fillStyle = sky; ctx.fill();
        ctx.clip();

        // Drifting watercolor cloud bands
        watercolorPatch(ctx, 210, 126, 120, 24, '#FFFFFF', rng, 0.72);
        watercolorPatch(ctx, 410, 158, 105, 22, '#FFFFFF', rng, 0.68);

        // 3 layered distant rolling hills in transparent watercolor wash
        const hills = [
          { base: 266, amp: 32, freq: 0.008, ph: 0.4, col: '#90AEBA', a: 0.46 },
          { base: 306, amp: 26, freq: 0.011, ph: 2.2, col: '#698F7C', a: 0.58 },
          { base: 356, amp: 18, freq: 0.014, ph: 1.1, col: '#4A7368', a: 0.70 },
        ];
        hills.forEach(h => {
          const pts = [[wx - 10, wy + wh + 10]];
          for (let px = wx - 10; px <= wx + ww + 10; px += 22) {
            pts.push([px, h.base + Math.sin(px * h.freq + h.ph) * h.amp + Math.cos(px * h.freq * 1.9) * (h.amp * 0.4)]);
          }
          pts.push([wx + ww + 10, wy + wh + 10]);
          watercolorPoly(ctx, pts, h.col, rng, h.a, 2.2, 2);
          ctx.strokeStyle = U.rgba(ink, 0.42); ctx.lineWidth = 1.5;
          wobblyPolyPath(ctx, pts.slice(1, -1), rng, 1.0, false); ctx.stroke();
        });

        // Passing utility poles in perspective & sagging catenary power lines!
        const poles = [
          { x: 162, topY: 118, w: 6, armW: 48 },
          { x: 438, topY: 164, w: 4.5, armW: 34 },
        ];
        // Sagging power wires sweeping across the window frame
        for (const [yL, yM, yR] of [[126, 206, 174], [146, 226, 190], [164, 244, 206]]) {
          ctx.save(); ctx.strokeStyle = U.rgba(ink, 0.65); ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(wx - 10, yL - 18);
          ctx.quadraticCurveTo(114, yL + 18, 162, yL);
          ctx.quadraticCurveTo(300, yM, 438, yR);
          ctx.quadraticCurveTo(504, yR + 18, wx + ww + 10, yR - 8);
          ctx.stroke(); ctx.restore();
        }
        poles.forEach(p => {
          inkLine(ctx, p.x, p.topY, p.x, wy + wh, rng, ink, p.w, 1.0, false);
          inkLine(ctx, p.x - p.armW, p.topY + 14, p.x + p.armW, p.topY + 14, rng, ink, p.w * 0.7, 0.6, false);
          inkLine(ctx, p.x - p.armW * 0.75, p.topY + 34, p.x + p.armW * 0.75, p.topY + 34, rng, ink, p.w * 0.6, 0.6, false);
          // Ceramic insulator pegs
          for (const ox of [-p.armW * 0.8, 0, p.armW * 0.8]) {
            ctx.fillStyle = ink; ctx.fillRect(p.x + ox - 2, p.topY + 8, 4, 6);
          }
        });

        // Subtle foreground fence posts whipping past
        for (let fx = 86; fx < 520; fx += 58) {
          inkLine(ctx, fx, 378, fx - 6, 424, rng, U.rgba(ink, 0.48), 2.2, 0.6, false);
        }
        // Soft pleated window curtain gathered at top-right corner
        const curPts = [[444, wy], [wx + ww, wy], [wx + ww, wy + wh], [492, wy + wh], [506, 250], [454, 152]];
        watercolorPoly(ctx, curPts, pal.acc2, rng, 0.42, 2.2, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 1.8; wobblyPolyPath(ctx, curPts, rng, 1.1, true); ctx.stroke();
        ctx.restore();

        // Outer wooden train window bezel & brass sill table
        ctx.save();
        U.drawRoundedRect(ctx, wx, wy, ww, wh, 34);
        ctx.strokeStyle = ink; ctx.lineWidth = 3.2; ctx.stroke();
        U.drawRoundedRect(ctx, wx - 10, wy - 10, ww + 20, wh + 20, 40);
        ctx.strokeStyle = U.rgba(ink, 0.45); ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();

        // Compartment sill ledge with tiny coffee cup & folded train ticket!
        wobblyRect(ctx, 48, 418, 504, 24, rng, 1.4, { fill: U.rgba('#B98B5A', 0.48), stroke: ink, lw: 2.2 });
        wobblyRect(ctx, 118, 386, 36, 32, rng, 0.8, { fill: '#F7F1E5', stroke: ink, lw: 1.8 });
        wobblyRect(ctx, 184, 408, 66, 12, rng, 0.6, { fill: U.rgba(pal.acc2, 0.55), stroke: ink, lw: 1.4, doublePass: false });
        drawJournalRuleDivider(ctx, 470, rng, pal);
      },
    },

    // ─── 13. Vintage Desk Banker's Lamp casting warm angled cone of watercolor light
    {
      id: 'sketch_13', name: '复古绿台灯', layout: 'bottom', shape: 'bankers_lamp',
      pal: { bg: '#211B16', bg2: '#17120F', ink: '#F5EFE2', muted: '#C0B5A4', acc: '#E8B858', acc2: '#3E8F6A', wash: '#DFAD4C', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Radiant golden-cream angled watercolor cone of lamplight spilling dramatically across desk!
        const conePts = [[224, 198], [418, 198], [556, 434], [52, 434]];
        ctx.save();
        const lg = ctx.createLinearGradient(320, 198, 300, 440);
        lg.addColorStop(0, 'rgba(255,236,170,0.92)');
        lg.addColorStop(0.55, 'rgba(248,218,136,0.72)');
        lg.addColorStop(1, 'rgba(238,198,108,0.44)');
        ctx.fillStyle = lg;
        wobblyPolyPath(ctx, conePts, rng, 2.8, true); ctx.fill();
        // Hand-hatched glowing dust rays inside cone
        for (let r = 0; r < 7; r++) {
          const rx1 = 238 + r * 28, rx2 = 96 + r * 68;
          inkLine(ctx, rx1, 208, rx2, 424, rng, 'rgba(255,248,220,0.34)', 1.3, 0.8, false);
        }
        ctx.restore();

        // Warm illuminated wooden desk surface strip
        wobblyRect(ctx, 46, 434, 508, 16, rng, 1.2, { fill: '#9A7248', stroke: ink, lw: 2.0 });

        // Stack of antique leather books & bright open cream manuscript resting in the bright light pool (left)
        wobblyRect(ctx, 96, 404, 152, 30, rng, 1.1, { fill: '#A84E3C', stroke: '#211B16', lw: 2.0 });
        wobblyRect(ctx, 110, 378, 128, 26, rng, 1.1, { fill: '#4A738C', stroke: '#211B16', lw: 2.0 });
        // Open cream pages spread on desk right under lamp glow!
        const openPg = [[206, 434], [244, 412], [442, 412], [484, 434]];
        watercolorPoly(ctx, openPg, '#FAF3E2', rng, 0.96, 1.2, 2);
        ctx.strokeStyle = '#2B2016'; ctx.lineWidth = 1.6; wobblyPolyPath(ctx, openPg, rng, 0.8, true); ctx.stroke();
        // Tiny reading glasses perched on top book
        wobblyEllipse(ctx, 152, 370, 14, 10, rng, { stroke: '#211B16', lw: 2.2, doublePass: false });
        wobblyEllipse(ctx, 188, 370, 14, 10, rng, { stroke: '#211B16', lw: 2.2, doublePass: false });
        inkLine(ctx, 166, 369, 174, 369, rng, '#211B16', 2.0, 0.3, false);

        // Banker's Lamp brass base, curved neck & pull-chain (center-right)
        const lx = 368;
        const basePts = [[lx - 64, 434], [lx - 52, 412], [lx + 52, 412], [lx + 64, 434]];
        watercolorPoly(ctx, basePts, '#E2B456', rng, 0.94, 1.4, 2);
        ctx.strokeStyle = '#211B16'; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, basePts, rng, 1.0, true); ctx.stroke();
        wobblyRect(ctx, lx - 36, 396, 72, 16, rng, 0.8, { fill: '#C8963A', stroke: '#211B16', lw: 1.8 });
        ctx.save();
        ctx.strokeStyle = '#E2B456'; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(lx, 396); ctx.bezierCurveTo(lx + 42, 330, lx + 46, 224, lx - 10, 152); ctx.stroke();
        ctx.strokeStyle = '#211B16'; ctx.lineWidth = 2.0; ctx.stroke();
        ctx.restore();
        // Iconic Emerald Glass Banker's Shade!
        const shPts = [[224, 198], [244, 126], [398, 126], [420, 198]];
        watercolorPoly(ctx, shPts, '#47A47A', rng, 0.95, 1.8, 3);
        inkLine(ctx, 256, 144, 386, 144, rng, 'rgba(228,255,238,0.75)', 5.0, 0.9, false);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.6; wobblyPolyPath(ctx, shPts, rng, 1.2, true); ctx.stroke();
        // Warm glowing underside ellipse of shade
        wobblyEllipse(ctx, 322, 198, 98, 14, rng, { fill: '#FFF2C2', stroke: '#211B16', lw: 2.0, doublePass: false });
        wobblyEllipse(ctx, 234, 166, 8, 8, rng, { fill: pal.acc, stroke: ink, lw: 1.6, doublePass: false });
        wobblyEllipse(ctx, 410, 166, 8, 8, rng, { fill: pal.acc, stroke: ink, lw: 1.6, doublePass: false });
        for (let py = 210; py <= 278; py += 8) {
          ctx.fillStyle = '#3B2814'; ctx.beginPath(); ctx.arc(366, py, 2.5, 0, Math.PI * 2); ctx.fill();
        }
        wobblyEllipse(ctx, 366, 290, 6, 10, rng, { fill: pal.acc, stroke: '#211B16', lw: 1.6, doublePass: false });

        drawSplatter(ctx, 322, 320, 160, 80, 18, '#FFF4C8', rng, 0.55);
        drawJournalRuleDivider(ctx, 472, rng, pal);
      },
    },

    // ─── 14. Origami Paper Boat & Paper Crane folded-crease sketches on pale graph paper
    {
      id: 'sketch_14', name: '折纸纸鹤船', layout: 'top_right', shape: 'origami_crane_boat',
      pal: { bg: '#EEF4F8', bg2: '#E3EDF4', ink: '#1A2738', muted: '#52657A', acc: '#D45C46', acc2: '#3D78A2', wash: '#A8CCE0', grid: '#5E88A8', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'graph');
        const ink = pal.ink;

        // Origami Paper Crane soaring in left-upper & middle zone (keeps top_right safe zone x>=132, y<=250 clean!)
        // Wait: top_right is x:132..558, y:38..250. So crane sits at x:32..360, y:276..460, with fold diagram lines rising on left x:28..118, y:60..270!
        // Let's put a neat small folded-square crease blueprint diagram on left column (x:34..116, y:62..246)
        wobblyRect(ctx, 34, 72, 80, 80, rng, 1.0, { fill: U.rgba(pal.acc, 0.14), stroke: ink, lw: 1.6 });
        ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = U.rgba(pal.acc, 0.72); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(34, 72); ctx.lineTo(114, 152); ctx.moveTo(114, 72); ctx.lineTo(34, 152);
        ctx.moveTo(74, 72); ctx.lineTo(74, 152); ctx.moveTo(34, 112); ctx.lineTo(114, 112); ctx.stroke();
        ctx.setLineDash([]); ctx.restore();
        // Step arrow down left column
        inkLine(ctx, 74, 166, 74, 214, rng, U.rgba(ink, 0.45), 1.4, 0.6, false);
        drawTinyScript(ctx, 36, 226, 76, 2, ink, rng, 0.4);

        // Large sculpted Origami Crane (center-left, y: 274..488)
        watercolorPatch(ctx, 218, 386, 132, 86, pal.acc, rng, 0.14, -0.1);
        const cFacets = [
          { pts: [[182, 412], [298, 412], [244, 466]], col: '#D45C46', a: 0.68 }, // belly
          { pts: [[182, 412], [116, 304], [244, 386]], col: '#E27A62', a: 0.56 }, // far wing
          { pts: [[194, 412], [276, 294], [326, 396]], col: '#F09880', a: 0.65 }, // front wing
          { pts: [[182, 412], [122, 376], [90, 322], [110, 314], [148, 366]], col: '#C44A36', a: 0.72 }, // neck & beak
          { pts: [[298, 412], [372, 344], [320, 424]], col: '#C8523E', a: 0.66 }, // tail
        ];
        cFacets.forEach(f => {
          watercolorPoly(ctx, f.pts, f.col, rng, f.a, 1.5, 2);
          ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, f.pts, rng, 0.9, true); ctx.stroke();
        });
        // Dashed origami mountain/valley fold lines
        ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = U.rgba(ink, 0.55); ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(194, 412); ctx.lineTo(286, 348); ctx.moveTo(244, 466); ctx.lineTo(244, 386); ctx.stroke();
        ctx.setLineDash([]); ctx.restore();

        // Crisp Origami Paper Boat sailing across lower-right (y: 498..682)
        watercolorPatch(ctx, 376, 616, 168, 56, pal.wash, rng, 0.28);
        const bFacets = [
          { pts: [[212, 600], [536, 600], [486, 666], [262, 666]], col: '#4A84B0', a: 0.64 }, // outer hull
          { pts: [[212, 600], [374, 578], [536, 600]], col: '#8AB8D8', a: 0.55 }, // rim fold
          { pts: [[296, 600], [374, 476], [452, 600]], col: '#F8FBFC', a: 0.92 }, // central paper sail!
          { pts: [[374, 476], [374, 600], [452, 600]], col: '#CFE3F0', a: 0.65 }, // shaded sail half
        ];
        bFacets.forEach(f => {
          watercolorPoly(ctx, f.pts, f.col, rng, f.a, 1.4, 2);
          ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, f.pts, rng, 0.9, true); ctx.stroke();
        });
        // Dashed center crease on sail & hand-drawn gentle water ripples beneath boat
        ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = U.rgba(ink, 0.5); ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(374, 478); ctx.lineTo(374, 664); ctx.stroke();
        ctx.setLineDash([]); ctx.restore();
        for (const [rx, ry, rw] of [[218, 678, 128], [362, 686, 146], [278, 700, 174], [186, 694, 72]]) {
          inkLine(ctx, rx, ry, rx + rw, ry, rng, U.rgba(pal.acc2, 0.68), 2.0, 1.4, false);
        }
        // Small secondary origami boat floating softly on left
        const smPts = [[78, 608], [166, 608], [150, 628], [94, 628]];
        watercolorPoly(ctx, smPts, '#D8A24A', rng, 0.62, 1.0, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; wobblyPolyPath(ctx, smPts, rng, 0.7, true); ctx.stroke();
        const smSail = [[104, 608], [122, 574], [140, 608]];
        watercolorPoly(ctx, smSail, '#FAF6EC', rng, 0.9, 0.8, 2);
        wobblyPolyPath(ctx, smSail, rng, 0.7, true); ctx.stroke();
      },
    },

    // ─── 15. Hand-Drawn Trail Map with dashed hiking path, pine trees, compass & contour lines
    {
      id: 'sketch_15', name: '徒步等高图', layout: 'bottom_right', shape: 'hiking_trail_map',
      pal: { bg: '#F2EFE2', bg2: '#E6E2CE', ink: '#1E2A20', muted: '#546652', acc: '#BA5032', acc2: '#467456', wash: '#A8BE96', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'vintage_ledger');
        const ink = pal.ink;

        // Topographic watercolor elevation tint patches (concentrated in upper half & left column!)
        watercolorPatch(ctx, 215, 210, 165, 118, pal.wash, rng, 0.26, -0.2);
        watercolorPatch(ctx, 430, 240, 120, 96, '#C8B88A', rng, 0.22, 0.15);
        watercolorPatch(ctx, 76, 560, 48, 120, pal.wash, rng, 0.22, 0.05);

        // Organic closed topographic contour rings around two mountain peaks!
        function drawContourPeak(cx, cy, rings, rx0, ry0) {
          for (let r = 1; r <= rings; r++) {
            const rx = rx0 * (r / rings) * 1.15;
            const ry = ry0 * (r / rings) * 0.95;
            ctx.save();
            ctx.strokeStyle = U.rgba(ink, r === rings ? 0.26 : 0.34);
            ctx.lineWidth = r % 2 === 0 ? 1.5 : 1.0;
            wobblyEllipsePath(ctx, cx + Math.sin(r) * 8, cy + Math.cos(r) * 6, rx, ry, rng, 4.2, -0.24, 32);
            ctx.stroke();
            ctx.restore();
          }
          // Peak triangle summit mark
          const tri = [[cx, cy - 9], [cx + 8, cy + 6], [cx - 8, cy + 6]];
          ctx.fillStyle = ink; wobblyPolyPath(ctx, tri, rng, 0.5, true); ctx.fill();
        }
        drawContourPeak(214, 206, 6, 152, 112);
        drawContourPeak(442, 266, 5, 116, 94);

        // Winding hand-drawn stream ribbon running from upper-right down left side!
        ctx.save();
        ctx.strokeStyle = U.rgba('#6E9DB5', 0.58); ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(548, 86); ctx.bezierCurveTo(380, 136, 268, 356, 94, 466);
        ctx.bezierCurveTo(54, 496, 66, 608, 48, 708); ctx.stroke();
        ctx.strokeStyle = U.rgba('#3A6A84', 0.65); ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();

        // Bold crimson dashed HIKING TRAIL winding from bottom-left trailhead to mountain ridge!
        ctx.save();
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 3.2; ctx.setLineDash([10, 8]); ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(84, 686);
        ctx.bezierCurveTo(88, 574, 72, 460, 168, 396);
        ctx.bezierCurveTo(256, 336, 154, 248, 214, 206);
        ctx.bezierCurveTo(286, 154, 376, 198, 442, 266);
        ctx.bezierCurveTo(494, 318, 524, 368, 504, 434);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        // Trailhead X mark & Campfire flag
        inkLine(ctx, 74, 676, 94, 696, rng, pal.acc, 3.0, 0.5, false);
        inkLine(ctx, 94, 676, 74, 696, rng, pal.acc, 3.0, 0.5, false);
        // Little red pennant flag at summit
        inkLine(ctx, 442, 266, 442, 224, rng, ink, 2.0, 0.4, false);
        ctx.fillStyle = pal.acc; ctx.beginPath(); ctx.moveTo(442, 224); ctx.lineTo(472, 234); ctx.lineTo(442, 244); ctx.closePath(); ctx.fill();

        // Miniature hand-drawn pine forest clusters scattered around contours
        for (const [tx, ty, h] of [
          [94, 154, 38], [116, 166, 30], [78, 178, 32],
          [322, 134, 36], [344, 146, 28], [304, 154, 26],
          [340, 396, 40], [366, 408, 32], [114, 356, 36], [84, 574, 34], [62, 608, 30],
        ]) {
          drawPineTree(ctx, tx, ty, h, h * 0.62, pal.acc2, ink, rng, 3);
        }

        // Hand-sketched North Compass Arrow at top-right (y: 66..148)
        const cx = 502, cy = 112;
        wobblyEllipse(ctx, cx, cy, 34, 34, rng, { stroke: U.rgba(ink, 0.55), lw: 1.4, doublePass: false });
        const nPtr = [[cx, cy - 30], [cx + 9, cy], [cx, cy + 28], [cx - 9, cy]];
        ctx.fillStyle = pal.acc; wobblyPolyPath(ctx, [[cx, cy - 30], [cx + 8, cy], [cx, cy]], rng, 0.4, true); ctx.fill();
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; wobblyPolyPath(ctx, nPtr, rng, 0.5, true); ctx.stroke();
        inkLine(ctx, cx - 22, cy, cx + 22, cy, rng, ink, 1.4, 0.4, false);

        // Scale bar at y=452 (just above bottom_right safe zone!)
        wobblyRect(ctx, 186, 446, 128, 7, rng, 0.5, { stroke: ink, lw: 1.3, doublePass: false });
        ctx.fillStyle = ink; ctx.fillRect(186, 446, 32, 7); ctx.fillRect(250, 446, 32, 7);
      },
    },

    // ─── 16. Washi-Tape Collage Scrapbook (3 patterned washi strips holding torn note card!)
    {
      id: 'sketch_16', name: '纸胶带拼贴', layout: 'center', shape: 'washi_scrapbook',
      pal: { bg: '#EFE4D8', bg2: '#E4D5C6', ink: '#2B1F24', muted: '#6E5860', acc: '#C2595E', acc2: '#467B78', wash: '#DFB668', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'kraft');
        const ink = pal.ink;

        // Background layered scrapbook ephemera (above & below center card!)
        // Upper vintage grid paper scrap
        ctx.save(); ctx.translate(216, 140); ctx.rotate(-0.07);
        drawTornCard(ctx, -150, -82, 300, 164, '#E8EFEA', U.rgba(ink, 0.35), rng);
        for (let gx = -136; gx < 140; gx += 18) {
          ctx.strokeStyle = 'rgba(70,123,120,0.18)'; ctx.beginPath(); ctx.moveTo(gx, -76); ctx.lineTo(gx, 76); ctx.stroke();
        }
        for (let gy = -66; gy < 76; gy += 18) {
          ctx.strokeStyle = 'rgba(70,123,120,0.18)'; ctx.beginPath(); ctx.moveTo(-142, gy); ctx.lineTo(142, gy); ctx.stroke();
        }
        // Little sketched botanical pressed sprig on upper scrap
        inkLine(ctx, -95, 42, -32, -46, rng, '#3E6856', 2.0, 1.2, false);
        drawLeaf(ctx, -68, 4, 28, 11, -0.4, '#5C8D73', ink, rng, 0.72);
        drawLeaf(ctx, -56, -14, 26, 10, -1.9, '#7AA384', ink, rng, 0.72);
        ctx.restore();

        // Upper-right vintage mustard train ticket scrap
        ctx.save(); ctx.translate(454, 152); ctx.rotate(0.11);
        drawTornCard(ctx, -92, -62, 184, 124, '#F0CE7E', U.rgba(ink, 0.42), rng);
        wobblyRect(ctx, -78, -48, 156, 96, rng, 0.9, { stroke: U.rgba(ink, 0.48), lw: 1.3, doublePass: false });
        drawTinyScript(ctx, -62, -26, 118, 4, ink, rng, 0.48);
        ctx.restore();

        // Lower-left terracotta swatch card
        ctx.save(); ctx.translate(180, 622); ctx.rotate(0.06);
        drawTornCard(ctx, -124, -74, 248, 148, '#E4B2A0', U.rgba(ink, 0.35), rng);
        pencilHatch(ctx, -110, -60, 220, 120, -35, 14, '#8A4036', 0.14, rng);
        ctx.restore();

        // Lower-right pale linen postcard with tiny rubber postmark
        ctx.save(); ctx.translate(414, 616); ctx.rotate(-0.08);
        drawTornCard(ctx, -126, -74, 252, 148, '#F6F0E4', U.rgba(ink, 0.42), rng);
        wobblyRect(ctx, 56, -54, 48, 56, rng, 0.8, { fill: U.rgba(pal.acc2, 0.35), stroke: ink, lw: 1.4, doublePass: false });
        for (let w = 0; w < 3; w++) inkLine(ctx, -40, -32 + w * 12, 46, -32 + w * 12, rng, U.rgba(ink, 0.38), 1.3, 1.8, false);
        drawTinyScript(ctx, -104, 14, 194, 3, ink, rng, 0.42);
        ctx.restore();

        // HERO Center Torn-Edge Cream Note Card covering `SAFE_ZONES.center` cleanly!
        drawTornCard(ctx, 64, 252, 472, 252, '#FBF7EE', U.rgba(ink, 0.48), rng, { rough: 2.8, shadowBlur: 14 });
        // Faint notebook horizontal guidelines inside card
        for (let ly = 296; ly <= 472; ly += 32) {
          ctx.strokeStyle = U.rgba(ink, 0.065);
          ctx.beginPath(); ctx.moveTo(82, ly); ctx.lineTo(518, ly); ctx.stroke();
        }

        // 3 Signature Patterned Japanese Washi Tape Strips pinning the center card!
        drawWashiTape(ctx, 134, 252, 148, 30, -24, pal.acc, 'dots', rng, 0.84);
        drawWashiTape(ctx, 476, 258, 136, 28, 22, pal.acc2, 'stripes', rng, 0.82);
        drawWashiTape(ctx, 294, 504, 178, 30, -4, pal.wash, 'plaid', rng, 0.86);
      },
    },

    // ─── 17. Arched Stone Canal Bridge & Reflections in soft horizontal ink strokes
    {
      id: 'sketch_17', name: '石拱运河桥', layout: 'top', shape: 'canal_bridge',
      pal: { bg: '#F2F3EE', bg2: '#E6E9E2', ink: '#1E2A32', muted: '#53646C', acc: '#4D7B78', acc2: '#B57B48', wash: '#8FAFB0', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Soft canal mist wash behind bridge
        watercolorPatch(ctx, 300, 412, 250, 96, '#C4D6D4', rng, 0.34);

        // Distant canal-side trees & gable roofs softly peeking behind bridge
        const treeLine = [[40, 456], [80, 360], [130, 384], [176, 336], [234, 392], [390, 386], [446, 330], [506, 368], [560, 456]];
        watercolorPoly(ctx, treeLine, '#7A9B8E', rng, 0.36, 4.5, 2);

        // Waterline horizon
        const waterY = 536;
        // Canal water surface watercolor wash
        watercolorWashRect(ctx, 28, waterY, 544, 186, pal.wash, rng, 0.28);

        // Arched Stone Bridge Masonry!
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(28, waterY);
        ctx.lineTo(28, 434);
        ctx.quadraticCurveTo(300, 344, 572, 434); // Graceful arched parapet top
        ctx.lineTo(572, waterY);
        ctx.lineTo(436, waterY);
        ctx.arc(300, waterY, 136, 0, Math.PI, true); // Semicircular stone vault!
        ctx.closePath();
        ctx.fillStyle = U.rgba('#C8BFA8', 0.85);
        ctx.fill();
        ctx.clip();
        // Watercolor stone washes & hand-sketched masonry blocks
        watercolorWashRect(ctx, 28, 360, 544, 180, '#B5A88F', rng, 0.38);
        pencilHatch(ctx, 28, 360, 544, 180, 0, 14, ink, 0.14, rng);
        for (let row = 0; row < 8; row++) {
          const ry = 376 + row * 22;
          for (let col = 0; col < 10; col++) {
            const rx = 34 + col * 56 + (row % 2) * 26;
            if (rng() > 0.35) wobblyRect(ctx, rx, ry, 46, 18, rng, 0.8, { stroke: U.rgba(ink, 0.32), lw: 1.0, doublePass: false });
          }
        }
        ctx.restore();

        // Crisp ink outlines of bridge parapet & arch voussoir stones!
        ctx.save();
        ctx.strokeStyle = ink; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(28, 434); ctx.quadraticCurveTo(300, 344, 572, 434); ctx.stroke();
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(28, 456); ctx.quadraticCurveTo(300, 366, 572, 456); ctx.stroke();
        // Semicircular vault & radial voussoir stones
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(300, waterY, 136, Math.PI, 0, false); ctx.stroke();
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(300, waterY, 156, Math.PI, 0, false); ctx.stroke();
        for (let v = 1; v < 15; v++) {
          const a = Math.PI + (v / 15) * Math.PI;
          inkLine(ctx, 300 + Math.cos(a) * 136, waterY + Math.sin(a) * 136,
            300 + Math.cos(a) * 156, waterY + Math.sin(a) * 156, rng, ink, 1.5, 0.4, false);
        }
        ctx.restore();

        // Vintage cast-iron streetlamp post at crown of bridge
        inkLine(ctx, 300, 388, 300, 308, rng, ink, 3.0, 0.7);
        const lampPts = [[291, 308], [287, 290], [313, 290], [309, 308]];
        watercolorPoly(ctx, lampPts, '#E5B454', rng, 0.65, 0.8, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; wobblyPolyPath(ctx, lampPts, rng, 0.6, true); ctx.stroke();
        // Tiny weeping willow fronds trailing from upper-left frame
        for (let w = 0; w < 5; w++) {
          const wx = 44 + w * 22;
          inkLine(ctx, wx, 286, wx + 12, 404 + (w % 2) * 32, rng, '#4F7762', 1.4, 2.5, false);
          for (let l = 0; l < 4; l++) {
            drawLeaf(ctx, wx + l * 3, 306 + l * 26, 18, 4.5, 1.35, '#689376', ink, rng, 0.62);
          }
        }

        // Mirrored arched bridge reflection in soft horizontal shimmering ink strokes!
        inkLine(ctx, 28, waterY, 572, waterY, rng, ink, 2.2, 1.0);
        for (let sy = waterY + 10; sy < 712; sy += 9) {
          const dy = sy - waterY;
          const wobble = Math.sin(dy * 0.16) * 12;
          // Inside arch opening is lighter sky reflection; flanks are dark stone reflections
          const archHalf = dy < 132 ? Math.sqrt(Math.max(0, 136 * 136 - dy * dy)) : 0;
          if (archHalf > 10) {
            inkLine(ctx, 38, sy, 300 - archHalf + wobble, sy, rng, U.rgba(ink, 0.36 - dy * 0.0014), 2.2, 1.2, false);
            inkLine(ctx, 300 + archHalf + wobble, sy, 562, sy, rng, U.rgba(ink, 0.36 - dy * 0.0014), 2.2, 1.2, false);
            inkLine(ctx, 300 - archHalf * 0.65, sy, 300 + archHalf * 0.65, sy, rng, 'rgba(255,255,255,0.45)', 1.6, 1.0, false);
          } else {
            inkLine(ctx, 64 + wobble, sy, 536 + wobble, sy, rng, U.rgba(pal.acc, 0.34), 1.8, 1.4, false);
          }
        }
        drawJournalRuleDivider(ctx, 260, rng, pal);
      },
    },

    // ─── 18. Antique Brass Skeleton Key & Tag tied with hand-drawn twine bow
    {
      id: 'sketch_18', name: '黄铜古钥匙', layout: 'bottom_right', shape: 'skeleton_key',
      pal: { bg: '#1B2A24', bg2: '#13201B', ink: '#F4EDE0', muted: '#B0C0B5', acc: '#E0AE56', acc2: '#C8714D', wash: '#3A5C4D', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'linen_journal');
        const ink = pal.ink;

        // Pasted vintage antique ivory archival hotel-guest card taped across top-left behind skeleton key!
        ctx.save(); ctx.translate(226, 212); ctx.rotate(-0.08);
        drawTornCard(ctx, -184, -142, 368, 284, '#F5ECDA', '#3B2C1E', rng, { shadowBlur: 12 });
        wobblyRect(ctx, -170, -128, 340, 256, rng, 1.0, { stroke: U.rgba('#3B2C1E', 0.32), lw: 1.2, doublePass: false });
        // Faint hotel ledger header & room register lines inside pasted card
        inkLine(ctx, -152, -88, 152, -88, rng, U.rgba('#A84B32', 0.45), 1.6, 0.6, false);
        drawTinyScript(ctx, -148, -112, 168, 1, '#3B2C1E', rng, 0.50);
        drawTinyScript(ctx, -148, 76, 224, 3, '#3B2C1E', rng, 0.36);
        ctx.restore();
        drawWashiTape(ctx, 118, 66, 112, 24, -18, pal.acc2, 'stripes', rng, 0.84);
        drawWashiTape(ctx, 378, 336, 98, 22, 26, '#628B72', 'dots', rng, 0.82);

        // Large Ornate Antique Skeleton Key resting diagonally across the ivory card & dark cloth!
        ctx.save();
        ctx.translate(310, 240);
        ctx.rotate(-0.42);
        const darkLine = '#221A12';
        const gold = '#E6B24E', goldDark = '#B8842E';
        wobblyEllipse(ctx, -164, 0, 56, 56, rng, { fill: U.rgba(gold, 0.32), stroke: gold, lw: 10, amp: 1.5, doublePass: false });
        wobblyEllipse(ctx, -164, 0, 56, 56, rng, { stroke: darkLine, lw: 2.0, amp: 1.3 });
        for (const [ox, oy] of [[-182, -18], [-182, 18], [-146, 0]]) {
          wobblyEllipse(ctx, ox, oy, 18, 18, rng, { stroke: gold, lw: 4.5, amp: 0.9, doublePass: false });
          wobblyEllipse(ctx, ox, oy, 18, 18, rng, { stroke: darkLine, lw: 1.4, amp: 0.9, doublePass: false });
        }
        wobblyRect(ctx, -108, -16, 16, 32, rng, 0.8, { fill: gold, stroke: darkLine, lw: 1.8 });
        wobblyRect(ctx, -92, -11, 12, 22, rng, 0.7, { fill: goldDark, stroke: darkLine, lw: 1.6, doublePass: false });
        wobblyRect(ctx, -80, -8, 286, 16, rng, 1.0, { fill: gold, stroke: darkLine, lw: 2.0 });
        inkLine(ctx, -74, -2, 198, -2, rng, 'rgba(255,250,232,0.75)', 2.4, 0.5, false);
        wobblyEllipse(ctx, 210, 0, 10, 10, rng, { fill: gold, stroke: darkLine, lw: 1.8, doublePass: false });
        const bitPts = [
          [116, 8], [192, 8], [192, 68], [174, 68], [174, 44],
          [160, 44], [160, 68], [144, 68], [144, 34], [132, 34],
          [132, 64], [116, 64],
        ];
        watercolorPoly(ctx, bitPts, gold, rng, 0.92, 1.0, 2);
        ctx.strokeStyle = darkLine; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, bitPts, rng, 0.7, true); ctx.stroke();
        ctx.restore();

        // Hand-drawn rustic twine bow tied around key bow & dangling DOWN the left margin to a bright cream luggage tag!
        ctx.save();
        ctx.strokeStyle = pal.acc2; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(146, 316); ctx.bezierCurveTo(78, 286, 68, 352, 138, 328); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(146, 316); ctx.bezierCurveTo(186, 362, 140, 404, 138, 328); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(136, 328); ctx.bezierCurveTo(86, 390, 72, 434, 74, 466); ctx.stroke();
        ctx.restore();

        // Tall luminous cream luggage room tag hanging cleanly in bottom-left margin (x: 34..114, y: 454..702)
        const tagPts = [[52, 454], [96, 454], [114, 484], [114, 702], [34, 702], [34, 484]];
        watercolorPoly(ctx, tagPts, '#F4EAD6', rng, 0.96, 1.2, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, tagPts, rng, 0.9, true); ctx.stroke();
        wobblyEllipse(ctx, 74, 478, 9, 9, rng, { fill: pal.bg, stroke: pal.acc2, lw: 3.4, doublePass: false });
        drawTinyScript(ctx, 48, 520, 52, 8, '#3B2B1E', rng, 0.56);
        drawSplatter(ctx, 320, 220, 180, 110, 14, pal.acc, rng, 0.35);
      },
    },

    // ─── 19. Cozy Window-Sill Cat Silhouette watching raindrops on glass!
    {
      id: 'sketch_19', name: '窗台听雨猫', layout: 'top', shape: 'window_cat',
      pal: { bg: '#221E2E', bg2: '#171422', ink: '#F5EFE2', muted: '#B8B0C8', acc: '#E6A756', acc2: '#7B9EC2', wash: '#3A3E5E', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Tall backlit rainy dusk windowpane in lower 2/3 of cover (y: 280..654) so black cat silhouette pops dramatically!
        const wx = 58, wy = 282, ww = 484, wh = 368;
        ctx.save();
        ctx.beginPath(); ctx.rect(wx, wy, ww, wh);
        const sky = ctx.createLinearGradient(0, wy, 0, wy + wh);
        sky.addColorStop(0, '#BBC9DF');
        sky.addColorStop(0.62, '#DDE5F0');
        sky.addColorStop(1, '#AEBBD2');
        ctx.fillStyle = sky; ctx.fill();
        ctx.clip();

        // Soft distant twilight cloud mist + warm golden streetlamp glow along lower sill
        watercolorPatch(ctx, 180, 360, 140, 38, '#FFFFFF', rng, 0.45);
        watercolorPatch(ctx, 420, 410, 130, 34, '#FFFFFF', rng, 0.42);
        for (const [bx, by] of [[138, 616], [234, 624], [462, 612]]) {
          const g = ctx.createRadialGradient(bx, by, 2, bx, by, 42);
          g.addColorStop(0, 'rgba(246,192,88,0.72)');
          g.addColorStop(1, 'rgba(246,192,88,0)');
          ctx.fillStyle = g; ctx.fillRect(bx - 44, by - 44, 88, 88);
        }

        // Crisp diagonal rain streaks + glistening droplets on backlit window glass
        for (let i = 0; i < 74; i++) {
          const rx = wx + rng() * ww, ry = wy + rng() * wh, len = 18 + rng() * 36;
          inkLine(ctx, rx, ry, rx - len * 0.3, ry + len, rng, 'rgba(54,68,94,0.28)', 1.2, 0.4, false);
        }
        for (let d = 0; d < 24; d++) {
          const dx = wx + 22 + rng() * (ww - 44), dy = wy + 22 + rng() * (wh - 80), dr = 2.6 + rng() * 4.0;
          ctx.fillStyle = 'rgba(255,255,255,0.62)';
          ctx.strokeStyle = 'rgba(54,68,94,0.45)'; ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.ellipse(dx, dy, dr * 0.72, dr * 1.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.restore();

        // Window frame & dark interior mullions
        wobblyRect(ctx, wx, wy, ww, wh, rng, 1.5, { stroke: ink, lw: 3.4 });
        inkLine(ctx, wx + ww * 0.5, wy, wx + ww * 0.5, wy + wh, rng, '#221E2E', 4.4, 1.0);
        inkLine(ctx, wx, wy + 178, wx + ww, wy + 178, rng, '#221E2E', 4.4, 1.0);

        // Cozy warm cream-painted wooden window sill ledge
        wobblyRect(ctx, 42, 650, 516, 24, rng, 1.4, { fill: '#D8CEBE', stroke: '#221E2E', lw: 2.4 });

        // Charming seated Cat Silhouette looking out the rainy pane (center-right)
        const cx = 342, sy = 650;
        ctx.save();
        ctx.fillStyle = '#14111B';
        // Rounded seated body
        ctx.beginPath();
        ctx.moveTo(cx - 56, sy);
        ctx.bezierCurveTo(cx - 64, sy - 82, cx - 34, sy - 144, cx, sy - 150);
        ctx.bezierCurveTo(cx + 38, sy - 144, cx + 62, sy - 78, cx + 52, sy);
        ctx.closePath(); ctx.fill();
        // Cat head (tilted slightly upward watching raindrops!)
        ctx.beginPath(); ctx.ellipse(cx - 6, sy - 178, 36, 32, -0.08, 0, Math.PI * 2); ctx.fill();
        // Pointed cat ears
        ctx.beginPath(); ctx.moveTo(cx - 38, sy - 194); ctx.lineTo(cx - 34, sy - 232); ctx.lineTo(cx - 10, sy - 204); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx + 26, sy - 198); ctx.lineTo(cx + 20, sy - 234); ctx.lineTo(cx - 2, sy - 206); ctx.closePath(); ctx.fill();
        // Soft chalk rim-light edge along cat's silhouette!
        ctx.strokeStyle = U.rgba(ink, 0.72); ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(cx - 54, sy - 2);
        ctx.bezierCurveTo(cx - 62, sy - 80, cx - 34, sy - 142, cx - 22, sy - 154);
        ctx.moveTo(cx - 37, sy - 192); ctx.lineTo(cx - 34, sy - 232); ctx.lineTo(cx - 10, sy - 204);
        ctx.moveTo(cx + 26, sy - 198); ctx.lineTo(cx + 20, sy - 234);
        ctx.stroke();
        // Graceful S-curved cat tail draping down BELOW the wooden sill!
        ctx.strokeStyle = '#14111B'; ctx.lineWidth = 15; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx + 42, sy - 10);
        ctx.bezierCurveTo(cx + 92, sy + 8, cx + 98, sy + 56, cx + 58, sy + 72); ctx.stroke();
        ctx.strokeStyle = U.rgba(ink, 0.58); ctx.lineWidth = 1.8; ctx.stroke();
        // Delicate white whiskers
        for (const dy of [-4, 2, 8]) {
          inkLine(ctx, cx - 38, sy - 176 + dy, cx - 68, sy - 180 + dy * 1.6, rng, U.rgba(ink, 0.75), 1.2, 0.4, false);
        }
        ctx.restore();

        // Tiny terracotta potted sprout sitting on left side of window sill
        const px = 148;
        const pPts = [[px - 28, 594], [px + 28, 594], [px + 20, 650], [px - 20, 650]];
        watercolorPoly(ctx, pPts, '#C8724B', rng, 0.85, 1.4, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, pPts, rng, 1.0, true); ctx.stroke();
        drawLeaf(ctx, px, 594, 48, 16, -2.15, '#6EA37A', ink, rng, 0.85);
        drawLeaf(ctx, px, 594, 52, 16, -1.05, '#5B8F6A', ink, rng, 0.85);
        drawLeaf(ctx, px, 594, 38, 13, -1.58, '#80B58A', ink, rng, 0.85);

        drawJournalRuleDivider(ctx, 260, rng, pal);
      },
    },

    // ─── 20. Botanical Pressing of Wild Lavender & Rosemary Sprigs tied with ribbon
    {
      id: 'sketch_20', name: '干花薰衣草', layout: 'bottom_right', shape: 'lavender_bouquet',
      pal: { bg: '#F6F2F6', bg2: '#ECE6EE', ink: '#281E2E', muted: '#695C73', acc: '#7D5BA0', acc2: '#5A7D62', wash: '#B9A0CE', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Dreamy lavender watercolor wash cloud on upper-left
        watercolorPatch(ctx, 232, 238, 178, 148, pal.wash, rng, 0.22, -0.18);
        watercolorPatch(ctx, 134, 404, 88, 118, '#A9C2A6', rng, 0.16, 0.12);

        // Bundle tie knot point positioned at (104, 428) so stems trail neatly down LEFT column (x: 42..116, y: 428..696), leaving bottom_right (x:132..558, y:492..710) spotless!
        const kx = 122, ky = 420;

        // 5 Lavender floral spikes fanning gracefully across upper canvas
        const lavStems = [
          { tx: 108, ty: 88, col: '#7D5BA0' },
          { tx: 186, ty: 64, col: '#8E68B4' },
          { tx: 274, ty: 94, col: '#6E4C92' },
          { tx: 356, ty: 146, col: '#9B75BE' },
          { tx: 428, ty: 224, col: '#7A589C' },
        ];
        lavStems.forEach((st, idx) => {
          // Lower stem trailing cleanly down left margin
          const bx = 66 + idx * 11, by = 664 - idx * 14;
          inkLine(ctx, bx, by, kx, ky, rng, pal.acc2, 2.2, 1.2, false);
          inkLine(ctx, kx, ky, st.tx, st.ty, rng, pal.acc2, 2.4, 1.8);
          // Clustered violet flower buds along top half of stem!
          const dx = st.tx - kx, dy = st.ty - ky;
          for (let b = 0; b < 11; b++) {
            const t = 0.44 + (b / 10) * 0.56;
            const px = kx + dx * t, py = ky + dy * t;
            const rad = 10.5 - b * 0.45;
            const ang = Math.atan2(dy, dx);
            const side = (b % 2 === 0 ? 1 : -1) * 5;
            wobblyEllipse(ctx, px + Math.cos(ang + 1.57) * side, py + Math.sin(ang + 1.57) * side,
              rad, rad * 0.58, rng, { fill: U.rgba(st.col, 0.72), stroke: ink, lw: 1.2, rot: ang + side * 0.08, doublePass: false });
          }
        });

        // 3 Rosemary woody needle sprigs interwoven with lavender!
        const rosStems = [
          { tx: 224, ty: 176 }, { tx: 368, ty: 266 }, { tx: 454, ty: 344 },
        ];
        rosStems.forEach(rs => {
          inkLine(ctx, kx, ky, rs.tx, rs.ty, rng, '#4B6B52', 2.4, 1.6);
          const dx = rs.tx - kx, dy = rs.ty - ky;
          const ang = Math.atan2(dy, dx);
          for (let n = 2; n <= 12; n++) {
            const t = n / 12.5;
            const px = kx + dx * t, py = ky + dy * t;
            drawLeaf(ctx, px, py, 24, 4.5, ang - 0.55, '#6E9474', ink, rng, 0.72);
            drawLeaf(ctx, px, py, 24, 4.5, ang + 0.55, '#587E62', ink, rng, 0.72);
          }
        });

        // Flowing watercolor silk ribbon bow tied around stems at (kx, ky)
        const ribCol = '#C88496';
        // Left & right ribbon loops
        ctx.save();
        const loop1 = [[kx, ky], [kx - 56, ky - 34], [kx - 66, ky + 6], [kx, ky + 8]];
        const loop2 = [[kx, ky], [kx + 58, ky - 24], [kx + 64, ky + 16], [kx, ky + 10]];
        watercolorPoly(ctx, loop1, ribCol, rng, 0.72, 1.6, 2);
        watercolorPoly(ctx, loop2, ribCol, rng, 0.72, 1.6, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 1.9;
        wobblyPolyPath(ctx, loop1, rng, 1.0, true); ctx.stroke();
        wobblyPolyPath(ctx, loop2, rng, 1.0, true); ctx.stroke();
        // Flowing ribbon tails cascading down left margin
        ctx.strokeStyle = ribCol; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(kx - 4, ky + 8); ctx.bezierCurveTo(56, 480, 108, 560, 62, 650); ctx.stroke();
        ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();
        // Center knot
        wobblyEllipse(ctx, kx, ky + 2, 12, 10, rng, { fill: '#B56D82', stroke: ink, lw: 1.8, doublePass: false });
        ctx.restore();

        // Taped tiny specimen strip & splatter
        drawWashiTape(ctx, 486, 84, 78, 20, 12, pal.wash, 'dots', rng, 0.76);
        drawSplatter(ctx, 270, 210, 170, 120, 18, pal.acc, rng, 0.34);
      },
    },

    // ─── 21. Hand-Sketched Lighthouse & Coastal Rocks in ink-and-wash (NO sun!)
    {
      id: 'sketch_21', name: '海岸灯塔岩', layout: 'top_right', shape: 'coastal_lighthouse',
      pal: { bg: '#F2F3EE', bg2: '#E4E8E3', ink: '#1A2736', muted: '#516272', acc: '#C44536', acc2: '#3D6B84', wash: '#8FAFC0', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Breezy coastal mist wash on left & lower ocean (keeps top_right safe zone x>=132, y<=250 ultra clean!)
        watercolorWashRect(ctx, 24, 494, 552, 232, pal.wash, rng, 0.28);
        watercolorPatch(ctx, 88, 220, 64, 150, '#C8DAE4', rng, 0.24);

        // Tall Striped Lighthouse rising majestically on LEFT column (x: 42..156, y: 120..568 — clears top_right x>=132, y<=250!)
        // Keep lantern crown centered at x = 92, top at y = 96, max right edge <= 122 above y=250!
        const lx = 88;
        const towerPts = [[lx - 22, 206], [lx + 22, 206], [lx + 42, 548], [lx - 42, 548]];
        watercolorPoly(ctx, towerPts, '#FAF6EE', rng, 0.92, 1.4, 2);
        // Iconic crimson maritime horizontal stripes!
        const stripes = [
          [[lx - 24, 246], [lx + 24, 246], [lx + 28, 302], [lx - 28, 302]],
          [[lx - 31, 366], [lx + 31, 366], [lx + 35, 428], [lx - 35, 428]],
          [[lx - 38, 488], [lx + 38, 488], [lx + 41, 542], [lx - 41, 542]],
        ];
        stripes.forEach(sp => watercolorPoly(ctx, sp, pal.acc, rng, 0.78, 1.4, 2));
        // Subtle vertical cylinder hatching along shaded right side of tower
        pencilHatch(ctx, lx + 6, 206, 36, 340, 0, 7, ink, 0.14, rng, c => wobblyPolyPath(c, towerPts, rng, 1.0, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.4; wobblyPolyPath(ctx, towerPts, rng, 1.2, true); ctx.stroke();

        // Gallery deck & railing
        wobblyRect(ctx, lx - 30, 194, 60, 12, rng, 0.8, { fill: '#2B3B4C', stroke: ink, lw: 2.0 });
        // Glass lantern room & cupola roof
        wobblyRect(ctx, lx - 20, 148, 40, 46, rng, 0.8, { fill: '#F7DC8C', stroke: ink, lw: 2.0 });
        inkLine(ctx, lx - 7, 148, lx - 7, 194, rng, ink, 1.4, 0.4, false);
        inkLine(ctx, lx + 7, 148, lx + 7, 194, rng, ink, 1.4, 0.4, false);
        const roofPts = [[lx - 24, 148], [lx, 118], [lx + 24, 148]];
        watercolorPoly(ctx, roofPts, pal.acc, rng, 0.84, 0.9, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, roofPts, rng, 0.8, true); ctx.stroke();
        inkLine(ctx, lx, 118, lx, 96, rng, ink, 2.0, 0.4, false);
        // Tiny arched windows along lighthouse wall
        for (const wy of [266, 386, 496]) {
          wobblyRect(ctx, lx - 6, wy, 12, 18, rng, 0.5, { fill: '#1E2C3A', stroke: ink, lw: 1.2, doublePass: false });
        }

        // Keeper's little white cottage perched beside base (y: 448..548, x: 132..246)
        wobblyRect(ctx, 134, 480, 96, 66, rng, 1.1, { fill: '#F7F3E9', stroke: ink, lw: 2.0 });
        const cRoof = [[126, 482], [182, 444], [238, 482]];
        watercolorPoly(ctx, cRoof, '#3D6B84', rng, 0.72, 1.2, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, cRoof, rng, 1.0, true); ctx.stroke();
        wobblyRect(ctx, 152, 500, 18, 22, rng, 0.6, { fill: '#E5B454', stroke: ink, lw: 1.4, doublePass: false });
        wobblyRect(ctx, 192, 500, 18, 22, rng, 0.6, { fill: '#2B3E52', stroke: ink, lw: 1.4, doublePass: false });

        // Craggy ink-and-wash coastal cliff rocks
        const rockPts = [
          [24, 728], [24, 526], [84, 536], [164, 540], [242, 534],
          [294, 566], [344, 608], [386, 650], [286, 682], [24, 728],
        ];
        watercolorPoly(ctx, rockPts, '#68747C', rng, 0.66, 3.0, 3);
        pencilHatch(ctx, 24, 526, 360, 200, -40, 9, ink, 0.24, rng, c => wobblyPolyPath(c, rockPts, rng, 1.4, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.4; wobblyPolyPath(ctx, rockPts, rng, 1.6, true); ctx.stroke();
        // Secondary rocky outcrop on far right
        const rockR = [[446, 646], [516, 602], [576, 622], [576, 728], [412, 728]];
        watercolorPoly(ctx, rockR, '#586670', rng, 0.58, 2.5, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.1; wobblyPolyPath(ctx, rockR, rng, 1.4, true); ctx.stroke();

        // Expressive foaming waves & horizontal ink sea lines
        for (let w = 0; w < 14; w++) {
          const wy = 516 + w * 15;
          const xStart = wy > 550 ? 280 + (w % 3) * 28 : 244;
          inkLine(ctx, xStart, wy, 566, wy, rng, U.rgba(pal.acc2, 0.55), 2.0, 2.4, false);
        }
        // Sea spray flecks & 3 soaring coastal seagulls (below y=274!)
        drawSplatter(ctx, 365, 595, 78, 36, 20, '#FFFFFF', rng, 0.72);
        for (const [gx, gy, sc] of [[246, 326, 1.1], [312, 358, 0.9], [428, 318, 1.0]]) {
          ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.moveTo(gx - 18 * sc, gy + 4 * sc);
          ctx.quadraticCurveTo(gx - 8 * sc, gy - 9 * sc, gx, gy);
          ctx.quadraticCurveTo(gx + 8 * sc, gy - 9 * sc, gx + 18 * sc, gy + 4 * sc);
          ctx.stroke(); ctx.restore();
        }
      },
    },

    // ─── 22. Vintage Mechanical Typewriter with sheet of paper curling up from platen!
    {
      id: 'sketch_22', name: '机械打字机', layout: 'top', shape: 'vintage_typewriter',
      pal: { bg: '#211F1D', bg2: '#171513', ink: '#F5EFE2', muted: '#B8B0A2', acc: '#E2A452', acc2: '#639482', wash: '#46685B', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Warm cream wooden desk mat blotter at very bottom behind typewriter
        wobblyRect(ctx, 42, 668, 516, 48, rng, 1.4, { fill: '#E5DAC4', stroke: '#2A221B', lw: 1.8 });

        // Tall luminous curling typed sheet of cream paper rising from typewriter platen (y: 274..448)
        const sheetPts = [[134, 444], [150, 274], [450, 274], [466, 444]];
        ctx.save();
        watercolorPoly(ctx, sheetPts, '#FAF5E8', rng, 0.98, 1.8, 2);
        ctx.strokeStyle = '#2A2520'; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, sheetPts, rng, 1.2, true); ctx.stroke();
        // Crisp monospace-style sketched lines typed onto the curling paper
        for (let ln = 0; ln < 6; ln++) {
          const ly = 304 + ln * 22;
          const rw = ln === 5 ? 128 : 220 + (rng() - 0.5) * 32;
          inkLine(ctx, 184, ly, 184 + rw, ly, rng, '#2B2520', 2.0, 0.9, false);
        }
        ctx.restore();

        // Rubber roller platen cylinder & carriage return lever
        wobblyRect(ctx, 114, 434, 372, 26, rng, 1.2, { fill: '#121214', stroke: ink, lw: 2.2 });
        wobblyRect(ctx, 84, 438, 30, 18, rng, 0.8, { fill: pal.acc, stroke: ink, lw: 1.8 });
        wobblyRect(ctx, 486, 438, 30, 18, rng, 0.8, { fill: pal.acc, stroke: ink, lw: 1.8 });
        ctx.save(); ctx.strokeStyle = pal.acc; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(136, 434); ctx.lineTo(108, 384); ctx.lineTo(156, 374); ctx.stroke();
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();

        // Bright vintage Mint-Celadon enamelled steel mechanical typewriter chassis!
        const bodyPts = [
          [116, 460], [484, 460], [526, 656], [516, 704],
          [84, 704], [74, 656],
        ];
        watercolorPoly(ctx, bodyPts, '#95C4AE', rng, 0.94, 2.0, 3);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.8; wobblyPolyPath(ctx, bodyPts, rng, 1.4, true); ctx.stroke();
        // Inner dark recessed typebar basket
        const baskPts = [[164, 466], [436, 466], [452, 536], [148, 536]];
        ctx.fillStyle = '#19221F'; wobblyPolyPath(ctx, baskPts, rng, 1.0, true); ctx.fill();
        ctx.strokeStyle = ink; ctx.lineWidth = 1.8; ctx.stroke();
        // Radiating steel typebars fan inside basket!
        for (let b = 0; b < 13; b++) {
          const a = Math.PI * 0.14 + (b / 12) * Math.PI * 0.72;
          inkLine(ctx, 300, 474, 300 + Math.cos(a) * 102, 474 + Math.sin(a) * 58, rng, 'rgba(240,235,220,0.45)', 1.3, 0.4, false);
        }
        // Twin ink ribbon spools
        wobblyEllipse(ctx, 198, 496, 20, 12, rng, { fill: '#2B221E', stroke: pal.acc, lw: 1.8, doublePass: false });
        wobblyEllipse(ctx, 402, 496, 20, 12, rng, { fill: '#2B221E', stroke: pal.acc, lw: 1.8, doublePass: false });

        // 4 Stepped Rows of Round Glass-and-Brass Mechanical Keycaps!
        const keyRows = [
          { y: 562, n: 10, x0: 144, sp: 34.5 },
          { y: 594, n: 10, x0: 136, sp: 36.2 },
          { y: 626, n: 9, x0: 152, sp: 37.0 },
        ];
        keyRows.forEach(kr => {
          for (let k = 0; k < kr.n; k++) {
            const kx = kr.x0 + k * kr.sp;
            wobblyEllipse(ctx, kx, kr.y, 12.5, 10.5, rng, { fill: '#F4EDE0', stroke: pal.acc, lw: 2.2, amp: 0.7, doublePass: false });
            wobblyEllipse(ctx, kx, kr.y, 9, 7.5, rng, { fill: '#1C1B19', stroke: '#D5CBB8', lw: 0.8, amp: 0.5, doublePass: false });
          }
        });
        // Wide Spacebar at bottom row
        wobblyRect(ctx, 194, 654, 212, 22, rng, 1.0, { fill: '#1A1A1C', stroke: pal.acc, lw: 2.2 });

        // Vintage brass emblem plaque above basket
        wobblyRect(ctx, 256, 540, 88, 12, rng, 0.5, { fill: pal.acc, stroke: ink, lw: 1.2, doublePass: false });
        drawJournalRuleDivider(ctx, 260, rng, pal);
      },
    },

    // ─── 23. Hot Air Balloon drifting over sketched cloud-bands in colored-pencil hatch
    {
      id: 'sketch_23', name: '彩铅热气球', layout: 'bottom', shape: 'hot_air_balloon',
      pal: { bg: '#EFF5F8', bg2: '#E3EDF3', ink: '#1E2C3A', muted: '#56697B', acc: '#D25B42', acc2: '#E0A442', wash: '#8EBAD2', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'dotgrid');
        const ink = pal.ink;

        // Soft colored-pencil sky hatch bands behind balloon
        pencilHatch(ctx, 36, 46, 528, 370, 0, 14, '#7AA8C4', 0.14, rng);

        // Layered hand-drawn fluffy cloud bands floating across mid-upper sky (y: 260..446)
        function drawFluffyCloud(cx, cy, w, h, fill) {
          const pts = [
            [cx - w * 0.5, cy + h * 0.3],
            [cx - w * 0.46, cy - h * 0.15],
            [cx - w * 0.25, cy - h * 0.45],
            [cx - w * 0.04, cy - h * 0.62],
            [cx + w * 0.20, cy - h * 0.48],
            [cx + w * 0.42, cy - h * 0.20],
            [cx + w * 0.5, cy + h * 0.3],
          ];
          watercolorPoly(ctx, pts, fill, rng, 0.85, 2.2, 2);
          pencilHatch(ctx, cx - w * 0.45, cy - h * 0.1, w * 0.9, h * 0.42, 0, 6, '#7C9BB2', 0.20, rng, c => wobblyPolyPath(c, pts, rng, 1.0, true));
          ctx.strokeStyle = U.rgba(ink, 0.62); ctx.lineWidth = 1.8; wobblyPolyPath(ctx, pts, rng, 1.2, true); ctx.stroke();
        }
        drawFluffyCloud(132, 344, 178, 66, '#FFFFFF');
        drawFluffyCloud(472, 304, 172, 62, '#FFFFFF');
        drawFluffyCloud(308, 418, 256, 58, '#F9FCFE');

        // Sculpted Teardrop Hot Air Balloon (NOT an orb — tall vertical ribbed gore panels + wicker basket!)
        const bx = 294, topY = 58, neckY = 304;
        function balloonOutline(c) {
          c.beginPath();
          c.moveTo(bx, topY);
          c.bezierCurveTo(bx + 132, topY + 6, bx + 130, topY + 144, bx + 34, neckY);
          c.lineTo(bx - 34, neckY);
          c.bezierCurveTo(bx - 130, topY + 144, bx - 132, topY + 6, bx, topY);
          c.closePath();
        }
        // Base cream fill
        ctx.save();
        balloonOutline(ctx);
        ctx.fillStyle = '#FAF3E4'; ctx.fill();
        ctx.clip();

        // Colored-pencil hatched vertical gore panels (crimson, mustard, teal, cream)
        const gores = [
          { x1: -120, x2: -64, col: '#48829E' },
          { x1: -64, x2: -22, col: pal.acc },
          { x1: -22, x2: 22, col: pal.acc2 },
          { x1: 22, x2: 64, col: pal.acc },
          { x1: 64, x2: 120, col: '#48829E' },
        ];
        gores.forEach(gr => {
          ctx.fillStyle = U.rgba(gr.col, 0.56);
          ctx.fillRect(bx + gr.x1, topY, gr.x2 - gr.x1, neckY - topY);
          pencilHatch(ctx, bx + gr.x1, topY, gr.x2 - gr.x1, neckY - topY, 38, 7, gr.col, 0.35, rng);
        });
        // Decorative zigzag chevron equatorial band across middle of balloon!
        ctx.fillStyle = U.rgba('#FAF5E8', 0.88);
        ctx.fillRect(bx - 126, topY + 114, 252, 34);
        for (let zx = bx - 120; zx <= bx + 112; zx += 24) {
          inkLine(ctx, zx, topY + 148, zx + 12, topY + 118, rng, ink, 2.0, 0.6, false);
          inkLine(ctx, zx + 12, topY + 118, zx + 24, topY + 148, rng, ink, 2.0, 0.6, false);
        }
        inkLine(ctx, bx - 126, topY + 114, bx + 126, topY + 114, rng, ink, 2.0, 0.8, false);
        inkLine(ctx, bx - 126, topY + 148, bx + 126, topY + 148, rng, ink, 2.0, 0.8, false);
        ctx.restore();

        // Crisp ink balloon silhouette & curved vertical rib lines
        ctx.save();
        ctx.strokeStyle = ink; ctx.lineWidth = 2.6;
        balloonOutline(ctx); ctx.stroke();
        ctx.lineWidth = 1.6;
        for (const spread of [-68, -26, 26, 68]) {
          ctx.beginPath();
          ctx.moveTo(bx, topY);
          ctx.bezierCurveTo(bx + spread * 1.4, topY + 40, bx + spread * 1.1, topY + 160, bx + spread * 0.32, neckY);
          ctx.stroke();
        }
        ctx.restore();

        // Burner skirt, rigging cables & woven wicker passenger gondola basket!
        wobblyRect(ctx, bx - 34, neckY, 68, 12, rng, 0.7, { fill: '#D4A85B', stroke: ink, lw: 1.8 });
        inkLine(ctx, bx - 26, neckY + 12, bx - 22, neckY + 46, rng, ink, 1.8, 0.6, false);
        inkLine(ctx, bx + 26, neckY + 12, bx + 22, neckY + 46, rng, ink, 1.8, 0.6, false);
        inkLine(ctx, bx - 8, neckY + 12, bx - 8, neckY + 46, rng, ink, 1.4, 0.6, false);
        inkLine(ctx, bx + 8, neckY + 12, bx + 8, neckY + 46, rng, ink, 1.4, 0.6, false);

        const bskPts = [[bx - 28, neckY + 46], [bx + 28, neckY + 46], [bx + 23, neckY + 86], [bx - 23, neckY + 86]];
        watercolorPoly(ctx, bskPts, '#B8844C', rng, 0.82, 1.2, 2);
        pencilHatch(ctx, bx - 28, neckY + 46, 56, 40, 0, 7, '#6B421C', 0.42, rng);
        pencilHatch(ctx, bx - 28, neckY + 46, 56, 40, 90, 9, '#6B421C', 0.34, rng);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, bskPts, rng, 0.8, true); ctx.stroke();

        // Tiny companion distant hot air balloon on upper-left for playful depth!
        ctx.save(); ctx.translate(106, 134); ctx.scale(0.32, 0.32);
        ctx.fillStyle = U.rgba('#E0A442', 0.78);
        ctx.beginPath(); ctx.moveTo(0, -100); ctx.bezierCurveTo(96, -90, 92, 40, 22, 100); ctx.lineTo(-22, 100); ctx.bezierCurveTo(-92, 40, -96, -90, 0, -100); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = ink; ctx.lineWidth = 4.5; ctx.stroke();
        ctx.fillStyle = '#8C5B2E'; ctx.fillRect(-16, 124, 32, 28); ctx.strokeRect(-16, 124, 32, 28);
        ctx.restore();

        drawJournalRuleDivider(ctx, 470, rng, pal);
      },
    },

    // ─── 24. Hand-Drawn Umbrella in Falling Diagonal Rain Lines (cozy ink-wash mood!)
    {
      id: 'sketch_24', name: '斜雨油纸伞', layout: 'top_right', shape: 'rainy_umbrella',
      pal: { bg: '#16262C', bg2: '#0F1B20', ink: '#F4EEE2', muted: '#A8BBC0', acc: '#DF6549', acc2: '#6DA4B8', wash: '#2C4954', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Organic glistening wet rain-puddle street reflection & airy mist halo behind umbrella (no blocky side bars, clears top_right!)
        watercolorPatch(ctx, 294, 480, 232, 162, '#7EAAB8', rng, 0.34);
        watercolorWashRect(ctx, 22, 608, 556, 122, '#CFE2E8', rng, 0.78);

        // Atmospheric diagonal rain sheets across left strip & lower area (skip top_right safe zone!)
        for (let i = 0; i < 120; i++) {
          const rx = rng() * W;
          const ry = rng() * H;
          if (rx > 118 && ry < 266) continue;
          const rl = 24 + rng() * 54;
          inkLine(ctx, rx, ry, rx - rl * 0.32, ry + rl, rng,
            U.rgba('#E6F4FA', 0.22 + rng() * 0.30), 1.2 + rng() * 0.6, 0.4, false);
        }

        // Rain puddle ripples glistening across pale silver street band at bottom (y: 642..718)
        for (const [px, py, rx, ry] of [[186, 672, 86, 16], [420, 686, 98, 18], [308, 654, 58, 12], [108, 702, 52, 10]]) {
          wobblyEllipse(ctx, px, py, rx, ry, rng, { stroke: U.rgba('#203A44', 0.55), lw: 1.8, doublePass: false });
          wobblyEllipse(ctx, px, py, rx * 0.52, ry * 0.52, rng, { stroke: 'rgba(255,255,255,0.72)', lw: 1.4, doublePass: false });
        }

        // Tilted Vermilion & Warm-Cream Striped Japanese Wagasa Umbrella held diagonally across lower-center!
        ctx.save();
        ctx.translate(294, 474);
        ctx.rotate(-0.34);

        const R = 192;
        const canPts = [];
        for (let i = 0; i <= 24; i++) {
          const a = Math.PI + (i / 24) * Math.PI;
          canPts.push([Math.cos(a) * R, Math.sin(a) * (R * 0.68)]);
        }
        const ribs = 6;
        for (let r = ribs; r >= 0; r--) {
          const x1 = -R + (2 * R * r) / ribs;
          if (r < ribs) {
            const xMid = -R + (2 * R * (r + 0.5)) / ribs;
            canPts.push([xMid, -18]);
          }
          canPts.push([x1, 4]);
        }

        // Luminous vermilion & cream wagasa panels!
        watercolorPoly(ctx, canPts, '#E87054', rng, 0.96, 2.2, 3);
        ctx.save();
        ctx.beginPath();
        canPts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
        ctx.closePath();
        ctx.clip();
        watercolorPoly(ctx, [[0, -135], [-192, 10], [-64, 10]], '#F7EEE0', rng, 0.88, 1.5, 2);
        watercolorPoly(ctx, [[0, -135], [64, 10], [192, 10]], '#F7EEE0', rng, 0.88, 1.5, 2);
        ctx.restore();

        // Crisp dark-ink outline & bamboo wagasa spokes
        ctx.strokeStyle = '#182A30'; ctx.lineWidth = 2.6;
        wobblyPolyPath(ctx, canPts, rng, 1.2, true); ctx.stroke();
        for (let r = 1; r < ribs; r++) {
          const rx = -R + (2 * R * r) / ribs;
          ctx.beginPath();
          ctx.moveTo(0, -R * 0.68);
          ctx.quadraticCurveTo(rx * 0.56, -R * 0.48, rx, 4);
          ctx.strokeStyle = '#182A30'; ctx.lineWidth = 1.9; ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255,250,240,0.52)'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.ellipse(0, -40, 140, 50, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();

        // Top ferrule tip & wooden shaft + J-hook wooden handle!
        inkLine(ctx, 0, -R * 0.68, 0, -R * 0.68 - 26, rng, '#E2B466', 4.0, 0.5, false);
        inkLine(ctx, 0, -12, 0, 168, rng, '#D9A75A', 5.2, 0.8, false);
        inkLine(ctx, 0, -12, 0, 168, rng, ink, 1.6, 0.8, false);
        // J-hook curved handle at bottom
        ctx.strokeStyle = '#C98A42'; ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, 168); ctx.arc(-20, 168, 20, 0, Math.PI, false); ctx.stroke();
        ctx.strokeStyle = ink; ctx.lineWidth = 1.8; ctx.stroke();

        // Tiny splashing water droplets bouncing right off the umbrella roof!
        drawSplatter(ctx, 0, -110, 145, 36, 22, '#CFEAF2', rng, 0.62);
        ctx.restore();
      },
    },

    // ─── 25. Classic Wooden Sailboat moored to wooden jetty pilings
    {
      id: 'sketch_25', name: '栈桥木帆船', layout: 'bottom', shape: 'moored_sailboat',
      pal: { bg: '#F4F1E8', bg2: '#E9E5D8', ink: '#1D2938', muted: '#526373', acc: '#C4683B', acc2: '#3B6F85', wash: '#8BB2C4', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Soft watercolor harbor sky & sea wash (y: 44..456)
        watercolorWashRect(ctx, 32, 318, 536, 134, pal.wash, rng, 0.28);
        watercolorPatch(ctx, 210, 140, 160, 42, '#DAE7EE', rng, 0.42);
        // Distant low harbor headland silhouette
        const headPts = [[32, 320], [120, 294], [220, 304], [326, 286], [420, 306], [568, 302], [568, 322], [32, 322]];
        watercolorPoly(ctx, headPts, '#8EA6B2', rng, 0.36, 2.0, 2);
        inkLine(ctx, 32, 320, 568, 320, rng, U.rgba(ink, 0.42), 1.4, 1.0, false);

        // Classic Wooden Sailboat moored center-right (x: 204..496, y: 66..378)
        const mastX = 334, deckY = 330;
        // Tall spruce mast & boom
        inkLine(ctx, mastX, 74, mastX, deckY, rng, '#6E4A2C', 5.2, 0.9, false);
        inkLine(ctx, mastX, 74, mastX, deckY, rng, ink, 1.8, 0.9, false);
        inkLine(ctx, mastX, 304, 488, 294, rng, '#6E4A2C', 4.0, 0.9, false);
        // Standing rigging stays
        inkLine(ctx, mastX, 80, 198, deckY - 4, rng, U.rgba(ink, 0.45), 1.2, 0.5, false);
        inkLine(ctx, mastX, 80, 482, deckY, rng, U.rgba(ink, 0.45), 1.2, 0.5, false);
        // Fluttering terracotta pennant at masthead
        const penPts = [[mastX, 74], [mastX - 42, 66], [mastX - 30, 76], [mastX - 40, 86], [mastX, 84]];
        watercolorPoly(ctx, penPts, pal.acc, rng, 0.85, 0.7, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 1.4; wobblyPolyPath(ctx, penPts, rng, 0.5, true); ctx.stroke();

        // Gently billowing Mainsail (right of mast) & Jib foresail (left of mast)
        const mainSail = [[mastX + 4, 88], [412, 168], [480, 292], [mastX + 4, 302]];
        watercolorPoly(ctx, mainSail, '#FAF6EA', rng, 0.94, 1.8, 2);
        // Hand-drawn horizontal sailcloth seams & pale terracotta stripe
        const stripePts = [[mastX + 4, 210], [438, 210], [452, 236], [mastX + 4, 236]];
        watercolorPoly(ctx, stripePts, pal.acc, rng, 0.46, 1.2, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, mainSail, rng, 1.2, true); ctx.stroke();

        const jibSail = [[mastX - 6, 108], [218, 302], [mastX - 6, 300]];
        watercolorPoly(ctx, jibSail, '#EFE7D4', rng, 0.92, 1.6, 2);
        pencilHatch(ctx, 218, 120, 114, 182, -25, 11, '#8C7B66', 0.14, rng, c => wobblyPolyPath(c, jibSail, rng, 1.0, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.1; wobblyPolyPath(ctx, jibSail, rng, 1.1, true); ctx.stroke();

        // Classic clinker-planked wooden hull!
        const hullPts = [[196, deckY - 6], [486, deckY - 2], [458, 378], [244, 378]];
        watercolorPoly(ctx, hullPts, pal.acc, rng, 0.74, 1.8, 3);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.5; wobblyPolyPath(ctx, hullPts, rng, 1.2, true); ctx.stroke();
        // Cream waterline boot-stripe & plank seams
        inkLine(ctx, 216, 348, 474, 348, rng, '#FAF5E8', 3.2, 0.9, false);
        inkLine(ctx, 232, 364, 464, 364, rng, U.rgba(ink, 0.55), 1.4, 0.8, false);
        // Little wooden deck cabin
        wobblyRect(ctx, 294, deckY - 22, 82, 18, rng, 0.8, { fill: '#FAF4E6', stroke: ink, lw: 1.8 });
        wobblyEllipse(ctx, 320, deckY - 13, 5, 5, rng, { fill: '#2B4256', stroke: ink, lw: 1.2, doublePass: false });
        wobblyEllipse(ctx, 350, deckY - 13, 5, 5, rng, { fill: '#2B4256', stroke: ink, lw: 1.2, doublePass: false });

        // Wooden Jetty Pilings & Mooring Rope on left foreground (x: 44..186, y: 318..444)
        for (const [px, py, ph] of [[68, 336, 110], [116, 348, 96], [164, 358, 84]]) {
          wobblyRect(ctx, px - 11, py, 22, ph, rng, 1.1, { fill: U.rgba('#7B5A3C', 0.78), stroke: ink, lw: 2.1 });
          wobblyEllipse(ctx, px, py, 11, 4.5, rng, { fill: '#A8825E', stroke: ink, lw: 1.5, doublePass: false });
        }
        // Horizontal wooden jetty decking planks
        wobblyRect(ctx, 36, 366, 146, 18, rng, 1.2, { fill: U.rgba('#9B7652', 0.78), stroke: ink, lw: 2.0 });
        // Slack mooring rope tied from jetty piling to boat bow!
        ctx.save(); ctx.strokeStyle = '#6E4E2E'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(164, 362); ctx.quadraticCurveTo(186, 392, 206, 336); ctx.stroke();
        ctx.restore();

        // Rippling boat reflection in watercolor strokes
        for (let r = 0; r < 10; r++) {
          const ry = 388 + r * 7.5;
          const rw = 220 - r * 14;
          inkLine(ctx, 346 - rw * 0.5 + Math.sin(r) * 14, ry, 346 + rw * 0.5 + Math.sin(r) * 14, ry,
            rng, r < 3 ? U.rgba(pal.acc, 0.42) : U.rgba(pal.acc2, 0.42), 2.2, 1.4, false);
        }
        drawJournalRuleDivider(ctx, 470, rng, pal);
      },
    },

    // ─── 26. Botanical Mushroom Cluster (chanterelle/toadstool field-guide watercolor!)
    {
      id: 'sketch_26', name: '林间菌类图', layout: 'top', shape: 'mushroom_fieldguide',
      pal: { bg: '#F7F2E4', bg2: '#EDE5D2', ink: '#292017', muted: '#695C4C', acc: '#C44935', acc2: '#5A784B', wash: '#DFAC52', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'vintage_ledger');
        const ink = pal.ink;

        // Soft mossy botanical wash bed behind mushroom cluster (y: 300..700)
        watercolorPatch(ctx, 300, 622, 232, 76, '#96AE7E', rng, 0.24);
        watercolorPatch(ctx, 210, 464, 134, 118, '#DFAC52', rng, 0.14);

        // Tall Crimson Fly Agaric (Amanita Muscaria) Toadstool (left-center)
        const mx1 = 216, my1 = 626;
        // Creamy swollen stem & delicate skirt ring (annulus)
        const st1 = [[mx1 - 24, my1], [mx1 - 18, 444], [mx1 + 18, 444], [mx1 + 26, my1]];
        watercolorPoly(ctx, st1, '#EFE6D2', rng, 0.92, 1.8, 2);
        pencilHatch(ctx, mx1 + 2, 444, 26, 182, 0, 8, '#8A7B62', 0.22, rng, c => wobblyPolyPath(c, st1, rng, 1.0, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, st1, rng, 1.2, true); ctx.stroke();
        // Delicate fluted gills under cap
        wobblyEllipse(ctx, mx1, 450, 92, 24, rng, { fill: '#E5DAC0', stroke: ink, lw: 1.8 });
        for (let g = -6; g <= 6; g++) inkLine(ctx, mx1, 450, mx1 + g * 14, 464, rng, U.rgba(ink, 0.35), 1.0, 0.4, false);
        // Sculpted crimson mushroom dome cap!
        const cap1 = [
          [mx1 - 98, 448], [mx1 - 88, 378], [mx1 - 44, 336],
          [mx1, 326], [mx1 + 48, 338], [mx1 + 90, 380], [mx1 + 98, 448],
        ];
        watercolorPoly(ctx, cap1, pal.acc, rng, 0.85, 2.5, 3);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.5; wobblyPolyPath(ctx, cap1, rng, 1.4, true); ctx.stroke();
        // Characteristic cream flecks/warts across crimson cap
        for (const [fx, fy, rx, ry] of [
          [mx1 - 46, 396, 11, 7], [mx1 - 14, 358, 12, 8], [mx1 + 32, 374, 10, 7],
          [mx1 + 60, 412, 9, 6], [mx1 - 68, 422, 8, 5], [mx1 + 8, 404, 13, 8],
        ]) {
          wobblyEllipse(ctx, fx, fy, rx, ry, rng, { fill: '#FAF4E6', stroke: U.rgba(ink, 0.55), lw: 1.2, doublePass: false });
        }

        // Golden Chanterelle Cluster (right-center, wavy funnel-shaped caps!)
        function drawChanterelle(cx, baseY, h, capW, tilt) {
          ctx.save(); ctx.translate(cx, baseY); ctx.rotate(tilt);
          const chPts = [
            [-14, 0], [-12, -h * 0.55], [-capW * 0.52, -h * 0.86],
            [-capW * 0.24, -h], [0, -h * 0.84], [capW * 0.28, -h * 0.98],
            [capW * 0.54, -h * 0.82], [12, -h * 0.55], [14, 0],
          ];
          watercolorPoly(ctx, chPts, '#E2A438', rng, 0.82, 2.2, 3);
          ctx.strokeStyle = ink; ctx.lineWidth = 2.1; wobblyPolyPath(ctx, chPts, rng, 1.2, true); ctx.stroke();
          // Decurrent gill ridges flowing down the funnel stem!
          for (let r = -3; r <= 3; r++) {
            inkLine(ctx, r * (capW * 0.12), -h * 0.84, r * 3.5, -h * 0.36, rng, U.rgba('#8E5516', 0.55), 1.3, 0.6, false);
          }
          ctx.restore();
        }
        drawChanterelle(368, 634, 198, 134, 0.08);
        drawChanterelle(456, 636, 144, 102, 0.24);
        drawChanterelle(308, 640, 118, 84, -0.14);

        // Smaller Brown Morel / Inkcap specimen on far left
        const mx3 = 104, my3 = 638;
        wobblyRect(ctx, mx3 - 10, 540, 20, 98, rng, 1.0, { fill: '#E8DFCC', stroke: ink, lw: 1.8 });
        const cap3 = [[mx3 - 34, 546], [mx3 - 26, 488], [mx3, 474], [mx3 + 26, 488], [mx3 + 34, 546]];
        watercolorPoly(ctx, cap3, '#8C6442', rng, 0.78, 1.8, 2);
        pencilHatch(ctx, mx3 - 32, 476, 64, 70, 45, 7, ink, 0.22, rng, c => wobblyPolyPath(c, cap3, rng, 1.0, true));
        pencilHatch(ctx, mx3 - 32, 476, 64, 70, -45, 7, ink, 0.22, rng, c => wobblyPolyPath(c, cap3, rng, 1.0, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, cap3, rng, 1.0, true); ctx.stroke();

        // Forest floor moss tufts, unfurling fern fiddleheads & fallen oak leaves
        for (const [fx, fy, dir] of [[84, 650, -1], [504, 648, 1], [278, 646, -1]]) {
          ctx.save(); ctx.strokeStyle = pal.acc2; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(fx, fy);
          ctx.bezierCurveTo(fx + dir * 18, fy - 48, fx + dir * 46, fy - 62, fx + dir * 32, fy - 34); ctx.stroke();
          ctx.restore();
          for (let l = 0; l < 4; l++) {
            drawLeaf(ctx, fx + dir * (6 + l * 6), fy - 14 - l * 10, 18, 6, dir > 0 ? -0.3 : 3.4, pal.acc2, ink, rng, 0.72);
          }
        }
        inkLine(ctx, 56, 642, 544, 642, rng, U.rgba(ink, 0.45), 1.6, 2.2, false);
        // Field-guide scientific plate caption scribble at very bottom
        drawTinyScript(ctx, 180, 672, 240, 2, ink, rng, 0.42);
        drawSplatter(ctx, 310, 480, 190, 120, 14, pal.wash, rng, 0.30);
        drawJournalRuleDivider(ctx, 260, rng, pal);
      },
    },

    // ─── 27. Vintage Pocket Watch & Chain draped across lined journal paper
    {
      id: 'sketch_27', name: '怀表与链条', layout: 'top_right', shape: 'pocket_watch',
      pal: { bg: '#261A1E', bg2: '#1B1115', ink: '#F5EFE2', muted: '#C2B2B6', acc: '#E5B454', acc2: '#C97B56', wash: '#4E313A', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'linen_journal');
        const ink = pal.ink;

        // Ruled cream horologist journal note sheet tucked behind LOWER-RIGHT of watch (y: 342..710, clears top_right!)
        ctx.save(); ctx.translate(418, 536); ctx.rotate(-0.04);
        drawTornCard(ctx, -138, -168, 276, 336, '#F5EFE2', '#3B282C', rng, { shadowBlur: 12 });
        for (let ly = -132; ly <= 144; ly += 24) {
          ctx.strokeStyle = 'rgba(110,80,88,0.16)'; ctx.beginPath(); ctx.moveTo(-118, ly); ctx.lineTo(118, ly); ctx.stroke();
        }
        drawTinyScript(ctx, -96, -140, 180, 4, '#3B282C', rng, 0.46);
        drawTinyScript(ctx, -96, 68, 186, 4, '#3B282C', rng, 0.44);
        ctx.restore();
        drawWashiTape(ctx, 496, 366, 86, 22, 24, pal.acc2, 'dots', rng, 0.84);

        // Open brass hunter-case pocket watch centered-left in LOWER half (x: 244, y: 516)
        const wx = 244, wy = 518, R = 132;

        // Heavy braided brass watch chain sweeping UP the LEFT column from crown to fob charm (x: 42..114, y: 60..370 — clears top_right!)
        const chainPts = [];
        for (let i = 0; i <= 34; i++) {
          const t = i / 34;
          let px, py;
          if (t < 0.36) {
            const u = t / 0.36;
            px = wx - u * (wx - 74);
            py = (wy - R - 34) - Math.sin(u * Math.PI) * 32 - u * 44;
          } else {
            const u = (t - 0.36) / 0.64;
            px = 74 + Math.sin(u * Math.PI * 2.1) * 20;
            py = 308 - u * 218;
          }
          chainPts.push([px, py]);
        }
        for (let i = 0; i < chainPts.length - 1; i++) {
          const [x1, y1] = chainPts[i], [x2, y2] = chainPts[i + 1];
          const ang = Math.atan2(y2 - y1, x2 - x1);
          wobblyEllipse(ctx, (x1 + x2) * 0.5, (y1 + y2) * 0.5, 9.5, 5.2, rng,
            { stroke: i % 2 === 0 ? pal.acc : pal.acc2, lw: 2.6, rot: ang, amp: 0.4, doublePass: false });
        }
        // Ornate brass T-bar & teardrop fob charm pinned at top-left (x: 74, y: 84)
        inkLine(ctx, 52, 86, 98, 86, rng, pal.acc, 4.5, 0.5, false);
        const fobPts = [[74, 42], [88, 64], [74, 84], [60, 64]];
        watercolorPoly(ctx, fobPts, pal.acc2, rng, 0.85, 0.8, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; wobblyPolyPath(ctx, fobPts, rng, 0.6, true); ctx.stroke();

        // Top winding crown, fluted knob & suspension bow ring!
        wobblyEllipse(ctx, wx, wy - R - 34, 24, 24, rng, { stroke: pal.acc, lw: 5.5, amp: 0.9, doublePass: false });
        wobblyEllipse(ctx, wx, wy - R - 34, 24, 24, rng, { stroke: ink, lw: 1.4, amp: 0.8, doublePass: false });
        wobblyRect(ctx, wx - 16, wy - R - 26, 32, 24, rng, 0.8, { fill: pal.acc, stroke: ink, lw: 1.8 });
        for (let k = -10; k <= 10; k += 5) inkLine(ctx, wx + k, wy - R - 26, wx + k, wy - R - 4, rng, '#5E3D16', 1.2, 0.3, false);

        // Hinged brass open lid peeking softly behind top-right of watch case
        wobblyEllipse(ctx, wx + 124, wy - 76, 62, 108, rng, { fill: U.rgba('#C8943A', 0.48), stroke: pal.acc, lw: 2.8, rot: 0.24 });
        wobblyEllipse(ctx, wx + 124, wy - 76, 46, 86, rng, { stroke: U.rgba(ink, 0.45), lw: 1.2, rot: 0.24, doublePass: false });

        // Main circular gilded pocket watch bezel & crisp enamel dial!
        wobblyEllipse(ctx, wx, wy, R + 16, R + 16, rng, { fill: pal.acc, stroke: ink, lw: 2.6, amp: 1.4 });
        wobblyEllipse(ctx, wx, wy, R + 4, R + 4, rng, { fill: '#A8782B', stroke: ink, lw: 1.6, amp: 1.2, doublePass: false });
        wobblyEllipse(ctx, wx, wy, R - 4, R - 4, rng, { fill: '#FAF4E6', stroke: '#2A1E18', lw: 2.0, amp: 1.2 });
        // Railroad minute track ring
        wobblyEllipse(ctx, wx, wy, R - 18, R - 18, rng, { stroke: '#3A2E26', lw: 1.3, doublePass: false });
        for (let m = 0; m < 60; m++) {
          const a = (m / 60) * Math.PI * 2;
          const isHr = m % 5 === 0;
          inkLine(ctx, wx + Math.cos(a) * (R - (isHr ? 26 : 18)), wy + Math.sin(a) * (R - (isHr ? 26 : 18)),
            wx + Math.cos(a) * (R - 10), wy + Math.sin(a) * (R - 10), rng, '#261C18', isHr ? 2.4 : 1.0, 0.3, false);
        }
        // Hand-lettered Roman numeral style hour ticks & sub-seconds dial at 6 o'clock!
        ctx.save();
        ctx.fillStyle = '#261A1E'; ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        romans.forEach((rm, idx) => {
          const a = -Math.PI / 2 + (idx / 12) * Math.PI * 2;
          if (idx === 6) return; // space for sub-seconds dial!
          ctx.fillText(rm, wx + Math.cos(a) * (R - 42), wy + Math.sin(a) * (R - 42));
        });
        ctx.restore();
        // Sub-seconds sunken dial at 6 o'clock
        wobblyEllipse(ctx, wx, wy + 58, 28, 28, rng, { fill: '#F0E6D2', stroke: '#3A2E26', lw: 1.4, doublePass: false });
        inkLine(ctx, wx, wy + 58, wx + 14, wy + 44, rng, '#B84232', 1.8, 0.3, false);

        // Ornate Breguet blued-steel Hour & Minute hands (set to classic 10:10!)
        function drawWatchHand(ang, len, wid) {
          ctx.save(); ctx.translate(wx, wy); ctx.rotate(ang);
          ctx.fillStyle = '#1E3148';
          ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(len * 0.65, -wid); ctx.lineTo(len, 0); ctx.lineTo(len * 0.65, wid); ctx.closePath();
          ctx.fill();
          wobblyEllipse(ctx, len * 0.68, 0, wid * 1.3, wid * 1.3, rng, { fill: '#FAF4E6', stroke: '#1E3148', lw: 2.0, doublePass: false });
          ctx.restore();
        }
        drawWatchHand(-2.55, 68, 4.5); // hour hand ~10
        drawWatchHand(-0.55, 94, 3.6); // minute hand ~10
        wobblyEllipse(ctx, wx, wy, 7, 7, rng, { fill: pal.acc, stroke: '#1E3148', lw: 1.8, doublePass: false });

        drawSplatter(ctx, wx, wy, 170, 120, 14, pal.acc, rng, 0.28);
      },
    },

    // ─── 28. Cozy Reading Armchair & Side Table silhouette sketch
    {
      id: 'sketch_28', name: '午后扶手椅', layout: 'top', shape: 'reading_armchair',
      pal: { bg: '#F8F1E7', bg2: '#EFE4D6', ink: '#261E19', muted: '#6B5C50', acc: '#C25B40', acc2: '#5A7B67', wash: '#E0B48A', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Soft afternoon sunlight parallelogram falling across wall behind chair!
        const sunBeam = [[36, 304], [250, 278], [430, 676], [96, 696]];
        watercolorPoly(ctx, sunBeam, '#F2D08B', rng, 0.24, 3.0, 2);

        // Woven oval sage floor rug beneath armchair & side table
        wobblyEllipse(ctx, 296, 668, 224, 42, rng, { fill: U.rgba(pal.acc2, 0.34), stroke: ink, lw: 1.8 });
        wobblyEllipse(ctx, 296, 668, 192, 32, rng, { stroke: U.rgba('#F8F1E7', 0.72), lw: 2.4, doublePass: false });

        // Tall Curved Brass Reading Floor Lamp arching over armchair from left (x: 86..230, y: 294..658)
        wobblyEllipse(ctx, 98, 658, 34, 9, rng, { fill: '#B68846', stroke: ink, lw: 2.0 });
        ctx.save(); ctx.strokeStyle = '#B68846'; ctx.lineWidth = 4.6;
        ctx.beginPath(); ctx.moveTo(98, 654); ctx.lineTo(98, 336);
        ctx.bezierCurveTo(98, 294, 174, 294, 198, 344); ctx.stroke();
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();
        // Pleated cream fabric lampshade
        const shPts = [[166, 386], [182, 336], [218, 336], [234, 386]];
        watercolorPoly(ctx, shPts, '#F4DFB0', rng, 0.88, 1.4, 2);
        for (let p = 1; p < 5; p++) inkLine(ctx, 182 + p * 7, 338, 166 + p * 13.5, 384, rng, U.rgba(ink, 0.35), 1.1, 0.4, false);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, shPts, rng, 0.9, true); ctx.stroke();

        // Plush Mid-Century Wingback Reading Armchair (center-left, x: 146..396, y: 406..668)
        const ax = 266;
        // Tapered wooden legs
        inkLine(ctx, ax - 84, 608, ax - 96, 668, rng, '#5E3D24', 7.0, 0.6, false);
        inkLine(ctx, ax + 84, 608, ax + 96, 668, rng, '#5E3D24', 7.0, 0.6, false);
        inkLine(ctx, ax - 54, 616, ax - 60, 654, rng, '#4A2F1B', 5.5, 0.6, false);
        inkLine(ctx, ax + 54, 616, ax + 60, 654, rng, '#4A2F1B', 5.5, 0.6, false);

        // Tall wingback backrest
        const backPts = [[ax - 92, 540], [ax - 104, 434], [ax - 76, 404], [ax + 76, 404], [ax + 104, 434], [ax + 92, 540]];
        watercolorPoly(ctx, backPts, pal.acc, rng, 0.78, 2.4, 3);
        pencilHatch(ctx, ax - 94, 412, 188, 128, -28, 10, '#782E1C', 0.16, rng, c => wobblyPolyPath(c, backPts, rng, 1.0, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.4; wobblyPolyPath(ctx, backPts, rng, 1.3, true); ctx.stroke();
        // Tufted upholstery buttons on chair back
        for (const [bx, by] of [[ax - 36, 456], [ax + 36, 456], [ax, 488]]) {
          wobblyEllipse(ctx, bx, by, 4.5, 4.5, rng, { fill: '#7A301E', stroke: ink, lw: 1.4, doublePass: false });
        }
        // Rolled left & right armrests + plump seat cushion
        wobblyRect(ctx, ax - 118, 514, 42, 96, rng, 1.6, { fill: U.rgba('#B34E34', 0.85), stroke: ink, lw: 2.3 });
        wobblyRect(ctx, ax + 76, 514, 42, 96, rng, 1.6, { fill: U.rgba('#B34E34', 0.85), stroke: ink, lw: 2.3 });
        wobblyRect(ctx, ax - 78, 554, 156, 56, rng, 1.6, { fill: U.rgba('#CF6C50', 0.88), stroke: ink, lw: 2.3 });
        // Cozy folded mustard knit throw blanket draped over left armrest with fringe!
        const thrPts = [[ax - 122, 512], [ax - 68, 512], [ax - 62, 594], [ax - 126, 594]];
        watercolorPoly(ctx, thrPts, '#DFAC48', rng, 0.88, 1.6, 2);
        pencilHatch(ctx, ax - 122, 512, 56, 82, 45, 9, '#9C6B18', 0.26, rng);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, thrPts, rng, 1.1, true); ctx.stroke();
        for (let fr = ax - 120; fr <= ax - 68; fr += 8) inkLine(ctx, fr, 594, fr + (rng() - 0.5) * 3, 614, rng, '#B88424', 1.6, 0.5, false);
        // Patterned throw pillow tucked on right seat
        ctx.save(); ctx.translate(ax + 38, 526); ctx.rotate(0.18);
        wobblyRect(ctx, -28, -28, 56, 56, rng, 1.3, { fill: '#E8E0CC', stroke: ink, lw: 1.9 });
        inkLine(ctx, -20, -10, 20, -10, rng, pal.acc2, 2.2, 0.6, false);
        inkLine(ctx, -20, 8, 20, 8, rng, pal.acc2, 2.2, 0.6, false);
        ctx.restore();

        // Round Wooden Side Table on right (x: 422..532, y: 540..666) with open book & steaming teacup!
        const tx = 474;
        inkLine(ctx, tx - 38, 554, tx - 46, 662, rng, '#5E3D24', 5.2, 0.6, false);
        inkLine(ctx, tx + 38, 554, tx + 46, 662, rng, '#5E3D24', 5.2, 0.6, false);
        inkLine(ctx, tx, 554, tx, 650, rng, '#4A2F1B', 4.5, 0.6, false);
        wobblyEllipse(ctx, tx, 550, 56, 14, rng, { fill: '#9A6D44', stroke: ink, lw: 2.2 });
        // Steaming ceramic mug & stacked paperback on side table
        wobblyRect(ctx, tx - 32, 534, 48, 12, rng, 0.6, { fill: pal.acc2, stroke: ink, lw: 1.6, doublePass: false });
        wobblyRect(ctx, tx + 8, 514, 24, 28, rng, 0.7, { fill: '#FAF4E8', stroke: ink, lw: 1.8, doublePass: false });
        ctx.strokeStyle = U.rgba(ink, 0.36); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(tx + 20, 506); ctx.bezierCurveTo(tx + 10, 484, tx + 32, 466, tx + 18, 444); ctx.stroke();

        // Framed miniature botanical print hanging on wall upper-right (y: 312..424)
        wobblyRect(ctx, 412, 314, 96, 118, rng, 1.3, { fill: '#FAF5E8', stroke: ink, lw: 2.0 });
        wobblyRect(ctx, 424, 326, 72, 94, rng, 0.8, { fill: U.rgba(pal.acc2, 0.16), stroke: U.rgba(ink, 0.35), lw: 1.0, doublePass: false });
        drawLeaf(ctx, 456, 396, 46, 14, -1.65, pal.acc2, ink, rng, 0.65);

        drawJournalRuleDivider(ctx, 260, rng, pal);
      },
    },

    // ─── 29. Paper Lantern Street Alley perspective sketch (glowing lanterns overhead!)
    {
      id: 'sketch_29', name: '灯笼夜巷', layout: 'top', shape: 'lantern_alley',
      pal: { bg: '#181E2E', bg2: '#101522', ink: '#F5EFE2', muted: '#B0B8C8', acc: '#E56343', acc2: '#F0B856', wash: '#3A4A6B', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Perspective old-town lantern alley occupying LOWER canvas (y: 278..734) under dark night sky safe zone (y: 38..250)!
        ctx.save();
        ctx.translate(0, 258);

        // Soft mist-lit moonless night sky corridor between eaves
        const alleySky = [[242, 24], [358, 24], [358, 412], [242, 412]];
        watercolorPoly(ctx, alleySky, '#6D88A8', rng, 0.62, 1.4, 2);

        // Left & right timber townhouse walls receding in 1-point perspective!
        const wallL = [[28, 34], [242, 232], [242, 412], [28, 460]];
        const wallR = [[572, 34], [358, 232], [358, 412], [572, 460]];
        watercolorPoly(ctx, wallL, '#2D3852', rng, 0.94, 1.6, 2);
        watercolorPoly(ctx, wallR, '#2A354E', rng, 0.94, 1.6, 2);
        // Alley rain-slicked cobblestone floor glowing with warm reflected lantern light!
        const floorPts = [[242, 412], [358, 412], [556, 462], [44, 462]];
        watercolorPoly(ctx, floorPts, '#E6C682', rng, 0.72, 1.6, 2);

        // Perspective wooden roof eaves jutting out on both sides!
        const eaveL = [[28, 134], [198, 224], [186, 242], [28, 172]];
        const eaveR = [[572, 134], [402, 224], [414, 242], [572, 172]];
        watercolorPoly(ctx, eaveL, '#141926', rng, 0.96, 1.2, 2);
        watercolorPoly(ctx, eaveR, '#141926', rng, 0.96, 1.2, 2);
        ctx.strokeStyle = U.rgba(ink, 0.72); ctx.lineWidth = 2.0;
        wobblyPolyPath(ctx, wallL, rng, 1.1, false); ctx.stroke();
        wobblyPolyPath(ctx, wallR, rng, 1.1, false); ctx.stroke();
        wobblyPolyPath(ctx, eaveL, rng, 1.0, true); ctx.stroke();
        wobblyPolyPath(ctx, eaveR, rng, 1.0, true); ctx.stroke();

        // Warm brightly lit cream-gold paper shoji storefronts along BOTH left & right flanks!
        const leftWins = [
          [[46, 210], [142, 254], [142, 392], [46, 424]],
          [[158, 266], [218, 290], [218, 386], [158, 400]],
        ];
        const rightWins = [
          [[554, 210], [458, 254], [458, 392], [554, 424]],
          [[442, 266], [382, 290], [382, 386], [442, 400]],
        ];
        [...leftWins, ...rightWins].forEach(w => {
          watercolorPoly(ctx, w, '#FCE4A2', rng, 0.94, 1.4, 2);
          ctx.strokeStyle = '#181E2E'; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, w, rng, 0.8, true); ctx.stroke();
          inkLine(ctx, (w[0][0] + w[3][0]) * 0.5, (w[0][1] + w[3][1]) * 0.5,
            (w[1][0] + w[2][0]) * 0.5, (w[1][1] + w[2][1]) * 0.5, rng, '#181E2E', 2.0, 0.4, false);
          inkLine(ctx, (w[0][0] + w[1][0]) * 0.5, (w[0][1] + w[1][1]) * 0.5,
            (w[3][0] + w[2][0]) * 0.5, (w[3][1] + w[2][1]) * 0.5, rng, '#181E2E', 1.8, 0.4, false);
        });

        // Overhead crisscross suspension wires strung across the alley!
        const strings = [
          [42, 86, 558, 108, 148],
          [116, 168, 484, 178, 224],
          [184, 232, 416, 236, 268],
        ];
        strings.forEach(([x1, y1, x2, y2, sag]) => {
          ctx.save(); ctx.strokeStyle = U.rgba(ink, 0.55); ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(300, sag, x2, y2); ctx.stroke();
          ctx.restore();
        });

        // Glowing Hand-Drawn Red & Gold Paper Lanterns (Chochin) hanging in diminishing perspective!
        function drawPaperLantern(cx, cy, rx, ry, col) {
          const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, ry * 2.2);
          g.addColorStop(0, U.rgba(col, 0.48));
          g.addColorStop(1, U.rgba(col, 0));
          ctx.fillStyle = g;
          ctx.fillRect(cx - ry * 2.3, cy - ry * 2.3, ry * 4.6, ry * 4.6);
          wobblyEllipse(ctx, cx, cy, rx, ry, rng, { fill: col, stroke: ink, lw: 2.0, amp: 1.0 });
          wobblyEllipse(ctx, cx, cy, rx * 0.55, ry * 0.62, rng, { fill: 'rgba(255,244,205,0.52)', amp: 0.6, doublePass: false });
          for (const f of [-0.45, 0, 0.45]) {
            const rw = rx * Math.sqrt(1 - f * f) * 0.94;
            inkLine(ctx, cx - rw, cy + ry * f, cx + rw, cy + ry * f, rng, U.rgba('#3B160C', 0.48), 1.2, 0.6, false);
          }
          wobblyRect(ctx, cx - rx * 0.42, cy - ry - 5, rx * 0.84, 7, rng, 0.4, { fill: '#12151E', stroke: ink, lw: 1.2, doublePass: false });
          wobblyRect(ctx, cx - rx * 0.42, cy + ry - 2, rx * 0.84, 7, rng, 0.4, { fill: '#12151E', stroke: ink, lw: 1.2, doublePass: false });
          inkLine(ctx, cx, cy + ry + 5, cx, cy + ry + 18, rng, pal.acc2, 2.2, 0.5, false);
        }

        drawPaperLantern(266, 272, 11, 15, pal.acc2);
        drawPaperLantern(334, 274, 11, 15, pal.acc);
        drawPaperLantern(214, 220, 17, 23, pal.acc);
        drawPaperLantern(302, 234, 18, 25, pal.acc2);
        drawPaperLantern(390, 222, 17, 23, pal.acc);
        drawPaperLantern(142, 146, 26, 36, pal.acc);
        drawPaperLantern(294, 162, 28, 38, pal.acc2);
        drawPaperLantern(452, 148, 26, 36, pal.acc);

        // Wet cobblestone shimmer reflections down alley center
        for (let r = 0; r < 6; r++) {
          const ry = 418 + r * 8;
          inkLine(ctx, 254 - r * 16, ry, 346 + r * 16, ry, rng, U.rgba(pal.acc2, 0.42 - r * 0.03), 1.8, 1.0, false);
        }
        ctx.restore();
        drawJournalRuleDivider(ctx, 260, rng, pal);
      },
    },

    // ─── 30. Hand-Drawn Vinyl Record Player / Gramophone Horn on craft paper
    {
      id: 'sketch_30', name: '留声机唱片', layout: 'bottom_right', shape: 'gramophone_horn',
      pal: { bg: '#E7D7BE', bg2: '#DBC6A6', ink: '#261B13', muted: '#695340', acc: '#B8762E', acc2: '#3B646B', wash: '#CFA05C', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'kraft');
        const ink = pal.ink;

        // Warm watercolor glow behind brass gramophone horn
        watercolorPatch(ctx, 294, 198, 168, 128, pal.wash, rng, 0.24, -0.15);

        // Decorative musical notes & rhythmic wavy sound-wave lines drifting down left margin (x: 28..116, y: 450..680)!
        ctx.save();
        for (let s = 0; s < 4; s++) {
          ctx.strokeStyle = U.rgba(pal.acc2, 0.42 - s * 0.06); ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.arc(412, 140, 82 + s * 22, -0.65, 0.45); ctx.stroke();
        }
        // Charming vintage LP Vinyl Record peeking halfway out of its square cardboard sleeve on bottom-left (x: 24..116, y: 492..704)!
        // Glossy black LP disc peeking upward out of jacket
        wobblyEllipse(ctx, 74, 548, 38, 38, rng, { fill: '#1E2024', stroke: ink, lw: 2.0, doublePass: false });
        wobblyEllipse(ctx, 74, 548, 28, 28, rng, { stroke: 'rgba(255,255,255,0.28)', lw: 1.0, doublePass: false });
        wobblyEllipse(ctx, 74, 548, 14, 14, rng, { fill: '#C2503B', stroke: ink, lw: 1.2, doublePass: false });
        wobblyEllipse(ctx, 74, 548, 3, 3, rng, { fill: pal.bg, doublePass: false });
        // Vintage teal-and-cream 12" LP album sleeve jacket below disc
        wobblyRect(ctx, 32, 576, 84, 122, rng, 1.2, { fill: U.rgba(pal.acc2, 0.68), stroke: ink, lw: 2.0 });
        wobblyRect(ctx, 42, 588, 64, 58, rng, 0.8, { fill: '#FAF2E2', stroke: ink, lw: 1.3, doublePass: false });
        drawTinyScript(ctx, 48, 608, 52, 2, ink, rng, 0.52);
        inkLine(ctx, 44, 666, 102, 666, rng, '#FAF2E2', 2.4, 0.5, false);
        inkLine(ctx, 44, 678, 86, 678, rng, '#FAF2E2', 1.6, 0.5, false);
        // Little musical eighth note doodles floating near horn mouth
        for (const [nx, ny] of [[476, 98], [520, 144], [488, 192]]) {
          wobblyEllipse(ctx, nx, ny, 7, 5, rng, { fill: ink, rot: -0.3, doublePass: false });
          inkLine(ctx, nx + 6, ny, nx + 6, ny - 26, rng, ink, 2.0, 0.4, false);
          inkLine(ctx, nx + 6, ny - 26, nx + 18, ny - 20, rng, ink, 2.4, 0.5, false);
        }
        ctx.restore();

        // Carved Wooden Gramophone Cabinet Base (x: 136..412, y: 346..452 — cleanly above bottom_right!)
        const bx = 148, by = 356, bw = 256, bh = 88;
        watercolorWashRect(ctx, bx, by, bw, bh, '#8C5B34', rng, 0.65);
        pencilHatch(ctx, bx, by, bw, bh, 0, 10, '#4E2E14', 0.20, rng);
        wobblyRect(ctx, bx, by, bw, bh, rng, 1.5, { stroke: ink, lw: 2.4 });
        // Molded wooden top & bottom plinth lips
        wobblyRect(ctx, bx - 12, by - 10, bw + 24, 14, rng, 1.1, { fill: '#A87446', stroke: ink, lw: 2.0 });
        wobblyRect(ctx, bx - 14, by + bh - 6, bw + 28, 16, rng, 1.1, { fill: '#754928', stroke: ink, lw: 2.0 });
        // Recessed cabinet medallion panel + brass winding crank on right side!
        wobblyRect(ctx, bx + 26, by + 20, bw - 52, bh - 40, rng, 1.0, { stroke: U.rgba('#FAF2E2', 0.52), lw: 1.4, doublePass: false });
        inkLine(ctx, bx + bw, by + 44, bx + bw + 34, by + 44, rng, ink, 3.4, 0.5, false);
        inkLine(ctx, bx + bw + 34, by + 44, bx + bw + 34, by + 76, rng, ink, 3.4, 0.5, false);
        wobblyRect(ctx, bx + bw + 29, by + 70, 12, 22, rng, 0.5, { fill: '#5A361C', stroke: ink, lw: 1.6, doublePass: false });

        // Vinyl 78rpm Record spinning on turntable platter!
        wobblyEllipse(ctx, 276, 342, 114, 22, rng, { fill: '#1E2024', stroke: ink, lw: 2.2 });
        wobblyEllipse(ctx, 276, 342, 86, 16, rng, { stroke: 'rgba(255,255,255,0.22)', lw: 1.1, doublePass: false });
        wobblyEllipse(ctx, 276, 342, 62, 11, rng, { stroke: 'rgba(255,255,255,0.20)', lw: 1.0, doublePass: false });
        wobblyEllipse(ctx, 276, 342, 34, 7, rng, { fill: '#C2503B', stroke: ink, lw: 1.4, doublePass: false });
        // Center brass spindle & tonearm needle touching vinyl groove!
        inkLine(ctx, 276, 342, 276, 326, rng, pal.acc, 3.2, 0.3, false);

        // Curved Brass Swan-Neck Bracket & Flared Morning-Glory Gramophone Horn!
        ctx.save();
        ctx.strokeStyle = '#B87E32'; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(164, 346); ctx.bezierCurveTo(132, 304, 148, 246, 206, 232); ctx.stroke();
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; ctx.stroke();
        // Tonearm reaching from horn elbow down to vinyl record
        ctx.strokeStyle = '#C99642'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(176, 280); ctx.lineTo(256, 336); ctx.stroke();
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();

        // Sculpted Fluted Brass Gramophone Horn expanding toward top-right!
        const hornPts = [
          [194, 242], [202, 218], [304, 128], [398, 66],
          [448, 126], [428, 222], [352, 242], [206, 246],
        ];
        watercolorPoly(ctx, hornPts, '#D89E3E', rng, 0.84, 2.2, 3);
        pencilHatch(ctx, 200, 74, 240, 174, -22, 9, '#7A4C14', 0.22, rng, c => wobblyPolyPath(c, hornPts, rng, 1.0, true));
        ctx.strokeStyle = ink; ctx.lineWidth = 2.5; wobblyPolyPath(ctx, hornPts, rng, 1.3, true); ctx.stroke();
        // Flared scalloped horn bell opening (angled ellipse!)
        wobblyEllipse(ctx, 412, 146, 46, 86, rng, { fill: '#8B591C', stroke: ink, lw: 2.6, rot: -0.24 });
        wobblyEllipse(ctx, 412, 146, 34, 68, rng, { fill: '#5C3810', stroke: '#E5B454', lw: 1.5, rot: -0.24, doublePass: false });
        // Fluted rib lines sweeping down inside brass horn
        for (const dy of [-52, -24, 6, 36, 62]) {
          inkLine(ctx, 204, 232, 396, 146 + dy, rng, U.rgba(ink, 0.45), 1.4, 1.0, false);
        }
      },
    },

    // ─── 31. Botanical Acorn, Pine Cone & Autumn Maple Leaf study on dot-grid page
    {
      id: 'sketch_31', name: '秋果橡子集', layout: 'center', shape: 'autumn_botanicals',
      pal: { bg: '#F7F3E9', bg2: '#EFE8D8', ink: '#2B1F16', muted: '#6D5B4B', acc: '#C25832', acc2: '#6B7D44', wash: '#DF9B42', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'dotgrid');
        const ink = pal.ink;

        // Clean dot-grid center safe zone (y: 270..486) framed by rich autumn botanical studies in TOP (y: 28..246) & BOTTOM (y: 508..732)!
        // Delicate hand-inked botanical frame line around center title zone
        wobblyRect(ctx, 64, 258, 472, 236, rng, 1.3, { stroke: U.rgba(ink, 0.24), lw: 1.3, overshoot: 6, doublePass: false });

        // Helper: 5-lobed Japanese / Sugar Autumn Maple Leaf
        function drawMapleLeaf(cx, cy, sc, ang, col1, col2) {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.scale(sc, sc);
          inkLine(ctx, 0, 56, 0, 0, rng, ink, 2.2, 0.8, false);
          const pts = [
            [0, 0], [-28, 12], [-58, 4], [-42, -16], [-72, -32], [-40, -40],
            [-48, -68], [-20, -54], [0, -96], [20, -54], [48, -68], [40, -40],
            [72, -32], [42, -16], [58, 4], [28, 12],
          ];
          watercolorPoly(ctx, pts, col1, rng, 0.72, 2.2, 3);
          watercolorPatch(ctx, 0, -42, 34, 28, col2, rng, 0.34);
          ctx.strokeStyle = ink; ctx.lineWidth = 1.9; wobblyPolyPath(ctx, pts, rng, 1.1, true); ctx.stroke();
          // Radiating palmate veins
          for (const [vx, vy] of [[0, -84], [-58, -28], [58, -28], [-38, -56], [38, -56]]) {
            inkLine(ctx, 0, -4, vx, vy, rng, U.rgba(ink, 0.45), 1.1, 0.5, false);
          }
          ctx.restore();
        }

        // Helper: Cross-hatched Oak Acorn
        function drawAcorn(cx, cy, sc, ang) {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.scale(sc, sc);
          // Smooth chestnut nut body
          const nut = [[-26, 0], [26, 0], [24, 34], [0, 58], [-24, 34]];
          watercolorPoly(ctx, nut, '#B56B34', rng, 0.78, 1.6, 2);
          ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, nut, rng, 1.0, true); ctx.stroke();
          // Textured scaly cupule cap!
          const cap = [[-32, 4], [-28, -22], [0, -30], [28, -22], [32, 4]];
          watercolorPoly(ctx, cap, '#6E4A2E', rng, 0.82, 1.4, 2);
          pencilHatch(ctx, -32, -30, 64, 36, 45, 7, ink, 0.38, rng, c => wobblyPolyPath(c, cap, rng, 0.9, true));
          pencilHatch(ctx, -32, -30, 64, 36, -45, 7, ink, 0.38, rng, c => wobblyPolyPath(c, cap, rng, 0.9, true));
          ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, cap, rng, 1.0, true); ctx.stroke();
          // Woody stem
          inkLine(ctx, 0, -28, 6, -48, rng, ink, 3.0, 0.6, false);
          ctx.restore();
        }

        // Helper: Detailed Layered Pine Cone
        function drawPineCone(cx, cy, sc, ang) {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.scale(sc, sc);
          const rows = [
            { y: -44, w: 22, n: 2 }, { y: -26, w: 38, n: 3 }, { y: -6, w: 48, n: 4 },
            { y: 14, w: 46, n: 4 }, { y: 34, w: 36, n: 3 }, { y: 50, w: 22, n: 2 },
          ];
          rows.forEach(r => {
            for (let i = 0; i < r.n; i++) {
              const sx = r.n === 1 ? 0 : -r.w * 0.5 + (r.w * i) / (r.n - 1);
              const pts = [[sx, r.y - 12], [sx + 13, r.y + 2], [sx, r.y + 14], [sx - 13, r.y + 2]];
              watercolorPoly(ctx, pts, i % 2 === 0 ? '#8B5A34' : '#734726', rng, 0.85, 0.9, 2);
              ctx.strokeStyle = ink; ctx.lineWidth = 1.5; wobblyPolyPath(ctx, pts, rng, 0.7, true); ctx.stroke();
            }
          });
          ctx.restore();
        }

        // TOP Botanical Arrangement (y: 36..244)
        drawMapleLeaf(162, 184, 1.08, -0.32, '#C84E2D', '#E59B38');
        drawPineCone(344, 140, 1.12, 0.24);
        drawAcorn(476, 134, 1.02, 0.36);
        drawAcorn(436, 186, 0.78, -0.42);
        // Tiny oak twig + pine needles accent
        for (let n = 0; n < 7; n++) inkLine(ctx, 270, 96, 224 + n * 16, 48 + (n % 2) * 14, rng, pal.acc2, 1.6, 0.8, false);

        // BOTTOM Botanical Arrangement (y: 516..726)
        drawAcorn(122, 608, 1.06, -0.28);
        drawAcorn(176, 650, 0.82, 0.44);
        drawMapleLeaf(322, 668, 1.12, 0.16, '#DC8A2E', '#B8462A');
        drawPineCone(476, 616, 1.05, -0.22);
        // Olive/sage autumn leaves & small specimen annotations
        drawLeaf(ctx, 212, 578, 44, 15, 0.35, pal.acc2, ink, rng, 0.68);
        drawLeaf(ctx, 404, 566, 42, 14, 2.65, '#8A984C', ink, rng, 0.68);
        drawTinyScript(ctx, 64, 526, 98, 2, ink, rng, 0.42);
        drawTinyScript(ctx, 434, 704, 98, 2, ink, rng, 0.42);
        drawSplatter(ctx, 300, 140, 210, 70, 12, pal.wash, rng, 0.30);
        drawSplatter(ctx, 300, 620, 210, 70, 12, pal.acc, rng, 0.26);
      },
    },

    // ─── 32. Stepped Mountain Cabin / Alpine Chalet with smoke curling from chimney
    {
      id: 'sketch_32', name: '雪岭木屋烟', layout: 'bottom', shape: 'alpine_cabin',
      pal: { bg: '#1A2628', bg2: '#121B1D', ink: '#F4EFE4', muted: '#AEC0C2', acc: '#E8AC54', acc2: '#6A989E', wash: '#31494E', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Alpine chalet scene shifted cleanly into UPPER half (y: 26..456) above dark pine-night title zone!
        ctx.save();
        ctx.translate(0, -254);

        // Layered snowy alpine mountain peaks behind chalet
        const mtn1 = [[24, 560], [134, 344], [254, 466], [398, 308], [520, 446], [576, 396], [576, 560]];
        watercolorPoly(ctx, mtn1, '#4C6872', rng, 0.92, 2.4, 2);
        ctx.strokeStyle = U.rgba(ink, 0.72); ctx.lineWidth = 2.0; wobblyPolyPath(ctx, mtn1, rng, 1.4, false); ctx.stroke();
        const snow1 = [[134, 344], [100, 412], [132, 396], [192, 492], [244, 466]];
        const snow2 = [[398, 308], [354, 384], [386, 366], [468, 512], [520, 446]];
        watercolorPoly(ctx, snow1, '#EBF2F4', rng, 0.92, 1.4, 2);
        watercolorPoly(ctx, snow2, '#EBF2F4', rng, 0.94, 1.4, 2);

        // Luminous snow-blanketed alpine meadow slope supporting chalet (ends at local y=710 -> canvas y=456!)
        const slope = [[24, 710], [24, 564], [186, 540], [384, 558], [576, 536], [576, 710]];
        watercolorPoly(ctx, slope, '#E8EFF0', rng, 0.94, 2.8, 2);
        watercolorPatch(ctx, 160, 668, 130, 22, '#AFC4CE', rng, 0.34);
        watercolorPatch(ctx, 446, 680, 120, 20, '#AFC4CE', rng, 0.34);
        inkLine(ctx, 24, 564, 576, 540, rng, '#263B40', 2.0, 2.2, false);

        for (const [px, py, h] of [[84, 594, 128], [136, 578, 96], [486, 586, 136], [534, 608, 102]]) {
          drawPineTree(ctx, px, py, h, h * 0.52, '#21423B', '#122422', rng, 4);
        }

        const cx = 304, by = 632;
        wobblyRect(ctx, cx + 52, 434, 26, 76, rng, 1.0, { fill: '#7B888E', stroke: ink, lw: 2.0 });
        ctx.save(); ctx.strokeStyle = U.rgba(ink, 0.68); ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(cx + 65, 430);
        ctx.bezierCurveTo(cx + 46, 388, cx + 96, 358, cx + 68, 320);
        ctx.bezierCurveTo(cx + 52, 298, cx + 82, 286, cx + 96, 276); ctx.stroke();
        ctx.lineWidth = 1.6; ctx.globalAlpha = 0.45;
        ctx.beginPath(); ctx.moveTo(cx + 70, 426);
        ctx.bezierCurveTo(cx + 90, 392, cx + 54, 354, cx + 88, 304); ctx.stroke();
        ctx.restore();

        wobblyRect(ctx, cx - 102, 524, 204, 108, rng, 1.4, { fill: '#7A5438', stroke: '#1B2224', lw: 2.4 });
        for (let ly = 542; ly < 626; ly += 16) inkLine(ctx, cx - 100, ly, cx + 100, ly, rng, U.rgba('#2E1C10', 0.55), 1.4, 0.8, false);
        const gabPts = [[cx - 102, 524], [cx, 444], [cx + 102, 524]];
        watercolorPoly(ctx, gabPts, '#966A48', rng, 0.92, 1.4, 2);
        ctx.strokeStyle = '#1B2224'; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, gabPts, rng, 1.1, true); ctx.stroke();
        const roofPts = [[cx - 128, 536], [cx, 424], [cx + 128, 536], [cx + 114, 548], [cx, 446], [cx - 114, 548]];
        watercolorPoly(ctx, roofPts, '#F5F9FA', rng, 0.98, 1.8, 2);
        ctx.strokeStyle = '#1B2224'; ctx.lineWidth = 2.4; wobblyPolyPath(ctx, roofPts, rng, 1.2, true); ctx.stroke();

        wobblyRect(ctx, cx - 22, 566, 44, 66, rng, 0.9, { fill: '#4A301E', stroke: '#1B2224', lw: 2.0 });
        for (const [wx, wy, ww, wh] of [[cx - 82, 554, 38, 36], [cx + 44, 554, 38, 36], [cx - 18, 476, 36, 30]]) {
          watercolorWashRect(ctx, wx - 6, wy - 6, ww + 12, wh + 12, pal.acc, rng, 0.34);
          wobblyRect(ctx, wx, wy, ww, wh, rng, 0.8, { fill: '#FAD06C', stroke: '#1B2224', lw: 1.8 });
          inkLine(ctx, wx + ww * 0.5, wy, wx + ww * 0.5, wy + wh, rng, '#2A1D12', 1.6, 0.3, false);
          inkLine(ctx, wx, wy + wh * 0.5, wx + ww, wy + wh * 0.5, rng, '#2A1D12', 1.6, 0.3, false);
        }

        const fenceCol = '#3A2C22';
        inkLine(ctx, 48, 668, 232, 662, rng, fenceCol, 3.0, 1.2);
        inkLine(ctx, 48, 688, 232, 682, rng, fenceCol, 3.0, 1.2);
        for (const fx of [68, 122, 176, 224]) inkLine(ctx, fx, 650, fx, 704, rng, fenceCol, 3.8, 0.6, false);
        inkLine(ctx, 372, 662, 552, 670, rng, fenceCol, 3.0, 1.2);
        inkLine(ctx, 372, 682, 552, 690, rng, fenceCol, 3.0, 1.2);
        for (const fx of [380, 434, 488, 538]) inkLine(ctx, fx, 650, fx, 704, rng, fenceCol, 3.8, 0.6, false);

        drawSplatter(ctx, 300, 440, 260, 140, 28, '#FFFFFF', rng, 0.55);
        ctx.restore();
        drawJournalRuleDivider(ctx, 472, rng, pal);
      },
    },

    // ─── 33. Antique Glass Apothecary Jars lined up on a sketched wooden shelf
    {
      id: 'sketch_33', name: '药剂玻璃瓶', layout: 'bottom', shape: 'apothecary_jars',
      pal: { bg: '#EFF2EB', bg2: '#E3E8DD', ink: '#1E2822', muted: '#54645A', acc: '#BA6E32', acc2: '#3B6F7A', wash: '#92B29C', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'vintage_ledger');
        const ink = pal.ink;

        // Soft sage-mist botanical wash behind jars
        watercolorPatch(ctx, 300, 240, 228, 142, pal.wash, rng, 0.16);

        // Two hand-drawn wooden apothecary shelves (y=228 & y=428)
        function drawShelfPlank(y) {
          wobblyRect(ctx, 46, y, 508, 18, rng, 1.3, { fill: U.rgba('#9C754E', 0.52), stroke: ink, lw: 2.2 });
          inkLine(ctx, 64, y + 9, 536, y + 9, rng, U.rgba(ink, 0.25), 1.0, 0.8, false);
        }
        drawShelfPlank(226);
        drawShelfPlank(426);

        // Helper for assorted hand-blown apothecary bottles & corked jars!
        function drawApothecaryBottle(cx, shelfY, w, h, neckW, col, fillRatio, cork, labelLines, herbInside) {
          const topY = shelfY - h;
          const bodyTop = topY + 26;
          // Glass body contour
          const bodyPts = [
            [cx - neckW * 0.5, topY], [cx + neckW * 0.5, topY],
            [cx + neckW * 0.5, bodyTop - 10], [cx + w * 0.5, bodyTop + 10],
            [cx + w * 0.5, shelfY], [cx - w * 0.5, shelfY],
            [cx - w * 0.5, bodyTop + 10], [cx - neckW * 0.5, bodyTop - 10],
          ];
          // Tinted glass wash
          watercolorPoly(ctx, bodyPts, col, rng, 0.24, 1.6, 2);
          // Colored elixir liquid or dried botanicals filling lower part
          if (fillRatio > 0) {
            const liqY = shelfY - (h - 32) * fillRatio;
            const liqPts = [[cx - w * 0.46, liqY], [cx + w * 0.46, liqY], [cx + w * 0.46, shelfY - 2], [cx - w * 0.46, shelfY - 2]];
            watercolorPoly(ctx, liqPts, col, rng, 0.58, 1.4, 2);
            inkLine(ctx, cx - w * 0.46, liqY, cx + w * 0.46, liqY, rng, U.rgba(ink, 0.45), 1.3, 0.8, false);
          }
          if (herbInside) {
            inkLine(ctx, cx, shelfY - 6, cx - 6, bodyTop + 18, rng, '#3E6848', 1.8, 1.2, false);
            drawLeaf(ctx, cx - 3, shelfY - 38, 22, 8, -0.5, '#54825E', ink, rng, 0.65);
            drawLeaf(ctx, cx - 5, shelfY - 58, 20, 7, -2.5, '#54825E', ink, rng, 0.65);
          }
          // Crisp glass ink outline + vertical white glass reflection gleam
          ctx.strokeStyle = ink; ctx.lineWidth = 2.1; wobblyPolyPath(ctx, bodyPts, rng, 1.0, true); ctx.stroke();
          inkLine(ctx, cx - w * 0.34, bodyTop + 18, cx - w * 0.34, shelfY - 12, rng, 'rgba(255,255,255,0.72)', 3.0, 0.5, false);
          // Lip ring & cork/glass stopper!
          wobblyRect(ctx, cx - neckW * 0.64, topY - 4, neckW * 1.28, 7, rng, 0.5, { fill: U.rgba(col, 0.45), stroke: ink, lw: 1.6, doublePass: false });
          if (cork === 'cork') {
            const cPts = [[cx - neckW * 0.42, topY - 22], [cx + neckW * 0.42, topY - 22], [cx + neckW * 0.34, topY - 4], [cx - neckW * 0.34, topY - 4]];
            watercolorPoly(ctx, cPts, '#B88C58', rng, 0.85, 0.7, 2);
            ctx.strokeStyle = ink; ctx.lineWidth = 1.6; wobblyPolyPath(ctx, cPts, rng, 0.6, true); ctx.stroke();
          } else {
            wobblyEllipse(ctx, cx, topY - 16, neckW * 0.48, 11, rng, { fill: U.rgba(col, 0.42), stroke: ink, lw: 1.7, doublePass: false });
          }
          // Cream parchment apothecary paper label stuck to front!
          if (labelLines > 0) {
            const lw = w * 0.72, lh = 16 + labelLines * 12;
            const ly = shelfY - h * 0.46;
            wobblyRect(ctx, cx - lw * 0.5, ly, lw, lh, rng, 0.7, { fill: '#FAF5E8', stroke: ink, lw: 1.3, doublePass: false });
            drawTinyScript(ctx, cx - lw * 0.36, ly + 11, lw * 0.72, labelLines, ink, rng, 0.52);
          }
        }

        // Upper shelf collection (5 varied silhouettes!)
        drawApothecaryBottle(112, 226, 62, 134, 24, '#C27432', 0.72, 'cork', 2, false);
        drawApothecaryBottle(198, 226, 78, 108, 36, '#5A8F7E', 0.45, 'glass', 2, true);
        drawApothecaryBottle(296, 226, 56, 152, 20, '#3B638C', 0.80, 'glass', 2, false);
        drawApothecaryBottle(388, 226, 86, 116, 44, '#8A9E62', 0.35, 'cork', 2, true);
        drawApothecaryBottle(486, 226, 60, 140, 22, '#A84B48', 0.66, 'cork', 2, false);

        // Lower shelf collection (4 hero wide jars + mortar & pestle!)
        drawApothecaryBottle(116, 426, 84, 142, 42, '#4A7C7E', 0.52, 'cork', 3, true);
        drawApothecaryBottle(224, 426, 94, 158, 38, '#C87B32', 0.74, 'glass', 3, false);
        drawApothecaryBottle(334, 426, 66, 132, 24, '#6B5884', 0.82, 'cork', 2, false);
        // Stone Mortar & Pestle sitting on right end of lower shelf!
        const mx = 462, my = 426;
        inkLine(ctx, mx + 12, my - 46, mx + 44, my - 98, rng, '#B8AE9A', 12, 0.8, false);
        inkLine(ctx, mx + 12, my - 46, mx + 44, my - 98, rng, ink, 2.0, 0.8, false);
        const mortPts = [[mx - 54, my - 56], [mx + 54, my - 56], [mx + 42, my - 10], [mx + 26, my], [mx - 26, my], [mx - 42, my - 10]];
        watercolorPoly(ctx, mortPts, '#B8AE9A', rng, 0.78, 1.6, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, mortPts, rng, 1.1, true); ctx.stroke();
        wobblyEllipse(ctx, mx, my - 56, 54, 12, rng, { fill: '#D5CBB8', stroke: ink, lw: 2.0 });

        drawJournalRuleDivider(ctx, 470, rng, pal);
      },
    },

    // ─── 34. Hand-Drawn Origami Star & Ribbon Bookmark hanging from top edge
    {
      id: 'sketch_34', name: '折纸星书签', layout: 'bottom', shape: 'origami_ribbon_bookmark',
      pal: { bg: '#1B2234', bg2: '#131928', ink: '#F5EFE2', muted: '#B2BAD0', acc: '#E5B454', acc2: '#D47B86', wash: '#3A4A6E', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'linen_journal');
        const ink = pal.ink;

        // Top cream book-page edge bar from which silk ribbon bookmarks cascade down!
        wobblyRect(ctx, 26, 20, 548, 26, rng, 1.0, { fill: '#F0E6D2', stroke: '#1B2234', lw: 1.8 });

        // Wide Luminous Blush-Ivory Silk Bookmark Ribbon cascading down LEFT flank (x: 68..226, y: 44..432)!
        const ribPts = [[76, 44], [218, 44], [226, 250], [214, 434], [146, 384], [76, 434], [88, 240]];
        watercolorPoly(ctx, ribPts, '#F5E4DE', rng, 0.96, 1.8, 3);
        ctx.strokeStyle = '#2B2434'; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, ribPts, rng, 1.2, true); ctx.stroke();
        // Delicate rose-gold stitched edges running down both sides of ribbon
        drawStitches(ctx, 94, 62, 92, 404, '#C86672', '#4A242B', rng, 20);
        drawStitches(ctx, 202, 62, 202, 404, '#C86672', '#4A242B', rng, 20);
        // Embroidered floral sprig stitched onto bright ribbon center
        inkLine(ctx, 148, 98, 148, 326, rng, '#B85A68', 2.0, 1.0, false);
        for (let i = 0; i < 6; i++) {
          drawLeaf(ctx, 148, 126 + i * 32, 32, 11, i % 2 === 0 ? -0.45 : -2.65, '#D47B86', '#2B2434', rng, 0.72);
        }

        // Wide Champagne-Cream Bookmark Ribbon cascading down RIGHT flank (x: 392..524, y: 44..394)!
        const rib2 = [[398, 44], [520, 44], [526, 396], [460, 352], [392, 396]];
        watercolorPoly(ctx, rib2, '#F4DFAA', rng, 0.95, 1.4, 2);
        ctx.strokeStyle = '#2B2434'; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, rib2, rng, 1.0, true); ctx.stroke();
        drawStitches(ctx, 412, 62, 408, 368, '#B88428', '#3B2810', rng, 20);
        drawStitches(ctx, 506, 62, 510, 368, '#B88428', '#3B2810', rng, 20);

        // Hanging golden threads & bright 3D Faceted Origami Lucky Stars in open midnight center + over ribbons!
        const hangings = [
          { x: 148, y1: 46, y2: 204, r: 34, col: '#F6CC64', rot: -0.18 },
          { x: 306, y1: 46, y2: 288, r: 54, col: '#FAF0D2', rot: 0.14 },
          { x: 460, y1: 46, y2: 214, r: 40, col: '#E88894', rot: -0.24 },
          { x: 312, y1: 356, y2: 416, r: 28, col: '#9AD0DE', rot: 0.28 },
        ];

        function drawOrigamiStar(cx, cy, R, col, rot) {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
          const pts = [];
          for (let i = 0; i < 10; i++) {
            const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
            const r = i % 2 === 0 ? R : R * 0.46;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
          }
          watercolorPoly(ctx, pts, col, rng, 0.90, 1.2, 2);
          // Alternating shaded origami facets from center vertex!
          for (let i = 0; i < 5; i++) {
            const pTip = pts[i * 2];
            const pVal = pts[(i * 2 + 1) % 10];
            ctx.fillStyle = 'rgba(20,22,36,0.20)';
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(pTip[0], pTip[1]); ctx.lineTo(pVal[0], pVal[1]); ctx.closePath(); ctx.fill();
          }
          ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, pts, rng, 0.9, true); ctx.stroke();
          // Crisp internal fold lines meeting at center peak
          for (let i = 0; i < 10; i++) inkLine(ctx, 0, 0, pts[i][0], pts[i][1], rng, U.rgba(ink, 0.65), 1.2, 0.3, false);
          ctx.restore();
        }

        hangings.forEach(h => {
          inkLine(ctx, h.x, h.y1, h.x, h.y2 - h.r, rng, U.rgba(ink, 0.72), 1.6, 0.9, false);
          // Tiny glass bead above star
          wobblyEllipse(ctx, h.x, h.y2 - h.r - 12, 5, 5, rng, { fill: pal.acc, stroke: ink, lw: 1.2, doublePass: false });
          drawOrigamiStar(h.x, h.y2, h.r, h.col, h.rot);
          // Silky tassel hanging beneath each star!
          const ty = h.y2 + h.r + 6;
          wobblyEllipse(ctx, h.x, ty, 6, 4, rng, { fill: pal.acc, stroke: ink, lw: 1.2, doublePass: false });
          for (let s = -4; s <= 4; s++) {
            inkLine(ctx, h.x + s * 1.1, ty + 4, h.x + s * 2.4, ty + 38, rng, U.rgba(h.col, 0.82), 1.4, 0.6, false);
          }
        });

        drawSplatter(ctx, 300, 230, 220, 140, 24, pal.acc, rng, 0.42);
        drawJournalRuleDivider(ctx, 472, rng, pal);
      },
    },

    // ─── 35. Vintage Compass & Folded Nautical Chart corner sketch
    {
      id: 'sketch_35', name: '航海罗盘图', layout: 'top_right', shape: 'nautical_compass',
      pal: { bg: '#162434', bg2: '#0F1A28', ink: '#F4EDE0', muted: '#A8B8CA', acc: '#E0AA4E', acc2: '#D4664B', wash: '#2C4662', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'linen_journal');
        const ink = pal.ink;

        // Crisp Rectangular Folded Antique Cream Nautical Chart pinned cleanly across LOWER half (y: 280..722 — no awkward L-notch, clears top_right!)
        const chartPts = [[30, 282], [570, 282], [570, 722], [30, 722]];
        ctx.save();
        ctx.beginPath();
        chartPts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
        ctx.closePath();
        ctx.fillStyle = '#EFE6D2'; ctx.fill();
        ctx.clip();

        for (let gx = 48; gx < W; gx += 46) {
          ctx.strokeStyle = 'rgba(26,44,66,0.12)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(gx, 280); ctx.lineTo(gx, H); ctx.stroke();
        }
        for (let gy = 292; gy < H; gy += 46) {
          ctx.strokeStyle = 'rgba(26,44,66,0.12)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        }
        ctx.fillStyle = 'rgba(26,44,66,0.06)'; ctx.fillRect(298, 282, 16, 444); ctx.fillRect(30, 500, 540, 14);

        const isl1 = [[24, 342], [118, 326], [166, 368], [134, 434], [66, 444], [24, 412]];
        const isl2 = [[428, 344], [526, 316], [576, 362], [576, 456], [492, 466], [442, 412]];
        const isl3 = [[416, 614], [516, 588], [568, 646], [524, 718], [418, 692]];
        [isl1, isl2, isl3].forEach(isl => {
          watercolorPoly(ctx, isl, '#9BB4A2', rng, 0.72, 2.2, 2);
          ctx.strokeStyle = '#1C2E42'; ctx.lineWidth = 1.8; wobblyPolyPath(ctx, isl, rng, 1.2, true); ctx.stroke();
          ctx.strokeStyle = 'rgba(28,46,66,0.34)'; ctx.lineWidth = 1.0; wobblyPolyPath(ctx, isl.map(([x, y]) => [x + 6, y + 6]), rng, 2.0, true); ctx.stroke();
        });

        const cx = 266, cy = 514;
        for (let r = 0; r < 16; r++) {
          const a = (r / 16) * Math.PI * 2;
          inkLine(ctx, cx, cy, cx + Math.cos(a) * 440, cy + Math.sin(a) * 440, rng, 'rgba(30,52,78,0.22)', 1.0, 0.6, false);
        }

        ctx.setLineDash([7, 7]); ctx.strokeStyle = pal.acc2; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(56, 356); ctx.bezierCurveTo(156, 310, 260, 344, 380, 384);
        ctx.bezierCurveTo(476, 424, 488, 536, 396, 636); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 2.4;
        wobblyPolyPath(ctx, chartPts, rng, 1.0, true); ctx.stroke();
        // Corner washi tape pinning top-left & top-right edges of folded chart!
        drawWashiTape(ctx, 64, 282, 82, 20, -18, pal.acc2, 'stripes', rng, 0.85);
        drawWashiTape(ctx, 532, 282, 82, 20, 18, pal.acc, 'ticks', rng, 0.85);

        // Hand-sketched Brass Navigator's Dividers (Calipers) resting on upper-left Prussian navy cloth (x: 42..114, y: 48..244)!
        wobblyEllipse(ctx, 76, 72, 13, 13, rng, { fill: pal.acc, stroke: ink, lw: 1.8, doublePass: false });
        inkLine(ctx, 72, 84, 48, 224, rng, pal.acc, 4.2, 0.5, false);
        inkLine(ctx, 80, 84, 108, 224, rng, pal.acc, 4.2, 0.5, false);
        inkLine(ctx, 72, 84, 48, 224, rng, ink, 1.4, 0.5, false);
        inkLine(ctx, 80, 84, 108, 224, rng, ink, 1.4, 0.5, false);
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(76, 72, 74, 1.25, 1.88); ctx.stroke();

        // Hero Engraved Brass Mariner's Compass Rose (center-lower-left: 266, 514)!
        const R = 136;
        // Heavy brass compass housing & degree bezel
        wobblyEllipse(ctx, cx, cy, R + 18, R + 18, rng, { fill: '#1C2E42', stroke: pal.acc, lw: 4.5, amp: 1.4 });
        wobblyEllipse(ctx, cx, cy, R, R, rng, { fill: '#142233', stroke: ink, lw: 2.0, amp: 1.2 });
        // 36 fine degree ticks around brass ring
        for (let t = 0; t < 36; t++) {
          const a = (t / 36) * Math.PI * 2;
          inkLine(ctx, cx + Math.cos(a) * (R - 10), cy + Math.sin(a) * (R - 10),
            cx + Math.cos(a) * R, cy + Math.sin(a) * R, rng, pal.acc, t % 3 === 0 ? 2.0 : 1.0, 0.3, false);
        }
        // Intercardinal 4-point brass star (NE, SE, SW, NW)
        for (let i = 0; i < 4; i++) {
          const a = Math.PI / 4 + (i * Math.PI) / 2;
          const tip = [cx + Math.cos(a) * (R * 0.72), cy + Math.sin(a) * (R * 0.72)];
          const sL = [cx + Math.cos(a - 0.35) * 24, cy + Math.sin(a - 0.35) * 24];
          const sR = [cx + Math.cos(a + 0.35) * 24, cy + Math.sin(a + 0.35) * 24];
          ctx.fillStyle = U.rgba(pal.acc, 0.78);
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tip[0], tip[1]); ctx.lineTo(sL[0], sL[1]); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#8F6824';
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tip[0], tip[1]); ctx.lineTo(sR[0], sR[1]); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = ink; ctx.lineWidth = 1.4;
          wobblyPolyPath(ctx, [sL, tip, sR, [cx, cy]], rng, 0.5, true); ctx.stroke();
        }
        // Cardinal 4-point primary star (N, E, S, W — North tip highlighted crimson!)
        for (let i = 0; i < 4; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 2;
          const tip = [cx + Math.cos(a) * (R * 0.96), cy + Math.sin(a) * (R * 0.96)];
          const sL = [cx + Math.cos(a - 0.32) * 30, cy + Math.sin(a - 0.32) * 30];
          const sR = [cx + Math.cos(a + 0.32) * 30, cy + Math.sin(a + 0.32) * 30];
          ctx.fillStyle = i === 0 ? pal.acc2 : '#F4EDE0';
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tip[0], tip[1]); ctx.lineTo(sL[0], sL[1]); ctx.closePath(); ctx.fill();
          ctx.fillStyle = i === 0 ? '#963A24' : '#8BA0B4';
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tip[0], tip[1]); ctx.lineTo(sR[0], sR[1]); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = ink; ctx.lineWidth = 1.8;
          wobblyPolyPath(ctx, [sL, tip, sR, [cx, cy]], rng, 0.6, true); ctx.stroke();
        }
        wobblyEllipse(ctx, cx, cy, 12, 12, rng, { fill: pal.acc, stroke: ink, lw: 2.0, doublePass: false });

        // Crisp nautical mileage scale bar along lower-right edge of folded parchment chart!
        wobblyRect(ctx, 412, 694, 136, 10, rng, 0.5, { stroke: '#1C2E42', lw: 1.4, doublePass: false });
        for (let sx = 412; sx < 548; sx += 34) {
          if (((sx - 412) / 34) % 2 === 0) { ctx.fillStyle = '#1C2E42'; ctx.fillRect(sx, 694, 34, 10); }
        }
      },
    },

    // ─── 36. Hanging Ivy Vines cascading down from upper hand-drawn trellis frame!
    {
      id: 'sketch_36', name: '垂帘常春藤', layout: 'center', shape: 'hanging_ivy_trellis',
      pal: { bg: '#F7F5EE', bg2: '#ECE9DF', ink: '#1E2C22', muted: '#526858', acc: '#3E7A52', acc2: '#7CA368', wash: '#B6D0B0', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Soft sage watercolor trellis wash along top & bottom borders (leaves center safe zone x:78..522, y:270..486 spotless!)
        watercolorWashRect(ctx, 26, 26, 548, 174, pal.wash, rng, 0.22);

        // Hand-sketched wooden garden lattice trellis across top edge (y: 28..164)!
        wobblyRect(ctx, 34, 32, 532, 126, rng, 1.5, { stroke: '#6E5034', lw: 2.8 });
        // Criss-cross diamond lattice slats inside top trellis
        ctx.save();
        ctx.beginPath(); ctx.rect(34, 32, 532, 126); ctx.clip();
        for (let x = -120; x < W + 120; x += 48) {
          inkLine(ctx, x, 30, x + 132, 162, rng, U.rgba('#7A583A', 0.55), 3.6, 0.9, false);
          inkLine(ctx, x + 132, 30, x, 162, rng, U.rgba('#7A583A', 0.55), 3.6, 0.9, false);
        }
        ctx.restore();
        // Re-stroke top & bottom trellis beams cleanly
        wobblyRect(ctx, 30, 28, 540, 12, rng, 1.0, { fill: '#9A744E', stroke: ink, lw: 2.0 });
        wobblyRect(ctx, 30, 148, 540, 12, rng, 1.0, { fill: '#9A744E', stroke: ink, lw: 2.0 });

        // Helper: 3-lobed English Ivy leaf!
        function drawIvyLeaf(cx, cy, sz, ang, col) {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
          const pts = [
            [0, 0], [-sz * 0.52, -sz * 0.14], [-sz * 0.85, sz * 0.28], [-sz * 0.42, sz * 0.44],
            [-sz * 0.50, sz * 0.86], [0, sz * 1.15],
            [sz * 0.50, sz * 0.86], [sz * 0.42, sz * 0.44], [sz * 0.85, sz * 0.28], [sz * 0.52, -sz * 0.14],
          ];
          watercolorPoly(ctx, pts, col, rng, 0.74, 1.4, 2);
          ctx.strokeStyle = ink; ctx.lineWidth = 1.6; wobblyPolyPath(ctx, pts, rng, 0.8, true); ctx.stroke();
          // 3 delicate leaf veins
          inkLine(ctx, 0, 2, 0, sz * 0.95, rng, U.rgba(ink, 0.45), 1.0, 0.4, false);
          inkLine(ctx, 0, sz * 0.15, -sz * 0.62, sz * 0.30, rng, U.rgba(ink, 0.38), 0.9, 0.4, false);
          inkLine(ctx, 0, sz * 0.15, sz * 0.62, sz * 0.30, rng, U.rgba(ink, 0.38), 0.9, 0.4, false);
          ctx.restore();
        }

        // Lush Hanging Ivy Vines cascading down LEFT edge (x:30..72), RIGHT edge (x:526..570), and dangling gracefully into top arch (y<=242)!
        const vines = [
          // Left cascading vines (all the way down to y=700!)
          { x0: 46, len: 635, sway: 12, side: 'left', leaves: 16 },
          { x0: 84, len: 190, sway: 10, side: 'top', leaves: 6 },
          { x0: 152, len: 162, sway: 12, side: 'top', leaves: 5 },
          { x0: 234, len: 146, sway: 9, side: 'top', leaves: 5 },
          { x0: 318, len: 138, sway: 10, side: 'top', leaves: 4 },
          { x0: 406, len: 158, sway: 12, side: 'top', leaves: 5 },
          { x0: 492, len: 184, sway: 10, side: 'top', leaves: 6 },
          // Right cascading vine (all the way down to y=680!)
          { x0: 552, len: 615, sway: -12, side: 'right', leaves: 15 },
        ];
        const greens = ['#3E7A52', '#528F62', '#70A66C', '#2E6242', '#82B374'];
        vines.forEach((v, vi) => {
          const pts = [];
          const steps = 16;
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const py = 54 + t * v.len;
            const px = v.x0 + Math.sin(t * Math.PI * 3 + vi) * v.sway;
            pts.push([px, py]);
          }
          ctx.strokeStyle = '#335E42'; ctx.lineWidth = 2.0;
          wobblyPolyPath(ctx, pts, rng, 1.0, false); ctx.stroke();

          for (let l = 1; l <= v.leaves; l++) {
            const idx = Math.min(steps - 1, Math.round((l / (v.leaves + 0.5)) * steps));
            const [lx, ly] = pts[idx];
            // Keep leaves out of center safe zone (x: 78..522, y: 264..492)!
            if (lx > 68 && lx < 532 && ly > 236 && ly < 504) continue;
            const dir = (l % 2 === 0 ? 1 : -1) * 0.72;
            const sz = 20 + (rng() * 10) * (1 - (l / (v.leaves + 2)) * 0.45);
            drawIvyLeaf(lx, ly, sz, dir, greens[(vi + l) % greens.length]);
          }
        });

        // Bottom matching wooden planter ledge & trailing moss/sprouts below center safe zone (y: 530..720)!
        wobblyRect(ctx, 84, 622, 432, 76, rng, 1.5, { fill: U.rgba('#B88B60', 0.42), stroke: ink, lw: 2.2 });
        inkLine(ctx, 84, 658, 516, 658, rng, U.rgba(ink, 0.35), 1.4, 0.9, false);
        for (let b = 0; b < 9; b++) {
          const bx = 112 + b * 46;
          drawIvyLeaf(bx, 616, 22 + (b % 3) * 5, Math.PI + (b % 2 === 0 ? 0.3 : -0.3), greens[b % greens.length]);
        }
        // Subtle hand-inked oval wreath border around center title zone
        wobblyRect(ctx, 74, 260, 452, 232, rng, 1.1, { stroke: U.rgba(pal.acc, 0.28), lw: 1.3, doublePass: false });
      },
    },

    // ─── 37. Cozy Campfire Tent & Pine Silhouettes under tiny ink-dot twinkling stars (NO moon!)
    {
      id: 'sketch_37', name: '营地松林夜', layout: 'center', shape: 'campfire_tent',
      pal: { bg: '#15221E', bg2: '#0E1714', ink: '#F4EEE0', muted: '#A9B8B0', acc: '#E88342', acc2: '#EBC25E', wash: '#284239', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // TOP CAMP CANOPY (y: 16..242): Warm illuminated camp bunting flags, pine boughs & hanging brass hurricane lantern!
        // Luminous warm glow around hanging camp lantern at top-center (300, 146)
        const lg = ctx.createRadialGradient(300, 148, 8, 300, 148, 160);
        lg.addColorStop(0, 'rgba(255,232,160,0.72)');
        lg.addColorStop(0.55, 'rgba(240,186,94,0.24)');
        lg.addColorStop(1, 'rgba(240,186,94,0)');
        ctx.fillStyle = lg; ctx.fillRect(120, 10, 360, 240);

        // Camp bunting string & cream/ochre/terracotta triangular pennant flags strung across top trees!
        ctx.save(); ctx.strokeStyle = U.rgba(ink, 0.72); ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(28, 52); ctx.quadraticCurveTo(300, 128, 572, 52); ctx.stroke();
        ctx.restore();
        const flagCols = ['#F4E8CC', '#E88342', '#7EA68A', '#F6CC64', '#F4E8CC', '#D66B4E', '#7EA68A', '#F4E8CC'];
        for (let f = 0; f < 8; f++) {
          const t1 = 0.06 + f * 0.115, t2 = t1 + 0.09;
          const x1 = 28 + 544 * t1, y1 = 52 + 4 * (128 - 52) * t1 * (1 - t1);
          const x2 = 28 + 544 * t2, y2 = 52 + 4 * (128 - 52) * t2 * (1 - t2);
          const xm = (x1 + x2) * 0.5, ym = (y1 + y2) * 0.5 + 38;
          if (Math.abs(xm - 300) < 38) continue; // clear center for lantern!
          watercolorPoly(ctx, [[x1, y1], [x2, y2], [xm, ym]], flagCols[f], rng, 0.94, 0.9, 2);
          ctx.strokeStyle = '#15221E'; ctx.lineWidth = 1.5; wobblyPolyPath(ctx, [[x1, y1], [x2, y2], [xm, ym]], rng, 0.6, true); ctx.stroke();
        }

        // Hanging brass vintage camping lantern in upper center (x: 300, y: 74..204)
        inkLine(ctx, 300, 20, 300, 96, rng, pal.acc2, 2.4, 0.4, false);
        wobblyRect(ctx, 276, 98, 48, 12, rng, 0.7, { fill: '#D49E42', stroke: ink, lw: 1.8 });
        wobblyRect(ctx, 280, 110, 40, 62, rng, 0.9, { fill: '#FFF0BA', stroke: ink, lw: 2.0 });
        inkLine(ctx, 300, 110, 300, 172, rng, '#B87628', 1.4, 0.3, false);
        wobblyRect(ctx, 270, 172, 60, 18, rng, 0.8, { fill: '#C88D36', stroke: ink, lw: 1.8 });

        // Tiny crisp 4-point ink-dot twinkling stars scattered in upper & margin sky (NO big moon or orb!)
        for (let s = 0; s < 34; s++) {
          const sx = 34 + rng() * 532;
          const sy = 36 + rng() * 198;
          if (Math.abs(sx - 300) < 60 && sy > 80) continue;
          const r = 1.0 + rng() * 1.6;
          ctx.fillStyle = U.rgba('#FAF3E0', 0.50 + rng() * 0.45);
          ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
          if (s % 5 === 0) {
            inkLine(ctx, sx - 6, sy, sx + 6, sy, rng, U.rgba('#FAF3E0', 0.76), 1.1, 0.2, false);
            inkLine(ctx, sx, sy - 6, sx, sy + 6, rng, U.rgba('#FAF3E0', 0.76), 1.1, 0.2, false);
          }
        }

        // Subtle calm chalk hairline frame around CENTER title safe zone (x: 68..532, y: 256..494)
        wobblyRect(ctx, 68, 256, 464, 236, rng, 1.0, { stroke: U.rgba(pal.acc2, 0.34), lw: 1.4, doublePass: false });

        // BOTTOM CAMPSITE (y: 502..736): Silhouetted pines, bright glowing canvas tent & crackling campfire!
        const pines = [
          [54, 650, 138], [104, 646, 116], [462, 648, 122], [516, 654, 144], [556, 660, 112],
        ];
        pines.forEach(([px, py, ph]) => drawPineTree(ctx, px, py, ph, ph * 0.48, '#284A3E', U.rgba(ink, 0.68), rng, 4));

        // Warm golden firelight meadow clearing illuminating lower campsite (y: 636..736)
        const ground = [[24, 736], [24, 650], [296, 634], [576, 650], [576, 736]];
        watercolorPoly(ctx, ground, '#DECBA0', rng, 0.90, 2.2, 2);
        inkLine(ctx, 24, 650, 576, 650, rng, '#162822', 2.0, 2.0, false);

        const fx = 414, fy = 684;
        const fg = ctx.createRadialGradient(fx, fy - 24, 10, fx, fy - 18, 185);
        fg.addColorStop(0, 'rgba(255,228,148,0.88)');
        fg.addColorStop(0.55, 'rgba(242,174,82,0.38)');
        fg.addColorStop(1, 'rgba(232,126,56,0)');
        ctx.fillStyle = fg; ctx.fillRect(fx - 190, fy - 190, 380, 260);

        // Classic Warm-Canvas A-Frame Camping Tent (y: 516..684)
        const tx = 216, ty = 682;
        const sideWall = [[tx, 518], [tx + 128, 676], [tx + 44, 686], [tx - 64, 676]];
        watercolorPoly(ctx, sideWall, '#B9C8A6', rng, 0.94, 1.8, 2);
        const frontTri = [[tx - 108, ty], [tx, 518], [tx + 68, ty]];
        watercolorPoly(ctx, frontTri, '#F6ECD4', rng, 0.96, 1.6, 2);
        const doorTri = [[tx - 46, ty], [tx - 6, 562], [tx + 30, ty]];
        watercolorPoly(ctx, doorTri, '#FBD572', rng, 0.96, 1.4, 2);
        const flapL = [[tx - 6, 562], [tx - 68, 636], [tx - 46, ty]];
        const flapR = [[tx - 6, 562], [tx + 50, 636], [tx + 30, ty]];
        watercolorPoly(ctx, flapL, '#688B72', rng, 0.92, 1.0, 2);
        watercolorPoly(ctx, flapR, '#688B72', rng, 0.92, 1.0, 2);
        ctx.strokeStyle = '#182420'; ctx.lineWidth = 2.6;
        wobblyPolyPath(ctx, [[tx - 108, ty], [tx, 518], [tx + 128, 676], [tx + 68, ty]], rng, 1.3, true); ctx.stroke();
        inkLine(ctx, tx, 518, tx + 68, ty, rng, '#182420', 2.4, 1.0);
        inkLine(ctx, tx, 518, tx - 138, 694, rng, U.rgba(ink, 0.65), 1.4, 0.7, false);
        inkLine(ctx, tx + 128, 676, tx + 150, 694, rng, U.rgba(ink, 0.65), 1.4, 0.7, false);

        // Crackling Campfire with crossed timber logs, stone ring & sparks!
        inkLine(ctx, fx - 38, fy + 6, fx + 34, fy - 12, rng, '#6E462C', 9, 0.8, false);
        inkLine(ctx, fx - 34, fy - 10, fx + 38, fy + 6, rng, '#5A3822', 9, 0.8, false);
        inkLine(ctx, fx - 38, fy + 6, fx + 34, fy - 12, rng, '#182420', 1.5, 0.8, false);
        const flOut = [[fx - 26, fy - 6], [fx - 22, fy - 42], [fx - 6, fy - 34], [fx + 2, fy - 66], [fx + 16, fy - 38], [fx + 28, fy - 46], [fx + 24, fy - 6]];
        watercolorPoly(ctx, flOut, pal.acc, rng, 0.95, 1.6, 2);
        const flIn = [[fx - 12, fy - 8], [fx - 4, fy - 42], [fx + 12, fy - 8]];
        watercolorPoly(ctx, flIn, pal.acc2, rng, 0.96, 1.0, 2);
        ctx.strokeStyle = '#182420'; ctx.lineWidth = 1.6; wobblyPolyPath(ctx, flOut, rng, 1.0, true); ctx.stroke();
        for (const [sx, sy] of [[-38, 12], [-18, 16], [4, 18], [26, 15], [44, 10]]) {
          wobblyEllipse(ctx, fx + sx, fy + sy, 11, 7, rng, { fill: '#5D686A', stroke: '#182420', lw: 1.5, doublePass: false });
        }
        drawSplatter(ctx, fx, fy - 82, 34, 40, 14, pal.acc2, rng, 0.72);
      },
    },

    // ─── 38. Hand-Sketched European Cafe Awning & Bistro Table
    {
      id: 'sketch_38', name: '街角咖啡篷', layout: 'bottom', shape: 'european_cafe',
      pal: { bg: '#F7F1E6', bg2: '#EDE4D4', ink: '#261E18', muted: '#695C4E', acc: '#BA4B36', acc2: '#3B6652', wash: '#D9A76A', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Warm limestone Parisian cafe facade backdrop (y: 44..446)
        watercolorWashRect(ctx, 48, 48, 504, 392, '#EAE0CC', rng, 0.42);
        // Classic French storefront multipane window behind bistro table!
        wobblyRect(ctx, 104, 174, 392, 224, rng, 1.4, { fill: U.rgba('#364D58', 0.24), stroke: ink, lw: 2.2 });
        wobblyRect(ctx, 118, 186, 174, 198, rng, 1.0, { fill: U.rgba('#2F464F', 0.22), stroke: ink, lw: 1.6 });
        wobblyRect(ctx, 308, 186, 174, 198, rng, 1.0, { fill: U.rgba('#2F464F', 0.22), stroke: ink, lw: 1.6 });
        // Warm indoor bistro globe glow reflections inside window
        watercolorPatch(ctx, 204, 248, 48, 38, '#E8B858', rng, 0.34);
        watercolorPatch(ctx, 396, 248, 48, 38, '#E8B858', rng, 0.34);
        // Window glass cross mullions
        inkLine(ctx, 205, 186, 205, 384, rng, ink, 1.6, 0.6, false);
        inkLine(ctx, 118, 284, 292, 284, rng, ink, 1.6, 0.6, false);
        inkLine(ctx, 395, 186, 395, 384, rng, ink, 1.6, 0.6, false);
        inkLine(ctx, 308, 284, 482, 284, rng, ink, 1.6, 0.6, false);

        // Hero Scalloped Striped European Cafe Awning across upper facade (y: 52..188)!
        const stripes = 11;
        const awX = 56, awW = 488, awTop = 58, awBot = 166;
        const stW = awW / stripes;
        for (let i = 0; i < stripes; i++) {
          const x1 = awX + i * stW;
          const topX1 = 78 + i * ((awW - 44) / stripes);
          const topX2 = 78 + (i + 1) * ((awW - 44) / stripes);
          const pts = [[topX1, awTop], [topX2, awTop], [x1 + stW, awBot], [x1, awBot]];
          const isRed = i % 2 === 0;
          watercolorPoly(ctx, pts, isRed ? pal.acc : '#FAF4E8', rng, isRed ? 0.85 : 0.94, 1.2, 2);
          ctx.strokeStyle = ink; ctx.lineWidth = 1.6; wobblyPolyPath(ctx, pts, rng, 0.9, true); ctx.stroke();
          // Scalloped hanging valance fringe tab at bottom of each stripe!
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(x1, awBot); ctx.lineTo(x1 + stW, awBot);
          ctx.arc(x1 + stW * 0.5, awBot + 6, stW * 0.5, 0, Math.PI, false);
          ctx.closePath();
          ctx.fillStyle = isRed ? U.rgba(pal.acc, 0.88) : '#FAF4E8'; ctx.fill();
          ctx.strokeStyle = ink; ctx.lineWidth = 1.8; ctx.stroke();
          ctx.restore();
        }
        // Subtle awning drop shadow across storefront window
        ctx.fillStyle = 'rgba(30,22,16,0.14)'; ctx.fillRect(74, 184, 452, 22);

        // Sidewalk line
        inkLine(ctx, 44, 444, 556, 444, rng, ink, 2.4, 1.4);

        // Round Marble-Top Wrought-Iron Bistro Table (center-left, x: 254, y: 344..444)
        const tx = 256;
        // Graceful scrolled iron pedestal legs
        inkLine(ctx, tx, 356, tx, 434, rng, ink, 4.4, 0.6, false);
        ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(tx, 412); ctx.quadraticCurveTo(tx - 38, 418, tx - 46, 444); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(tx, 412); ctx.quadraticCurveTo(tx + 38, 418, tx + 46, 444); ctx.stroke();
        ctx.restore();
        // Table top + croissant + espresso cup!
        wobblyEllipse(ctx, tx, 348, 72, 16, rng, { fill: '#FAF6EE', stroke: ink, lw: 2.4 });
        wobblyRect(ctx, tx - 28, 326, 22, 20, rng, 0.6, { fill: '#F7EFE0', stroke: ink, lw: 1.7, doublePass: false }); // espresso cup
        wobblyEllipse(ctx, tx + 18, 338, 20, 10, rng, { fill: '#D99648', stroke: ink, lw: 1.6, rot: -0.15, doublePass: false }); // croissant!

        // Two Curved Bentwood Bistro Chairs flanking table!
        function drawBistroChair(cx, dir) {
          // Bentwood curved backrest loop
          ctx.save(); ctx.strokeStyle = '#5C3B22'; ctx.lineWidth = 4.2;
          ctx.beginPath();
          ctx.moveTo(cx + dir * 24, 376);
          ctx.bezierCurveTo(cx + dir * 48, 316, cx + dir * 18, 294, cx + dir * 8, 304);
          ctx.bezierCurveTo(cx - dir * 8, 318, cx + dir * 6, 360, cx + dir * 10, 376);
          ctx.stroke();
          ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.restore();
          // Cane seat & splayed legs
          wobblyEllipse(ctx, cx, 376, 32, 8, rng, { fill: '#C89B62', stroke: ink, lw: 1.9, doublePass: false });
          inkLine(ctx, cx - 22, 380, cx - 28, 444, rng, ink, 2.8, 0.6, false);
          inkLine(ctx, cx + 22, 380, cx + 28, 444, rng, ink, 2.8, 0.6, false);
        }
        drawBistroChair(146, -1);
        drawBistroChair(366, 1);

        // Wooden A-Frame Sidewalk Chalkboard Menu on far right (x: 438..524, y: 326..444)!
        wobblyRect(ctx, 444, 330, 74, 96, rng, 1.1, { fill: '#2B3832', stroke: '#6E4C2E', lw: 5.0 });
        wobblyRect(ctx, 444, 330, 74, 96, rng, 1.1, { stroke: ink, lw: 1.6, doublePass: false });
        inkLine(ctx, 452, 426, 446, 444, rng, ink, 3.0, 0.4, false);
        inkLine(ctx, 510, 426, 516, 444, rng, ink, 3.0, 0.4, false);
        drawTinyScript(ctx, 458, 352, 46, 4, '#F5EFE2', rng, 0.72);

        // Potted boxwood shrub on far left entrance
        wobblyRect(ctx, 56, 396, 42, 48, rng, 1.0, { fill: U.rgba(pal.acc2, 0.75), stroke: ink, lw: 1.9 });
        for (const [bx, by, r] of [[77, 378, 24], [64, 366, 16], [90, 366, 16]]) {
          wobblyEllipse(ctx, bx, by, r, r * 0.9, rng, { fill: U.rgba('#537E5E', 0.85), stroke: ink, lw: 1.5, doublePass: false });
        }
        drawJournalRuleDivider(ctx, 470, rng, pal);
      },
    },

    // ─── 39. Antique Hourglass filled with golden watercolor sand grains
    {
      id: 'sketch_39', name: '鎏金沙漏', layout: 'bottom_right', shape: 'antique_hourglass',
      pal: { bg: '#221C24', bg2: '#171319', ink: '#F5EFE2', muted: '#BEB2C2', acc: '#E8B852', acc2: '#C8784E', wash: '#46374A', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Bright Antique Cream Vertical Chronometer Scale Strip pinned down LEFT margin (x: 24..116, y: 36..704 — clears bottom_right!)
        drawTornCard(ctx, 26, 38, 88, 664, '#F3EBD8', '#3A2C20', rng, { shadowBlur: 10 });
        drawWashiTape(ctx, 70, 42, 72, 20, -4, pal.acc2, 'ticks', rng, 0.84);
        inkLine(ctx, 70, 68, 70, 680, rng, '#6E4C28', 1.8, 0.7, false);
        for (let ty = 82; ty <= 668; ty += 26) {
          const major = ((ty - 82) / 26) % 4 === 0;
          inkLine(ctx, 70 - (major ? 22 : 11), ty, 70 + (major ? 22 : 11), ty, rng,
            major ? '#8A4E22' : 'rgba(58,44,32,0.42)', major ? 2.0 : 1.1, 0.4, false);
        }

        // Hero Turned-Wood & Brass Antique Hourglass centered RIGHT (cx: 356, y: 54..456)!
        const hx = 356, topY = 64, botY = 446, midY = 255;

        // Luminous warm champagne watercolor wash oval behind hourglass!
        watercolorPatch(ctx, hx, midY, 178, 178, '#F6E2B0', rng, 0.34);

        // 3 Vertical turned brass support pillars framing glass bulbs!
        for (const px of [hx - 106, hx + 106]) {
          inkLine(ctx, px, topY + 28, px, botY - 28, rng, '#E5B856', 7.5, 0.7, false);
          inkLine(ctx, px, topY + 28, px, botY - 28, rng, ink, 1.6, 0.7, false);
          for (const py of [topY + 62, midY, botY - 62]) {
            wobblyEllipse(ctx, px, py, 9, 6, rng, { fill: pal.acc, stroke: ink, lw: 1.5, doublePass: false });
          }
        }

        // Hand-blown double-bulb Glass Vessel path
        function glassPath(c) {
          c.beginPath();
          c.moveTo(hx - 78, topY + 34);
          c.bezierCurveTo(hx - 82, topY + 132, hx - 14, midY - 24, hx - 7, midY);
          c.bezierCurveTo(hx - 14, midY + 24, hx - 82, botY - 132, hx - 78, botY - 34);
          c.lineTo(hx + 78, botY - 34);
          c.bezierCurveTo(hx + 82, botY - 132, hx + 14, midY + 24, hx + 7, midY);
          c.bezierCurveTo(hx + 14, midY - 24, hx + 82, topY + 132, hx + 78, topY + 34);
          c.closePath();
        }
        ctx.save();
        glassPath(ctx);
        ctx.fillStyle = 'rgba(248,244,234,0.44)'; ctx.fill();
        ctx.clip();

        // Upper bulb remaining golden watercolor sand wedge!
        const sandTop = [[hx - 62, 166], [hx - 12, 178], [hx + 12, 178], [hx + 62, 166], [hx + 46, 224], [hx + 6, midY], [hx - 6, midY], [hx - 46, 224]];
        watercolorPoly(ctx, sandTop, pal.acc, rng, 0.88, 1.8, 3);
        pencilHatch(ctx, hx - 60, 166, 120, 88, 35, 8, '#B87624', 0.28, rng, c => wobblyPolyPath(c, sandTop, rng, 0.9, true));

        // Fine glittering vertical stream of sand grains pouring through waist!
        inkLine(ctx, hx, midY, hx, botY - 118, rng, '#F6DA86', 2.8, 0.6, false);
        for (let g = 0; g < 16; g++) {
          ctx.fillStyle = '#F7E09C';
          ctx.fillRect(hx + (rng() - 0.5) * 8, midY + 12 + rng() * 98, 2.2, 2.2);
        }

        // Lower bulb heaped conical dune of golden sand!
        const sandBot = [[hx - 82, botY - 34], [hx - 54, botY - 82], [hx, botY - 122], [hx + 54, botY - 82], [hx + 82, botY - 34]];
        watercolorPoly(ctx, sandBot, pal.acc, rng, 0.92, 2.0, 3);
        watercolorPoly(ctx, [[hx, botY - 122], [hx + 54, botY - 82], [hx + 82, botY - 34], [hx, botY - 34]], '#C6892C', rng, 0.45, 1.4, 2);
        drawSplatter(ctx, hx, botY - 76, 56, 32, 34, '#FFF2C8', rng, 0.65);
        ctx.restore();

        // Crisp glass ink outline & curved white specular reflections
        ctx.save();
        glassPath(ctx); ctx.strokeStyle = ink; ctx.lineWidth = 2.6; ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.52)'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(hx - 62, topY + 58); ctx.quadraticCurveTo(hx - 58, topY + 124, hx - 24, midY - 36); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(hx - 62, botY - 58); ctx.quadraticCurveTo(hx - 58, botY - 124, hx - 24, midY + 36); ctx.stroke();
        ctx.restore();

        // Turned dark walnut & gilded brass top & bottom caps!
        wobblyRect(ctx, hx - 124, topY, 248, 22, rng, 1.2, { fill: '#6E4932', stroke: ink, lw: 2.2 });
        wobblyRect(ctx, hx - 112, topY + 22, 224, 14, rng, 1.0, { fill: pal.acc, stroke: ink, lw: 1.8 });
        wobblyRect(ctx, hx - 112, botY - 36, 224, 14, rng, 1.0, { fill: pal.acc, stroke: ink, lw: 1.8 });
        wobblyRect(ctx, hx - 124, botY - 22, 248, 22, rng, 1.2, { fill: '#6E4932', stroke: ink, lw: 2.2 });
      },
    },

    // ─── 40. Swallowtail Butterfly & Dragonfly Entomology Notebook Sketch
    {
      id: 'sketch_40', name: '凤蝶蜻蜓录', layout: 'top_right', shape: 'entomology_butterfly',
      pal: { bg: '#F7F3E6', bg2: '#EDE6D4', ink: '#1D2228', muted: '#5B626A', acc: '#D8962C', acc2: '#3B7B8A', wash: '#E6C66A', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'dotgrid');
        const ink = pal.ink;

        // Delicate specimen pin & scale tick rule down left column (x: 34..106, y: 54..250)
        inkLine(ctx, 56, 58, 56, 234, rng, U.rgba(ink, 0.45), 1.4, 0.7, false);
        for (let y = 64; y <= 228; y += 18) inkLine(ctx, 56, y, 68, y, rng, U.rgba(ink, 0.45), 1.1, 0.4, false);
        drawTinyScript(ctx, 74, 72, 42, 4, ink, rng, 0.42);

        // Hero Tiger Swallowtail Butterfly pinned angled gracefully in middle-left (x: 242, y: 422)!
        ctx.save();
        ctx.translate(244, 426);
        ctx.rotate(-0.24);

        function drawButterflySide(sgn) {
          // Forewing
          const fw = [
            [0, -14], [sgn * 62, -96], [sgn * 144, -108], [sgn * 164, -64],
            [sgn * 136, -12], [sgn * 84, 16], [0, 12],
          ];
          watercolorPoly(ctx, fw, '#EBC148', rng, 0.84, 2.0, 3);
          // Bold ebony wingtip border & tiger stripes!
          const fwBorder = [[sgn * 116, -104], [sgn * 144, -108], [sgn * 164, -64], [sgn * 136, -12], [sgn * 108, -22], [sgn * 134, -64]];
          watercolorPoly(ctx, fwBorder, '#1F242C', rng, 0.88, 1.4, 2);
          ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, fw, rng, 1.1, true); ctx.stroke();
          // Radiating black wing venation & saffron margin spots
          for (const [vx, vy] of [[sgn * 132, -82], [sgn * 142, -52], [sgn * 124, -24], [sgn * 96, 2]]) {
            inkLine(ctx, sgn * 10, -6, vx, vy, rng, U.rgba(ink, 0.72), 1.8, 0.9, false);
          }
          for (const [sx, sy] of [[sgn * 144, -68], [sgn * 134, -40]]) {
            wobblyEllipse(ctx, sx, sy, 5, 4, rng, { fill: '#F7DF8A', doublePass: false });
          }

          // Hindwing with signature Swallowtail spur!
          const hw = [
            [0, 8], [sgn * 94, 18], [sgn * 112, 74], [sgn * 74, 114],
            [sgn * 84, 152], [sgn * 66, 154], [sgn * 56, 118], [sgn * 18, 108], [0, 48],
          ];
          watercolorPoly(ctx, hw, '#E5B23E', rng, 0.82, 1.8, 3);
          // Iridescent teal-blue powder spots along hindwing edge!
          const hwEdge = [[sgn * 74, 68], [sgn * 104, 72], [sgn * 72, 110], [sgn * 34, 102]];
          watercolorPoly(ctx, hwEdge, pal.acc2, rng, 0.78, 1.6, 2);
          // Tiny vermilion eyespot near inner hindwing
          wobblyEllipse(ctx, sgn * 32, 92, 8, 6, rng, { fill: '#C84B36', stroke: ink, lw: 1.2, doublePass: false });
          ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, hw, rng, 1.1, true); ctx.stroke();
          inkLine(ctx, sgn * 6, 26, sgn * 84, 70, rng, U.rgba(ink, 0.65), 1.5, 0.7, false);
          inkLine(ctx, sgn * 6, 36, sgn * 56, 102, rng, U.rgba(ink, 0.65), 1.5, 0.7, false);
        }
        drawButterflySide(-1);
        drawButterflySide(1);

        // Thorax, segmented abdomen & gracefully curved antennae
        wobblyEllipse(ctx, 0, -4, 9, 26, rng, { fill: '#1E2228', stroke: ink, lw: 1.8, doublePass: false });
        wobblyEllipse(ctx, 0, 38, 7, 32, rng, { fill: '#2B2F36', stroke: ink, lw: 1.6, doublePass: false });
        ctx.strokeStyle = ink; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(-4, -28); ctx.quadraticCurveTo(-24, -68, -42, -84); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(4, -28); ctx.quadraticCurveTo(24, -68, 42, -84); ctx.stroke();
        ctx.fillStyle = ink;
        ctx.beginPath(); ctx.arc(-42, -84, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(42, -84, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Delicate Iridescent Teal Lacewing Dragonfly perched lower-right (cx: 424, cy: 618)!
        ctx.save();
        ctx.translate(424, 614);
        ctx.rotate(0.46);
        // 4 gossamer netted lace wings!
        for (const [ang, len, wid] of [[-0.24, 128, 22], [0.16, 118, 20], [Math.PI + 0.24, 128, 22], [Math.PI - 0.16, 118, 20]]) {
          ctx.save(); ctx.rotate(ang);
          const wp = [[0, 0], [len * 0.35, -wid * 0.85], [len * 0.85, -wid * 0.6], [len, 0], [len * 0.85, wid * 0.6], [len * 0.35, wid * 0.85]];
          watercolorPoly(ctx, wp, '#7EB8C4', rng, 0.34, 1.2, 2);
          pencilHatch(ctx, 8, -wid, len - 12, wid * 2, 42, 8, ink, 0.18, rng, c => wobblyPolyPath(c, wp, rng, 0.6, true));
          ctx.strokeStyle = ink; ctx.lineWidth = 1.6; wobblyPolyPath(ctx, wp, rng, 0.8, true); ctx.stroke();
          inkLine(ctx, 4, 0, len * 0.94, 0, rng, U.rgba(ink, 0.55), 1.2, 0.4, false);
          ctx.restore();
        }
        // Slender segmented emerald-teal dragonfly body & eyes
        wobblyEllipse(ctx, 0, -26, 9, 7, rng, { fill: pal.acc2, stroke: ink, lw: 1.6, doublePass: false });
        wobblyEllipse(ctx, 0, -6, 9, 16, rng, { fill: '#2B6472', stroke: ink, lw: 1.6, doublePass: false });
        for (let seg = 0; seg < 7; seg++) {
          wobblyRect(ctx, -4 + seg * 0.25, 10 + seg * 16, 8 - seg * 0.5, 14, rng, 0.5,
            { fill: seg % 2 === 0 ? pal.acc2 : '#254C5C', stroke: ink, lw: 1.3, doublePass: false });
        }
        ctx.restore();

        // Entomology specimen annotation brackets & watercolor flecks
        wobblyRect(ctx, 42, 654, 178, 52, rng, 1.1, { fill: '#FAF6EB', stroke: U.rgba(ink, 0.52), lw: 1.3 });
        drawTinyScript(ctx, 56, 668, 142, 3, ink, rng, 0.46);
        drawSplatter(ctx, 250, 440, 180, 120, 14, pal.acc, rng, 0.28);
      },
    },

    // ─── 41. Hand-Drawn Envelope Sealed with Red Wax Stamp & Twine
    {
      id: 'sketch_41', name: '火漆信封', layout: 'center', shape: 'wax_seal_envelope',
      pal: { bg: '#EFE6D5', bg2: '#E4D8C1', ink: '#261D17', muted: '#695B4E', acc: '#A8322D', acc2: '#466B5A', wash: '#D2BFA0', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'kraft');
        const ink = pal.ink;

        // Large Folded Vintage Cotton Letter Envelope filling cover, with clean open cream letter card in center safe zone!
        // Outer envelope body (x: 34..566, y: 36..720)
        wobblyRect(ctx, 36, 38, 528, 680, rng, 1.8, { fill: '#F3EBDC', stroke: ink, lw: 2.3 });
        // Vintage red-and-blue airmail diagonal chevron border strips along top & bottom edges!
        for (const by of [38, 704]) {
          for (let sx = 44; sx < 546; sx += 28) {
            const col = ((sx - 44) / 28) % 2 === 0 ? pal.acc : '#3B5C82';
            const pts = [[sx, by], [sx + 16, by], [sx + 8, by + 14], [sx - 8, by + 14]];
            watercolorPoly(ctx, pts, col, rng, 0.65, 0.6, 1);
          }
        }

        // Upper triangular envelope closure flap pointing DOWN to wax seal at y=224 (just above center safe zone y=270!)
        const topFlap = [[38, 54], [562, 54], [300, 222]];
        watercolorPoly(ctx, topFlap, '#E7DBC5', rng, 0.82, 1.8, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, topFlap, rng, 1.3, true); ctx.stroke();

        // Bottom folded envelope crease lines (below y=506!)
        const botFlap = [[38, 702], [562, 702], [300, 536]];
        watercolorPoly(ctx, botFlap, '#E7DBC5', rng, 0.72, 1.8, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, botFlap, rng, 1.3, true); ctx.stroke();

        // Hand-tied baker's twine wrapping horizontally & vertically across flaps (passing behind center card!)
        inkLine(ctx, 36, 140, 564, 140, rng, '#8C6842', 3.0, 1.6);
        inkLine(ctx, 36, 616, 564, 616, rng, '#8C6842', 3.0, 1.6);
        inkLine(ctx, 300, 38, 300, 250, rng, '#8C6842', 3.0, 1.4);
        inkLine(ctx, 300, 502, 300, 718, rng, '#8C6842', 3.0, 1.4);

        // Sculpted Organic Dripped Crimson Wax Seal Stamp crowning the top flap point (300, 210)!
        const wx = 300, wy = 206;
        // Drop shadow
        wobblyEllipse(ctx, wx + 4, wy + 5, 42, 40, rng, { fill: 'rgba(30,14,12,0.22)', amp: 3.4 });
        // Melted irregular wax puddle blob
        const waxPts = [];
        for (let i = 0; i < 20; i++) {
          const a = (i / 20) * Math.PI * 2;
          const r = 36 + Math.sin(i * 3.1) * 4.5 + rng() * 5;
          waxPts.push([wx + Math.cos(a) * r, wy + Math.sin(a) * r]);
        }
        watercolorPoly(ctx, waxPts, pal.acc, rng, 0.96, 1.6, 3);
        ctx.strokeStyle = '#6E1D1A'; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, waxPts, rng, 1.0, true); ctx.stroke();
        // Raised inner stamped rim & tiny embossed botanical sprig inside wax!
        wobblyEllipse(ctx, wx, wy, 26, 26, rng, { fill: '#942824', stroke: '#DC6E64', lw: 2.2, doublePass: false });
        inkLine(ctx, wx, wy + 12, wx, wy - 12, rng, '#F2C6BC', 1.6, 0.4, false);
        drawLeaf(ctx, wx, wy + 2, 12, 4.5, -0.7, '#F2C6BC', '#6E1D1A', rng, 0.72);
        drawLeaf(ctx, wx, wy + 2, 12, 4.5, -2.4, '#F2C6BC', '#6E1D1A', rng, 0.72);
        // Specular wax sheen arc
        ctx.strokeStyle = 'rgba(255,236,232,0.46)'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(wx, wy, 30, -2.3, -1.4); ctx.stroke();

        // Vintage Postage Stamp & Wavy Cancellation Postmark at lower-right corner (y: 590..682)
        wobblyRect(ctx, 456, 594, 74, 86, rng, 0.9, { fill: U.rgba(pal.acc2, 0.72), stroke: '#FAF4E8', lw: 4.0 });
        wobblyRect(ctx, 456, 594, 74, 86, rng, 0.9, { stroke: ink, lw: 1.5, doublePass: false });
        drawLeaf(ctx, 493, 662, 42, 14, -1.57, '#FAF4E8', ink, rng, 0.78);
        // Wavy postmark cancellation lines & circular date stamp
        wobblyEllipse(ctx, 412, 636, 28, 28, rng, { stroke: U.rgba(ink, 0.42), lw: 1.5, doublePass: false });
        for (let l = 0; l < 4; l++) inkLine(ctx, 438, 616 + l * 13, 536, 616 + l * 13, rng, U.rgba(ink, 0.36), 1.4, 2.2, false);

        // Crisp Clean Cream Address Label Plaque centered over `SAFE_ZONES.center`!
        wobblyRect(ctx, 68, 260, 464, 236, rng, 1.4, { fill: '#FBF7EE', stroke: ink, lw: 2.0 });
        wobblyRect(ctx, 78, 270, 444, 216, rng, 0.9, { stroke: U.rgba(pal.acc, 0.35), lw: 1.2, doublePass: false });
      },
    },

    // ─── 42. Watercolor Mountain Pine Forest Mist (layered jagged pine silhouettes, NO orb!)
    {
      id: 'sketch_42', name: '雾松层峦', layout: 'top', shape: 'misty_pine_forest',
      pal: { bg: '#182428', bg2: '#101A1D', ink: '#F2EFE6', muted: '#A9B9BC', acc: '#89B8A4', acc2: '#D8B46C', wash: '#38565C', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Luminous pale seafoam-cream morning valley mist panel below top safe zone (y: 274..756, ZERO orbs/moons!)
        const mistSky = ctx.createLinearGradient(0, 274, 0, 560);
        mistSky.addColorStop(0, '#D4E4E2');
        mistSky.addColorStop(0.55, '#EBF2EE');
        mistSky.addColorStop(1, '#BED4D0');
        ctx.fillStyle = mistSky;
        ctx.fillRect(24, 274, W - 48, H - 294);
        wobblyRect(ctx, 24, 274, W - 48, H - 294, rng, 1.2, { stroke: U.rgba(ink, 0.55), lw: 1.8 });

        ctx.save();
        ctx.beginPath(); ctx.rect(24, 274, W - 48, H - 294); ctx.clip();

        // 4 Organic Layered Misty Mountain Pine Ridges (irregular clustered conifers, NO regular sawtooth!)
        const ridges = [
          { yBase: 416, amp: 52, col: '#6D9294', mistA: 0.72, treeMin: 18, treeMax: 44, count: 26, seed: 3.1 },
          { yBase: 510, amp: 44, col: '#486E70', mistA: 0.64, treeMin: 28, treeMax: 72, count: 22, seed: 7.4 },
          { yBase: 604, amp: 36, col: '#294B4E', mistA: 0.52, treeMin: 46, treeMax: 108, count: 18, seed: 1.9 },
          { yBase: 696, amp: 24, col: '#14292B', mistA: 0.0,  treeMin: 72, treeMax: 148, count: 14, seed: 5.2 },
        ];

        ridges.forEach((rd, idx) => {
          // Soft organic watercolor ridge mountain mass
          const mPts = [[20, H]];
          for (let px = 20; px <= W - 16; px += 28) {
            const sy = rd.yBase + Math.sin(px * 0.0075 + rd.seed) * rd.amp + Math.cos(px * 0.015 + idx) * (rd.amp * 0.4);
            mPts.push([px, sy]);
          }
          mPts.push([W - 16, H]);
          watercolorPoly(ctx, mPts, rd.col, rng, 0.88, 2.4, 2);

          // Organic clustered individual hand-drawn pine trees sprouting along the ridge!
          for (let t = 0; t < rd.count; t++) {
            const tx = 34 + (t / rd.count) * (W - 68) + (rng() - 0.5) * 26;
            const sy = rd.yBase + Math.sin(tx * 0.0075 + rd.seed) * rd.amp + Math.cos(tx * 0.015 + idx) * (rd.amp * 0.4);
            // Vary heights organically in natural groves (tall old-growth pines next to young saplings!)
            const groveMod = 0.55 + 0.55 * Math.sin(tx * 0.028 + idx * 2.1);
            const th = (rd.treeMin + rng() * (rd.treeMax - rd.treeMin)) * groveMod;
            const tw = th * (0.34 + rng() * 0.14);
            drawPineTree(ctx, tx, sy + 18, th, tw, rd.col, U.adjustHex(rd.col, -18), rng, idx >= 2 ? 4 : 3);
          }

          // Luminous drifting watercolor valley fog veil rolling across lower half of each mountain ridge!
          if (rd.mistA > 0) {
            const mg = ctx.createLinearGradient(0, rd.yBase - 12, 0, rd.yBase + 88);
            mg.addColorStop(0, 'rgba(236,244,240,0)');
            mg.addColorStop(0.5, `rgba(236,244,240,${rd.mistA})`);
            mg.addColorStop(1, 'rgba(236,244,240,0)');
            ctx.fillStyle = mg;
            ctx.fillRect(20, rd.yBase - 12, W - 40, 100);
          }
        });

        // Hand-sketched distant migrating cranes gliding softly through luminous upper valley mist!
        for (const [bx, by, sc] of [[156, 326, 1.0], [188, 314, 0.85], [218, 330, 0.72], [442, 338, 0.9], [472, 328, 0.75]]) {
          ctx.save(); ctx.strokeStyle = '#1E3336'; ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(bx - 12 * sc, by + 3 * sc);
          ctx.quadraticCurveTo(bx - 5 * sc, by - 5 * sc, bx, by);
          ctx.quadraticCurveTo(bx + 5 * sc, by - 5 * sc, bx + 12 * sc, by + 3 * sc);
          ctx.stroke(); ctx.restore();
        }
        ctx.restore();
        drawJournalRuleDivider(ctx, 260, rng, pal);
      },
    },

    // ─── 43. Vintage Tram / Streetcar Front Elevation sketch on blueprint-grid journal
    {
      id: 'sketch_43', name: '复古电车图', layout: 'bottom', shape: 'vintage_streetcar',
      pal: { bg: '#EDF3F7', bg2: '#E1EBF2', ink: '#1A2738', muted: '#51657A', acc: '#D89830', acc2: '#B84636', wash: '#8EB2C8', grid: '#5E86A8', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'graph');
        const ink = pal.ink;

        // Overhead catenary contact wire stretching across top (y=72)
        inkLine(ctx, 24, 72, 576, 72, rng, U.rgba(ink, 0.65), 2.2, 0.8, false);
        inkLine(ctx, 24, 60, 576, 60, rng, U.rgba(ink, 0.25), 1.0, 0.6, false);

        // Soft blueprint watercolor wash behind tram elevation
        watercolorPatch(ctx, 300, 272, 180, 146, pal.wash, rng, 0.18);

        // Diamond Pantograph Collector reaching from tram roof up to overhead wire!
        const cx = 300;
        inkLine(ctx, cx - 54, 72, cx + 54, 72, rng, ink, 4.0, 0.5, false); // contact bow
        inkLine(ctx, cx - 34, 74, cx - 58, 114, rng, ink, 2.4, 0.6);
        inkLine(ctx, cx + 34, 74, cx + 58, 114, rng, ink, 2.4, 0.6);
        inkLine(ctx, cx - 58, 114, cx - 28, 154, rng, ink, 2.6, 0.6);
        inkLine(ctx, cx + 58, 114, cx + 28, 154, rng, ink, 2.6, 0.6);
        wobblyRect(ctx, cx - 44, 152, 88, 12, rng, 0.7, { fill: '#7B8A96', stroke: ink, lw: 1.8 });

        // Classic Lisbon / San Francisco / Kyoto Vintage Wooden Streetcar Front Elevation!
        // Domed clerestory roof
        const roofPts = [[166, 198], [186, 166], [414, 166], [434, 198]];
        watercolorPoly(ctx, roofPts, '#7E8E9B', rng, 0.74, 1.4, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.4; wobblyPolyPath(ctx, roofPts, rng, 1.1, true); ctx.stroke();
        // Destination route headboard box!
        wobblyRect(ctx, 232, 174, 136, 22, rng, 0.8, { fill: '#223042', stroke: ink, lw: 1.8 });
        inkLine(ctx, 250, 185, 350, 185, rng, '#F5EFE2', 2.6, 0.7, false);

        // Upper cream window bay & lower iconic saffron-mustard / crimson streetcar body!
        wobblyRect(ctx, 156, 198, 288, 108, rng, 1.4, { fill: '#FAF5E8', stroke: ink, lw: 2.5 });
        watercolorWashRect(ctx, 156, 306, 288, 104, pal.acc, rng, 0.82);
        wobblyRect(ctx, 156, 306, 288, 104, rng, 1.4, { stroke: ink, lw: 2.5 });
        // Crimson waist stripe belt
        wobblyRect(ctx, 156, 306, 288, 18, rng, 0.9, { fill: U.rgba(pal.acc2, 0.88), stroke: ink, lw: 1.8 });

        // 3 Arched front driver windows with glass reflections & hanging strap loops visible inside!
        for (let i = 0; i < 3; i++) {
          const wx = 176 + i * 86;
          wobblyRect(ctx, wx, 214, 74, 80, rng, 1.0, { fill: U.rgba('#3B5C78', 0.42), stroke: ink, lw: 2.0 });
          inkLine(ctx, wx + 12, 226, wx + 36, 254, rng, 'rgba(255,255,255,0.68)', 2.4, 0.4, false);
          inkLine(ctx, wx + 16, 248, wx + 30, 264, rng, 'rgba(255,255,255,0.52)', 1.6, 0.4, false);
        }
        // Central vintage brass cyclops headlamp!
        wobblyEllipse(ctx, cx, 356, 24, 24, rng, { fill: '#FAF0C8', stroke: '#8E6224', lw: 4.5, doublePass: false });
        wobblyEllipse(ctx, cx, 356, 24, 24, rng, { stroke: ink, lw: 2.0, doublePass: false });
        // Side running marker lamps
        wobblyEllipse(ctx, 186, 356, 8, 8, rng, { fill: pal.acc2, stroke: ink, lw: 1.5, doublePass: false });
        wobblyEllipse(ctx, 414, 356, 8, 8, rng, { fill: pal.acc2, stroke: ink, lw: 1.5, doublePass: false });
        // Side wing mirrors sticking out on left & right
        inkLine(ctx, 156, 238, 134, 238, rng, ink, 2.2, 0.4, false);
        wobblyRect(ctx, 124, 224, 12, 28, rng, 0.6, { fill: '#7B8A96', stroke: ink, lw: 1.6, doublePass: false });
        inkLine(ctx, 444, 238, 466, 238, rng, ink, 2.2, 0.4, false);
        wobblyRect(ctx, 464, 224, 12, 28, rng, 0.6, { fill: '#7B8A96', stroke: ink, lw: 1.6, doublePass: false });

        // Cowcatcher bumper fender, bogie steel wheels & receding steel tram rails!
        wobblyRect(ctx, 146, 408, 308, 14, rng, 1.0, { fill: '#353F4B', stroke: ink, lw: 2.2 });
        wobblyRect(ctx, 184, 422, 34, 22, rng, 0.7, { fill: '#222830', stroke: ink, lw: 1.8, doublePass: false });
        wobblyRect(ctx, 382, 422, 34, 22, rng, 0.7, { fill: '#222830', stroke: ink, lw: 1.8, doublePass: false });
        // Ground & steel rail ticks
        inkLine(ctx, 48, 444, 552, 444, rng, ink, 2.4, 1.2);
        // Architectural dimension callout lines on left & right margins!
        inkLine(ctx, 96, 166, 96, 444, rng, U.rgba(ink, 0.42), 1.2, 0.5, false);
        inkLine(ctx, 88, 166, 104, 166, rng, U.rgba(ink, 0.42), 1.2, 0.3, false);
        inkLine(ctx, 88, 444, 104, 444, rng, U.rgba(ink, 0.42), 1.2, 0.3, false);
        drawTinyScript(ctx, 466, 108, 92, 3, ink, rng, 0.42);
        drawJournalRuleDivider(ctx, 470, rng, pal);
      },
    },

    // ─── 44. Ceramic Teapot & Two Tea Bowls on woven bamboo mat sketch
    {
      id: 'sketch_44', name: '竹席茶壶盏', layout: 'top', shape: 'ceramic_teapot',
      pal: { bg: '#F7F4EA', bg2: '#EDE9DC', ink: '#1E2420', muted: '#59635B', acc: '#4F7C72', acc2: '#BA8446', wash: '#A6C2B8', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Soft celadon watercolor wash behind tea set
        watercolorPatch(ctx, 290, 480, 210, 128, pal.wash, rng, 0.22);

        // Woven Bamboo Tea Mat (Sudare) angled gently in lower perspective (y: 520..692)!
        const matPts = [[64, 546], [536, 546], [568, 694], [32, 694]];
        watercolorPoly(ctx, matPts, '#D6B27A', rng, 0.62, 2.0, 2);
        // Horizontal fine bamboo slats & vertical dark cotton binding threads!
        ctx.save();
        wobblyPolyPath(ctx, matPts, rng, 1.2, true); ctx.clip();
        for (let my = 556; my < 692; my += 11) {
          inkLine(ctx, 30, my, 570, my, rng, U.rgba('#7B582C', 0.38), 1.4, 0.9, false);
        }
        for (const tx of [126, 240, 360, 474]) {
          inkLine(ctx, tx, 546, tx + (tx - 300) * 0.14, 694, rng, U.rgba('#2B2620', 0.62), 2.4, 0.6, false);
        }
        ctx.restore();
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, matPts, rng, 1.3, true); ctx.stroke();

        // Hero Celadon-Glazed Ceramic Teapot with bent bamboo overhead handle (left-center: 224, 536)!
        const px = 224, py = 544;
        // Arched bent-bamboo handle rising gracefully above teapot!
        ctx.save();
        ctx.strokeStyle = '#9C7038'; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(px, py - 46, 86, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
        ctx.strokeStyle = ink; ctx.lineWidth = 2.0; ctx.stroke();
        // Wrapped rattan binding knots on handle joints
        for (const ox of [-84, 84]) {
          wobblyRect(ctx, px + ox - 7, py - 66, 14, 18, rng, 0.6, { fill: '#C89B58', stroke: ink, lw: 1.5, doublePass: false });
        }
        ctx.restore();

        // Curved pouring spout (left side)
        const spPts = [[px - 74, py - 8], [px - 128, py - 56], [px - 116, py - 66], [px - 66, py - 34]];
        watercolorPoly(ctx, spPts, pal.acc, rng, 0.78, 1.4, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, spPts, rng, 1.0, true); ctx.stroke();

        // Plump wheel-thrown ceramic teapot belly!
        wobblyEllipse(ctx, px, py + 48, 86, 16, rng, { fill: 'rgba(30,26,20,0.14)', amp: 1.6 });
        wobblyEllipse(ctx, px, py - 6, 88, 66, rng, { fill: U.rgba(pal.acc, 0.84), stroke: ink, lw: 2.6, amp: 1.8 });
        // Hand-painted stoneware foot glaze dip (unpainted raw clay bottom edge!)
        ctx.save();
        wobblyEllipsePath(ctx, px, py - 6, 86, 64, rng, 1.2); ctx.clip();
        watercolorWashRect(ctx, px - 92, py + 30, 184, 42, '#C8B08E', rng, 0.86);
        inkLine(ctx, px - 88, py + 32, px + 88, py + 32, rng, U.rgba(ink, 0.55), 1.6, 1.6, false);
        ctx.restore();
        // Subtle celadon crackle-glaze highlight
        ctx.strokeStyle = 'rgba(255,255,255,0.52)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(px, py - 6, 68, -2.5, -1.85); ctx.stroke();
        // Recessed lid & round ceramic knob
        wobblyEllipse(ctx, px, py - 58, 42, 12, rng, { fill: '#6D9E92', stroke: ink, lw: 2.0 });
        wobblyEllipse(ctx, px, py - 72, 11, 8, rng, { fill: '#5B8B7E', stroke: ink, lw: 1.8, doublePass: false });

        // Two Hand-Thrown Ceramic Tea Bowls (right side of bamboo mat!)
        function drawTeaBowl(cx, cy, r, col) {
          wobblyEllipse(ctx, cx, cy + 32, r * 0.75, 10, rng, { fill: 'rgba(30,24,18,0.12)', amp: 1.2 });
          const bPts = [[cx - r, cy - 14], [cx + r, cy - 14], [cx + r * 0.78, cy + 28], [cx - r * 0.78, cy + 28]];
          watercolorPoly(ctx, bPts, col, rng, 0.82, 1.6, 2);
          ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, bPts, rng, 1.1, true); ctx.stroke();
          wobblyEllipse(ctx, cx, cy - 14, r, 13, rng, { fill: '#F4EDE0', stroke: ink, lw: 2.0 });
          wobblyEllipse(ctx, cx, cy - 12, r * 0.82, 9, rng, { fill: U.rgba('#B89A46', 0.65), doublePass: false });
          // Delicate rising tea steam!
          ctx.save(); ctx.strokeStyle = U.rgba(ink, 0.34); ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(cx - 8, cy - 28);
          ctx.bezierCurveTo(cx - 22, cy - 62, cx + 12, cy - 88, cx - 4, cy - 122); ctx.stroke();
          ctx.restore();
        }
        drawTeaBowl(416, 578, 48, '#5E8A7E');
        drawTeaBowl(494, 622, 42, '#7E9B88');

        // Fresh camellia tea sprig resting softly across front-left of mat
        inkLine(ctx, 112, 652, 232, 636, rng, '#46684E', 2.0, 1.2, false);
        drawLeaf(ctx, 152, 646, 34, 13, -0.5, '#5A8460', ink, rng, 0.76);
        drawLeaf(ctx, 186, 642, 30, 11, 0.4, '#4B7454', ink, rng, 0.76);
        drawJournalRuleDivider(ctx, 260, rng, pal);
      },
    },

    // ─── 45. Hand-Drawn Classical Violin silhouette, f-holes & bow diagonally
    {
      id: 'sketch_45', name: '手绘古典琴', layout: 'bottom_right', shape: 'classical_violin',
      pal: { bg: '#231A17', bg2: '#18110F', ink: '#F5EFE2', muted: '#C2B4AA', acc: '#D88B44', acc2: '#E5BE70', wash: '#4E342A', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'linen_journal');
        const ink = pal.ink;

        // Vintage Antique Cream Classical Sheet-Music Manuscript Page pinned across upper-right behind violin (x: 242..566, y: 34..444)!
        ctx.save(); ctx.translate(412, 238); ctx.rotate(0.06);
        drawTornCard(ctx, -148, -192, 296, 384, '#F5EFE0', '#3A2820', rng, { shadowBlur: 14 });
        // 4 crisp 5-line musical staves with beamed notes & bar lines!
        for (let st = 0; st < 4; st++) {
          const sy0 = -134 + st * 86;
          for (let l = 0; l < 5; l++) {
            inkLine(ctx, -124, sy0 + l * 10, 124, sy0 + l * 10, rng, 'rgba(35,26,22,0.52)', 1.1, 0.4, false);
          }
          inkLine(ctx, -124, sy0, -124, sy0 + 40, rng, '#261C18', 1.8, 0.3, false);
          inkLine(ctx, 0, sy0, 0, sy0 + 40, rng, '#261C18', 1.4, 0.3, false);
          inkLine(ctx, 124, sy0, 124, sy0 + 40, rng, '#261C18', 2.0, 0.3, false);
          for (let n = 0; n < 6; n++) {
            const nx = -92 + n * 38;
            const ny = sy0 + ((st * 3 + n * 2) % 5) * 9;
            wobblyEllipse(ctx, nx, ny, 5.5, 4, rng, { fill: '#261C18', rot: -0.3, doublePass: false });
            inkLine(ctx, nx + 5, ny, nx + 5, ny - 24, rng, '#261C18', 1.5, 0.3, false);
            if (n % 2 === 0 && n < 5) {
              const ny2 = sy0 + ((st * 3 + (n + 1) * 2) % 5) * 9;
              inkLine(ctx, nx + 5, ny - 24, nx + 43, ny2 - 24, rng, '#261C18', 3.0, 0.3, false);
            }
          }
        }
        ctx.restore();
        drawWashiTape(ctx, 496, 46, 92, 22, 24, pal.acc, 'stripes', rng, 0.85);

        // Hero Classical Violin angled gracefully across upper-left & left column (clears bottom_right x>=132, y>=492!)
        // Wait: Place violin center at (210, 286), tilted +0.46 rad so scroll points toward top-right (348, 86) & tailpiece points down-left (78, 520) — staying right along x<125 below y=480!
        ctx.save();
        ctx.translate(216, 294);
        ctx.rotate(0.44);

        // Horsehair Violin Bow crossing elegantly behind/beside violin!
        inkLine(ctx, 64, -228, 72, 260, rng, '#B8763C', 4.6, 0.6, false); // pernambuco wood stick
        inkLine(ctx, 56, -222, 62, 248, rng, U.rgba('#F5EFE2', 0.72), 2.2, 0.5, false); // white horsehair ribbon
        wobblyRect(ctx, 56, 224, 16, 28, rng, 0.5, { fill: '#181412', stroke: pal.acc2, lw: 1.4, doublePass: false }); // frog

        // Violin hourglass spruce & maple figure-eight body!
        function violinBodyPath(c) {
          c.beginPath();
          c.moveTo(0, -116);
          // Upper bout right -> C-bout waist -> lower bout right
          c.bezierCurveTo(72, -116, 94, -58, 76, -18);
          c.bezierCurveTo(54, -8, 50, 26, 76, 40);
          c.bezierCurveTo(106, 68, 104, 168, 0, 174);
          // Symmetrical left side
          c.bezierCurveTo(-104, 168, -106, 68, -76, 40);
          c.bezierCurveTo(-50, 26, -54, -8, -76, -18);
          c.bezierCurveTo(-94, -58, -72, -116, 0, -116);
          c.closePath();
        }
        ctx.save();
        violinBodyPath(ctx);
        // Rich warm amber-chestnut Stradivarius varnish gradient!
        const vg = ctx.createRadialGradient(-18, 22, 16, 0, 24, 154);
        vg.addColorStop(0, '#D9863B');
        vg.addColorStop(0.65, '#A65224');
        vg.addColorStop(1, '#6E2E14');
        ctx.fillStyle = vg; ctx.fill();
        ctx.strokeStyle = ink; ctx.lineWidth = 2.8; ctx.stroke();
        // Double delicate inlaid purfling border
        ctx.scale(0.92, 0.94);
        ctx.strokeStyle = U.rgba(pal.acc2, 0.45); ctx.lineWidth = 1.4;
        violinBodyPath(ctx); ctx.stroke();
        ctx.restore();

        // Iconic carved F-holes flanking the maple bridge!
        for (const sgn of [-1, 1]) {
          ctx.save(); ctx.strokeStyle = '#18110F'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(sgn * 34, -8);
          ctx.bezierCurveTo(sgn * 26, 18, sgn * 50, 44, sgn * 44, 72);
          ctx.stroke();
          ctx.fillStyle = '#18110F';
          ctx.beginPath(); ctx.arc(sgn * 36, -8, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(sgn * 42, 72, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // Ebony chinrest (bottom-left), tailpiece, carved maple bridge & ebony fingerboard!
        wobblyEllipse(ctx, -46, 134, 34, 24, rng, { fill: '#1C1614', stroke: ink, lw: 1.6, rot: 0.35, doublePass: false });
        const tailPts = [[-16, 94], [16, 94], [10, 166], [-10, 166]];
        ctx.fillStyle = '#191412'; wobblyPolyPath(ctx, tailPts, rng, 0.6, true); ctx.fill();
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();
        wobblyRect(ctx, -24, 34, 48, 9, rng, 0.5, { fill: '#E8C88A', stroke: ink, lw: 1.5, doublePass: false }); // bridge!
        const fbPts = [[-11, -246], [11, -246], [16, 4], [-16, 4]];
        ctx.fillStyle = '#181311'; wobblyPolyPath(ctx, fbPts, rng, 0.6, true); ctx.fill();
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();

        // Carved Scroll & 4 Tuning Pegs at top of pegbox!
        wobblyRect(ctx, -9, -294, 18, 48, rng, 0.6, { fill: '#8C441E', stroke: ink, lw: 1.8 });
        wobblyEllipse(ctx, 0, -304, 13, 13, rng, { fill: '#A85626', stroke: ink, lw: 1.8, doublePass: false });
        for (const [py, sgn] of [[-284, -1], [-274, 1], [-264, -1], [-254, 1]]) {
          inkLine(ctx, sgn * 9, py, sgn * 28, py, rng, '#1A1412', 4.0, 0.3, false);
          wobblyEllipse(ctx, sgn * 30, py, 6, 4, rng, { fill: '#1A1412', stroke: pal.acc2, lw: 1.2, doublePass: false });
        }

        // 4 Crisp Gilded Strings stretching from tailpiece over bridge up to pegbox!
        for (const sx of [-7.5, -2.5, 2.5, 7.5]) {
          inkLine(ctx, sx * 0.7, -274, sx * 1.15, 110, rng, U.rgba(pal.acc2, 0.85), 1.1, 0.3, false);
        }
        ctx.restore();
      },
    },

    // ─── 46. Stitched Patchwork Quilt / Fabric Swatch Scrapbook Grid
    {
      id: 'sketch_46', name: '拼布手作格', layout: 'center', shape: 'patchwork_quilt',
      pal: { bg: '#F4EFE4', bg2: '#EAE3D4', ink: '#1E2734', muted: '#556170', acc: '#B84D3E', acc2: '#3E6278', wash: '#DFB158', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // 4x5 Hand-Sewn Fabric Swatch Quilt Grid covering outer frame, with a stitched unbleached linen center title panel!
        const cols = 4, rows = 5;
        const padX = 28, padY = 28;
        const cw = (W - padX * 2) / cols;
        const ch = (H - padY * 2) / rows;
        const fabrics = [
          { col: '#43667D', pat: 'sashiko' }, { col: '#C45842', pat: 'gingham' },
          { col: '#D8A446', pat: 'dots' },    { col: '#567B62', pat: 'stripes' },
          { col: '#C98A74', pat: 'diag' },    { col: '#3B516B', pat: 'sashiko' },
          { col: '#849A6E', pat: 'dots' },    { col: '#C25A48', pat: 'stripes' },
          { col: '#D6A858', pat: 'gingham' }, { col: '#5C7B8A', pat: 'diag' },
        ];

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = padX + c * cw, y = padY + r * ch;
            // Skip center 2x2 tiles? Wait: rows 0..4 (each ch=140px): row 0=28..168, row 1=168..308, row 2=308..448, row 3=448..588, row 4=588..728.
            // SAFE_ZONES.center is x: 78..522, y: 270..486! So we draw the full patchwork grid behind, AND then hand-sew a large crisp unbleached linen center title patch right over (62, 254, 476, 248)!
            const fb = fabrics[(r * 3 + c * 2) % fabrics.length];
            watercolorWashRect(ctx, x + 3, y + 3, cw - 6, ch - 6, fb.col, rng, 0.56);

            ctx.save();
            ctx.beginPath(); ctx.rect(x + 4, y + 4, cw - 8, ch - 8); ctx.clip();
            if (fb.pat === 'gingham') {
              ctx.fillStyle = 'rgba(255,250,240,0.28)';
              for (let gx = x; gx < x + cw; gx += 22) ctx.fillRect(gx, y, 10, ch);
              for (let gy = y; gy < y + ch; gy += 22) ctx.fillRect(x, gy, cw, 10);
            } else if (fb.pat === 'dots') {
              ctx.fillStyle = 'rgba(255,250,240,0.52)';
              for (let gx = x + 14; gx < x + cw - 8; gx += 20) {
                for (let gy = y + 14; gy < y + ch - 8; gy += 20) {
                  ctx.beginPath(); ctx.arc(gx, gy, 3.0, 0, Math.PI * 2); ctx.fill();
                }
              }
            } else if (fb.pat === 'stripes') {
              ctx.strokeStyle = 'rgba(255,250,240,0.42)'; ctx.lineWidth = 3.2;
              for (let gx = x + 10; gx < x + cw; gx += 16) {
                ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + ch); ctx.stroke();
              }
            } else if (fb.pat === 'sashiko') {
              // Traditional Japanese Sashiko white running-stitch cross motifs!
              ctx.strokeStyle = 'rgba(250,245,234,0.68)'; ctx.lineWidth = 1.6;
              for (let gx = x + 22; gx < x + cw - 12; gx += 32) {
                for (let gy = y + 22; gy < y + ch - 12; gy += 32) {
                  ctx.beginPath(); ctx.moveTo(gx - 8, gy); ctx.lineTo(gx + 8, gy);
                  ctx.moveTo(gx, gy - 8); ctx.lineTo(gx, gy + 8); ctx.stroke();
                }
              }
            } else if (fb.pat === 'diag') {
              pencilHatch(ctx, x, y, cw, ch, 45, 12, '#FAF5E8', 0.34, rng);
            }
            ctx.restore();

            wobblyRect(ctx, x + 2, y + 2, cw - 4, ch - 4, rng, 1.0, { stroke: U.rgba(ink, 0.55), lw: 1.5, doublePass: false });
          }
        }

        // Visible hand-sewn running stitches along quilt seam lines!
        for (let c = 1; c < cols; c++) drawStitches(ctx, padX + c * cw, padY, padX + c * cw, H - padY, '#FAF4E8', ink, rng, 18);
        for (let r = 1; r < rows; r++) drawStitches(ctx, padX, padY + r * ch, W - padX, padY + r * ch, '#FAF4E8', ink, rng, 18);

        // Center Appliqué Unbleached Linen Patch hand-stitched cleanly over `SAFE_ZONES.center`!
        ctx.save();
        ctx.shadowColor = 'rgba(24,20,16,0.20)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
        wobblyRect(ctx, 64, 254, 472, 248, rng, 1.6, { fill: '#FAF5EA', stroke: ink, lw: 2.0 });
        ctx.restore();
        U.drawLinenWeave(ctx, 0.03, false);
        // Crimson hand-sewn blanket stitches bordering all 4 sides of center linen patch!
        drawStitches(ctx, 76, 266, 524, 266, pal.acc, ink, rng, 16);
        drawStitches(ctx, 76, 490, 524, 490, pal.acc, ink, rng, 16);
        drawStitches(ctx, 76, 266, 76, 490, pal.acc, ink, rng, 16);
        drawStitches(ctx, 524, 266, 524, 490, pal.acc, ink, rng, 16);
        // Cute hand-drawn wooden 4-hole sewing buttons in top-left & bottom-right corners of patch!
        for (const [bx, by, col] of [[92, 282, '#C88D48'], [508, 474, '#43667D']]) {
          wobblyEllipse(ctx, bx, by, 12, 12, rng, { fill: col, stroke: ink, lw: 1.6, doublePass: false });
          inkLine(ctx, bx - 4, by - 4, bx + 4, by + 4, rng, '#FAF5EA', 1.6, 0.2, false);
          inkLine(ctx, bx + 4, by - 4, bx - 4, by + 4, rng, '#FAF5EA', 1.6, 0.2, false);
        }
      },
    },

    // ─── 47. Hand-Drawn Folding Chair & Beach Parasol Stripes in crisp pastel gouache
    {
      id: 'sketch_47', name: '条纹遮阳伞', layout: 'top_right', shape: 'beach_parasol',
      pal: { bg: '#F7F1E4', bg2: '#EDE4D1', ink: '#1D293A', muted: '#536478', acc: '#DF644B', acc2: '#569A94', wash: '#9AC8CE', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'cotton');
        const ink = pal.ink;

        // Crisp summer Mediterranean sea horizon & golden sand dune (below y=440, clears top_right!)
        watercolorWashRect(ctx, 24, 456, 552, 86, '#6EA8B8', rng, 0.45);
        inkLine(ctx, 24, 456, 576, 456, rng, U.rgba(ink, 0.48), 1.6, 1.0, false);
        for (let wy = 472; wy < 536; wy += 16) {
          inkLine(ctx, 44 + (wy % 3) * 26, wy, 534 - (wy % 2) * 32, wy, rng, 'rgba(255,255,255,0.55)', 1.8, 1.4, false);
        }
        // Soft sandy beach foreground
        const sandPts = [[24, 540], [220, 526], [420, 546], [576, 534], [576, 732], [24, 732]];
        watercolorPoly(ctx, sandPts, '#E8D2A8', rng, 0.64, 2.2, 2);
        inkLine(ctx, 24, 540, 576, 534, rng, U.rgba(ink, 0.4), 1.5, 2.0, false);

        // Tall Striped Pastel Gouache Beach Parasol rising on LEFT side (top canopy tilts across x: 24..344, y: 266..450 — pole & edge clear top_right!)
        // Wait: top_right is x:132..558, y:38..250. So parasol crown sits cleanly at y=284 (zero overlap with y<=250!) with tall tilted finial peaking on left at (92, 232)!
        ctx.save();
        ctx.translate(216, 422);
        ctx.rotate(-0.22);
        // Wooden beach umbrella pole planted into sand!
        inkLine(ctx, 0, -148, 0, 266, rng, '#A67242', 7.5, 0.8, false);
        inkLine(ctx, 0, -148, 0, 266, rng, ink, 1.8, 0.8, false);

        // Wide striped parasol canopy (coral, cream, mint-teal alternating gouache panels!)
        const R = 178, hCan = 92;
        const pCols = [pal.acc, '#FAF5E8', pal.acc2, '#FAF5E8', pal.acc, '#FAF5E8'];
        for (let i = 0; i < 6; i++) {
          const x1 = -R + (2 * R * i) / 6;
          const x2 = -R + (2 * R * (i + 1)) / 6;
          const y1 = Math.pow(x1 / R, 2) * 26;
          const y2 = Math.pow(x2 / R, 2) * 26;
          const pts = [[0, -hCan], [x1, y1], [(x1 + x2) * 0.5, (y1 + y2) * 0.5 - 12], [x2, y2]];
          watercolorPoly(ctx, pts, pCols[i], rng, 0.88, 1.4, 2);
          ctx.strokeStyle = ink; ctx.lineWidth = 2.0; wobblyPolyPath(ctx, pts, rng, 1.0, true); ctx.stroke();
        }
        // Wooden top finial ball & white scalloped cotton fringe tassels!
        wobblyEllipse(ctx, 0, -hCan - 8, 7, 7, rng, { fill: '#A67242', stroke: ink, lw: 1.6, doublePass: false });
        for (let fx = -R + 8; fx <= R - 8; fx += 14) {
          const fy = Math.pow(fx / R, 2) * 26;
          inkLine(ctx, fx, fy, fx, fy + 16, rng, '#FAF5E8', 2.2, 0.4, false);
        }
        ctx.restore();

        // Wooden Folding Striped Canvas Beach Sling Chair (right foreground, x: 266..498, y: 494..678)!
        // Soft sand cast shadow under parasol & chair
        wobblyEllipse(ctx, 290, 680, 178, 26, rng, { fill: 'rgba(65,52,38,0.16)', amp: 2.0 });
        // Crossed teak wood folding frame struts
        inkLine(ctx, 306, 672, 464, 492, rng, '#8C5B32', 7.5, 0.7, false);
        inkLine(ctx, 306, 672, 464, 492, rng, ink, 1.8, 0.7, false);
        inkLine(ctx, 344, 672, 488, 514, rng, '#7A4E28', 7.0, 0.7, false);
        inkLine(ctx, 294, 596, 486, 672, rng, '#8C5B32', 7.0, 0.7, false);
        inkLine(ctx, 294, 596, 486, 672, rng, ink, 1.8, 0.7, false);
        // Striped pastel canvas sling fabric stretched across chair frame!
        const slingPts = [[446, 514], [486, 532], [362, 628], [292, 600]];
        watercolorPoly(ctx, slingPts, '#FAF5E8', rng, 0.94, 1.4, 2);
        // Crisp coral & mint longitudinal sling stripes
        ctx.save(); wobblyPolyPath(ctx, slingPts, rng, 1.0, true); ctx.clip();
        for (let s = -4; s <= 4; s++) {
          inkLine(ctx, 446 + s * 12, 504 + s * 6, 312 + s * 12, 616 + s * 6, rng, s % 2 === 0 ? pal.acc : pal.acc2, 6.5, 0.6, false);
        }
        ctx.restore();
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; wobblyPolyPath(ctx, slingPts, rng, 1.0, true); ctx.stroke();

        // Woven straw sunhat & open paperback resting on beach towel on far left (x: 68..184, y: 632..696)
        wobblyEllipse(ctx, 126, 668, 46, 14, rng, { fill: '#E2BA6A', stroke: ink, lw: 1.9 });
        wobblyEllipse(ctx, 126, 656, 22, 12, rng, { fill: '#D4A854', stroke: ink, lw: 1.8, doublePass: false });
        inkLine(ctx, 106, 662, 146, 662, rng, pal.acc, 3.6, 0.4, false);
        drawSplatter(ctx, 300, 620, 240, 70, 18, '#B89B6A', rng, 0.35);
      },
    },

    // ─── 48. Hanging Potted Ferns & Macrame Plant Hanger in ink lines
    {
      id: 'sketch_48', name: '编织吊兰架', layout: 'bottom_right', shape: 'macrame_fern',
      pal: { bg: '#1D2421', bg2: '#141A17', ink: '#F4EFE2', muted: '#B0BCB4', acc: '#72B07E', acc2: '#DFB67A', wash: '#31453B', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Sunlit warm cream arched plaster wall alcove behind hanging macrame fern (x: 42..456, y: 26..474 — clears bottom_right!)
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(42, 468); ctx.lineTo(42, 210);
        ctx.arc(248, 210, 206, Math.PI, 0, false);
        ctx.lineTo(454, 468); ctx.closePath();
        ctx.fillStyle = '#EFE9DA'; ctx.fill();
        ctx.strokeStyle = pal.acc2; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.restore();

        // Brass ceiling hook & wooden suspension ring at upper-center-left (x=248, y=42)
        inkLine(ctx, 248, 12, 248, 46, rng, '#8C5E2E', 4.2, 0.4, false);
        wobblyEllipse(ctx, 248, 60, 15, 15, rng, { stroke: '#8C5E2E', lw: 4.0, amp: 0.7, doublePass: false });

        // Intricate Hand-Knotted Cotton Macrame Plant Hanger Cords (dark-inked natural rope crisp against cream alcove!)
        const mx = 248;
        const rope = '#6E563B';
        // 4 upper braided macrame cords descending from wooden ring to diamond knots -> pot cradle!
        const knots = [
          [mx - 52, 156], [mx - 18, 156], [mx + 18, 156], [mx + 52, 156],
          [mx - 74, 244], [mx - 26, 244], [mx + 26, 244], [mx + 74, 244],
        ];
        // Ring to tier 1
        for (let i = 0; i < 4; i++) inkLine(ctx, mx, 74, knots[i][0], knots[i][1], rng, rope, 2.4, 1.0, false);
        // Diamond criss-cross lacing tier 1 -> tier 2 -> ceramic pot rim (y=346)
        inkLine(ctx, knots[0][0], knots[0][1], knots[4][0], knots[4][1], rng, rope, 2.2, 0.9, false);
        inkLine(ctx, knots[0][0], knots[0][1], knots[5][0], knots[5][1], rng, rope, 2.2, 0.9, false);
        inkLine(ctx, knots[1][0], knots[1][1], knots[5][0], knots[5][1], rng, rope, 2.2, 0.9, false);
        inkLine(ctx, knots[1][0], knots[1][1], knots[6][0], knots[6][1], rng, rope, 2.2, 0.9, false);
        inkLine(ctx, knots[2][0], knots[2][1], knots[5][0], knots[5][1], rng, rope, 2.2, 0.9, false);
        inkLine(ctx, knots[2][0], knots[2][1], knots[6][0], knots[6][1], rng, rope, 2.2, 0.9, false);
        inkLine(ctx, knots[3][0], knots[3][1], knots[6][0], knots[6][1], rng, rope, 2.2, 0.9, false);
        inkLine(ctx, knots[3][0], knots[3][1], knots[7][0], knots[7][1], rng, rope, 2.2, 0.9, false);
        // Wooden beads threaded on macrame knots!
        knots.forEach(([kx, ky]) => wobblyEllipse(ctx, kx, ky, 6.5, 5.5, rng, { fill: '#B87E48', stroke: ink, lw: 1.4, doublePass: false }));

        // Lush Arching Boston Fern Fronds bursting generously out of pot (y: 164..420, sweeping down left margin x: 24..116 to y=650!)
        function drawFernFrond(ox, oy, cpx, cpy, ex, ey, leaflets, col) {
          ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(ox, oy); ctx.quadraticCurveTo(cpx, cpy, ex, ey); ctx.stroke();
          ctx.restore();
          for (let i = 1; i < leaflets; i++) {
            const t = i / leaflets;
            const px = (1 - t) * (1 - t) * ox + 2 * (1 - t) * t * cpx + t * t * ex;
            const py = (1 - t) * (1 - t) * oy + 2 * (1 - t) * t * cpy + t * t * ey;
            const tx = 2 * (1 - t) * (cpx - ox) + 2 * t * (ex - cpx);
            const ty = 2 * (1 - t) * (cpy - oy) + 2 * t * (ey - cpy);
            const ang = Math.atan2(ty, tx);
            const sz = 24 * Math.sin(t * Math.PI) + 7;
            drawLeaf(ctx, px, py, sz, sz * 0.28, ang - 1.1, col, ink, rng, 0.84);
            drawLeaf(ctx, px, py, sz, sz * 0.28, ang + 1.1, col, ink, rng, 0.84);
          }
        }
        // 8 Graceful arching fronds fanning outward & trailing down left column!
        drawFernFrond(mx - 20, 326, 120, 224, 56, 268, 12, '#629E6E');
        drawFernFrond(mx - 10, 324, 152, 168, 114, 146, 11, '#78B682');
        drawFernFrond(mx + 14, 322, 336, 162, 434, 198, 13, '#589464');
        drawFernFrond(mx + 30, 326, 404, 248, 514, 294, 13, '#72B07E');
        drawFernFrond(mx + 36, 334, 412, 344, 512, 424, 11, '#4C8458');
        drawFernFrond(mx - 36, 336, 108, 334, 44, 426, 12, '#78B682');
        // Long trailing cascade frond sweeping gracefully down LEFT margin (x: 34..110, y: 360..668 — clears bottom_right!)
        drawFernFrond(mx - 44, 344, 72, 426, 68, 654, 16, '#629E6E');

        // Speckled Cream & Terracotta Ceramic Hanging Pot (x: 174..322, y: 326..428)
        const potPts = [[mx - 74, 328], [mx + 74, 328], [mx + 56, 420], [mx - 56, 420]];
        watercolorPoly(ctx, potPts, '#E6DAC6', rng, 0.94, 1.8, 2);
        // Terracotta dipped lower pot base!
        const dipPts = [[mx - 65, 378], [mx + 65, 378], [mx + 56, 420], [mx - 56, 420]];
        watercolorPoly(ctx, dipPts, '#C86D4B', rng, 0.90, 1.4, 2);
        ctx.strokeStyle = ink; ctx.lineWidth = 2.4; wobblyPolyPath(ctx, potPts, rng, 1.2, true); ctx.stroke();
        // Macrame sling cords wrapping in front of ceramic pot & gathering into bottom tassel!
        for (let i = 4; i < 8; i++) {
          inkLine(ctx, knots[i][0], knots[i][1], knots[i][0] * 0.95 + mx * 0.05, 366, rng, rope, 2.2, 0.8, false);
          inkLine(ctx, knots[i][0] * 0.95 + mx * 0.05, 366, mx, 434, rng, rope, 2.2, 0.8, false);
        }
        // Bottom macrame knot & short fringe tassel (ends at y=476, cleanly above bottom_right y=492!)
        wobblyEllipse(ctx, mx, 434, 10, 7, rng, { fill: '#B87E48', stroke: ink, lw: 1.4, doublePass: false });
        for (let s = -5; s <= 5; s++) inkLine(ctx, mx + s * 2, 440, mx + s * 3.6, 474, rng, rope, 1.7, 0.6, false);

        // Smaller companion hanging succulent pot on upper-right (x=472, y=134) for asymmetric balance!
        inkLine(ctx, 472, 12, 472, 86, rng, rope, 1.8, 0.6, false);
        inkLine(ctx, 472, 86, 442, 148, rng, rope, 1.6, 0.5, false);
        inkLine(ctx, 472, 86, 502, 148, rng, rope, 1.6, 0.5, false);
        wobblyRect(ctx, 442, 148, 60, 46, rng, 1.0, { fill: '#D2A26E', stroke: ink, lw: 1.8 });
        drawLeaf(ctx, 472, 148, 34, 10, -2.1, pal.acc, ink, rng, 0.86);
        drawLeaf(ctx, 472, 148, 36, 10, -1.0, pal.acc, ink, rng, 0.86);
      },
    },

    // ─── 49. Handwritten-Style Recipe / Margin-Note Index Card with paperclip & coffee ring!
    {
      id: 'sketch_49', name: '咖啡渍便签', layout: 'center', shape: 'recipe_index_card',
      pal: { bg: '#EFE6D5', bg2: '#E3D7C1', ink: '#251C16', muted: '#695B4E', acc: '#B84B36', acc2: '#467460', wash: '#8C5B34', dark: false },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'kraft');
        const ink = pal.ink;

        // Background wooden cafe desk surface subtle plank lines
        for (const y of [164, 586]) inkLine(ctx, 0, y, W, y, rng, U.rgba('#5E4229', 0.16), 1.4, 1.2, false);

        // Slightly tilted cream-white ruled 5x7 Index Card (covers center cleanly!)
        // Keep index card upright enough that SAFE_ZONES.center (78..522, 270..486) sits squarely on clean bright cream paper!
        drawTornCard(ctx, 46, 86, 508, 584, '#FBF7EE', U.rgba(ink, 0.45), rng, { rough: 1.4, shadowBlur: 16, shadowY: 7 });

        // Authentic red top header rule & pale cyan ruled index lines!
        inkLine(ctx, 56, 168, 544, 168, rng, U.rgba(pal.acc, 0.62), 2.2, 0.7, false);
        inkLine(ctx, 56, 174, 544, 174, rng, U.rgba(pal.acc, 0.35), 1.1, 0.6, false);
        for (let ly = 212; ly <= 638; ly += 36) {
          ctx.strokeStyle = 'rgba(84,132,162,0.16)'; ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.moveTo(56, ly); ctx.lineTo(544, ly); ctx.stroke();
        }

        // Authentic bent silver-wire Paperclip clipped onto top-left corner of index card!
        ctx.save();
        ctx.translate(116, 108); ctx.rotate(-0.18);
        ctx.strokeStyle = '#5D6872'; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-14, -46); ctx.lineTo(-14, 38);
        ctx.arc(0, 38, 14, Math.PI, 0, true);
        ctx.lineTo(14, -36);
        ctx.arc(4, -36, 10, 0, Math.PI, true);
        ctx.lineTo(-6, 22);
        ctx.stroke();
        ctx.strokeStyle = '#DCE4EA'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();

        // Top recipe header doodle & checked ingredient boxes (y: 108..234, safely ABOVE center safe zone y=270!)
        drawTinyScript(ctx, 164, 118, 220, 2, ink, rng, 0.50);
        // Hand-sketched miniature rosemary & lemon slice vignette on top-right of card
        wobblyEllipse(ctx, 474, 128, 28, 28, rng, { fill: U.rgba('#EBC854', 0.48), stroke: ink, lw: 1.7, doublePass: false });
        for (let s = 0; s < 6; s++) {
          const a = (s / 6) * Math.PI * 2;
          inkLine(ctx, 474, 128, 474 + Math.cos(a) * 23, 128 + Math.sin(a) * 23, rng, U.rgba(ink, 0.45), 1.1, 0.3, false);
        }
        // Small checklist checkboxes row at y=194..234
        for (let k = 0; k < 2; k++) {
          const cy = 196 + k * 34;
          wobblyRect(ctx, 84, cy, 16, 16, rng, 0.6, { stroke: pal.acc2, lw: 1.6, doublePass: false });
          inkLine(ctx, 87, cy + 8, 92, cy + 14, rng, pal.acc2, 2.0, 0.3, false);
          inkLine(ctx, 92, cy + 14, 104, cy + 2, rng, pal.acc2, 2.0, 0.3, false);
          drawTinyScript(ctx, 114, cy + 9, 176 - k * 36, 1, ink, rng, 0.46);
        }

        // Realistic Double-Rim Espresso Coffee Ring Stain tucked cleanly in LOWER-RIGHT corner (y: 530..650, BELOW center safe zone y=486!)
        drawCoffeeRing(ctx, 456, 586, 56, '#7C4B24', rng, 0.28);

        // Lower-left hand-drawn margin doodles: steaming teacup icon, star & circled note (y: 526..644)
        wobblyRect(ctx, 86, 548, 42, 34, rng, 0.9, { fill: U.rgba(pal.acc, 0.22), stroke: ink, lw: 1.6 });
        ctx.strokeStyle = ink; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(128, 565, 9, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
        drawTinyScript(ctx, 154, 544, 198, 4, ink, rng, 0.46);
        // Red circled pencil margin highlight loop
        wobblyEllipse(ctx, 214, 622, 68, 16, rng, { stroke: U.rgba(pal.acc, 0.65), lw: 1.6, doublePass: false });

        // Crisp subtle frame marker around center safe zone
        wobblyRect(ctx, 74, 264, 452, 228, rng, 0.8, { stroke: U.rgba(pal.acc2, 0.22), lw: 1.1, doublePass: false });
      },
    },

    // ─── 50. Architectural Greenhouse / Glass Conservatory Frame filled with leafy silhouettes
    {
      id: 'sketch_50', name: '玻璃花房', layout: 'bottom', shape: 'victorian_greenhouse',
      pal: { bg: '#162420', bg2: '#0F1A17', ink: '#F4EFE2', muted: '#AABCB4', acc: '#6DB888', acc2: '#DDA85E', wash: '#2B4A3F', dark: true },
      render(ctx, rng, pal) {
        drawPaperBase(ctx, rng, pal, 'chalkboard');
        const ink = pal.ink;

        // Victorian Glass Conservatory Dome & Pitched Glass Wings Silhouette (x: 56..544, y: 46..446)
        const gx1 = 62, gx2 = 538, baseY = 446, wallTop = 248, domeY = 176;
        function conservatoryPath(c) {
          c.beginPath();
          c.moveTo(gx1, baseY);
          c.lineTo(gx1, wallTop);
          c.lineTo(180, wallTop - 44);
          c.lineTo(180, domeY);
          c.arc(300, domeY, 120, Math.PI, 0, false); // Central Victorian curved glass barrel dome!
          c.lineTo(420, wallTop - 44);
          c.lineTo(gx2, wallTop);
          c.lineTo(gx2, baseY);
          c.closePath();
        }

        // Fill glasshouse interior with luminous sunlit frosted mint-ivory glass so dark palms & iron mullions glow!
        ctx.save();
        conservatoryPath(ctx);
        const cg = ctx.createLinearGradient(0, 56, 0, baseY);
        cg.addColorStop(0, '#EBF4EE');
        cg.addColorStop(0.55, '#D4E8DC');
        cg.addColorStop(1, '#B4D4C2');
        ctx.fillStyle = cg; ctx.fill();
        ctx.clip();

        // Diagonal sunlit glass skylight rays
        watercolorPoly(ctx, [[120, 60], [220, 60], [110, 446], [40, 446]], '#FFFFFF', rng, 0.42, 2.0, 2);
        watercolorPoly(ctx, [[340, 60], [410, 60], [290, 446], [230, 446]], '#FFFFFF', rng, 0.36, 2.0, 2);

        // Tall Indoor Palm & Banana Fronds arching richly inside the sunlit conservatory dome!
        function drawIndoorPalm(ox, oy, ang, len, col) {
          const ex = ox + Math.cos(ang) * len, ey = oy + Math.sin(ang) * len;
          const cpx = (ox + ex) * 0.5, cpy = Math.min(oy, ey) - 36;
          ctx.strokeStyle = col; ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.moveTo(ox, oy); ctx.quadraticCurveTo(cpx, cpy, ex, ey); ctx.stroke();
          for (let i = 2; i < 12; i++) {
            const t = i / 12;
            const px = (1 - t) * (1 - t) * ox + 2 * (1 - t) * t * cpx + t * t * ex;
            const py = (1 - t) * (1 - t) * oy + 2 * (1 - t) * t * cpy + t * t * ey;
            drawLeaf(ctx, px, py, 34 * (1 - t * 0.35), 9, ang - 0.9, col, '#12221C', rng, 0.88);
            drawLeaf(ctx, px, py, 34 * (1 - t * 0.35), 9, ang + 0.9, col, '#12221C', rng, 0.88);
          }
        }
        drawIndoorPalm(300, 438, -1.85, 290, '#2C6B49');
        drawIndoorPalm(300, 438, -1.28, 300, '#3D825A');
        drawIndoorPalm(300, 438, -2.25, 224, '#1F563A');
        drawIndoorPalm(300, 438, -0.88, 224, '#1F563A');

        // Potted ferns & lush broadleaf shrubs crowding left & right conservatory wings!
        for (const [bx, by, rx, ry, col] of [
          [116, 408, 56, 68, '#2C6A48'], [178, 418, 48, 56, '#40825A'],
          [424, 414, 52, 62, '#347450'], [488, 404, 54, 72, '#245A3E'],
          [246, 424, 46, 48, '#4E9468'], [356, 424, 44, 52, '#3C7E58'],
        ]) {
          watercolorPatch(ctx, bx, by, rx, ry, col, rng, 0.78);
        }
        // Hanging basket silhouette inside glass dome
        inkLine(ctx, 300, 56, 300, 128, rng, '#5E3E22', 1.8, 0.4, false);
        wobblyEllipse(ctx, 300, 134, 24, 11, rng, { fill: '#C87846', stroke: '#162420', lw: 1.6, doublePass: false });
        drawLeaf(ctx, 286, 134, 28, 8, 2.2, '#3C7E58', '#162420', rng, 0.88);
        drawLeaf(ctx, 314, 134, 28, 8, 0.9, '#3C7E58', '#162420', rng, 0.88);

        // Low brick masonry plinth wall along bottom of greenhouse
        wobblyRect(ctx, gx1, 396, gx2 - gx1, 50, rng, 1.2, { fill: '#4A5E56', stroke: '#162420', lw: 1.8 });
        ctx.restore();

        // Crisp Architectural Dark-Wrought-Iron Greenhouse Mullions & Arched Glass Glazing Bars!
        ctx.save();
        conservatoryPath(ctx);
        ctx.strokeStyle = ink; ctx.lineWidth = 3.4; ctx.stroke();
        for (const mx of [102, 142, 180, 220, 260, 300, 340, 380, 420, 458, 498]) {
          const topY = (mx >= 180 && mx <= 420)
            ? domeY - Math.sqrt(Math.max(0, 120 * 120 - (mx - 300) * (mx - 300)))
            : wallTop - (1 - Math.abs(mx - 300) / 240) * 44;
          inkLine(ctx, mx, topY, mx, 396, rng, mx === 180 || mx === 420 ? '#162420' : 'rgba(22,36,32,0.52)',
            mx === 180 || mx === 420 ? 3.2 : 1.5, 0.6, false);
        }
        inkLine(ctx, gx1, wallTop, gx2, wallTop, rng, '#162420', 2.6, 0.8, false);
        inkLine(ctx, gx1, 322, gx2, 322, rng, 'rgba(22,36,32,0.55)', 1.8, 0.8, false);
        inkLine(ctx, 180, domeY, 420, domeY, rng, '#162420', 2.6, 0.8, false);
        inkLine(ctx, 300, 56, 300, 26, rng, pal.acc2, 3.0, 0.4, false);
        wobblyEllipse(ctx, 300, 36, 7, 7, rng, { fill: pal.acc2, stroke: ink, lw: 1.4, doublePass: false });

        // Arched Central Greenhouse Entry Doorway (262..338, y: 292..446)
        ctx.strokeStyle = '#B87E36'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(260, 446); ctx.lineTo(260, 330);
        ctx.arc(300, 330, 40, Math.PI, 0, false); ctx.lineTo(340, 446); ctx.stroke();
        inkLine(ctx, 300, 290, 300, 446, rng, '#B87E36', 2.2, 0.5, false);
        ctx.restore();

        // Ground baseline & delicate divider above bottom title zone
        inkLine(ctx, 40, 446, 560, 446, rng, ink, 2.6, 1.2);
        drawJournalRuleDivider(ctx, 472, rng, pal);
      },
    },

  ];

  window.COVER_ARTISTS.sketch = { plates };
})();
