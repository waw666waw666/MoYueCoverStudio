/* ═══════════════════════════════════════════════════════════════════════════
 * MoYue Cover Studio v6 · Core Rendering Engine & 18 Wild Stamp Die-Cuts
 * Canvas: 600 x 756 (2x supersampled -> 300 x 378 crisp WebP)
 * ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const W = 600;
  const H = 756;

  // 12 precision-calibrated typography safe zones (pixel coords on 600x756)
  // Exact 1:1 match with CSS classes in assets/v3_styles.css & assets/cover_deck.js
  const SAFE_ZONES = {
    bottom:          { x: 42,  y: 492, w: 516, h: 218, align: 'left' },
    top:             { x: 42,  y: 38,  w: 492, h: 212, align: 'left' },
    center:          { x: 78,  y: 270, w: 444, h: 216, align: 'center' },
    bottom_right:    { x: 132, y: 492, w: 426, h: 218, align: 'right' },
    top_right:       { x: 132, y: 38,  w: 426, h: 212, align: 'right' },
    vertical_left:   { x: 60,  y: 74,  w: 114, h: 444, align: 'vertical' },
    vertical_right:  { x: 426, y: 74,  w: 114, h: 444, align: 'vertical' },
    stamp_bottom:    { x: 88,  y: 448, w: 424, h: 204, align: 'center' },
    stamp_top:       { x: 88,  y: 110, w: 424, h: 196, align: 'center' },
    stamp_mid:       { x: 118, y: 286, w: 364, h: 184, align: 'center' },
    stamp_tri_bottom:{ x: 126, y: 500, w: 348, h: 166, align: 'center' },
    stamp_tri_top:   { x: 126, y: 90,  w: 348, h: 166, align: 'center' },
  };

  function makeRng(seed) {
    let a = (seed >>> 0) || 1337;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hexToRgb(hex) {
    let s = String(hex || '#000000').replace('#', '').trim();
    if (s.length === 3) s = s[0]+s[0]+s[1]+s[1]+s[2]+s[2];
    const n = parseInt(s, 16) || 0;
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgbToHex(r, g, b) {
    const c = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    return `#${c(r)}${c(g)}${c(b)}`;
  }

  function rgba(hex, a) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r},${g},${b},${a})`;
  }

  function mixHex(c1, c2, t) {
    const a = hexToRgb(c1), b = hexToRgb(c2);
    const k = Math.max(0, Math.min(1, t));
    return rgbToHex(a.r + (b.r - a.r) * k, a.g + (b.g - a.g) * k, a.b + (b.b - a.b) * k);
  }

  function adjustHex(hex, delta) {
    const { r, g, b } = hexToRgb(hex);
    return rgbToHex(r + delta, g + delta, b + delta);
  }

  // Cached noise tile for fast, crisp paper grain
  let _grainTile = null;
  function getGrainTile() {
    if (_grainTile) return _grainTile;
    const c = document.createElement('canvas');
    c.width = 160; c.height = 160;
    const g = c.getContext('2d');
    const img = g.createImageData(160, 160);
    const rng = makeRng(20261201);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.floor(rng() * 255);
      img.data[i] = v; img.data[i+1] = v; img.data[i+2] = v; img.data[i+3] = 255;
    }
    g.putImageData(img, 0, 0);
    _grainTile = c;
    return c;
  }

  function drawPaperGrain(ctx, alpha = 0.045, dark = false) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.globalCompositeOperation = dark ? 'screen' : 'multiply';
    const pat = ctx.createPattern(getGrainTile(), 'repeat');
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function drawLinenWeave(ctx, alpha = 0.05, dark = false) {
    ctx.save();
    ctx.strokeStyle = dark ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 6) {
      ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke();
    }
    ctx.strokeStyle = dark ? `rgba(255,255,255,${alpha * 0.72})` : `rgba(0,0,0,${alpha * 0.72})`;
    for (let y = 0; y < H; y += 6) {
      ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke();
    }
    ctx.restore();
  }

  function drawBrushedMetal(ctx, alpha = 0.05, dark = false) {
    ctx.save();
    const rng = makeRng(9091);
    for (let y = 0; y < H; y += 2) {
      const a = alpha * (0.3 + rng() * 0.9);
      ctx.fillStyle = dark ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 0.85})`;
      ctx.fillRect(0, y, W, 1);
    }
    // subtle anisotropic specular band
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.22)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0)');
    grad.addColorStop(1, dark ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.06)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function drawXuanTexture(ctx, seed, dark = false) {
    const rng = makeRng(seed + 771);
    drawPaperGrain(ctx, dark ? 0.045 : 0.055, dark);
    ctx.save();
    // Fine bamboo/mulberry fibers embedded in xuan paper
    for (let i = 0; i < 120; i++) {
      const x = rng() * W, y = rng() * H;
      const len = 8 + rng() * 26;
      const ang = rng() * Math.PI * 2;
      ctx.strokeStyle = dark
        ? `rgba(235,222,196,${0.03 + rng() * 0.04})`
        : `rgba(110,88,62,${0.04 + rng() * 0.05})`;
      ctx.lineWidth = 0.7 + rng() * 0.7;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        x + Math.cos(ang + 0.3) * len * 0.5,
        y + Math.sin(ang + 0.3) * len * 0.5,
        x + Math.cos(ang) * len,
        y + Math.sin(ang) * len
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSpineCrease(ctx, dark = false, xPos = 22) {
    ctx.save();
    const g = ctx.createLinearGradient(0, 0, xPos + 14, 0);
    g.addColorStop(0, dark ? 'rgba(0,0,0,0.36)' : 'rgba(0,0,0,0.14)');
    g.addColorStop(0.55, dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.22)');
    g.addColorStop(0.68, dark ? 'rgba(0,0,0,0.28)' : 'rgba(0,0,0,0.11)');
    g.addColorStop(0.82, dark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.15)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, xPos + 14, H);
    ctx.restore();
  }

  function drawWoodcutHatch(ctx, x, y, w, h, angleDeg, spacing, color, alpha = 0.5, seed = 11) {
    const rng = makeRng(seed);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((angleDeg * Math.PI) / 180);
    const diag = Math.hypot(w, h) * 0.65;
    ctx.strokeStyle = rgba(color, alpha);
    for (let pos = -diag; pos <= diag; pos += spacing) {
      ctx.lineWidth = 0.9 + rng() * 0.8;
      ctx.beginPath();
      const segs = 7;
      for (let s = 0; s <= segs; s++) {
        const px = -diag + (diag * 2 * s) / segs;
        const py = pos + (rng() - 0.5) * 1.4;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHalftoneRect(ctx, x, y, w, h, step, color, radiusFn) {
    ctx.save();
    ctx.fillStyle = color;
    for (let gy = y + step * 0.5; gy < y + h; gy += step) {
      const row = Math.floor((gy - y) / step);
      const off = (row % 2) * step * 0.5;
      for (let gx = x + off; gx < x + w; gx += step) {
        const nx = (gx - x) / Math.max(1, w);
        const ny = (gy - y) / Math.max(1, h);
        const r = radiusFn(nx, ny, gx, gy);
        if (r > 0.35) {
          ctx.beginPath();
          ctx.arc(gx, gy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  function drawMicroBarcode(ctx, x, y, w, h, color, seed = 42) {
    const rng = makeRng(seed);
    ctx.save();
    ctx.fillStyle = color;
    let cx = x;
    while (cx < x + w - 2) {
      const bw = rng() < 0.4 ? 1.5 : (rng() < 0.75 ? 3 : 5);
      if (cx + bw <= x + w) ctx.fillRect(cx, y, bw, h);
      cx += bw + (rng() < 0.5 ? 2 : 3.5);
    }
    ctx.restore();
  }

  function drawRegistrationMark(ctx, cx, cy, r, color, alpha = 0.65) {
    ctx.save();
    ctx.strokeStyle = rgba(color, alpha);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
    ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r);
    ctx.stroke();
    ctx.restore();
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  // Draws a clean matte/framed safe backdrop behind a typography safe zone
  function drawSafePlaque(ctx, layout, fillColor, opts = {}) {
    const z = SAFE_ZONES[layout] || SAFE_ZONES.bottom;
    const padX = opts.padX ?? 16;
    const padY = opts.padY ?? 12;
    const x = Math.max(8, z.x - padX);
    const y = Math.max(8, z.y - padY);
    const w = Math.min(W - x - 8, z.w + padX * 2);
    const h = Math.min(H - y - 8, z.h + padY * 2);
    ctx.save();
    if (opts.shadow) {
      ctx.fillStyle = opts.shadowColor || 'rgba(0,0,0,0.85)';
      drawRoundedRect(ctx, x + (opts.shadowOffset || 6), y + (opts.shadowOffset || 6), w, h, opts.radius || 0);
      ctx.fill();
    }
    ctx.fillStyle = opts.alpha != null ? rgba(fillColor, opts.alpha) : fillColor;
    drawRoundedRect(ctx, x, y, w, h, opts.radius || 0);
    ctx.fill();
    if (opts.stroke) {
      ctx.strokeStyle = opts.stroke;
      ctx.lineWidth = opts.lineWidth || 1.5;
      ctx.stroke();
    }
    ctx.restore();
    return { x, y, w, h };
  }

  /* ═══════════════════════════════════════════════════════════════════════════
   * 18 WILD PHYSICAL DIE-CUT STAMP SILHOUETTES (TRUE ALPHA TRANSPARENCY!)
   * ═══════════════════════════════════════════════════════════════════════════ */
  function punchEdgePerfs(ctx, pts, radius = 8.5, pitch = 24, skipEdges = []) {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000';
    for (let i = 0; i < pts.length; i++) {
      if (skipEdges.includes(i)) continue;
      const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
      const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const n = Math.max(2, Math.round(len / pitch));
      for (let k = 1; k < n; k++) {
        const t = k / n;
        const px = p1[0] + (p2[0] - p1[0]) * t;
        const py = p1[1] + (p2[1] - p1[1]) * t;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function tracePoly(ctx, pts) {
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.closePath();
  }

  function insetPoly(pts, inset) {
    // Centroid-based clean inset for convex/nearly-convex stamp shapes
    let cx = 0, cy = 0;
    for (const p of pts) { cx += p[0]; cy += p[1]; }
    cx /= pts.length; cy /= pts.length;
    return pts.map(([x, y]) => {
      const dx = x - cx, dy = y - cy;
      const d = Math.hypot(dx, dy) || 1;
      const scale = Math.max(0.2, (d - inset) / d);
      return [cx + dx * scale, cy + dy * scale];
    });
  }

  // Returns { clipPath(ctx), punchCuts(ctx), drawInnerRule(ctx, strokeCol, accCol), recommendedLayout }
  const STAMP_SHAPES = {
    triangle_up: {
      recommendedLayout: 'stamp_tri_bottom',
      poly: [[300, 26], [582, 722], [18, 722]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) { punchEdgePerfs(ctx, this.poly, 8, 25); },
      rule(ctx, c1, c2) {
        tracePoly(ctx, insetPoly(this.poly, 28));
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        tracePoly(ctx, insetPoly(this.poly, 38));
        ctx.strokeStyle = c2; ctx.lineWidth = 1; ctx.stroke();
      },
    },
    triangle_down: {
      recommendedLayout: 'stamp_tri_top',
      poly: [[18, 34], [582, 34], [300, 730]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) { punchEdgePerfs(ctx, this.poly, 8, 25); },
      rule(ctx, c1, c2) {
        tracePoly(ctx, insetPoly(this.poly, 28));
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        tracePoly(ctx, insetPoly(this.poly, 38));
        ctx.strokeStyle = c2; ctx.lineWidth = 1; ctx.stroke();
      },
    },
    diamond_45: {
      recommendedLayout: 'stamp_mid',
      poly: [[300, 20], [584, 378], [300, 736], [16, 378]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) { punchEdgePerfs(ctx, this.poly, 8, 24); },
      rule(ctx, c1, c2) {
        tracePoly(ctx, insetPoly(this.poly, 28));
        ctx.strokeStyle = c1; ctx.lineWidth = 2.2; ctx.stroke();
        tracePoly(ctx, insetPoly(this.poly, 38));
        ctx.strokeStyle = c2; ctx.lineWidth = 1; ctx.stroke();
      },
    },
    circle_scallop: {
      recommendedLayout: 'stamp_mid',
      clip(ctx) {
        const cx = 300, cy = 378, R = 282, teeth = 30;
        ctx.beginPath();
        for (let i = 0; i <= teeth * 12; i++) {
          const a = (i / (teeth * 12)) * Math.PI * 2;
          const r = R - 7.5 + Math.cos(a * teeth) * 7.5;
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
      },
      punch() {},
      rule(ctx, c1, c2) {
        ctx.beginPath(); ctx.arc(300, 378, 252, 0, Math.PI * 2);
        ctx.strokeStyle = c1; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.beginPath(); ctx.arc(300, 378, 240, 0, Math.PI * 2);
        ctx.setLineDash([4, 5]); ctx.strokeStyle = c2; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.setLineDash([]);
      },
    },
    oval_medallion: {
      recommendedLayout: 'stamp_mid',
      clip(ctx) {
        const cx = 300, cy = 378, rx = 270, ry = 350, teeth = 36;
        ctx.beginPath();
        for (let i = 0; i <= teeth * 10; i++) {
          const a = (i / (teeth * 10)) * Math.PI * 2;
          const bump = 1 - 0.025 + Math.cos(a * teeth) * 0.025;
          const x = cx + Math.cos(a) * rx * bump;
          const y = cy + Math.sin(a) * ry * bump;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
      },
      punch() {},
      rule(ctx, c1, c2) {
        ctx.beginPath(); ctx.ellipse(300, 378, 240, 320, 0, 0, Math.PI * 2);
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(300, 378, 228, 308, 0, 0, Math.PI * 2);
        ctx.strokeStyle = c2; ctx.lineWidth = 1; ctx.stroke();
      },
    },
    hexagon: {
      recommendedLayout: 'stamp_mid',
      poly: [[300, 24], [574, 186], [574, 570], [300, 732], [26, 570], [26, 186]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) { punchEdgePerfs(ctx, this.poly, 8, 24); },
      rule(ctx, c1, c2) {
        tracePoly(ctx, insetPoly(this.poly, 26));
        ctx.strokeStyle = c1; ctx.lineWidth = 2.2; ctx.stroke();
        tracePoly(ctx, insetPoly(this.poly, 36));
        ctx.strokeStyle = c2; ctx.lineWidth = 1.1; ctx.stroke();
      },
    },
    octagon_bevel: {
      recommendedLayout: 'stamp_bottom',
      poly: [[148, 24], [452, 24], [574, 146], [574, 610], [452, 732], [148, 732], [26, 610], [26, 146]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) { punchEdgePerfs(ctx, this.poly, 7.5, 24); },
      rule(ctx, c1, c2) {
        tracePoly(ctx, insetPoly(this.poly, 24));
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        tracePoly(ctx, insetPoly(this.poly, 34));
        ctx.strokeStyle = c2; ctx.lineWidth = 1; ctx.stroke();
      },
    },
    ticket_side_notch: {
      recommendedLayout: 'stamp_mid',
      poly: [[24, 46], [576, 46], [576, 710], [24, 710]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) {
        // Classic train/cinema deep semicircular waist bites + fine top/bottom perforations
        punchEdgePerfs(ctx, this.poly, 7.5, 24, [1, 3]);
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        for (const ny of [232, 524]) {
          ctx.beginPath(); ctx.arc(24, ny, 28, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(576, ny, 28, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      },
      rule(ctx, c1, c2) {
        ctx.strokeStyle = c1; ctx.lineWidth = 2;
        ctx.strokeRect(48, 72, 504, 612);
        ctx.strokeStyle = c2; ctx.lineWidth = 1.2;
        ctx.setLineDash([7, 7]);
        ctx.beginPath(); ctx.moveTo(58, 232); ctx.lineTo(542, 232); ctx.moveTo(58, 524); ctx.lineTo(542, 524); ctx.stroke();
        ctx.setLineDash([]);
      },
    },
    ticket_quad_bite: {
      recommendedLayout: 'stamp_bottom',
      poly: [[26, 26], [574, 26], [574, 730], [26, 730]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        // Concave Victorian corner bites!
        for (const [cx, cy] of [[26, 26], [574, 26], [574, 730], [26, 730]]) {
          ctx.beginPath(); ctx.arc(cx, cy, 44, 0, Math.PI * 2); ctx.fill();
        }
        // Subtle mid-edge tiny ticket punches
        ctx.beginPath(); ctx.arc(300, 26, 12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(300, 730, 12, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      },
      rule(ctx, c1, c2) {
        ctx.save();
        ctx.strokeStyle = c1; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(88, 46); ctx.lineTo(512, 46);
        ctx.arc(574, 26, 62, Math.PI, Math.PI * 0.5, true);
        ctx.lineTo(554, 668);
        ctx.arc(574, 730, 62, Math.PI * 1.5, Math.PI, true);
        ctx.lineTo(88, 710);
        ctx.arc(26, 730, 62, 0, Math.PI * 1.5, true);
        ctx.lineTo(46, 88);
        ctx.arc(26, 26, 62, Math.PI * 0.5, 0, true);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = c2; ctx.lineWidth = 1;
        ctx.strokeRect(70, 86, 460, 584);
        ctx.restore();
      },
    },
    arch_cathedral: {
      recommendedLayout: 'stamp_bottom',
      clip(ctx) {
        ctx.beginPath();
        ctx.moveTo(30, 728);
        ctx.lineTo(30, 310);
        ctx.quadraticCurveTo(34, 96, 300, 24);
        ctx.quadraticCurveTo(566, 96, 570, 310);
        ctx.lineTo(570, 728);
        ctx.closePath();
      },
      punch(ctx) {
        // Serrate straight bottom & sides + arch teeth
        punchEdgePerfs(ctx, [[570, 310], [570, 728], [30, 728], [30, 310]], 7.5, 24, [3]);
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        for (let k = 1; k < 14; k++) {
          const t = k / 14;
          const xL = (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * 34 + t * t * 300;
          const yL = (1 - t) * (1 - t) * 310 + 2 * (1 - t) * t * 96 + t * t * 24;
          const xR = (1 - t) * (1 - t) * 300 + 2 * (1 - t) * t * 566 + t * t * 570;
          const yR = (1 - t) * (1 - t) * 24 + 2 * (1 - t) * t * 96 + t * t * 310;
          ctx.beginPath(); ctx.arc(xL, yL, 7.5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(xR, yR, 7.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      },
      rule(ctx, c1, c2) {
        ctx.beginPath();
        ctx.moveTo(56, 702); ctx.lineTo(56, 316);
        ctx.quadraticCurveTo(60, 122, 300, 54);
        ctx.quadraticCurveTo(540, 122, 544, 316);
        ctx.lineTo(544, 702); ctx.closePath();
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(66, 692); ctx.lineTo(66, 320);
        ctx.quadraticCurveTo(70, 134, 300, 68);
        ctx.quadraticCurveTo(530, 134, 534, 320);
        ctx.lineTo(534, 692); ctx.closePath();
        ctx.strokeStyle = c2; ctx.lineWidth = 1; ctx.stroke();
      },
    },
    arch_round: {
      recommendedLayout: 'stamp_bottom',
      clip(ctx) {
        ctx.beginPath();
        ctx.moveTo(30, 728);
        ctx.lineTo(30, 298);
        ctx.arc(300, 298, 270, Math.PI, 0, false);
        ctx.lineTo(570, 728);
        ctx.closePath();
      },
      punch(ctx) {
        punchEdgePerfs(ctx, [[570, 298], [570, 728], [30, 728], [30, 298]], 7.5, 24, [3]);
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        for (let k = 1; k < 28; k++) {
          const a = Math.PI + (k / 28) * Math.PI;
          ctx.beginPath();
          ctx.arc(300 + Math.cos(a) * 270, 298 + Math.sin(a) * 270, 7.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      },
      rule(ctx, c1, c2) {
        ctx.beginPath();
        ctx.moveTo(56, 702); ctx.lineTo(56, 298);
        ctx.arc(300, 298, 244, Math.PI, 0, false);
        ctx.lineTo(544, 702); ctx.closePath();
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(66, 692); ctx.lineTo(66, 298);
        ctx.arc(300, 298, 234, Math.PI, 0, false);
        ctx.lineTo(534, 692); ctx.closePath();
        ctx.strokeStyle = c2; ctx.lineWidth = 1; ctx.stroke();
      },
    },
    shield_crest: {
      recommendedLayout: 'stamp_top',
      clip(ctx) {
        ctx.beginPath();
        ctx.moveTo(30, 34);
        ctx.lineTo(570, 34);
        ctx.lineTo(570, 442);
        ctx.quadraticCurveTo(562, 622, 300, 732);
        ctx.quadraticCurveTo(38, 622, 30, 442);
        ctx.closePath();
      },
      punch(ctx) {
        punchEdgePerfs(ctx, [[30, 34], [570, 34], [570, 442], [30, 442]], 7.5, 24, [2]);
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        for (let k = 1; k < 14; k++) {
          const t = k / 14;
          const xR = (1-t)*(1-t)*570 + 2*(1-t)*t*562 + t*t*300;
          const yR = (1-t)*(1-t)*442 + 2*(1-t)*t*622 + t*t*732;
          const xL = (1-t)*(1-t)*300 + 2*(1-t)*t*38 + t*t*30;
          const yL = (1-t)*(1-t)*732 + 2*(1-t)*t*622 + t*t*442;
          ctx.beginPath(); ctx.arc(xR, yR, 7.5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(xL, yL, 7.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      },
      rule(ctx, c1, c2) {
        ctx.beginPath();
        ctx.moveTo(56, 60); ctx.lineTo(544, 60); ctx.lineTo(544, 438);
        ctx.quadraticCurveTo(536, 600, 300, 700);
        ctx.quadraticCurveTo(64, 600, 56, 438); ctx.closePath();
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(66, 70); ctx.lineTo(534, 70); ctx.lineTo(534, 434);
        ctx.quadraticCurveTo(526, 588, 300, 684);
        ctx.quadraticCurveTo(74, 588, 66, 434); ctx.closePath();
        ctx.strokeStyle = c2; ctx.lineWidth = 1; ctx.stroke();
      },
    },
    pennant_notch: {
      recommendedLayout: 'stamp_top',
      poly: [[32, 30], [568, 30], [568, 724], [300, 604], [32, 724]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) { punchEdgePerfs(ctx, this.poly, 7.5, 25); },
      rule(ctx, c1, c2) {
        const inner = [[58, 56], [542, 56], [542, 684], [300, 574], [58, 684]];
        tracePoly(ctx, inner);
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        const inner2 = [[68, 66], [532, 66], [532, 666], [300, 560], [68, 666]];
        tracePoly(ctx, inner2);
        ctx.strokeStyle = c2; ctx.lineWidth = 1; ctx.stroke();
      },
    },
    luggage_tag: {
      recommendedLayout: 'stamp_bottom',
      poly: [[176, 30], [424, 30], [570, 174], [570, 726], [30, 726], [30, 174]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) {
        punchEdgePerfs(ctx, this.poly, 7.5, 25, [0, 1, 5]);
        // Real punched eyelet hole at top center!
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.arc(300, 96, 24, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      },
      rule(ctx, c1, c2) {
        const inner = [[188, 54], [412, 54], [546, 186], [546, 700], [54, 700], [54, 186]];
        tracePoly(ctx, inner);
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        // Brass/ink grommet reinforcement ring around eyelet
        ctx.beginPath(); ctx.arc(300, 96, 34, 0, Math.PI * 2);
        ctx.strokeStyle = c2; ctx.lineWidth = 6; ctx.stroke();
        ctx.beginPath(); ctx.arc(300, 96, 25, 0, Math.PI * 2);
        ctx.strokeStyle = c1; ctx.lineWidth = 1.6; ctx.stroke();
      },
    },
    corner_tear: {
      recommendedLayout: 'stamp_bottom',
      poly: [[26, 26], [422, 26], [574, 178], [574, 730], [26, 730]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) { punchEdgePerfs(ctx, this.poly, 8, 24); },
      rule(ctx, c1, c2) {
        const inner = [[52, 52], [412, 52], [548, 188], [548, 704], [52, 704]];
        tracePoly(ctx, inner);
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        const inner2 = [[62, 62], [408, 62], [538, 192], [538, 694], [62, 694]];
        tracePoly(ctx, inner2);
        ctx.strokeStyle = c2; ctx.lineWidth = 1; ctx.stroke();
      },
    },
    stepped_deco: {
      recommendedLayout: 'stamp_bottom',
      poly: [
        [96, 26], [504, 26], [504, 80], [574, 80],
        [574, 676], [504, 676], [504, 730], [96, 730],
        [96, 676], [26, 676], [26, 80], [96, 80],
      ],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) { punchEdgePerfs(ctx, this.poly, 6.5, 24, [1, 2, 4, 5, 7, 8, 10, 11]); },
      rule(ctx, c1, c2) {
        const inner = [
          [116, 48], [484, 48], [484, 102], [550, 102],
          [550, 654], [484, 654], [484, 708], [116, 708],
          [116, 654], [50, 654], [50, 102], [116, 102],
        ];
        tracePoly(ctx, inner);
        ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke();
        ctx.strokeStyle = c2; ctx.lineWidth = 1;
        ctx.strokeRect(72, 116, 456, 524);
      },
    },
    twin_stub: {
      recommendedLayout: 'stamp_bottom',
      poly: [[26, 24], [574, 24], [574, 732], [26, 732]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) {
        punchEdgePerfs(ctx, this.poly, 7.5, 24);
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        // Twin deep notches separating top collector stub from main plate + internal tear perforations!
        ctx.beginPath(); ctx.arc(26, 186, 22, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(574, 186, 22, 0, Math.PI * 2); ctx.fill();
        for (let x = 76; x <= 524; x += 26) {
          ctx.beginPath(); ctx.arc(x, 186, 4.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      },
      rule(ctx, c1, c2) {
        ctx.strokeStyle = c1; ctx.lineWidth = 1.8;
        ctx.strokeRect(52, 50, 496, 112);
        ctx.strokeRect(52, 212, 496, 492);
        ctx.strokeStyle = c2; ctx.lineWidth = 1;
        ctx.strokeRect(62, 222, 476, 472);
      },
    },
    aperture_window: {
      recommendedLayout: 'stamp_bottom',
      poly: [[26, 24], [574, 24], [574, 732], [26, 732]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) {
        punchEdgePerfs(ctx, this.poly, 8, 24);
        // True laser-cut circular peephole window punched through the upper plate!
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.arc(300, 232, 92, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      },
      rule(ctx, c1, c2) {
        ctx.strokeStyle = c1; ctx.lineWidth = 2;
        ctx.strokeRect(52, 50, 496, 656);
        ctx.beginPath(); ctx.arc(300, 232, 104, 0, Math.PI * 2);
        ctx.strokeStyle = c2; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.arc(300, 232, 116, 0, Math.PI * 2);
        ctx.setLineDash([4, 6]); ctx.strokeStyle = c1; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.setLineDash([]);
      },
    },
    rect_perf: {
      recommendedLayout: 'stamp_bottom',
      poly: [[24, 24], [576, 24], [576, 732], [24, 732]],
      clip(ctx) { tracePoly(ctx, this.poly); },
      punch(ctx) { punchEdgePerfs(ctx, this.poly, 8, 24); },
      rule(ctx, c1, c2) {
        ctx.strokeStyle = c1; ctx.lineWidth = 2;
        ctx.strokeRect(50, 50, 500, 656);
        ctx.strokeStyle = c2; ctx.lineWidth = 1;
        ctx.strokeRect(60, 60, 480, 636);
      },
    },
  };

  // Master helper for stamp_journal: renders interior onto an offscreen canvas,
  // die-cuts the exact physical silhouette + perforations + notches, draws crisp inner rules,
  // and composites cleanly onto transparent main ctx!
  function cutStampSilhouette(ctx, shapeId, drawContentFn, opts = {}) {
    const shape = STAMP_SHAPES[shapeId] || STAMP_SHAPES.rect_perf;
    const work = document.createElement('canvas');
    work.width = W; work.height = H;
    const g = work.getContext('2d');

    g.save();
    shape.clip(g);
    g.clip();
    drawContentFn(g);
    if (opts.drawRule !== false) {
      shape.rule(g, opts.rule1 || 'rgba(0,0,0,0.35)', opts.rule2 || 'rgba(0,0,0,0.2)');
    }
    g.restore();

    // Carve physical perforations, notches, eyelets, aperture cutouts (alpha = 0!)
    shape.punch(g);

    // Subtle crisp paper rim on the cut boundary
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(work, 0, 0);
  }

  window.CoverCommon = {
    W, H, SAFE_ZONES, STAMP_SHAPES,
    makeRng, hexToRgb, rgbToHex, rgba, mixHex, adjustHex,
    drawPaperGrain, drawLinenWeave, drawBrushedMetal, drawXuanTexture,
    drawSpineCrease, drawWoodcutHatch, drawHalftoneRect, drawMicroBarcode,
    drawRegistrationMark, drawRoundedRect, drawSafePlaque,
    cutStampSilhouette,
  };

  window.COVER_ARTISTS = window.COVER_ARTISTS || {};
})();
