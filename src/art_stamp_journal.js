/* ═══════════════════════════════════════════════════════════════════════════
 * MoYue Cover Studio v8 · `stamp_journal` (博物邮票手账 · 真实世界珍邮重制)
 * 50 Museum-Grade Real-World Collectible Postage Stamps
 * - Authentic 13-gauge fine perforations on clean uncoated cotton white margins
 * - Full-bleed intaglio copperplate, woodblock bokashi, gongbi & litho artwork
 *   (ZERO fake UI card blank boxes!)
 * - 5 authentic world philatelic traditions: China Post, Japan Post,
 *   Classic European/US Intaglio, Laser-Cut / PERFIN / Selvage / Souvenir Sheets
 * - 37/50 stamps with real alpha=0 holes, cutouts, PERFIN pinholes, selvage perf
 *   rows, conductor bites, eyelets, L-tears, deckle tears, chipped teeth & folds
 * - Strictly 2 triangular stamps (#30 & #33); zero sun/moon orb spam
 * - 100% safe-zone alpha coverage & WCAG >= 5.0:1 typography contrast
 * ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const W = 600;
  const H = 756;

  /* ═══════════════════════════════════════════════════════════════════════════
   * PART 1 · PHYSICAL PAPER, SILHOUETTES, FINE 13-GAUGE PERFS & CUTOUT ENGINE
   * ═══════════════════════════════════════════════════════════════════════════ */

  function tracePts(g, pts) {
    g.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) g.moveTo(pts[i][0], pts[i][1]);
      else g.lineTo(pts[i][0], pts[i][1]);
    }
    g.closePath();
  }

  function polySignedArea(pts) {
    let a = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[(i + 1) % pts.length];
      a += p[0] * q[1] - q[0] * p[1];
    }
    return a * 0.5;
  }

  function ensureCW(pts) {
    return polySignedArea(pts) >= 0 ? pts.slice() : pts.slice().reverse();
  }

  function resamplePolyline(pts, step, closed = true) {
    const out = [];
    const n = closed ? pts.length : pts.length - 1;
    const segLens = [];
    let total = 0;
    for (let i = 0; i < n; i++) {
      const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
      const d = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      segLens.push(d);
      total += d;
    }
    if (total < 1) return pts.slice();
    const count = Math.max(6, Math.round(total / step));
    const exactStep = total / count;
    let segIdx = 0;
    let segStartDist = 0;
    for (let k = 0; k < count; k++) {
      const target = k * exactStep;
      while (segIdx < n - 1 && segStartDist + segLens[segIdx] < target) {
        segStartDist += segLens[segIdx];
        segIdx++;
      }
      const d = Math.max(1e-6, segLens[segIdx]);
      const t = Math.max(0, Math.min(1, (target - segStartDist) / d));
      const p1 = pts[segIdx], p2 = pts[(segIdx + 1) % pts.length];
      out.push([p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t]);
    }
    return out;
  }

  function insetClosedPoly(rawPts, dist) {
    const pts = ensureCW(rawPts);
    const n = pts.length;
    const out = [];
    for (let i = 0; i < n; i++) {
      const prev = pts[(i - 1 + n) % n];
      const curr = pts[i];
      const next = pts[(i + 1) % n];
      let dx1 = curr[0] - prev[0], dy1 = curr[1] - prev[1];
      let dx2 = next[0] - curr[0], dy2 = next[1] - curr[1];
      const l1 = Math.hypot(dx1, dy1) || 1;
      const l2 = Math.hypot(dx2, dy2) || 1;
      dx1 /= l1; dy1 /= l1;
      dx2 /= l2; dy2 /= l2;
      const n1x = -dy1, n1y = dx1;
      const n2x = -dy2, n2y = dx2;
      let bx = n1x + n2x, by = n1y + n2y;
      const bl = Math.hypot(bx, by);
      if (bl < 1e-4) {
        out.push([curr[0] + n1x * dist, curr[1] + n1y * dist]);
      } else {
        bx /= bl; by /= bl;
        const cosHalf = Math.max(0.42, bx * n1x + by * n1y);
        const scale = Math.min(2.1, 1 / cosHalf);
        out.push([curr[0] + bx * dist * scale, curr[1] + by * dist * scale]);
      }
    }
    return out;
  }

  // Hand-torn paper fiber polyline between two points
  function makeTornEdge(x1, y1, x2, y2, seed, amp = 8, steps = 42, U) {
    const rng = U.makeRng(seed);
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const ph1 = rng() * 6.28, ph2 = rng() * 6.28, ph3 = rng() * 6.28;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const env = Math.sin(t * Math.PI);
      const macro = Math.sin(t * 9 + ph1) * 0.55 + Math.sin(t * 21 + ph2) * 0.28;
      const micro = (rng() - 0.5) * 1.2 + Math.sin(t * 53 + ph3) * 0.22;
      const off = (macro * 0.65 + micro * 0.5) * amp * (0.2 + 0.8 * env);
      pts.push([x1 + dx * t + nx * off, y1 + dy * t + ny * off]);
    }
    return pts;
  }

  // Fine authentic 13-gauge perforations along straight polygon edges
  function punchPolyPerfs(g, pts, opts, U) {
    const r = opts.r ?? 5.2;
    const pitch = opts.pitch ?? 17.8;
    const skipEdges = opts.skipEdges || [];
    const chipped = opts.chipped || []; // [{ edge, t0, t1, depth, seed }]
    const centers = [];

    for (let i = 0; i < pts.length; i++) {
      if (skipEdges.includes(i)) continue;
      const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      const len = Math.hypot(dx, dy);
      if (len < 14) continue;
      const n = Math.max(2, Math.round(len / pitch));
      const edgeChips = chipped.filter(c => c.edge === i);
      for (let k = 1; k < n; k++) {
        const t = k / n;
        if (edgeChips.some(c => t >= c.t0 && t <= c.t1)) continue;
        centers.push([p1[0] + dx * t, p1[1] + dy * t]);
      }
    }

    // Crisp outer paper-edge micro-shadow around silhouette & teeth (makes white teeth pop!)
    g.save();
    g.globalCompositeOperation = 'source-atop';
    tracePts(g, pts);
    g.strokeStyle = 'rgba(78,64,46,0.38)';
    g.lineWidth = 2.4;
    g.stroke();
    g.strokeStyle = 'rgba(72,58,40,0.44)';
    g.lineWidth = 1.7;
    for (const [px, py] of centers) {
      g.beginPath();
      g.arc(px, py, r + 0.5, 0, Math.PI * 2);
      g.stroke();
    }
    g.restore();

    // True alpha = 0 semicircular perforation bites
    g.save();
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = '#000';
    for (const [px, py] of centers) {
      g.beginPath();
      g.arc(px, py, r, 0, Math.PI * 2);
      g.fill();
    }

    // Authentic chipped / missing teeth bites
    for (let i = 0; i < pts.length; i++) {
      if (skipEdges.includes(i)) continue;
      const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      const len = Math.hypot(dx, dy);
      if (len < 14) continue;
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux;
      for (const ch of chipped.filter(c => c.edge === i)) {
        const rng = U.makeRng(ch.seed || (i * 887 + 31));
        const depth = ch.depth || 16;
        const steps = 14;
        g.beginPath();
        g.moveTo(p1[0] + dx * ch.t0 - nx * 14, p1[1] + dy * ch.t0 - ny * 14);
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const tt = ch.t0 + (ch.t1 - ch.t0) * u;
          const arch = Math.sin(u * Math.PI);
          const jag = (rng() - 0.5) * 6.0;
          const d = arch * depth + jag * arch;
          g.lineTo(p1[0] + dx * tt + nx * d, p1[1] + dy * tt + ny * d);
        }
        g.lineTo(p1[0] + dx * ch.t1 - nx * 14, p1[1] + dy * ch.t1 - ny * 14);
        g.closePath();
        g.fill();
      }
    }
    g.restore();
  }

  // Fine authentic 13-gauge perforations along arbitrary smooth closed curve
  function punchCurvePerfs(g, densePts, opts = {}) {
    const r = opts.r ?? 5.0;
    const pitch = opts.pitch ?? 17.5;
    const skipFn = opts.skipFn || null;
    const sampled = resamplePolyline(densePts, pitch, true);
    const centers = [];
    for (let i = 0; i < sampled.length; i++) {
      const [px, py] = sampled[i];
      if (skipFn && skipFn(px, py, i / sampled.length)) continue;
      centers.push([px, py]);
    }
    g.save();
    g.globalCompositeOperation = 'source-atop';
    tracePts(g, densePts);
    g.strokeStyle = 'rgba(78,64,46,0.38)';
    g.lineWidth = 2.4;
    g.stroke();
    g.strokeStyle = 'rgba(72,58,40,0.44)';
    g.lineWidth = 1.65;
    for (const [px, py] of centers) {
      g.beginPath();
      g.arc(px, py, r + 0.5, 0, Math.PI * 2);
      g.stroke();
    }
    g.restore();

    g.save();
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = '#000';
    for (const [px, py] of centers) {
      g.beginPath();
      g.arc(px, py, r, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  // Build authentic world postage stamp silhouette descriptors
  // Returns { outerPts, innerPts, punch(g, U), isCurve, marginInset, box }
  function buildSilhouette(kind, opts, U) {
    const o = opts || {};
    const inset = o.marginInset ?? 20;

    if (kind === 'rect_fine') {
      const pts = [[20, 20], [580, 20], [580, 736], [20, 736]];
      const inner = [[20 + inset, 20 + inset], [580 - inset, 20 + inset], [580 - inset, 736 - inset], [20 + inset, 736 - inset]];
      return {
        outerPts: pts, innerPts: inner, box: { x: 20 + inset, y: 20 + inset, w: 560 - inset * 2, h: 716 - inset * 2 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 5.2, pitch: 17.8, chipped: o.chipped || [] }, U),
      };
    }

    if (kind === 'circle_fine') {
      const cx = 300, cy = 378, R = 284;
      const outer = [], inner = [];
      for (let i = 0; i < 144; i++) {
        const a = (i / 144) * Math.PI * 2;
        outer.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]);
        inner.push([cx + Math.cos(a) * (R - inset), cy + Math.sin(a) * (R - inset)]);
      }
      return {
        outerPts: outer, innerPts: inner, box: { x: cx - (R - inset), y: cy - (R - inset), w: (R - inset) * 2, h: (R - inset) * 2 },
        punch: (g) => punchCurvePerfs(g, outer, { r: 4.9, pitch: 17.2 }),
      };
    }

    if (kind === 'oval_fine') {
      const cx = 300, cy = 378, rx = 276, ry = 356;
      const outer = [], inner = [];
      for (let i = 0; i < 144; i++) {
        const a = (i / 144) * Math.PI * 2;
        outer.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
        inner.push([cx + Math.cos(a) * (rx - inset), cy + Math.sin(a) * (ry - inset)]);
      }
      return {
        outerPts: outer, innerPts: inner, box: { x: cx - rx + inset, y: cy - ry + inset, w: (rx - inset) * 2, h: (ry - inset) * 2 },
        punch: (g) => punchCurvePerfs(g, outer, { r: 4.9, pitch: 17.4 }),
      };
    }

    if (kind === 'diamond_fine') {
      const pts = [[300, 18], [586, 378], [300, 738], [14, 378]];
      const inner = insetClosedPoly(pts, inset + 2);
      return {
        outerPts: pts, innerPts: inner, box: { x: 40, y: 40, w: 520, h: 676 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 5.1, pitch: 17.6 }, U),
      };
    }

    if (kind === 'octagon_fine') {
      const pts = [[146, 20], [454, 20], [580, 146], [580, 610], [454, 736], [146, 736], [20, 610], [20, 146]];
      const inner = insetClosedPoly(pts, inset);
      return {
        outerPts: pts, innerPts: inner, box: { x: 40, y: 40, w: 520, h: 676 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 5.1, pitch: 17.6 }, U),
      };
    }

    if (kind === 'hex_fine') {
      const pts = [[300, 18], [580, 168], [580, 588], [300, 738], [20, 588], [20, 168]];
      const inner = insetClosedPoly(pts, inset + 1);
      return {
        outerPts: pts, innerPts: inner, box: { x: 42, y: 42, w: 516, h: 672 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 5.1, pitch: 17.6 }, U),
      };
    }

    if (kind === 'triangle_up_fine') {
      const pts = [[300, 22], [586, 732], [14, 732]];
      const inner = insetClosedPoly(pts, inset + 3);
      return {
        outerPts: pts, innerPts: inner, box: { x: 36, y: 48, w: 528, h: 660 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 5.1, pitch: 17.8, chipped: o.chipped || [] }, U),
      };
    }

    if (kind === 'triangle_down_fine') {
      const pts = [[14, 24], [586, 24], [300, 734]];
      const inner = insetClosedPoly(pts, inset + 3);
      return {
        outerPts: pts, innerPts: inner, box: { x: 36, y: 44, w: 528, h: 660 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 5.1, pitch: 17.8 }, U),
      };
    }

    if (kind === 'arch_round_fine') {
      const outer = [];
      outer.push([24, 734], [24, 296]);
      for (let i = 1; i <= 64; i++) {
        const a = Math.PI + (i / 64) * Math.PI;
        outer.push([300 + Math.cos(a) * 276, 296 + Math.sin(a) * 276]);
      }
      outer.push([576, 734]);
      const inner = [];
      inner.push([24 + inset, 734 - inset], [24 + inset, 296]);
      for (let i = 1; i <= 64; i++) {
        const a = Math.PI + (i / 64) * Math.PI;
        inner.push([300 + Math.cos(a) * (276 - inset), 296 + Math.sin(a) * (276 - inset)]);
      }
      inner.push([576 - inset, 734 - inset]);
      return {
        outerPts: outer, innerPts: inner, box: { x: 24 + inset, y: 20 + inset, w: 552 - inset * 2, h: 714 - inset * 2 },
        punch: (g) => punchCurvePerfs(g, outer, { r: 5.0, pitch: 17.6 }),
      };
    }

    if (kind === 'arch_gothic_fine') {
      const outer = [];
      outer.push([24, 734], [24, 314]);
      for (let i = 1; i <= 32; i++) {
        const t = i / 32;
        outer.push([
          (1 - t) * (1 - t) * 24 + 2 * (1 - t) * t * 30 + t * t * 300,
          (1 - t) * (1 - t) * 314 + 2 * (1 - t) * t * 94 + t * t * 20,
        ]);
      }
      for (let i = 1; i <= 32; i++) {
        const t = i / 32;
        outer.push([
          (1 - t) * (1 - t) * 300 + 2 * (1 - t) * t * 570 + t * t * 576,
          (1 - t) * (1 - t) * 20 + 2 * (1 - t) * t * 94 + t * t * 314,
        ]);
      }
      outer.push([576, 734]);
      const inner = [];
      inner.push([24 + inset, 734 - inset], [24 + inset, 318]);
      for (let i = 1; i <= 32; i++) {
        const t = i / 32;
        inner.push([
          (1 - t) * (1 - t) * (24 + inset) + 2 * (1 - t) * t * (32 + inset) + t * t * 300,
          (1 - t) * (1 - t) * 318 + 2 * (1 - t) * t * (108 + inset * 0.6) + t * t * (20 + inset * 1.25),
        ]);
      }
      for (let i = 1; i <= 32; i++) {
        const t = i / 32;
        inner.push([
          (1 - t) * (1 - t) * 300 + 2 * (1 - t) * t * (568 - inset) + t * t * (576 - inset),
          (1 - t) * (1 - t) * (20 + inset * 1.25) + 2 * (1 - t) * t * (108 + inset * 0.6) + t * t * 318,
        ]);
      }
      inner.push([576 - inset, 734 - inset]);
      return {
        outerPts: outer, innerPts: inner, box: { x: 24 + inset, y: 24 + inset, w: 552 - inset * 2, h: 710 - inset * 2 },
        punch: (g) => punchCurvePerfs(g, outer, { r: 5.0, pitch: 17.6 }),
      };
    }

    if (kind === 'shield_fine') {
      const outer = [[24, 24], [576, 24], [576, 444]];
      for (let i = 1; i <= 28; i++) {
        const t = i / 28;
        outer.push([
          (1 - t) * (1 - t) * 576 + 2 * (1 - t) * t * 566 + t * t * 300,
          (1 - t) * (1 - t) * 444 + 2 * (1 - t) * t * 626 + t * t * 736,
        ]);
      }
      for (let i = 1; i <= 28; i++) {
        const t = i / 28;
        outer.push([
          (1 - t) * (1 - t) * 300 + 2 * (1 - t) * t * 34 + t * t * 24,
          (1 - t) * (1 - t) * 736 + 2 * (1 - t) * t * 626 + t * t * 444,
        ]);
      }
      const inner = [[24 + inset, 24 + inset], [576 - inset, 24 + inset], [576 - inset, 440]];
      for (let i = 1; i <= 28; i++) {
        const t = i / 28;
        inner.push([
          (1 - t) * (1 - t) * (576 - inset) + 2 * (1 - t) * t * (562 - inset) + t * t * 300,
          (1 - t) * (1 - t) * 440 + 2 * (1 - t) * t * (614 - inset * 0.4) + t * t * (736 - inset * 1.25),
        ]);
      }
      for (let i = 1; i <= 28; i++) {
        const t = i / 28;
        inner.push([
          (1 - t) * (1 - t) * 300 + 2 * (1 - t) * t * (38 + inset) + t * t * (24 + inset),
          (1 - t) * (1 - t) * (736 - inset * 1.25) + 2 * (1 - t) * t * (614 - inset * 0.4) + t * t * 440,
        ]);
      }
      return {
        outerPts: outer, innerPts: inner, box: { x: 24 + inset, y: 24 + inset, w: 552 - inset * 2, h: 712 - inset * 2 },
        punch: (g) => punchCurvePerfs(g, outer, { r: 5.0, pitch: 17.6 }),
      };
    }

    if (kind === 'pennant_fine') {
      const pts = [[24, 24], [576, 24], [576, 730], [300, 608], [24, 730]];
      const inner = [[24 + inset, 24 + inset], [576 - inset, 24 + inset], [576 - inset, 730 - inset * 1.3], [300, 608 - inset * 1.15], [24 + inset, 730 - inset * 1.3]];
      return {
        outerPts: pts, innerPts: inner, box: { x: 24 + inset, y: 24 + inset, w: 552 - inset * 2, h: 680 - inset * 2 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 5.1, pitch: 17.8 }, U),
      };
    }

    if (kind === 'fan_fine') {
      // Authentic Chinese folding fan (折扇邮票): wider at top, graceful taper to bottom
      const px = 300, py = 1180, Ro = 1154, Ri = 460, ang = 14.0 * Math.PI / 180;
      const outer = [], inner = [];
      for (let i = 0; i <= 56; i++) {
        const a = -Math.PI / 2 - ang + (i / 56) * ang * 2;
        outer.push([px + Math.cos(a) * Ro, py + Math.sin(a) * Ro]);
      }
      for (let i = 0; i <= 36; i++) {
        const a = -Math.PI / 2 + ang - (i / 36) * ang * 2;
        outer.push([px + Math.cos(a) * Ri, py + Math.sin(a) * Ri]);
      }
      const angI = 12.6 * Math.PI / 180;
      for (let i = 0; i <= 56; i++) {
        const a = -Math.PI / 2 - angI + (i / 56) * angI * 2;
        inner.push([px + Math.cos(a) * (Ro - inset), py + Math.sin(a) * (Ro - inset)]);
      }
      for (let i = 0; i <= 36; i++) {
        const a = -Math.PI / 2 + angI - (i / 36) * angI * 2;
        inner.push([px + Math.cos(a) * (Ri + inset), py + Math.sin(a) * (Ri + inset)]);
      }
      return {
        outerPts: outer, innerPts: inner, box: { x: 40, y: 46, w: 520, h: 660 },
        punch: (g) => punchCurvePerfs(g, outer, { r: 4.9, pitch: 17.4 }),
      };
    }

    if (kind === 'begonia_fine') {
      // Traditional Chinese begonia quatrefoil (海棠花窗邮票)
      const outer = [], inner = [];
      const cx = 300, cy = 378;
      for (let i = 0; i < 160; i++) {
        const a = (i / 160) * Math.PI * 2;
        const c4 = Math.cos(4 * a);
        const mod = 1 - 0.055 * (1 + c4) * 0.5;
        // Gentle four-lobed swelling at diagonals, slight waist at axes (staying well outside safe zone!)
        const sx = Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.72);
        const sy = Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), 0.72);
        const rx = 278 * mod, ry = 356 * mod;
        outer.push([cx + sx * rx, cy + sy * ry]);
        inner.push([cx + sx * (rx - inset), cy + sy * (ry - inset)]);
      }
      return {
        outerPts: outer, innerPts: inner, box: { x: 56, y: 48, w: 488, h: 660 },
        punch: (g) => punchCurvePerfs(g, outer, { r: 4.9, pitch: 17.4 }),
      };
    }

    if (kind === 'quad_bite_fine') {
      // Victorian Revenue Stamp with crisp concave corner bites
      const pts = [[20, 20], [580, 20], [580, 736], [20, 736]];
      const inner = [[20 + inset, 20 + inset], [580 - inset, 20 + inset], [580 - inset, 736 - inset], [20 + inset, 736 - inset]];
      return {
        outerPts: pts, innerPts: inner, box: { x: 20 + inset, y: 20 + inset, w: 560 - inset * 2, h: 716 - inset * 2 },
        punch: (g) => {
          punchPolyPerfs(g, pts, { r: 4.6, pitch: 18 }, U);
          g.save();
          g.globalCompositeOperation = 'source-atop';
          g.strokeStyle = 'rgba(72,58,40,0.45)';
          g.lineWidth = 2.0;
          for (const [cx, cy] of pts) {
            g.beginPath(); g.arc(cx, cy, 43, 0, Math.PI * 2); g.stroke();
          }
          g.restore();
          g.save();
          g.globalCompositeOperation = 'destination-out';
          g.fillStyle = '#000';
          for (const [cx, cy] of pts) {
            g.beginPath(); g.arc(cx, cy, 42, 0, Math.PI * 2); g.fill();
          }
          g.restore();
        },
      };
    }

    if (kind === 'slant_fine') {
      const pts = [[96, 22], [580, 22], [504, 734], [20, 734]];
      const inner = insetClosedPoly(pts, inset + 1);
      return {
        outerPts: pts, innerPts: inner, box: { x: 56, y: 42, w: 488, h: 672 },
        punch: (g) => {
          punchPolyPerfs(g, pts, { r: 5.1, pitch: 17.8 }, U);
          // Express inspection bite on right slant edge near y=195
          const bx = 580 - 76 * ((195 - 22) / 712), by = 195;
          g.save();
          g.globalCompositeOperation = 'source-atop';
          g.strokeStyle = 'rgba(72,58,40,0.45)'; g.lineWidth = 2;
          g.beginPath(); g.arc(bx, by, 21, 0, Math.PI * 2); g.stroke();
          g.restore();
          g.save();
          g.globalCompositeOperation = 'destination-out';
          g.fillStyle = '#000';
          g.beginPath(); g.arc(bx, by, 20, 0, Math.PI * 2); g.fill();
          g.restore();
        },
      };
    }

    if (kind === 'tag_eyelet_fine') {
      const pts = [[174, 24], [426, 24], [576, 174], [576, 732], [24, 732], [24, 174]];
      const inner = insetClosedPoly(pts, inset);
      return {
        outerPts: pts, innerPts: inner, box: { x: 24 + inset, y: 24 + inset, w: 552 - inset * 2, h: 708 - inset * 2 },
        punch: (g) => {
          punchPolyPerfs(g, pts, { r: 5.1, pitch: 18, skipEdges: [0, 1, 5] }, U);
          // Smooth beveled tag rim on top angled edges
          g.save();
          g.globalCompositeOperation = 'source-atop';
          g.strokeStyle = 'rgba(78,64,46,0.42)'; g.lineWidth = 2.2;
          g.beginPath();
          g.moveTo(24, 174); g.lineTo(174, 24); g.lineTo(426, 24); g.lineTo(576, 174);
          g.stroke();
          g.restore();
        },
      };
    }

    if (kind === 'l_torn_tr') {
      // Real L-shaped torn-off upper-right corner along sheet perforations!
      const pts = [[20, 20], [386, 20], [386, 224], [580, 224], [580, 736], [20, 736]];
      const inner = [[40, 40], [366, 40], [366, 244], [560, 244], [560, 716], [40, 716]];
      return {
        outerPts: pts, innerPts: inner, box: { x: 40, y: 40, w: 520, h: 676 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 5.2, pitch: 17.8 }, U),
      };
    }

    if (kind === 'torn_right') {
      // Three crisp perforated edges + hand-torn fibrous right margin
      const torn = makeTornEdge(550, 20, 546, 736, o.seed || 2501, 10.5, 44, U);
      const pts = [[20, 20], ...torn, [20, 736]];
      const inner = [[40, 40], [524, 40], [520, 716], [40, 716]];
      return {
        outerPts: pts, innerPts: inner, box: { x: 40, y: 40, w: 484, h: 676 },
        punch: (g) => {
          // Perforate top, bottom, left only (skip torn right side!)
          const rectEdges = [[20, 736], [20, 20], [546, 20]];
          punchPolyPerfs(g, [[20, 20], [548, 20], [546, 736], [20, 736]], { r: 5.2, pitch: 17.8, skipEdges: [1] }, U);
          // Delicate paper fiber edge highlight along torn edge
          g.save();
          g.globalCompositeOperation = 'source-atop';
          g.strokeStyle = 'rgba(92,74,50,0.42)';
          g.lineWidth = 2.2;
          g.beginPath();
          torn.forEach((p, idx) => idx === 0 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1]));
          g.stroke();
          g.restore();
        },
      };
    }

    if (kind === 'torn_left') {
      const torn = makeTornEdge(54, 736, 52, 20, o.seed || 4301, 10.5, 44, U);
      const pts = [[580, 20], [580, 736], ...torn];
      const inner = [[78, 40], [560, 40], [560, 716], [80, 716]];
      return {
        outerPts: pts, innerPts: inner, box: { x: 78, y: 40, w: 482, h: 676 },
        punch: (g) => {
          punchPolyPerfs(g, [[52, 20], [580, 20], [580, 736], [54, 736]], { r: 5.2, pitch: 17.8, skipEdges: [3] }, U);
          g.save();
          g.globalCompositeOperation = 'source-atop';
          g.strokeStyle = 'rgba(92,74,50,0.42)';
          g.lineWidth = 2.2;
          g.beginPath();
          torn.forEach((p, idx) => idx === 0 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1]));
          g.stroke();
          g.restore();
        },
      };
    }

    if (kind === 'ticket_railway_fine') {
      const pts = [[20, 20], [580, 20], [580, 736], [20, 736]];
      const inner = [[40, 40], [560, 40], [560, 716], [40, 716]];
      return {
        outerPts: pts, innerPts: inner, box: { x: 40, y: 40, w: 520, h: 676 },
        punch: (g) => {
          punchPolyPerfs(g, pts, { r: 5.1, pitch: 17.8 }, U);
          // Conductor twin semicircular bites at y=380 + internal tear perf row!
          const ny = 392;
          g.save();
          g.globalCompositeOperation = 'source-atop';
          g.strokeStyle = 'rgba(72,58,40,0.45)'; g.lineWidth = 2;
          g.beginPath(); g.arc(20, ny, 24, 0, Math.PI * 2); g.stroke();
          g.beginPath(); g.arc(580, ny, 24, 0, Math.PI * 2); g.stroke();
          for (let x = 64; x <= 536; x += 20) {
            g.beginPath(); g.arc(x, ny, 4.4, 0, Math.PI * 2); g.stroke();
          }
          g.restore();
          g.save();
          g.globalCompositeOperation = 'destination-out';
          g.fillStyle = '#000';
          g.beginPath(); g.arc(20, ny, 23, 0, Math.PI * 2); g.fill();
          g.beginPath(); g.arc(580, ny, 23, 0, Math.PI * 2); g.fill();
          for (let x = 64; x <= 536; x += 20) {
            g.beginPath(); g.arc(x, ny, 3.8, 0, Math.PI * 2); g.fill();
          }
          g.restore();
        },
      };
    }

    if (kind === 'rect_tall_narrow') {
      // Classic China/Japan tall narrow vertical commemorative stamp (464x720)
      const pts = [[68, 18], [532, 18], [532, 738], [68, 738]];
      const inner = [[68 + inset, 18 + inset], [532 - inset, 18 + inset], [532 - inset, 738 - inset], [68 + inset, 738 - inset]];
      return {
        outerPts: pts, innerPts: inner, box: { x: 68 + inset, y: 18 + inset, w: 464 - inset * 2, h: 720 - inset * 2 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 5.1, pitch: 17.6, chipped: o.chipped || [] }, U),
      };
    }

    if (kind === 'rect_square_bot') {
      // Authentic compact square classic stamp (552x552, anchored cleanly around stamp_bottom!)
      const pts = [[24, 154], [576, 154], [576, 718], [24, 718]];
      const inner = [[24 + inset, 154 + inset], [576 - inset, 154 + inset], [576 - inset, 718 - inset], [24 + inset, 718 - inset]];
      return {
        outerPts: pts, innerPts: inner, box: { x: 24 + inset, y: 154 + inset, w: 552 - inset * 2, h: 564 - inset * 2 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 5.1, pitch: 17.6, chipped: o.chipped || [] }, U),
      };
    }

    if (kind === 'rect_stepped_deco') {
      // Authentic Art-Deco stepped-shoulder commemorative die-cut stamp
      const pts = [
        [98, 20], [502, 20], [502, 76], [580, 76],
        [580, 680], [502, 680], [502, 736], [98, 736],
        [98, 680], [20, 680], [20, 76], [98, 76],
      ];
      const inner = [
        [116, 40], [484, 40], [484, 96], [560, 96],
        [560, 660], [484, 660], [484, 716], [116, 716],
        [116, 660], [40, 660], [40, 96], [116, 96],
      ];
      return {
        outerPts: pts, innerPts: inner, box: { x: 40, y: 40, w: 520, h: 676 },
        punch: (g) => punchPolyPerfs(g, pts, { r: 4.9, pitch: 17.5, skipEdges: [1, 2, 4, 5, 7, 8, 10, 11] }, U),
      };
    }

    if (kind === 'scallop_blossom_cn') {
      // Traditional Chinese 12-petal scalloped cloud-blossom commemorative stamp!
      const cx = 300, cy = 378, R = 278;
      const outer = [], inner = [];
      for (let i = 0; i < 180; i++) {
        const a = (i / 180) * Math.PI * 2;
        const lobe = Math.abs(Math.cos(a * 6)) * 18;
        const ro = R - 12 + lobe;
        const ri = ro - inset;
        outer.push([cx + Math.cos(a) * ro, cy + Math.sin(a) * ro]);
        inner.push([cx + Math.cos(a) * ri, cy + Math.sin(a) * ri]);
      }
      return {
        outerPts: outer, innerPts: inner, box: { x: cx - 252, y: cy - 252, w: 504, h: 504 },
        punch: (g) => punchCurvePerfs(g, outer, { r: 4.6, pitch: 17.0 }),
      };
    }

    if (kind === 'violin_waist_fine') {
      // Sculpted Stradivarius gentle C-bout violin commemorative silhouette (100% covers stamp_bottom!)
      const outer = [];
      const steps = 160;
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        // Sculpted upper & lower bouts with authentic gentle C-bout waist at y=310!
        const sy = 378 + sa * 356;
        const waist = Math.exp(-Math.pow((sy - 305) / 86, 2)) * 46;
        const rx = (274 - waist) * Math.pow(Math.abs(ca), 0.78) * Math.sign(ca);
        outer.push([300 + rx, sy]);
      }
      const inner = insetClosedPoly(outer, inset);
      return {
        outerPts: outer, innerPts: inner, box: { x: 46, y: 42, w: 508, h: 672 },
        punch: (g) => punchCurvePerfs(g, outer, { r: 4.8, pitch: 17.4 }),
      };
    }

    // Default fallback
    return buildSilhouette('rect_fine', opts, U);
  }

  // Trace arbitrary laser cutout or pinhole geometry
  function traceCutout(g, c) {
    if (c.type === 'circle') {
      g.beginPath();
      g.arc(c.cx, c.cy, c.r, 0, Math.PI * 2);
    } else if (c.type === 'diamond') {
      g.beginPath();
      g.moveTo(c.cx, c.cy - c.ry);
      g.lineTo(c.cx + c.rx, c.cy);
      g.lineTo(c.cx, c.cy + c.ry);
      g.lineTo(c.cx - c.rx, c.cy);
      g.closePath();
    } else if (c.type === 'hex') {
      g.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        const x = c.cx + Math.cos(a) * c.r;
        const y = c.cy + Math.sin(a) * c.r;
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.closePath();
    } else if (c.type === 'arch') {
      const x0 = c.cx - c.w / 2, x1 = c.cx + c.w / 2;
      const yBot = c.cy + c.h / 2, yTop = c.cy - c.h / 2;
      const archR = c.w / 2;
      const ySpring = yTop + archR;
      g.beginPath();
      g.moveTo(x0, yBot);
      g.lineTo(x0, ySpring);
      if (c.pointed) {
        g.quadraticCurveTo(x0, yTop + archR * 0.25, c.cx, yTop);
        g.quadraticCurveTo(x1, yTop + archR * 0.25, x1, ySpring);
      } else {
        g.arc(c.cx, ySpring, archR, Math.PI, 0, false);
      }
      g.lineTo(x1, yBot);
      g.closePath();
    } else if (c.type === 'quatrefoil') {
      const { cx, cy, r } = c;
      const s = r * 0.56;
      g.beginPath();
      g.moveTo(cx, cy - r);
      g.quadraticCurveTo(cx + s, cy - r, cx + s, cy - s);
      g.quadraticCurveTo(cx + r, cy - s, cx + r, cy);
      g.quadraticCurveTo(cx + r, cy + s, cx + s, cy + s);
      g.quadraticCurveTo(cx + s, cy + r, cx, cy + r);
      g.quadraticCurveTo(cx - s, cy + r, cx - s, cy + s);
      g.quadraticCurveTo(cx - r, cy + s, cx - r, cy);
      g.quadraticCurveTo(cx - r, cy - s, cx - s, cy - s);
      g.quadraticCurveTo(cx - s, cy - r, cx, cy - r);
      g.closePath();
    } else if (c.type === 'petal') {
      const { cx, cy, len, wid, ang } = c;
      g.save();
      g.translate(cx, cy);
      g.rotate(ang);
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(wid, len * 0.48, 0, len);
      g.quadraticCurveTo(-wid, len * 0.48, 0, 0);
      g.closePath();
      g.restore();
    } else if (c.type === 'poly') {
      tracePts(g, c.pts);
    } else if (c.type === 'fhole') {
      // Classic Stradivarius violin F-hole cutout
      const { cx, cy, s = 1, flip = 1 } = c;
      g.save();
      g.translate(cx, cy);
      g.scale(flip * s, s);
      g.beginPath();
      g.moveTo(8, -54);
      g.bezierCurveTo(18, -54, 18, -34, 6, -34);
      g.bezierCurveTo(10, -14, 4, 16, -2, 34);
      g.bezierCurveTo(10, 34, 10, 56, -6, 56);
      g.bezierCurveTo(-18, 56, -18, 36, -6, 36);
      g.bezierCurveTo(-12, 16, -6, -16, 2, -34);
      g.bezierCurveTo(-8, -34, -8, -54, 8, -54);
      g.closePath();
      g.restore();
    } else if (c.type === 'arc_slot') {
      const { cx, cy, rIn, rOut, a0, a1 } = c;
      g.beginPath();
      g.arc(cx, cy, rOut, a0, a1, false);
      g.arc(cx, cy, rIn, a1, a0, true);
      g.closePath();
    }
  }

  // Apply realistic paper-bevel rims & carve alpha=0 laser cutouts / PERFIN pinholes / perf rows
  function carveCutouts(g, cutouts, perfinPts, perfRows, rimColor) {
    // 1) Laser cutouts
    if (cutouts && cutouts.length) {
      g.save();
      g.strokeStyle = rimColor || 'rgba(72,56,36,0.55)';
      g.lineWidth = 2.6;
      for (const c of cutouts) {
        traceCutout(g, c);
        g.stroke();
      }
      g.restore();

      g.save();
      g.globalCompositeOperation = 'destination-out';
      g.fillStyle = '#000';
      for (const c of cutouts) {
        traceCutout(g, c);
        g.fill();
      }
      g.restore();
    }

    // 2) Authentic PERFIN bank needle pinholes (crisp 3.2px alpha=0 needles with subtle paper burr!)
    if (perfinPts && perfinPts.length) {
      g.save();
      g.strokeStyle = 'rgba(255,248,232,0.52)';
      g.lineWidth = 1.6;
      for (const p of perfinPts) {
        g.beginPath(); g.arc(p[0], p[1], (p[2] || 3.4) + 1.0, 0, Math.PI * 2); g.stroke();
      }
      g.strokeStyle = 'rgba(30,22,14,0.45)';
      g.lineWidth = 1.1;
      for (const p of perfinPts) {
        g.beginPath(); g.arc(p[0], p[1], (p[2] || 3.4) + 0.3, 0, Math.PI * 2); g.stroke();
      }
      g.restore();

      g.save();
      g.globalCompositeOperation = 'destination-out';
      g.fillStyle = '#000';
      for (const p of perfinPts) {
        g.beginPath(); g.arc(p[0], p[1], p[2] || 3.4, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    }

    // 3) Internal selvage / souvenir-sheet / gutter perforation rows (real alpha=0!)
    if (perfRows && perfRows.length) {
      for (const row of perfRows) {
        const dx = row.x2 - row.x1, dy = row.y2 - row.y1;
        const len = Math.hypot(dx, dy);
        const pitch = row.pitch || 17;
        const r = row.r || 4.0;
        const n = Math.max(2, Math.round(len / pitch));
        g.save();
        g.strokeStyle = 'rgba(72,58,40,0.42)';
        g.lineWidth = 1.5;
        for (let k = 0; k <= n; k++) {
          const t = k / n;
          g.beginPath(); g.arc(row.x1 + dx * t, row.y1 + dy * t, r + 0.5, 0, Math.PI * 2); g.stroke();
        }
        g.restore();

        g.save();
        g.globalCompositeOperation = 'destination-out';
        g.fillStyle = '#000';
        for (let k = 0; k <= n; k++) {
          const t = k / n;
          g.beginPath(); g.arc(row.x1 + dx * t, row.y1 + dy * t, r, 0, Math.PI * 2); g.fill();
        }
        g.restore();
      }
    }
  }

  // Authentic 3D folded dog-ear corner showing matte gummed reverse paper & soft cast shadow!
  function applyDogEarFold(g, corner, size = 104, gumColor = '#EDE4CE', bounds = [20, 20, 580, 736]) {
    const [x0, y0, x1, y1] = bounds;
    let pCorner, pA, pB, pFlap;
    if (corner === 'tr') {
      pCorner = [x1, y0]; pA = [x1 - size, y0]; pB = [x1, y0 + size];
      pFlap = [x1 - size * 0.94, y0 + size * 0.94];
    } else if (corner === 'tl') {
      pCorner = [x0, y0]; pA = [x0 + size, y0]; pB = [x0, y0 + size];
      pFlap = [x0 + size * 0.94, y0 + size * 0.94];
    } else if (corner === 'bl') {
      pCorner = [x0, y1]; pA = [x0 + size, y1]; pB = [x0, y1 - size];
      pFlap = [x0 + size * 0.94, y1 - size * 0.94];
    } else {
      pCorner = [x1, y1]; pA = [x1 - size, y1]; pB = [x1, y1 - size];
      pFlap = [x1 - size * 0.94, y1 - size * 0.94];
    }

    // 1) Remove folded-away outer corner triangle (true alpha = 0!)
    g.save();
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = '#000';
    g.beginPath();
    g.moveTo(pCorner[0] + (pCorner[0] < 300 ? -24 : 24), pCorner[1] + (pCorner[1] < 378 ? -24 : 24));
    g.lineTo(pA[0], pA[1]);
    g.lineTo(pB[0], pB[1]);
    g.closePath();
    g.fill();
    g.restore();

    // 2) Cast shadow beneath folded-over triangle onto stamp face
    g.save();
    g.globalCompositeOperation = 'source-atop';
    g.fillStyle = 'rgba(20,14,8,0.28)';
    g.beginPath();
    g.moveTo(pA[0], pA[1]);
    g.lineTo(pB[0], pB[1]);
    g.lineTo(pFlap[0] + (corner.includes('r') ? -10 : 10), pFlap[1] + (corner.includes('t') ? 12 : -12));
    g.closePath();
    g.fill();
    g.restore();

    // 3) Matte gummed reverse triangle with crease highlight & fine reverse teeth
    g.save();
    const grad = g.createLinearGradient(pA[0], pA[1], pFlap[0], pFlap[1]);
    grad.addColorStop(0, '#D9CEB4');
    grad.addColorStop(0.28, gumColor);
    grad.addColorStop(1, '#F6F0E0');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(pA[0], pA[1]);
    g.lineTo(pB[0], pB[1]);
    g.lineTo(pFlap[0], pFlap[1]);
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(92,74,50,0.42)';
    g.lineWidth = 1.4;
    g.stroke();
    // Crease ridge line
    g.beginPath();
    g.moveTo(pA[0], pA[1]); g.lineTo(pB[0], pB[1]);
    g.strokeStyle = 'rgba(255,252,244,0.65)';
    g.lineWidth = 1.5;
    g.stroke();
    g.restore();
  }

  /* ═══════════════════════════════════════════════════════════════════════════
   * PART 2 · SECURITY-PRINT ENGRAVING, GUILLOCHÉ, LEGENDS & POSTMARKS
   * ═══════════════════════════════════════════════════════════════════════════ */

  // Authentic copperplate burin parallel line hatching
  function drawBurinHatch(g, x, y, w, h, step, angleDeg, color, alpha = 0.25, wave = 0, seed = 17, U) {
    const rng = U.makeRng(seed);
    g.save();
    g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.translate(x + w / 2, y + h / 2);
    g.rotate(angleDeg * Math.PI / 180);
    const diag = Math.hypot(w, h) * 0.62;
    g.strokeStyle = U.rgba(color, alpha);
    for (let pos = -diag; pos <= diag; pos += step) {
      g.lineWidth = 0.75 + rng() * 0.45;
      g.beginPath();
      const segs = wave > 0 ? 14 : 4;
      for (let s = 0; s <= segs; s++) {
        const px = -diag + (diag * 2 * s) / segs;
        const py = pos + (wave > 0 ? Math.sin(px * 0.045 + pos * 0.08) * wave : 0);
        if (s === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
    }
    g.restore();
  }

  // Classic intaglio horizontal sky-engraving gradient (tighter lines at top or bottom)
  function drawSkyEngraving(g, x, y, w, h, color, topA = 0.24, botA = 0.04, step = 4.2, U) {
    g.save();
    for (let yy = y; yy <= y + h; yy += step) {
      const t = (yy - y) / Math.max(1, h);
      const a = topA + (botA - topA) * t;
      if (a <= 0.01) continue;
      g.strokeStyle = U.rgba(color, a);
      g.lineWidth = 0.85;
      g.beginPath();
      g.moveTo(x, yy + 0.5);
      g.lineTo(x + w, yy + 0.5);
      g.stroke();
    }
    g.restore();
  }

  // Banknote-grade braided guilloché wave border
  function drawGuillocheBorder(g, x, y, w, h, col1, col2, style = 'braid', U) {
    g.save();
    g.strokeStyle = col1;
    g.lineWidth = 2.4;
    g.strokeRect(x, y, w, h);
    g.strokeStyle = col2;
    g.lineWidth = 1.0;
    g.strokeRect(x + 6, y + 6, w - 12, h - 12);

    if (style === 'braid') {
      const inset = 12;
      g.strokeStyle = col1;
      g.lineWidth = 1.2;
      g.strokeRect(x + inset + 6, y + inset + 6, w - (inset + 6) * 2, h - (inset + 6) * 2);
      // Sinusoidal security braid along all 4 sides
      const drawBraidSeg = (x1, y1, x2, y2) => {
        const len = Math.hypot(x2 - x1, y2 - y1);
        const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
        const nx = -uy, ny = ux;
        for (const phase of [0, Math.PI]) {
          g.beginPath();
          for (let d = 0; d <= len; d += 3) {
            const amp = Math.sin(d * 0.26 + phase) * 3.8;
            const px = x1 + ux * d + nx * amp;
            const py = y1 + uy * d + ny * amp;
            if (d === 0) g.moveTo(px, py); else g.lineTo(px, py);
          }
          g.strokeStyle = phase === 0 ? col1 : col2;
          g.lineWidth = 1.05;
          g.stroke();
        }
      };
      drawBraidSeg(x + 22, y + 12, x + w - 22, y + 12);
      drawBraidSeg(x + 22, y + h - 12, x + w - 22, y + h - 12);
      drawBraidSeg(x + 12, y + 22, x + 12, y + h - 22);
      drawBraidSeg(x + w - 12, y + 22, x + w - 12, y + h - 22);
    } else if (style === 'keyfret') {
      // Traditional Chinese/Meiji key-fret (回纹) meander along top & bottom
      g.strokeStyle = col1;
      g.lineWidth = 1.25;
      const drawFretRow = (sx, sy, span) => {
        const step = 16;
        for (let px = sx; px + step <= sx + span; px += step) {
          g.beginPath();
          g.moveTo(px, sy + 9); g.lineTo(px, sy); g.lineTo(px + 12, sy);
          g.lineTo(px + 12, sy + 7); g.lineTo(px + 5, sy + 7); g.lineTo(px + 5, sy + 3);
          g.lineTo(px + 9, sy + 3);
          g.stroke();
        }
      };
      drawFretRow(x + 24, y + 8, w - 48);
      drawFretRow(x + 24, y + h - 17, w - 48);
      g.strokeRect(x + 18, y + 20, w - 36, h - 40);
    } else if (style === 'beads') {
      // Classical Victorian pearl-bead stamp border
      g.fillStyle = col1;
      for (let px = x + 16; px <= x + w - 16; px += 11) {
        g.beginPath(); g.arc(px, y + 12, 2.0, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(px, y + h - 12, 2.0, 0, Math.PI * 2); g.fill();
      }
      for (let py = y + 16; py <= y + h - 16; py += 11) {
        g.beginPath(); g.arc(x + 12, py, 2.0, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(x + w - 12, py, 2.0, 0, Math.PI * 2); g.fill();
      }
      g.strokeStyle = col2;
      g.lineWidth = 1.2;
      g.strokeRect(x + 18, y + 18, w - 36, h - 36);
    } else if (style === 'airmail') {
      // Classic red-and-blue diagonal par-avion chevron stripe border
      g.save();
      g.beginPath();
      g.rect(x, y, w, h);
      g.rect(x + 13, y + 13, w - 26, h - 26);
      g.clip('evenodd');
      for (let d = -h; d < w + h; d += 22) {
        g.fillStyle = ((Math.floor(d / 22) & 1) === 0) ? col1 : col2;
        g.beginPath();
        g.moveTo(x + d, y); g.lineTo(x + d + 11, y);
        g.lineTo(x + d + 11 - h, y + h); g.lineTo(x + d - h, y + h);
        g.closePath();
        g.fill();
      }
      g.restore();
      g.strokeStyle = col2;
      g.lineWidth = 1.2;
      g.strokeRect(x + 14, y + 14, w - 28, h - 28);
    } else if (style === 'simple') {
      g.strokeStyle = col2;
      g.lineWidth = 1.0;
      g.strokeRect(x + 10, y + 10, w - 20, h - 20);
    }
    g.restore();
  }

  // Engraved corner rosette ornament
  function drawRosette(g, cx, cy, r, col1, col2) {
    g.save();
    g.fillStyle = col2;
    g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = col1; g.lineWidth = 1.1; g.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * (r * 0.25), cy + Math.sin(a) * (r * 0.25));
      g.lineTo(cx + Math.cos(a) * (r * 0.85), cy + Math.sin(a) * (r * 0.85));
      g.stroke();
    }
    g.fillStyle = col1;
    g.beginPath(); g.arc(cx, cy, r * 0.26, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  // Authentic postage stamp corner value/letter tablet
  function drawValueTablet(g, cx, cy, w, h, text, opts) {
    const o = opts || {};
    g.save();
    if (o.shape === 'oval') {
      g.fillStyle = o.bg || '#FAF5E8';
      g.beginPath(); g.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = o.border || '#1E242B'; g.lineWidth = 1.8; g.stroke();
      g.beginPath(); g.ellipse(cx, cy, w / 2 - 3.5, h / 2 - 3.5, 0, 0, Math.PI * 2);
      g.lineWidth = 0.8; g.stroke();
    } else if (o.shape === 'circle') {
      g.fillStyle = o.bg || '#FAF5E8';
      g.beginPath(); g.arc(cx, cy, w / 2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = o.border || '#1E242B'; g.lineWidth = 1.8; g.stroke();
    } else if (o.shape === 'plain') {
      // No box — direct engraved numeral
    } else {
      g.fillStyle = o.bg || '#FAF5E8';
      g.fillRect(cx - w / 2, cy - h / 2, w, h);
      g.strokeStyle = o.border || '#1E242B'; g.lineWidth = 1.8;
      g.strokeRect(cx - w / 2, cy - h / 2, w, h);
      g.lineWidth = 0.8;
      g.strokeRect(cx - w / 2 + 3.5, cy - h / 2 + 3.5, w - 7, h - 7);
    }
    g.fillStyle = o.fg || '#1E242B';
    g.font = o.font || 'bold 20px Georgia, "Songti SC", "SimSun", serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, cx, cy + 1);
    g.restore();
  }

  // Authentic postal administration header/footer legend
  function drawPostalText(g, text, x, y, opts) {
    const o = opts || {};
    g.save();
    g.fillStyle = o.color || '#1E242B';
    g.font = o.font || 'bold 17px Georgia, "Songti SC", "Microsoft YaHei", serif';
    g.textAlign = o.align || 'center';
    g.textBaseline = 'middle';
    if (o.bg) {
      const m = g.measureText(text);
      const pw = m.width + (o.padX || 20);
      const ph = o.padH || 26;
      const bx = o.align === 'left' ? x - 8 : (o.align === 'right' ? x - pw + 8 : x - pw / 2);
      g.fillStyle = o.bg;
      g.fillRect(bx, y - ph / 2, pw, ph);
      if (o.border) {
        g.strokeStyle = o.border; g.lineWidth = 1.2;
        g.strokeRect(bx, y - ph / 2, pw, ph);
      }
      g.fillStyle = o.color || '#1E242B';
    }
    g.fillText(text, x, y);
    g.restore();
  }

  // Tiny authentic bottom plate/printer imprint (e.g. "2026-8 (4-1)T" or "北京邮票厂")
  function drawPlateImprint(g, leftTxt, rightTxt, x0, x1, y, color) {
    g.save();
    g.fillStyle = color;
    g.font = '600 10.5px "Courier New", "SimSun", monospace';
    g.textBaseline = 'middle';
    if (leftTxt) { g.textAlign = 'left'; g.fillText(leftTxt, x0, y); }
    if (rightTxt) { g.textAlign = 'right'; g.fillText(rightTxt, x1, y); }
    g.restore();
  }

  // Authentic CMYK color-control traffic lights (色标) & registration crosshair for selvage margins
  function drawSelvageColorBars(g, x, y, vertical = true, U) {
    const swatches = ['#0088B8', '#C62B5A', '#D9A426', '#1F2328', '#2C7A52'];
    g.save();
    for (let i = 0; i < swatches.length; i++) {
      const cx = vertical ? x : x + i * 24;
      const cy = vertical ? y + i * 24 : y;
      g.fillStyle = swatches[i];
      g.beginPath(); g.arc(cx, cy, 7.2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(0,0,0,0.22)'; g.lineWidth = 0.8; g.stroke();
    }
    // Printer registration crosshair
    const rx = vertical ? x : x + swatches.length * 24 + 10;
    const ry = vertical ? y + swatches.length * 24 + 10 : y;
    U.drawRegistrationMark(g, rx, ry, 10, '#2B2B2B', 0.72);
    g.restore();
  }

  // Traditional Japanese woodblock hand-wiped bokashi pigment gradation
  function drawBokashi(g, x, y, w, h, stops, seed, U) {
    g.save();
    const grad = g.createLinearGradient(x, y, x, y + h);
    for (const [t, c] of stops) grad.addColorStop(t, c);
    g.fillStyle = grad;
    g.fillRect(x, y, w, h);
    // Subtle horizontal wood-grain & baren rubbing texture
    const rng = U.makeRng(seed || 77);
    for (let yy = y; yy < y + h; yy += 4) {
      g.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(30,24,18,0.03)';
      g.fillRect(x, yy, w, 1.5);
    }
    g.restore();
  }

  // Traditional Chinese carved vermilion seal stamp (印章)
  function drawRedSeal(g, x, y, size, ch, U) {
    g.save();
    g.fillStyle = '#B52B23';
    U.drawRoundedRect(g, x, y, size, size, 3);
    g.fill();
    g.strokeStyle = 'rgba(255,244,230,0.4)';
    g.lineWidth = 1;
    g.strokeRect(x + 2.5, y + 2.5, size - 5, size - 5);
    g.fillStyle = '#FAF2E4';
    g.font = `bold ${Math.round(size * 0.58)}px "KaiTi", "Songti SC", serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(ch, x + size / 2, y + size / 2 + 1);
    g.restore();
  }

  // Authentic tactile rubber-ink cancellation postmarks (6 real-world postal types!)
  function drawPostmark(g, pm, U) {
    if (!pm) return;
    const {
      type = 'wavy_killer',
      cx = 470, cy = 150,
      r = 56,
      rot = -0.18,
      color = '#1E1D1B',
      alpha = 0.56,
      top = 'BEIJING',
      bot = 'CHINA',
      date = '1984.5.12',
      dir = -1, // wavy bars extend left (-1) or right (+1)
      seed = 404,
    } = pm;

    const rng = U.makeRng(seed);
    g.save();
    g.translate(cx, cy);
    g.rotate(rot);
    g.globalAlpha = alpha;
    g.strokeStyle = color;
    g.fillStyle = color;

    if (type === 'maltese_cross') {
      // Iconic 1840 Penny Black vermilion Maltese Cross cancellation!
      g.lineWidth = 4.2;
      for (let i = 0; i < 4; i++) {
        g.save();
        g.rotate((i * Math.PI) / 2);
        g.beginPath();
        g.moveTo(-12, -12);
        g.quadraticCurveTo(-22, -32, -32, -44);
        g.quadraticCurveTo(0, -34, 32, -44);
        g.quadraticCurveTo(22, -32, 12, -12);
        g.stroke();
        g.restore();
      }
      g.lineWidth = 2.4;
      g.strokeRect(-14, -14, 28, 28);
      g.beginPath(); g.arc(0, 0, 5.5, 0, Math.PI * 2); g.fill();
      g.restore();
      return;
    }

    if (type === 'oval_grid') {
      // 19th-century British / Cape-of-Good-Hope oval killer cancellation
      g.lineWidth = 3.2;
      g.beginPath(); g.ellipse(0, 0, r * 1.15, r * 0.78, 0, 0, Math.PI * 2); g.stroke();
      for (let yy = -r * 0.58; yy <= r * 0.58; yy += 11) {
        const hw = r * 1.04 * Math.sqrt(Math.max(0.05, 1 - (yy / (r * 0.76)) ** 2));
        g.lineWidth = 3.6;
        g.beginPath(); g.moveTo(-hw, yy); g.lineTo(hw, yy); g.stroke();
      }
      g.restore();
      return;
    }

    if (type === 'par_avion_box') {
      // Vintage slanted airmail postal cachet
      g.lineWidth = 2.4;
      g.strokeRect(-84, -22, 168, 44);
      g.lineWidth = 1.0;
      g.strokeRect(-79, -17, 158, 34);
      g.font = 'bold 16px Georgia, serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(top || 'PAR AVION', 0, -4);
      g.font = 'bold 10.5px "Courier New", monospace';
      g.fillText(date || 'BY AIR MAIL', 0, 11);
      g.restore();
      return;
    }

    // Circular date-stamp rings (shared by wavy_killer, double_ring_cn, jp_comb)
    g.lineWidth = 2.4;
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 1.2;
    g.beginPath(); g.arc(0, 0, r - 6, 0, Math.PI * 2); g.stroke();
    if (type === 'double_ring_cn' || type === 'jp_comb') {
      g.beginPath(); g.arc(0, 0, r * 0.62, 0, Math.PI * 2); g.stroke();
    }

    // Date bar across center
    g.lineWidth = 1.3;
    g.beginPath();
    g.moveTo(-r * 0.88, -11); g.lineTo(r * 0.88, -11);
    g.moveTo(-r * 0.88, 11); g.lineTo(r * 0.88, 11);
    g.stroke();

    // City & Date lettering
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `bold ${Math.round(r * 0.24)}px "Songti SC", Georgia, serif`;
    g.fillText(top, 0, -r * 0.56);
    g.font = `bold ${Math.round(r * 0.22)}px "Courier New", monospace`;
    g.fillText(date, 0, 1);
    g.font = `bold ${Math.round(r * 0.21)}px "Songti SC", Georgia, serif`;
    g.fillText(bot, 0, r * 0.56);

    // 5-line wavy killer cancellation bars (the unmistakable icon of real used stamps!)
    if (type === 'wavy_killer' || type === 'jp_comb') {
      const xStart = dir * (r + 10);
      const len = 148;
      g.lineWidth = 2.1;
      for (let b = -2; b <= 2; b++) {
        const yBase = b * 12;
        g.beginPath();
        for (let d = 0; d <= len; d += 4) {
          const px = xStart + dir * d;
          const py = yBase + Math.sin(d * 0.14 + b * 0.4) * 4.5;
          if (d === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.stroke();
      }
    }

    // Subtle rubber-ink grain imperfections (tiny micro-gaps)
    g.globalCompositeOperation = 'source-atop';
    for (let k = 0; k < 28; k++) {
      g.fillStyle = 'rgba(255,255,255,0.16)';
      g.fillRect((rng() - 0.5) * r * 3.5, (rng() - 0.5) * r * 2.2, 2 + rng() * 3, 1.5);
    }
    g.restore();
  }

  // Subtle architectural / botanical engraved watermark background glow so full-bleed art
  // naturally opens calm breathing room in the safe zone WITHOUT any fake box!
  function softenSafeZoneBreathing(g, layout, baseColor, strength, U) {
    const z = U.SAFE_ZONES[layout];
    if (!z || strength <= 0) return;
    const cx = z.x + z.w / 2, cy = z.y + z.h / 2;
    const rad = Math.max(z.w, z.h) * 0.72;
    g.save();
    const grad = g.createRadialGradient(cx, cy, rad * 0.15, cx, cy, rad);
    grad.addColorStop(0, U.rgba(baseColor, strength));
    grad.addColorStop(0.65, U.rgba(baseColor, strength * 0.72));
    grad.addColorStop(1, U.rgba(baseColor, 0));
    g.fillStyle = grad;
    g.fillRect(z.x - 40, z.y - 40, z.w + 80, z.h + 80);
    g.restore();
  }

  /* ═══════════════════════════════════════════════════════════════════════════
   * PART 3 · MASTER COMPOSITOR (`composeStamp`)
   * ═══════════════════════════════════════════════════════════════════════════ */
  function composeStamp(ctx, cfg, U) {
    const work = document.createElement('canvas');
    work.width = W; work.height = H;
    const g = work.getContext('2d');

    const sil = buildSilhouette(cfg.sil || 'rect_fine', cfg.silOpts, U);
    const paperCol = cfg.paper || '#F7F3E9';

    // 1. Clip to physical outer paper silhouette & paint uncoated stamp paper
    g.save();
    tracePts(g, sil.outerPts);
    g.clip();

    g.fillStyle = paperCol;
    g.fillRect(0, 0, W, H);
    // Warm subtle paper tone variation
    const pg = g.createLinearGradient(0, 0, W, H);
    pg.addColorStop(0, 'rgba(255,252,244,0.35)');
    pg.addColorStop(0.5, 'rgba(255,255,255,0)');
    pg.addColorStop(1, 'rgba(130,104,70,0.08)');
    g.fillStyle = pg;
    g.fillRect(0, 0, W, H);

    // 2. Render full-bleed printed plate inside the white paper margin!
    g.save();
    if (!cfg.fullPaperMode) {
      tracePts(g, sil.innerPts);
      g.clip();
    }
    cfg.drawPlate(g, sil.box, sil, U);
    g.restore();

    // Subtle crisp hairline press-bite around printed plate edge
    if (!cfg.fullPaperMode && cfg.plateRim !== false) {
      g.save();
      tracePts(g, sil.innerPts);
      g.strokeStyle = cfg.plateRimColor || 'rgba(40,30,20,0.22)';
      g.lineWidth = 1.0;
      g.stroke();
      g.restore();
    }

    // 3. Paper fiber & tactile printing grain over entire stamp
    if (cfg.xuan) U.drawXuanTexture(g, cfg.seed || 11, !!cfg.darkPaper);
    else U.drawPaperGrain(g, cfg.grainAlpha ?? 0.048, false);

    // 4. Authentic rubber-ink cancellation postmark(s) — naturally overlaps plate & white margin!
    if (cfg.postmark) {
      if (Array.isArray(cfg.postmark)) cfg.postmark.forEach(p => drawPostmark(g, p, U));
      else drawPostmark(g, cfg.postmark, U);
    }
    g.restore();

    // 5. Real alpha=0 laser cutouts, PERFIN pinholes & internal perf rows
    carveCutouts(g, cfg.cutouts, cfg.perfin, cfg.perfRows, cfg.cutRimColor);

    // 6. Real alpha=0 fine 13-gauge outer perforations (and any chipped teeth!)
    sil.punch(g);

    // 7. Authentic 3D dog-ear folded corner exposing gummed paper back
    if (cfg.dogEar) {
      let minX = W, minY = H, maxX = 0, maxY = 0;
      for (const p of sil.outerPts) {
        if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0];
        if (p[1] < minY) minY = p[1]; if (p[1] > maxY) maxY = p[1];
      }
      applyDogEarFold(g, cfg.dogEar.corner, cfg.dogEar.size || 102, cfg.dogEar.gum || '#ECE2CB', [minX, minY, maxX, maxY]);
    }

    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(work, 0, 0);
  }

  /* ═══════════════════════════════════════════════════════════════════════════
   * PART 4 · 50 BESPOKE WORLD PHILATELIC PLATES (#01 – #50)
   * ═══════════════════════════════════════════════════════════════════════════ */

  // Helper: subtle horizontal fine-line engraved band inside dark/light stamps
  function drawEngravedBackdrop(g, box, baseHex, lineHex, lineAlpha, U) {
    g.fillStyle = baseHex;
    g.fillRect(box.x - 24, box.y - 24, box.w + 48, box.h + 48);
    drawSkyEngraving(g, box.x, box.y, box.w, box.h, lineHex, lineAlpha, lineAlpha * 0.55, 4.5, U);
  }

  // Helper: authentic Chinese cloud swirl (祥云)
  function drawCloudSwirl(g, cx, cy, s, strokeCol, lw = 1.6) {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    g.strokeStyle = strokeCol;
    g.lineWidth = lw;
    g.beginPath();
    g.moveTo(-42, 6);
    g.bezierCurveTo(-42, -10, -24, -14, -14, -4);
    g.bezierCurveTo(-12, -20, 14, -22, 20, -6);
    g.bezierCurveTo(32, -12, 46, -2, 42, 8);
    g.bezierCurveTo(38, 16, 22, 16, 16, 10);
    g.moveTo(-26, 4);
    g.bezierCurveTo(-22, -4, -10, -4, -8, 4);
    g.moveTo(6, 0);
    g.bezierCurveTo(10, -8, 22, -8, 24, 2);
    g.stroke();
    g.restore();
  }

  // Helper: PERFIN letter/motif generator
  function makePerfinGrid(cx, cy, pattern, step = 11.5, r = 3.2) {
    const pts = [];
    const rows = pattern.length;
    const cols = pattern[0].length;
    for (let ry = 0; ry < rows; ry++) {
      for (let rx = 0; rx < cols; rx++) {
        if (pattern[ry][rx] === '#') {
          pts.push([cx + (rx - (cols - 1) / 2) * step, cy + (ry - (rows - 1) / 2) * step, r]);
        }
      }
    }
    return pts;
  }

  const PLATES = [];

  // ───────────────────────────────────────────────────────────────────────────
  // #01 · 1878 清代大龙雕刻票风格 (China Tall Narrow Large Dragon Intaglio)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_01', name: '清代大龙雕刻票', layout: 'stamp_bottom', shape: 'tall_dragon_cn',
    pal: { dark: true, ink: '#FAF1DC', muted: '#DEC99D', acc: '#E09F3E' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_tall_narrow', paper: '#F5EDE0', seed: 101,
        postmark: { type: 'double_ring_cn', cx: 446, cy: 138, r: 52, rot: -0.22, color: '#1A1614', alpha: 0.56, top: 'SHANGHAI', bot: '大清郵政', date: '1882.8.14', seed: 1011 },
        drawPlate(g, b) {
          // Authentic tall slender Qing Large Dragon stamp with cream banknote corner spandrels + deep indigo inner field!
          g.fillStyle = '#EFE4C8';
          g.fillRect(b.x, b.y, b.w, b.h);
          drawEngravedBackdrop(g, { x: b.x + 14, y: b.y + 72, w: b.w - 28, h: b.h - 144 }, '#1A2E45', '#8EB0D0', 0.16, U);
          drawGuillocheBorder(g, b.x + 6, b.y + 6, b.w - 12, b.h - 12, '#9E2A22', '#C99648', 'keyfret', U);
          // Four classical Qing Dynasty cinnabar corner inscription tablets
          const tOpts = { bg: '#9E2A22', border: '#E4BA6C', fg: '#FAF1DC', font: 'bold 16px "KaiTi", "Songti SC", serif' };
          drawValueTablet(g, b.x + 42, b.y + 42, 54, 42, '大清', tOpts);
          drawValueTablet(g, b.x + b.w - 42, b.y + 42, 54, 42, '郵政', tOpts);
          drawValueTablet(g, b.x + 42, b.y + b.h - 42, 54, 42, '伍分', tOpts);
          drawValueTablet(g, b.x + b.w - 42, b.y + b.h - 42, 54, 42, '5 CAN', { ...tOpts, font: 'bold 12px Georgia, serif' });
          drawPostalText(g, 'CHINA · IMPERIAL POST', 300, b.y + 42, { color: '#1A2E45', font: 'bold 13px Georgia, serif' });

          // Central Upper Engraved Coiled Imperial Dragon over foaming clouds & waves (y=98..424)
          g.save();
          g.fillStyle = '#122236';
          g.fillRect(b.x + 24, b.y + 82, b.w - 48, 326);
          drawBurinHatch(g, b.x + 24, b.y + 82, b.w - 48, 326, 4.0, 0, '#6B92B8', 0.3, 1.4, 102, U);
          g.strokeStyle = '#DFB262'; g.lineWidth = 2.4;
          g.strokeRect(b.x + 24, b.y + 82, b.w - 48, 326);

          // Engraved billowing sea waves at bottom of dragon cartouche
          for (let row = 0; row < 3; row++) {
            const wy = 378 + row * 12;
            g.strokeStyle = row === 0 ? '#F2D288' : U.rgba('#98B9D6', 0.65);
            g.lineWidth = 1.6;
            for (let wx = b.x + 38; wx < b.x + b.w - 38; wx += 30) {
              g.beginPath(); g.arc(wx + (row % 2) * 15, wy, 15, Math.PI, 0, false); g.stroke();
            }
          }
          // Rich sculpted golden-ivory Imperial Dragon coiled dramatically through auspicious clouds!
          g.strokeStyle = '#F2CE7C'; g.lineWidth = 17; g.lineCap = 'round';
          g.beginPath();
          g.moveTo(156, 356);
          g.bezierCurveTo(132, 260, 224, 294, 212, 198);
          g.bezierCurveTo(204, 134, 336, 128, 376, 196);
          g.bezierCurveTo(414, 260, 444, 228, 434, 328);
          g.stroke();
          g.strokeStyle = '#9E2A22'; g.lineWidth = 8.5; g.stroke();
          g.strokeStyle = '#FAF0D0'; g.lineWidth = 2.0; g.setLineDash([4, 4]); g.stroke();
          g.setLineDash([]);
          // Dragon head, mane & sweeping whiskers
          g.fillStyle = '#F2CE7C';
          g.beginPath();
          g.moveTo(272, 222); g.lineTo(318, 200); g.lineTo(350, 216); g.lineTo(334, 246); g.lineTo(290, 246); g.closePath(); g.fill();
          g.strokeStyle = '#122236'; g.lineWidth = 1.8; g.stroke();
          g.strokeStyle = '#FAF0D0'; g.lineWidth = 2.0;
          g.beginPath();
          g.moveTo(294, 206); g.quadraticCurveTo(272, 170, 248, 162);
          g.moveTo(314, 202); g.quadraticCurveTo(328, 166, 354, 158);
          g.moveTo(344, 222); g.bezierCurveTo(384, 210, 404, 246, 430, 236);
          g.moveTo(338, 236); g.bezierCurveTo(372, 248, 386, 276, 416, 272);
          g.stroke();
          drawCloudSwirl(g, 184, 178, 0.92, '#F0CA7A', 1.8);
          drawCloudSwirl(g, 416, 174, 0.85, '#F0CA7A', 1.8);
          drawCloudSwirl(g, 300, 326, 1.1, '#E6BA62', 1.7);
          g.restore();

          drawPlateImprint(g, '光绪四年印制', 'FIVE CANDARINS', b.x + 82, b.x + b.w - 82, b.y + b.h - 42, '#1A2E45');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #02 · 1840 黑便士 (Penny Black) 经典紧凑方版维多利亚雕版风格
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_02', name: '1840黑便士雕版', layout: 'stamp_bottom', shape: 'square_penny_black',
    pal: { dark: true, ink: '#F7F1E1', muted: '#C9C0AD', acc: '#C83B2B' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_square_bot', paper: '#F6F1E4', seed: 202,
        postmark: { type: 'maltese_cross', cx: 438, cy: 312, r: 52, rot: 0.16, color: '#C23124', alpha: 0.78, seed: 2021 },
        drawPlate(g, b) {
          g.fillStyle = '#191A1D';
          g.fillRect(b.x, b.y, b.w, b.h);
          drawBurinHatch(g, b.x, b.y, b.w, b.h, 4.8, 45, '#585A60', 0.18, 0, 203, U);
          drawBurinHatch(g, b.x, b.y, b.w, b.h, 4.8, -45, '#585A60', 0.16, 0, 204, U);
          drawGuillocheBorder(g, b.x + 8, b.y + 8, b.w - 16, b.h - 16, '#E0D9C8', '#8C8678', 'braid', U);
          const sq = { bg: '#191A1D', border: '#E4DEC9', fg: '#F5EFE0', font: 'bold 20px Georgia, serif' };
          drawValueTablet(g, b.x + 40, b.y + 40, 42, 42, '✦', sq);
          drawValueTablet(g, b.x + b.w - 40, b.y + 40, 42, 42, '✦', sq);
          drawValueTablet(g, b.x + 40, b.y + b.h - 40, 42, 42, 'T', sq);
          drawValueTablet(g, b.x + b.w - 40, b.y + b.h - 40, 42, 42, 'L', sq);
          drawPostalText(g, 'P O S T A G E', 300, b.y + 40, { color: '#F5EFE0', font: 'bold 19px Georgia, serif' });
          drawPostalText(g, 'O N E   P E N N Y', 300, b.y + b.h - 40, { color: '#F5EFE0', font: 'bold 18px Georgia, serif' });

          // Museum-grade Sculpted Neoclassical Victorian Queen Cameo Profile + Diadem Coronet (y=242..434)!
          g.save();
          g.strokeStyle = U.rgba('#E4DEC9', 0.58); g.lineWidth = 1.4;
          g.strokeRect(b.x + 30, b.y + 68, b.w - 60, 198);
          g.save();
          g.beginPath(); g.rect(b.x + 32, b.y + 70, b.w - 64, 194); g.clip();
          // Engine-turned Victorian rosette mesh backdrop
          for (let gx = b.x + 56; gx < b.x + b.w - 40; gx += 38) {
            for (let gy = b.y + 88; gy < b.y + 260; gy += 38) {
              g.strokeStyle = 'rgba(220,214,198,0.16)'; g.lineWidth = 0.8;
              g.beginPath(); g.arc(gx, gy, 21, 0, Math.PI * 2); g.stroke();
            }
          }
          // Crisp engraved classical left-facing Queen Victoria cameo profile bust!
          g.fillStyle = '#EFE9D8';
          g.beginPath();
          g.moveTo(278, 286); // forehead
          g.lineTo(260, 316); // straight classical nose bridge
          g.lineTo(266, 321); // nose base
          g.lineTo(262, 329); // upper lip
          g.lineTo(266, 336); // lower lip
          g.quadraticCurveTo(262, 348, 276, 353); // delicate chin
          g.quadraticCurveTo(286, 356, 288, 378); // slender neck front
          g.quadraticCurveTo(266, 404, 240, 434); // draped shoulder front
          g.lineTo(368, 434); // draped shoulder back
          g.quadraticCurveTo(348, 402, 334, 376); // neck back
          g.quadraticCurveTo(360, 362, 372, 336); // swept Victorian chignon hair bun!
          g.quadraticCurveTo(378, 302, 352, 282); // crown of hair
          g.quadraticCurveTo(320, 260, 278, 286);
          g.closePath();
          g.fill();
          // Sculpted copperplate burin relief hatching inside cameo!
          g.save(); g.clip();
          drawBurinHatch(g, 294, 260, 96, 178, 3.2, -26, '#191A1D', 0.45, 0.8, 205, U);
          drawBurinHatch(g, 238, 376, 134, 62, 3.8, 16, '#191A1D', 0.35, 0.6, 206, U);
          g.restore();
          // Jeweled Victorian Diadem Coronet & chignon hair waves
          g.strokeStyle = '#191A1D'; g.lineWidth = 1.6;
          g.beginPath();
          g.moveTo(274, 286); g.quadraticCurveTo(314, 280, 354, 298);
          g.moveTo(284, 282); g.lineTo(294, 262); g.lineTo(306, 278); g.lineTo(318, 260); g.lineTo(330, 282);
          g.moveTo(306, 304); g.quadraticCurveTo(336, 320, 366, 332);
          g.moveTo(278, 306); g.lineTo(286, 306); // serene profile eye
          g.stroke();
          // Classical engraved oval frame & laurel sprigs around portrait
          g.strokeStyle = U.rgba('#E6E0CE', 0.72); g.lineWidth = 1.4;
          g.beginPath(); g.ellipse(300, 344, 118, 86, 0, 0, Math.PI * 2); g.stroke();
          g.restore();
          g.restore();

          drawPlateImprint(g, 'PERKINS BACON & PETCH', 'PLATE 1A · 1840', b.x + 70, b.x + b.w - 70, b.y + b.h - 14, '#A8A08E');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #03 · 日本郵便·浮世绘海浪与远山木版画票 (Ukiyo-e Wave & Distant Peaks, NO ORB!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_03', name: '浮世绘浪涛木版', layout: 'stamp_top', shape: 'rect_ukiyoe_wave',
    pal: { dark: false, ink: '#16283B', muted: '#465B70', acc: '#B8392B' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F7F2E6', xuan: true, seed: 303,
        postmark: { type: 'jp_comb', cx: 478, cy: 618, r: 54, rot: 0.14, color: '#1F2024', alpha: 0.52, top: '東京中央', bot: 'TOKYO', date: '52.10.9', dir: -1, seed: 3031 },
        drawPlate(g, b) {
          // Authentic woodblock bokashi sky — pale warm washi ivory in stamp_top, fading to indigo sea below!
          drawBokashi(g, b.x, b.y, b.w, b.h, [
            [0, '#E8DFC8'], [0.14, '#F5EFE0'], [0.44, '#F4EDE0'],
            [0.54, '#D9E2E6'], [0.74, '#4B7494'], [1, '#1B3A5C'],
          ], 303, U);
          // Delicate Prussian bokashi top band (above stamp_top!)
          const topBar = g.createLinearGradient(0, b.y, 0, b.y + 62);
          topBar.addColorStop(0, 'rgba(34,74,116,0.42)');
          topBar.addColorStop(1, 'rgba(34,74,116,0)');
          g.fillStyle = topBar;
          g.fillRect(b.x, b.y, b.w, 62);

          // Distant snow-capped sacred peak silhouetted low across water horizon (y=420..520)
          g.fillStyle = '#2B5178';
          g.beginPath();
          g.moveTo(b.x + 150, 560);
          g.quadraticCurveTo(260, 488, 314, 424);
          g.lineTo(334, 424);
          g.quadraticCurveTo(388, 492, b.x + b.w - 40, 560);
          g.closePath(); g.fill();
          // Crisp woodblock snow cap fingers
          g.fillStyle = '#F6F1E5';
          g.beginPath();
          g.moveTo(314, 424); g.lineTo(334, 424); g.lineTo(366, 466);
          g.lineTo(348, 456); g.lineTo(336, 474); g.lineTo(324, 458);
          g.lineTo(310, 474); g.lineTo(298, 456); g.lineTo(282, 466);
          g.closePath(); g.fill();

          // Hokusai-style breaking Prussian-blue woodblock wave sweeping across lower half (y=360..716)!
          const drawWaveCrest = (yBase, col1, col2, foamCol, flip = 1) => {
            g.save();
            g.fillStyle = col1;
            g.beginPath();
            g.moveTo(b.x, b.y + b.h);
            g.lineTo(b.x, yBase + 40);
            g.bezierCurveTo(130, yBase - 80, 240, yBase - 115, 294, yBase - 46);
            g.bezierCurveTo(234, yBase - 42, 232, yBase + 22, 318, yBase + 38);
            g.bezierCurveTo(410, yBase + 54, 488, yBase - 14, b.x + b.w, yBase + 24);
            g.lineTo(b.x + b.w, b.y + b.h);
            g.closePath(); g.fill();
            // Internal woodblock dark Prussian striations following wave curve
            g.strokeStyle = col2; g.lineWidth = 2.2;
            for (let k = 0; k < 7; k++) {
              g.beginPath();
              g.moveTo(b.x + 12, yBase + 62 + k * 15);
              g.bezierCurveTo(145, yBase - 28 + k * 14, 246, yBase - 50 + k * 18, 320, yBase + 46 + k * 14);
              g.bezierCurveTo(420, yBase + 76 + k * 10, 490, yBase + 16 + k * 14, b.x + b.w, yBase + 44 + k * 12);
              g.stroke();
            }
            // Iconic serrated white wave-claw foam along the breaking crest!
            g.fillStyle = foamCol;
            const claws = [[164, yBase - 48], [198, yBase - 68], [234, yBase - 78], [268, yBase - 70], [292, yBase - 48], [274, yBase - 26]];
            for (const [cx, cy] of claws) {
              g.beginPath();
              g.arc(cx, cy, 11, 0, Math.PI * 2);
              g.arc(cx + 12, cy - 6, 7, 0, Math.PI * 2);
              g.fill();
            }
            // Scattered foam spray droplets
            for (let d = 0; d < 18; d++) {
              const sx = 140 + rng() * 210, sy = yBase - 98 + rng() * 68;
              g.beginPath(); g.arc(sx, sy, 1.8 + rng() * 2.8, 0, Math.PI * 2); g.fill();
            }
            g.restore();
          };
          drawWaveCrest(478, '#265480', '#163554', '#FAF5E8');
          drawWaveCrest(596, '#173859', '#0D2238', '#F2ECDC');

          // Authentic Japan Post denomination & vertical cartouche (top-left & bottom-left)
          g.strokeStyle = '#1B3A5C'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 6, b.y + 6, b.w - 12, b.h - 12);
          drawPostalText(g, '日本郵便   NIPPON', b.x + 28, b.y + 34, { align: 'left', color: '#16283B', font: 'bold 17px "Songti SC", Georgia, serif' });
          drawValueTablet(g, b.x + b.w - 50, b.y + 38, 56, 36, '80', { shape: 'plain', fg: '#B8392B', font: 'bold 28px Georgia, serif' });
          drawRedSeal(g, b.x + 26, b.y + b.h - 68, 30, '葛', U);
          drawPlateImprint(g, '浮世絵木版シリーズ', '大蔵省印刷局製造', b.x + 66, b.x + b.w - 22, b.y + b.h - 18, '#DCE6EE');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #04 · 奥地利/列支敦士登激光镂空建筑拱廊票 (Austrian Laser-Cut Arcade Arch)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_04', name: '奥地利激光拱廊票', layout: 'stamp_bottom', shape: 'arch_laser_arcade',
    pal: { dark: false, ink: '#2A1E15', muted: '#69533E', acc: '#9E4A24' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'arch_round_fine', paper: '#F7F2E6', seed: 404,
        cutouts: [
          { type: 'arch', cx: 300, cy: 230, w: 72, h: 156, pointed: false },
          { type: 'arch', cx: 186, cy: 258, w: 56, h: 118, pointed: false },
          { type: 'arch', cx: 414, cy: 258, w: 56, h: 118, pointed: false },
          { type: 'circle', cx: 300, cy: 112, r: 22 },
        ],
        cutRimColor: '#7A5432',
        postmark: { type: 'wavy_killer', cx: 460, cy: 365, r: 46, rot: -0.15, color: '#2B2118', alpha: 0.48, top: 'WIEN 1010', bot: 'ÖSTERREICH', date: '14.V.98', dir: -1, seed: 4041 },
        drawPlate(g, b, sil) {
          g.fillStyle = '#F3E9D4';
          g.fillRect(0, 0, W, H);
          // Warm antique sepia-gold copperplate burin hatching across architectural facade
          drawSkyEngraving(g, b.x, b.y, b.w, 385, '#7D5A36', 0.28, 0.14, 4.0, U);
          drawSkyEngraving(g, b.x, 385, b.w, b.h - 385, '#8A6742', 0.08, 0.05, 5.2, U);

          // Engraved Romanesque limestone ashlar masonry courses around the 3 laser-cut arches
          g.strokeStyle = 'rgba(110,74,40,0.34)'; g.lineWidth = 1.0;
          for (let yy = 76; yy <= 390; yy += 22) {
            g.beginPath(); g.moveTo(b.x + 14, yy); g.lineTo(b.x + b.w - 14, yy); g.stroke();
            for (let xx = b.x + 24 + ((yy / 22) % 2) * 28; xx < b.x + b.w - 24; xx += 56) {
              g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx, yy + 22); g.stroke();
            }
          }
          // Classical engraved archivolts, keystone mouldings & fluted pilasters framing each real cutout!
          const drawArchTrim = (cx, cy, w, h) => {
            const yBot = cy + h / 2, yTop = cy - h / 2, r = w / 2, ySpr = yTop + r;
            g.strokeStyle = '#5C3A1E'; g.lineWidth = 2.4;
            g.beginPath(); g.moveTo(cx - r - 8, yBot); g.lineTo(cx - r - 8, ySpr);
            g.arc(cx, ySpr, r + 8, Math.PI, 0, false); g.lineTo(cx + r + 8, yBot); g.stroke();
            g.strokeStyle = '#9E4A24'; g.lineWidth = 1.2;
            g.beginPath(); g.arc(cx, ySpr, r + 15, Math.PI, 0, false); g.stroke();
            // Fluted pilaster capitals
            g.fillStyle = '#C9A878';
            g.fillRect(cx - r - 14, ySpr - 4, 14, 8);
            g.fillRect(cx + r, ySpr - 4, 14, 8);
          };
          drawArchTrim(300, 230, 72, 156);
          drawArchTrim(186, 258, 56, 118);
          drawArchTrim(414, 258, 56, 118);

          // Engraved cornice frieze & rosette oculus ring
          g.strokeStyle = '#5C3A1E'; g.lineWidth = 2.0;
          g.beginPath(); g.arc(300, 112, 30, 0, Math.PI * 2); g.stroke();
          g.fillStyle = '#5C3A1E';
          g.fillRect(b.x + 12, 326, b.w - 24, 5);
          g.fillStyle = '#9E4A24';
          g.fillRect(b.x + 12, 336, b.w - 24, 2);
          // Classical balustrade frieze below arches (y=340..400)
          for (let bx = b.x + 30; bx < b.x + b.w - 24; bx += 22) {
            g.strokeStyle = '#6B4828'; g.lineWidth = 2.0;
            g.beginPath(); g.moveTo(bx, 342); g.lineTo(bx, 392); g.stroke();
          }
          g.strokeStyle = '#5C3A1E'; g.lineWidth = 2.2;
          g.beginPath(); g.moveTo(b.x + 12, 394); g.lineTo(b.x + b.w - 12, 394); g.stroke();

          // Perimeter arched inner rule
          g.strokeStyle = '#6B4828'; g.lineWidth = 2.0;
          tracePts(g, insetClosedPoly(sil.innerPts, 8)); g.stroke();

          // Authentic Austrian postal legend & denomination cleanly at bottom
          drawPostalText(g, 'ÖSTERREICH · REPUBLIK', 220, b.y + b.h - 40, { color: '#3D2716', font: 'bold 16px Georgia, serif' });
          drawValueTablet(g, b.x + b.w - 64, b.y + b.h - 42, 68, 38, '85', { bg: '#9E4A24', border: '#5C3A1E', fg: '#FAF2E4', font: 'bold 22px Georgia, serif' });
          drawPlateImprint(g, 'OESTERR. STAATSDRUCKEREI', 'KUPFERSTICH', b.x + 24, b.x + b.w - 24, b.y + b.h - 14, '#7A5C3E');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #05 · 阿尔卑斯雪花蕾丝激光镂空邮票 (Stepped Art-Deco Austrian/Swiss Laser-Cut Lace!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_05', name: '阿尔卑斯雪花蕾丝票', layout: 'stamp_bottom', shape: 'stepped_laser_snowflake',
    pal: { dark: true, ink: '#F5F7FA', muted: '#B8C8DC', acc: '#8BBCE0' },
    render(ctx, rng, pal, U) {
      const cuts = [{ type: 'hex', cx: 300, cy: 244, r: 26 }];
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        cuts.push({ type: 'petal', cx: 300 + Math.cos(a) * 38, cy: 244 + Math.sin(a) * 38, len: 88, wid: 25, ang: a - Math.PI / 2 });
        const a2 = a + Math.PI / 6;
        cuts.push({ type: 'diamond', cx: 300 + Math.cos(a2) * 106, cy: 244 + Math.sin(a2) * 106, rx: 17, ry: 17 });
      }
      cuts.push({ type: 'circle', cx: 112, cy: 162, r: 16 }, { type: 'circle', cx: 488, cy: 162, r: 16 });
      composeStamp(ctx, {
        sil: 'rect_stepped_deco', paper: '#F6F7F9', seed: 505,
        cutouts: cuts, cutRimColor: '#DCE8F4',
        drawPlate(g, b, sil) {
          g.fillStyle = '#172E4D';
          g.fillRect(0, 0, W, H);
          // Luminous frosted Alpine upper sky mesh behind the giant laser-cut snowflake!
          const frost = g.createRadialGradient(300, 244, 30, 300, 244, 210);
          frost.addColorStop(0, 'rgba(218,234,248,0.42)');
          frost.addColorStop(0.65, 'rgba(130,174,214,0.18)');
          frost.addColorStop(1, 'rgba(23,46,77,0)');
          g.fillStyle = frost;
          g.fillRect(40, 40, 520, 380);
          // Stepped Art-Deco white lace perimeter rule
          g.strokeStyle = '#DCE7F2'; g.lineWidth = 2.4;
          tracePts(g, insetClosedPoly(sil.innerPts, 8)); g.stroke();
          g.strokeStyle = 'rgba(220,231,242,0.45)'; g.lineWidth = 1.0;
          tracePts(g, insetClosedPoly(sil.innerPts, 16)); g.stroke();

          g.save();
          g.translate(300, 244);
          g.strokeStyle = 'rgba(242,248,255,0.88)'; g.lineWidth = 2.0;
          g.beginPath(); g.arc(0, 0, 142, 0, Math.PI * 2); g.stroke();
          for (let i = 0; i < 24; i++) {
            const a = (i * Math.PI * 2) / 24;
            g.beginPath(); g.arc(Math.cos(a) * 150, Math.sin(a) * 150, 9, a - 1.2, a + 1.2);
            g.strokeStyle = 'rgba(232,242,252,0.72)'; g.lineWidth = 1.5; g.stroke();
          }
          g.restore();

          drawPostalText(g, 'ÖSTERREICH · SPITZEN', 300, 74, { color: '#EAF2FA', font: 'bold 15px Georgia, serif' });
          drawValueTablet(g, 434, 678, 66, 34, '100', { bg: '#244773', border: '#DCE7F2', fg: '#F5F8FC', font: 'bold 19px Georgia, serif' });
          drawPostalText(g, 'HELVETIA · ALPEN', 240, 678, { color: '#C5D8EB', font: 'bold 14px Georgia, serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #06 · 庚申年红金雕刻生肖/瑞兽纪念票风格 (1980 Gengshen Red & Gold · stamp_top!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_06', name: '庚申年红金生肖票', layout: 'stamp_top', shape: 'rect_gengshen_red',
    pal: { dark: true, ink: '#FDF2DC', muted: '#F0CFA0', acc: '#F2C15A' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F8F4EA', seed: 606,
        postmark: { type: 'wavy_killer', cx: 470, cy: 612, r: 54, rot: 0.22, color: '#181412', alpha: 0.62, top: '北京 · BEIJING', bot: '1980.2.15', date: '庚申', dir: -1, seed: 6061 },
        drawPlate(g, b) {
          g.fillStyle = '#921C18';
          g.fillRect(b.x, b.y, b.w, b.h);
          drawSkyEngraving(g, b.x, b.y, b.w, b.h, '#4B0A08', 0.2, 0.14, 4.4, U);
          g.strokeStyle = '#E8BE67'; g.lineWidth = 2.4;
          g.strokeRect(b.x + 10, b.y + 10, b.w - 20, b.h - 20);
          g.strokeStyle = 'rgba(240,204,124,0.52)'; g.lineWidth = 1.0;
          g.strokeRect(b.x + 18, b.y + 18, b.w - 36, b.h - 36);

          // Top China Post header cleanly above stamp_top
          drawPostalText(g, '中 国 人 民 邮 政   ·   庚 申 年', 300, b.y + 40, { color: '#FAF0D6', font: 'bold 17px "Songti SC", "SimSun", serif' });
          drawRedSeal(g, b.x + 28, b.y + 24, 30, '福', U);

          // Rich Luminous Gold-and-Ink Engraved Auspicious Crane & Blossoming Plum Medallion in LOWER half (y=328..652)!
          g.save();
          // Gilded circular longevity halo (hollow carved filigree ring, NOT a filled sun orb!)
          g.strokeStyle = '#F2CA6E'; g.lineWidth = 3.0;
          g.beginPath(); g.arc(300, 488, 152, 0, Math.PI * 2); g.stroke();
          g.strokeStyle = 'rgba(245,214,136,0.55)'; g.lineWidth = 1.2;
          g.beginPath(); g.arc(300, 488, 138, 0, Math.PI * 2); g.stroke();
          // Radiant engraved golden-ivory fan of carved crane feathers & gnarled ink plum branch!
          g.fillStyle = '#F6DF9C';
          // Sculpted auspicious red-crowned crane spreading engraved wings inside lower medallion!
          g.beginPath();
          g.moveTo(164, 488); g.bezierCurveTo(212, 404, 286, 424, 300, 476);
          g.bezierCurveTo(314, 424, 388, 404, 436, 488);
          g.bezierCurveTo(384, 520, 344, 514, 314, 544);
          g.lineTo(286, 544);
          g.bezierCurveTo(256, 514, 216, 520, 164, 488);
          g.closePath(); g.fill();
          // Engraved feather striations in ink-black across wings!
          g.strokeStyle = '#1E1210'; g.lineWidth = 1.6;
          for (let f = -5; f <= 5; f++) {
            g.beginPath(); g.moveTo(300, 486); g.lineTo(300 + f * 24, 454 + Math.abs(f) * 8); g.stroke();
          }
          // Crane slender neck, crimson crest & sweeping black tail plumes
          g.fillStyle = '#FAF2DE'; g.strokeStyle = '#1E1210'; g.lineWidth = 1.8;
          g.beginPath(); g.moveTo(294, 472); g.quadraticCurveTo(284, 412, 312, 378); g.lineTo(344, 388); g.lineTo(314, 396); g.quadraticCurveTo(304, 426, 308, 472); g.closePath(); g.fill(); g.stroke();
          g.fillStyle = '#C8221A'; g.beginPath(); g.arc(312, 378, 6.5, 0, Math.PI * 2); g.fill();
          // Dark ink plum branches & golden blossoms framing lower corners
          g.strokeStyle = '#1E1311'; g.lineWidth = 6; g.lineCap = 'round';
          g.beginPath();
          g.moveTo(b.x + 28, 616); g.quadraticCurveTo(132, 578, 198, 542);
          g.moveTo(b.x + b.w - 28, 616); g.quadraticCurveTo(468, 578, 402, 542);
          g.stroke();
          for (const [bx, by] of [[118, 576], [168, 558], [218, 594], [386, 592], [436, 556], [486, 576]]) {
            g.fillStyle = '#F5CF74'; g.beginPath(); g.arc(bx, by, 10, 0, Math.PI * 2); g.fill();
            g.fillStyle = '#921C18'; g.beginPath(); g.arc(bx, by, 3.5, 0, Math.PI * 2); g.fill();
          }
          drawCloudSwirl(g, 300, 596, 1.2, '#F2CA6E', 1.8);
          g.restore();

          drawPostalText(g, '8', b.x + 48, b.y + b.h - 46, { color: '#F7DC94', font: 'bold 34px Georgia, serif' });
          drawPostalText(g, '分', b.x + 74, b.y + b.h - 40, { color: '#F7DC94', font: 'bold 16px "Songti SC", serif' });
          drawPlateImprint(g, 'T.46 · (1-1)', '1980 · 雕刻版', b.x + 114, b.x + b.w - 28, b.y + b.h - 32, '#F0CA86');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #07 · 法国经典凹版建筑/凯旋门雕刻票 (Two-Tone Pale Sky + Prussian Blue Plinth!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_07', name: '法国凯旋门凹版票', layout: 'stamp_bottom', shape: 'rect_france_rf',
    pal: { dark: true, ink: '#F4F2EA', muted: '#B8CCE0', acc: '#D8B46C' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F7F4EC', seed: 707,
        postmark: { type: 'wavy_killer', cx: 122, cy: 132, r: 52, rot: 0.12, color: '#14171C', alpha: 0.54, top: 'PARIS 14', bot: 'SEINE', date: '18.VII.58', dir: 1, seed: 7071 },
        drawPlate(g, b) {
          // Authentic French Taille-Douce bicolor tonal contrast: luminous ivory-engraved upper sky & monument, deep Prussian lower plinth!
          drawEngravedBackdrop(g, b, '#15304D', '#7DA4C9', 0.16, U);
          drawGuillocheBorder(g, b.x + 8, b.y + 8, b.w - 16, b.h - 16, '#E2E7EE', '#6A94BD', 'braid', U);
          drawPostalText(g, 'RÉPUBLIQUE FRANÇAISE', 300, b.y + 38, { color: '#F0F3F8', font: 'bold 16px Georgia, serif' });

          // Luminous Pale-Ivory Engraved Upper Sky Panel with Prussian-Blue Burin Arc de Triomphe (y=64..422)!
          g.save();
          g.fillStyle = '#F2EFE4';
          g.fillRect(b.x + 28, b.y + 60, b.w - 56, 352);
          drawSkyEngraving(g, b.x + 28, b.y + 60, b.w - 56, 200, '#1D4168', 0.28, 0.04, 3.6, U);
          g.strokeStyle = '#DCE4EE'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 28, b.y + 60, b.w - 56, 352);

          // Monumental Arc de Triomphe carved crisply in Prussian-Blue intaglio lines!
          const ax = 122, ay = 136, aw = 356, ah = 266;
          g.fillStyle = '#E2DFD2'; g.strokeStyle = '#15304D'; g.lineWidth = 2.2;
          g.fillRect(ax, ay, aw, ah); g.strokeRect(ax, ay, aw, ah);
          g.fillStyle = '#15304D';
          g.beginPath();
          g.moveTo(234, ay + ah); g.lineTo(234, ay + 124);
          g.arc(300, ay + 124, 66, Math.PI, 0, false);
          g.lineTo(366, ay + ah); g.closePath(); g.fill();
          // Coffering arcs inside vault
          g.strokeStyle = 'rgba(242,239,228,0.52)'; g.lineWidth = 1.2;
          for (let rr = 58; rr >= 28; rr -= 10) {
            g.beginPath(); g.arc(300, ay + 124, rr, Math.PI, 0, false); g.stroke();
          }
          g.fillStyle = '#15304D';
          g.fillRect(ax - 8, ay - 6, aw + 16, 12);
          g.fillRect(ax - 6, ay + 52, aw + 12, 10);
          drawBurinHatch(g, ax + 6, ay + 68, 94, 188, 3.6, 0, '#15304D', 0.44, 0, 708, U);
          drawBurinHatch(g, ax + aw - 100, ay + 68, 94, 188, 3.6, 0, '#15304D', 0.44, 0, 709, U);
          for (const px of [ax + 52, ax + aw - 52]) {
            g.strokeStyle = '#15304D'; g.lineWidth = 1.8;
            g.strokeRect(px - 32, ay + 144, 64, 90);
            g.beginPath(); g.arc(px, ay + 100, 18, 0, Math.PI * 2); g.stroke();
          }
          g.restore();

          drawPostalText(g, 'P O S T E S', b.x + 124, b.y + b.h - 46, { color: '#F0F3F8', font: 'bold 18px Georgia, serif' });
          drawValueTablet(g, b.x + b.w - 78, b.y + b.h - 46, 86, 38, '2F50', { shape: 'oval', bg: '#1E436A', border: '#E4E9F0', fg: '#F8F6EE', font: 'bold 19px Georgia, serif' });
          drawPlateImprint(g, 'TAILLE-DOUCE · GANDON', 'ITVF PARIS', b.x + 28, b.x + b.w - 28, b.y + b.h - 18, '#9AB6D2');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #08 · 实寄银行穿孔海运票 (British Racing Green vertical_left + Ivory Ship & PERFIN!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_08', name: '银行穿孔海运票', layout: 'vertical_left', shape: 'vleft_perfin_maritime',
    pal: { dark: true, ink: '#F6F3E7', muted: '#B8D4C5', acc: '#E0BA68' },
    render(ctx, rng, pal, U) {
      // Prominent 17-pin real alpha=0 bank PERFIN shield punched right through upper-right maritime sky!
      const perfin = makePerfinGrid(446, 168, [
        '.#####.',
        '#.....#',
        '#..#..#',
        '#..#..#',
        '.#...#.',
        '..#.#..',
        '...#...',
      ], 14, 3.8);
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F5F1E4', seed: 808,
        perfin,
        postmark: { type: 'wavy_killer', cx: 454, cy: 586, r: 52, rot: -0.18, color: '#101A16', alpha: 0.62, top: 'LIVERPOOL', bot: 'MARITIME', date: '12 AU 1924', dir: -1, seed: 8081 },
        drawPlate(g, b) {
          // Left 32% deep British Racing Green vertical legend panel (`vertical_left`), Right 68% luminous engraved ocean liner!
          drawEngravedBackdrop(g, b, '#153C31', '#6FA894', 0.16, U);
          // Bright ivory-parchment engraved maritime engraving panel on the RIGHT (`x=196..546, y=56..668`)!
          g.save();
          g.fillStyle = '#EFECE0';
          g.fillRect(198, b.y + 18, b.x + b.w - 216, b.h - 76);
          drawSkyEngraving(g, 198, b.y + 18, b.x + b.w - 216, 360, '#1B4B3E', 0.24, 0.05, 4.0, U);
          g.strokeStyle = '#E0BA68'; g.lineWidth = 2.2;
          g.strokeRect(198, b.y + 18, b.x + b.w - 216, b.h - 76);

          // Dramatic diagonal bow-on ocean liner & towering smokestacks in engraved British green!
          g.fillStyle = '#153C31';
          // Sea horizon & intaglio breakers across lower right (`y=460..660`)
          g.fillRect(198, 496, b.x + b.w - 216, 162);
          for (let wy = 508; wy < 652; wy += 12) {
            g.strokeStyle = wy % 24 === 0 ? 'rgba(239,236,224,0.68)' : 'rgba(128,180,162,0.45)';
            g.lineWidth = 1.6;
            g.beginPath();
            for (let wx = 206; wx <= b.x + b.w - 24; wx += 14) {
              const dy = Math.sin(wx * 0.08 + wy * 0.2) * 4;
              if (wx === 206) g.moveTo(wx, wy + dy); else g.lineTo(wx, wy + dy);
            }
            g.stroke();
          }
          // Ocean liner hull, upper promenade decks & twin golden funnels!
          g.fillStyle = '#153C31';
          g.beginPath(); g.moveTo(222, 434); g.lineTo(524, 434); g.lineTo(500, 498); g.lineTo(246, 498); g.closePath(); g.fill();
          g.fillStyle = '#F7F3E6'; g.strokeStyle = '#153C31'; g.lineWidth = 2.2;
          g.fillRect(262, 382, 224, 52); g.strokeRect(262, 382, 224, 52);
          g.fillStyle = '#153C31';
          for (let wx = 274; wx < 476; wx += 16) g.fillRect(wx, 394, 9, 14);
          // Funnels
          g.fillStyle = '#D9A84C'; g.strokeStyle = '#153C31'; g.lineWidth = 2.0;
          g.fillRect(318, 304, 34, 78); g.strokeRect(318, 304, 34, 78);
          g.fillRect(388, 310, 34, 72); g.strokeRect(388, 310, 34, 72);
          g.fillStyle = '#153C31';
          g.fillRect(318, 304, 34, 18); g.fillRect(388, 310, 34, 18);
          // Sweeping engraved steam plumes & rigging masts
          g.strokeStyle = '#153C31'; g.lineWidth = 2.2;
          g.beginPath(); g.moveTo(266, 382); g.lineTo(266, 226); g.moveTo(476, 382); g.lineTo(476, 236); g.moveTo(266, 238); g.lineTo(476, 246); g.stroke();
          g.strokeStyle = 'rgba(21,60,49,0.45)'; g.lineWidth = 2.2;
          for (let s = 0; s < 5; s++) {
            g.beginPath(); g.moveTo(334, 298 - s * 5); g.bezierCurveTo(300, 268 - s * 6, 248, 280 - s * 4, 206, 250 - s * 6); g.stroke();
          }
          g.restore();

          // Border & bottom denomination cleanly spanning across bottom
          g.strokeStyle = '#DCE8DF'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);
          drawValueTablet(g, 118, b.y + b.h - 76, 74, 42, '1/-', { shape: 'oval', bg: '#1D4D3F', border: '#E0BA68', fg: '#FAF4E4', font: 'bold 20px Georgia, serif' });
          drawPostalText(g, 'MERCHANT MARINE · PACKET', 376, b.y + b.h - 32, { color: '#E8F0EA', font: 'bold 14px Georgia, serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #09 · 明治手雕菊纹古典单色铜版票（紧凑方版 + 3D折角翻面露背胶！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_09', name: '明治菊纹折角古切手', layout: 'stamp_bottom', shape: 'square_dogear_meiji',
    pal: { dark: false, ink: '#2B2214', muted: '#69573B', acc: '#9E3324' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_square_bot', paper: '#F3EAD5', xuan: true, seed: 909,
        dogEar: { corner: 'tr', size: 122, gum: '#EBE0C6' },
        postmark: { type: 'jp_comb', cx: 128, cy: 274, r: 50, rot: -0.1, color: '#221B14', alpha: 0.56, top: '横濱 · 明治', bot: 'YOKOHAMA', date: '24.6.11', dir: 1, seed: 9091 },
        drawPlate(g, b) {
          drawEngravedBackdrop(g, b, '#EFE4CA', '#7D663E', 0.16, U);
          // Rich antique olive-bronze engraved top banner & key-fret border
          drawGuillocheBorder(g, b.x + 8, b.y + 8, b.w - 16, b.h - 16, '#594726', '#8A7042', 'keyfret', U);
          g.fillStyle = '#594726';
          g.fillRect(b.x + 24, b.y + 24, 344, 34);
          drawPostalText(g, '大日本帝國郵便', b.x + 196, b.y + 41, { color: '#FAF2DE', font: 'bold 18px "Songti SC", "SimSun", serif' });

          // Intricate hand-engraved Meiji 16-petal Imperial Chrysanthemum medallion (y=248..434)!
          g.save();
          const cx = 300, cy = 338;
          g.fillStyle = '#4B3A1D';
          g.beginPath(); g.ellipse(cx, cy, 152, 86, 0, 0, Math.PI * 2); g.fill();
          g.strokeStyle = '#DFCFA9'; g.lineWidth = 2.0;
          g.beginPath(); g.ellipse(cx, cy, 142, 76, 0, 0, Math.PI * 2); g.stroke();
          // 16-petal Chrysanthemum engraved rosette in pale ivory relief against dark bronze!
          for (let i = 0; i < 16; i++) {
            const a = (i * Math.PI * 2) / 16;
            g.save(); g.translate(cx, cy); g.rotate(a);
            g.fillStyle = '#EFE4CA'; g.strokeStyle = '#3B2D16'; g.lineWidth = 1.4;
            g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(11, -38, 0, -64); g.quadraticCurveTo(-11, -38, 0, -10); g.closePath(); g.fill(); g.stroke();
            g.restore();
          }
          g.fillStyle = '#4B3A1D'; g.beginPath(); g.arc(cx, cy, 12, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#EFE4CA'; g.beginPath(); g.arc(cx, cy, 7, 0, Math.PI * 2); g.fill();
          drawValueTablet(g, b.x + 62, cy, 52, 76, '貳錢', { bg: '#594726', border: '#DFCFA9', fg: '#FAF2DE', font: 'bold 19px "Songti SC", serif' });
          drawValueTablet(g, b.x + b.w - 62, cy, 52, 76, '2 SN', { bg: '#594726', border: '#DFCFA9', fg: '#FAF2DE', font: 'bold 15px Georgia, serif' });
          g.restore();

          drawPostalText(g, 'IMPERIAL JAPANESE POST · TWO SEN', 300, b.y + b.h - 36, { color: '#4B3A1D', font: 'bold 13.5px Georgia, serif' });
          drawPlateImprint(g, '明治二十四年手彫銅版', '印刷局', b.x + 28, b.x + b.w - 28, b.y + b.h - 16, '#7A6440');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #10 · 古典天文星图/浑天仪圆齿纪念邮票 (Ivory Astrolabe Rim + Deep Navy Meridian!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_10', name: '古典浑天仪圆齿票', layout: 'stamp_mid', shape: 'circle_armillary',
    pal: { dark: true, ink: '#FAF3DF', muted: '#C8D0DF', acc: '#E2B659' },
    render(ctx, rng, pal, U) {
      const cuts = [
        { type: 'arc_slot', cx: 300, cy: 378, rIn: 148, rOut: 186, a0: -Math.PI * 0.72, a1: -Math.PI * 0.54 },
        { type: 'arc_slot', cx: 300, cy: 378, rIn: 148, rOut: 186, a0: -Math.PI * 0.46, a1: -Math.PI * 0.28 },
        { type: 'arc_slot', cx: 300, cy: 378, rIn: 148, rOut: 186, a0: Math.PI * 0.30, a1: Math.PI * 0.70 },
      ];
      composeStamp(ctx, {
        sil: 'circle_fine', paper: '#F6F2E7', seed: 1010,
        cutouts: cuts, cutRimColor: '#1E3A64',
        postmark: { type: 'wavy_killer', cx: 438, cy: 204, r: 46, rot: 0.28, color: '#142034', alpha: 0.52, top: 'GREENWICH', bot: 'OBSERVATORY', date: '1969.7.20', dir: -1, seed: 1011 },
        drawPlate(g, b, sil) {
          const cx = 300, cy = 378;
          // Bright engraved ivory-parchment outer astrolabe dial contrasting dramatically with deep observatory navy center band!
          g.fillStyle = '#EFE9D6';
          g.fillRect(0, 0, W, H);
          // Deep celestial navy horizontal equatorial band spanning stamp_mid (y=264..492)!
          g.fillStyle = '#122442';
          g.fillRect(0, 264, W, 228);

          // Engraved brass vernier degree ticks around pale parchment outer dial!
          g.strokeStyle = '#15315A'; g.lineWidth = 2.8;
          g.beginPath(); g.arc(cx, cy, 250, 0, Math.PI * 2); g.stroke();
          g.strokeStyle = '#9C702A'; g.lineWidth = 1.4;
          g.beginPath(); g.arc(cx, cy, 228, 0, Math.PI * 2); g.stroke();
          for (let i = 0; i < 72; i++) {
            const a = (i / 72) * Math.PI * 2;
            const r0 = i % 6 === 0 ? 228 : 238;
            g.strokeStyle = i % 6 === 0 ? '#15315A' : 'rgba(21,49,90,0.55)';
            g.lineWidth = i % 6 === 0 ? 1.8 : 0.9;
            g.beginPath();
            g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            g.lineTo(cx + Math.cos(a) * 250, cy + Math.sin(a) * 250);
            g.stroke();
          }
          // Intersecting armillary brass ecliptic arcs
          g.strokeStyle = '#B88432'; g.lineWidth = 1.8;
          for (const tilt of [-0.52, 0.52]) {
            g.save(); g.translate(cx, cy); g.rotate(tilt);
            g.beginPath(); g.ellipse(0, 0, 226, 98, 0, 0, Math.PI * 2); g.stroke();
            g.restore();
          }
          // Gold double-border equatorial band framing stamp_mid!
          g.fillStyle = '#122442';
          g.fillRect(60, 272, 480, 212);
          g.strokeStyle = '#E2B659'; g.lineWidth = 2.2;
          g.beginPath(); g.moveTo(40, 268); g.lineTo(560, 268); g.moveTo(40, 488); g.lineTo(560, 488); g.stroke();

          drawPostalText(g, 'ASTRONOMIA · 200', cx, 162, { color: '#15315A', font: 'bold 16px Georgia, serif' });
          drawPostalText(g, 'OBSERVATOIRE · POSTES', cx, 594, { color: '#15315A', font: 'bold 14px Georgia, serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #11 · T44 齐白石水墨虾/墨荷满版票风格 (China T44 Xuan-Paper Ink Painting)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_11', name: '齐白石水墨荷虾票', layout: 'vertical_right', shape: 'rect_qibaishi_ink',
    pal: { dark: false, ink: '#1D1B18', muted: '#5A5348', acc: '#B52B23' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F6F0E2', xuan: true, seed: 1111,
        postmark: { type: 'double_ring_cn', cx: 126, cy: 612, r: 52, rot: -0.15, color: '#221E1B', alpha: 0.48, top: '湖南 · 长沙', bot: 'CHANGSHA', date: '1980.1.15', seed: 1112 },
        drawPlate(g, b) {
          // Raw antique Xuan paper ground flowing edge-to-edge (natural negative space on vertical_right!)
          g.fillStyle = '#F3EAD7';
          g.fillRect(b.x, b.y, b.w, b.h);
          g.strokeStyle = 'rgba(80,68,52,0.34)'; g.lineWidth = 1.4;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);

          // Qi Baishi expressive splashed-ink lotus leaf (泼墨荷叶) & bold ink scholar's rock filling left 65%!
          g.save();
          const drawInkBlob = (cx, cy, rx, ry, rot, col, alpha) => {
            g.save(); g.translate(cx, cy); g.rotate(rot); g.globalAlpha = alpha;
            g.fillStyle = col;
            g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill();
            g.restore();
          };
          drawInkBlob(206, 206, 146, 98, -0.22, '#2B2825', 0.45);
          drawInkBlob(192, 198, 128, 80, -0.18, '#1A1816', 0.78);
          drawInkBlob(232, 232, 96, 62, 0.24, '#23211E', 0.68);
          drawInkBlob(154, 424, 96, 118, 0.14, '#22201D', 0.56); // dark Taihu pond rock on lower-left!
          drawInkBlob(182, 548, 112, 76, -0.12, '#1D1B18', 0.44);
          // Delicate radiating lotus leaf veins
          g.strokeStyle = 'rgba(243,234,215,0.62)'; g.lineWidth = 1.5;
          for (let i = 0; i < 9; i++) {
            const a = -2.4 + i * 0.56;
            g.beginPath(); g.moveTo(194, 204);
            g.quadraticCurveTo(194 + Math.cos(a) * 62, 204 + Math.sin(a) * 48, 194 + Math.cos(a) * 124, 204 + Math.sin(a) * 84);
            g.stroke();
          }
          // Sweeping calligraphic lotus stem & crimson flower bud (红花墨叶!)
          g.strokeStyle = '#1D1B18'; g.lineWidth = 4.6; g.lineCap = 'round';
          g.beginPath(); g.moveTo(194, 212); g.quadraticCurveTo(154, 412, 168, 650); g.stroke();
          g.lineWidth = 3.2;
          g.beginPath(); g.moveTo(286, 636); g.quadraticCurveTo(266, 446, 304, 294); g.stroke();
          // Vermilion lotus blossom (Qi Baishi signature carmine-vermilion wash)
          g.fillStyle = 'rgba(186,42,34,0.92)';
          g.beginPath(); g.moveTo(304, 296); g.bezierCurveTo(270, 256, 284, 206, 314, 194); g.bezierCurveTo(338, 214, 342, 260, 304, 296); g.fill();
          g.fillStyle = 'rgba(216,68,50,0.82)';
          g.beginPath(); g.moveTo(304, 296); g.bezierCurveTo(328, 272, 360, 236, 348, 216); g.bezierCurveTo(330, 226, 312, 260, 304, 296); g.fill();

          // Two translucent Qi Baishi ink-wash swimming shrimp (水墨游虾) in lower-left!
          const drawInkShrimp = (sx, sy, sc, ang) => {
            g.save(); g.translate(sx, sy); g.rotate(ang); g.scale(sc, sc);
            // Translucent gray-ink carapace & segmented abdomen
            g.fillStyle = 'rgba(42,40,36,0.36)';
            g.beginPath(); g.ellipse(-18, 0, 28, 12, 0, 0, Math.PI * 2); g.fill();
            g.fillStyle = '#1A1816';
            g.beginPath(); g.ellipse(-28, 0, 14, 4.5, 0, 0, Math.PI * 2); g.fill(); // concentrated ink head stroke
            // Segmented arched tail
            for (let seg = 0; seg < 5; seg++) {
              g.fillStyle = `rgba(36,34,30,${0.44 - seg * 0.05})`;
              g.beginPath(); g.ellipse(12 + seg * 12, seg * 2.8, 10 - seg * 1.1, 8.5 - seg * 1.1, 0.25, 0, Math.PI * 2); g.fill();
            }
            // Crisp black ink eyes
            g.fillStyle = '#111';
            g.beginPath(); g.arc(-44, -8, 2.8, 0, Math.PI * 2); g.arc(-44, 8, 2.8, 0, Math.PI * 2); g.fill();
            // Long expressive sweeping antennae & pincer arms
            g.strokeStyle = 'rgba(28,26,22,0.82)'; g.lineWidth = 1.4;
            g.beginPath();
            g.moveTo(-42, -5); g.bezierCurveTo(-86, -24, -124, -10, -158, -32);
            g.moveTo(-42, 5); g.bezierCurveTo(-84, 26, -118, 14, -148, 42);
            g.moveTo(-34, -9); g.lineTo(-68, -28); g.lineTo(-92, -16);
            g.moveTo(-34, 9); g.lineTo(-70, 24); g.lineTo(-96, 16);
            g.stroke();
            g.restore();
          };
          drawInkShrimp(274, 458, 0.92, -0.35);
          drawInkShrimp(246, 566, 0.78, 0.22);
          g.restore();

          // Traditional vertical artist colophon seal & China Post denomination cleanly along bottom/left
          drawRedSeal(g, b.x + 28, b.y + 32, 30, '白', U);
          drawPostalText(g, '中国邮政  CHINA', b.x + 26, b.y + b.h - 46, { align: 'left', color: '#24201B', font: 'bold 16px "Songti SC", Georgia, serif' });
          drawPostalText(g, '1.20元', b.x + b.w - 28, b.y + b.h - 46, { align: 'right', color: '#B52B23', font: 'bold 24px Georgia, "Songti SC", serif' });
          drawPlateImprint(g, 'T.44 · 齐白石作品选', '(16-4)', b.x + 26, b.x + b.w - 26, b.y + b.h - 18, '#6B6256');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #12 · 1918 经典双色航空邮票风格 (Inverted Jenny Tribute Bicolor Airmail)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_12', name: '双色航空双翼机票', layout: 'stamp_bottom', shape: 'rect_bicolor_jenny',
    pal: { dark: false, ink: '#1B2D4E', muted: '#576882', acc: '#B82B2E' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F9F5EB', seed: 1212,
        postmark: { type: 'par_avion_box', cx: 432, cy: 112, rot: -0.22, color: '#1B3A6B', alpha: 0.56, top: 'PAR AVION', date: 'AIR MAIL · 1918', seed: 1213 },
        drawPlate(g, b) {
          g.fillStyle = '#F7F1E3';
          g.fillRect(b.x, b.y, b.w, b.h);
          // Classic Carmine-Red Engraved Banknote Frame (wide ornate bicolor border!)
          drawGuillocheBorder(g, b.x + 6, b.y + 6, b.w - 12, b.h - 12, '#B6282C', '#D87C7E', 'braid', U);
          // Carmine ribbon top header banner
          g.fillStyle = '#B6282C';
          g.fillRect(b.x + 28, b.y + 24, b.w - 56, 40);
          drawPostalText(g, 'U.S. POSTAGE  ·  AIR MAIL', 300, b.y + 44, { color: '#FAF4E8', font: 'bold 16px Georgia, serif' });

          // Cobalt-Blue Engraved Vignette Panel: Deep Cobalt Sky & Crisp Ivory Curtiss JN-4 Biplane! (y=80..418)
          g.save();
          g.fillStyle = '#183768';
          g.fillRect(b.x + 28, b.y + 74, b.w - 56, 334);
          drawSkyEngraving(g, b.x + 28, b.y + 74, b.w - 56, 334, '#8CB2E2', 0.24, 0.08, 3.8, U);
          g.strokeStyle = '#B6282C'; g.lineWidth = 4.2;
          g.strokeRect(b.x + 28, b.y + 74, b.w - 56, 334);
          g.strokeStyle = '#FAF4E8'; g.lineWidth = 1.4;
          g.strokeRect(b.x + 35, b.y + 81, b.w - 70, 320);

          // Engraved cumulus cloud banks in ivory-white
          drawCloudSwirl(g, 148, 356, 1.15, '#DCE6F5', 1.8);
          drawCloudSwirl(g, 446, 344, 1.05, '#DCE6F5', 1.7);

          // Detailed Curtiss JN-4 "Jenny" Biplane etched crisply in bright silver-ivory against cobalt sky!
          g.save();
          g.translate(300, 248);
          g.rotate(-0.08);
          g.fillStyle = '#FAF5E8';
          g.beginPath(); g.moveTo(-182, -44); g.lineTo(182, -44); g.lineTo(168, -22); g.lineTo(-168, -22); g.closePath(); g.fill();
          g.beginPath(); g.moveTo(-152, 22); g.lineTo(152, 22); g.lineTo(142, 38); g.lineTo(-142, 38); g.closePath(); g.fill();
          g.strokeStyle = '#FAF5E8'; g.lineWidth = 2.8;
          for (const sx of [-114, -56, 56, 114]) {
            g.beginPath(); g.moveTo(sx, -24); g.lineTo(sx, 24); g.stroke();
          }
          g.lineWidth = 1.0;
          g.beginPath();
          g.moveTo(-114, -24); g.lineTo(-56, 24); g.moveTo(-56, -24); g.lineTo(-114, 24);
          g.moveTo(56, -24); g.lineTo(114, 24); g.moveTo(114, -24); g.lineTo(56, 24);
          g.stroke();
          g.fillStyle = '#183768'; g.strokeStyle = '#FAF5E8'; g.lineWidth = 2.6;
          g.beginPath(); g.ellipse(0, 6, 30, 24, 0, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#FAF5E8';
          g.beginPath(); g.moveTo(-14, -18); g.lineTo(14, -18); g.lineTo(8, -56); g.lineTo(-8, -56); g.closePath(); g.fill();
          g.beginPath(); g.moveTo(-36, -54); g.lineTo(36, -54); g.lineTo(28, -46); g.lineTo(-28, -46); g.closePath(); g.fill();
          g.strokeStyle = '#E04448'; g.lineWidth = 3.6;
          g.beginPath(); g.moveTo(-44, -16); g.lineTo(44, 28); g.stroke();
          g.fillStyle = '#FAF5E8';
          g.beginPath(); g.arc(0, 6, 7, 0, Math.PI * 2); g.fill();
          g.strokeStyle = '#FAF5E8'; g.lineWidth = 2.2;
          g.beginPath(); g.moveTo(-22, 38); g.lineTo(-34, 72); g.moveTo(22, 38); g.lineTo(34, 72); g.moveTo(-44, 72); g.lineTo(44, 72); g.stroke();
          g.beginPath(); g.arc(-36, 72, 11, 0, Math.PI * 2); g.arc(36, 72, 11, 0, Math.PI * 2); g.stroke();
          g.fillStyle = '#B6282C';
          g.beginPath(); g.arc(-132, -33, 6.5, 0, Math.PI * 2); g.arc(132, -33, 6.5, 0, Math.PI * 2); g.fill();
          g.restore();
          g.restore();

          // Classic bottom carmine denomination ovals (`24¢` on both bottom corners!)
          drawValueTablet(g, b.x + 62, b.y + b.h - 46, 66, 40, '24¢', { shape: 'oval', bg: '#B6282C', border: '#FAF4E8', fg: '#FAF4E8', font: 'bold 20px Georgia, serif' });
          drawValueTablet(g, b.x + b.w - 62, b.y + b.h - 46, 66, 40, '24¢', { shape: 'oval', bg: '#B6282C', border: '#FAF4E8', fg: '#FAF4E8', font: 'bold 20px Georgia, serif' });
          drawPostalText(g, 'TWENTY-FOUR CENTS', 300, b.y + b.h - 46, { color: '#B6282C', font: 'bold 14px Georgia, serif' });
          drawPlateImprint(g, 'BUREAU OF ENGRAVING', 'NO. 8493', b.x + 28, b.x + b.w - 28, b.y + b.h - 16, '#6E5A52');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #13 · 经典复古火车票/邮政包裹副券（带中部撕孔点阵与双侧检票钳咬口！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_13', name: '复古铁路副券穿孔票', layout: 'stamp_bottom', shape: 'ticket_railway_stub',
    pal: { dark: false, ink: '#261C15', muted: '#695342', acc: '#A33827' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'ticket_railway_fine', paper: '#F4EBD6', seed: 1313,
        postmark: { type: 'wavy_killer', cx: 468, cy: 138, r: 48, rot: 0.12, color: '#261B16', alpha: 0.54, top: 'LYON-GARE', bot: 'COLIS POSTAL', date: '08.4.1932', dir: -1, seed: 1314 },
        drawPlate(g, b) {
          // Vintage railway parcel buff cardstock
          drawEngravedBackdrop(g, b, '#EFE3C8', '#876B45', 0.14, U);
          // Upper deep espresso-sepia engraved night-train parcel stub above the y=392 tear-off perforation line!
          g.fillStyle = '#2B2017';
          g.fillRect(b.x + 10, b.y + 10, b.w - 20, 326);
          g.strokeStyle = '#E0C696'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 16, b.y + 16, b.w - 32, 314);
          // Top header banner
          g.fillStyle = '#A33827';
          g.fillRect(b.x + 22, b.y + 22, b.w - 44, 34);
          drawPostalText(g, 'CHEMINS DE FER · COLIS POSTAUX', 300, b.y + 39, { color: '#FAF2E2', font: 'bold 14px Georgia, serif' });

          // Finely engraved vintage steam locomotive etched in ivory-gold against dark charcoal-sepia sky! (y=110..336)
          drawSkyEngraving(g, b.x + 22, b.y + 62, b.w - 44, 175, '#D8BA88', 0.2, 0.05, 4.2, U);
          // Iron truss viaduct deck
          g.fillStyle = '#D8BA88';
          g.fillRect(b.x + 24, 272, b.w - 48, 10);
          g.strokeStyle = '#C9A46E'; g.lineWidth = 2.2;
          for (let ax = b.x + 56; ax < b.x + b.w - 56; ax += 96) {
            g.beginPath(); g.arc(ax + 48, 332, 46, Math.PI, 0, false); g.stroke();
            g.fillRect(ax - 5, 282, 10, 56);
          }
          // Detailed steam locomotive & tender in bright ivory relief
          g.fillStyle = '#F2E7CF';
          g.fillRect(156, 214, 142, 44);
          g.fillRect(298, 194, 58, 64);
          g.fillRect(366, 218, 92, 40);
          g.fillRect(172, 176, 18, 38);
          g.fillRect(216, 196, 24, 18);
          g.beginPath(); g.moveTo(156, 258); g.lineTo(132, 272); g.lineTo(156, 272); g.closePath(); g.fill();
          g.strokeStyle = '#A33827'; g.lineWidth = 2.2;
          g.beginPath(); g.moveTo(156, 234); g.lineTo(298, 234); g.stroke();
          for (const wx of [186, 224, 262, 316, 388, 434]) {
            g.fillStyle = '#2B2017'; g.strokeStyle = '#F2E7CF'; g.lineWidth = 3.2;
            g.beginPath(); g.arc(wx, 262, 13, 0, Math.PI * 2); g.fill(); g.stroke();
          }
          g.strokeStyle = 'rgba(242,231,207,0.68)'; g.lineWidth = 2.0;
          for (let k = 0; k < 4; k++) {
            g.beginPath();
            g.moveTo(181, 174); g.bezierCurveTo(230, 140 - k * 8, 310, 152 - k * 6, 440, 132 - k * 7);
            g.stroke();
          }

          // Lower detachable postal parcel receipt frame (below y=392 perf line!)
          g.strokeStyle = '#3B2B1E'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 10, 412, b.w - 20, b.y + b.h - 422);
          g.strokeStyle = '#A33827'; g.lineWidth = 1.0;
          g.strokeRect(b.x + 16, 418, b.w - 32, b.y + b.h - 434);
          drawValueTablet(g, b.x + 62, b.y + b.h - 46, 62, 36, '40c', { bg: '#A33827', border: '#3B2B1E', fg: '#FAF2E2', font: 'bold 19px Georgia, serif' });
          drawPostalText(g, 'RÉCÉPISSÉ · № 4821', 330, b.y + b.h - 46, { color: '#3B2B1E', font: 'bold 14px "Courier New", monospace' });
          drawPlateImprint(g, 'SOUCHE DÉTACHABLE', 'TARIF SPÉCIAL', b.x + 28, b.x + b.w - 28, b.y + b.h - 18, '#6B543E');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #14 · 中世纪哥特玫瑰窗拱顶镂空票 (Gothic Cathedral Rose Window Arch)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_14', name: '哥特玫瑰窗尖拱票', layout: 'stamp_bottom', shape: 'arch_gothic_rose',
    pal: { dark: true, ink: '#FAF2E1', muted: '#DBC4B2', acc: '#E6B95C' },
    render(ctx, rng, pal, U) {
      // Iconic Gothic cathedral rose-window real alpha=0 laser-cut petals at (300, 224)!
      const cuts = [{ type: 'circle', cx: 300, cy: 224, r: 20 }];
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        cuts.push({ type: 'petal', cx: 300 + Math.cos(a) * 30, cy: 224 + Math.sin(a) * 30, len: 68, wid: 20, ang: a - Math.PI / 2 });
      }
      cuts.push({ type: 'arch', cx: 142, cy: 332, w: 42, h: 90, pointed: true });
      cuts.push({ type: 'arch', cx: 458, cy: 332, w: 42, h: 90, pointed: true });
      composeStamp(ctx, {
        sil: 'arch_gothic_fine', paper: '#F6F0E4', seed: 1414,
        cutouts: cuts, cutRimColor: '#E5BA64',
        drawPlate(g, b, sil) {
          // Deep cathedral burgundy-plum copperplate ground
          g.fillStyle = '#3B1826';
          g.fillRect(0, 0, W, H);
          drawBurinHatch(g, 0, 0, W, H, 5.5, 45, '#8F4D64', 0.14, 0, 1415, U);
          drawBurinHatch(g, 0, 0, W, H, 5.5, -45, '#8F4D64', 0.12, 0, 1416, U);

          // Pointed Gothic inner gold filigree arch rules
          g.strokeStyle = '#E5BA64'; g.lineWidth = 2.2;
          tracePts(g, insetClosedPoly(sil.innerPts, 8)); g.stroke();
          g.strokeStyle = 'rgba(229,186,100,0.45)'; g.lineWidth = 1.0;
          tracePts(g, insetClosedPoly(sil.innerPts, 16)); g.stroke();

          // Ornate engraved Gothic stone tracery encircling the real rose-window cutouts!
          g.strokeStyle = '#E8BE68'; g.lineWidth = 3.0;
          g.beginPath(); g.arc(300, 224, 114, 0, Math.PI * 2); g.stroke();
          g.strokeStyle = '#B8843B'; g.lineWidth = 1.4;
          g.beginPath(); g.arc(300, 224, 126, 0, Math.PI * 2); g.stroke();
          // Decorative quatrefoil cusp dots around rose ring
          for (let i = 0; i < 16; i++) {
            const a = (i * Math.PI * 2) / 16;
            g.fillStyle = '#E8BE68';
            g.beginPath(); g.arc(300 + Math.cos(a) * 120, 224 + Math.sin(a) * 120, 3.0, 0, Math.PI * 2); g.fill();
          }
          // Cathedral vertical stone buttress ribs framing side lancets
          g.strokeStyle = 'rgba(232,190,104,0.62)'; g.lineWidth = 1.8;
          for (const bx of [100, 184, 416, 500]) {
            g.beginPath(); g.moveTo(bx, 252); g.lineTo(bx, 418); g.stroke();
          }
          // Gothic trefoil frieze across mid-cornice (y=402..424)
          g.strokeStyle = '#E5BA64'; g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(b.x + 22, 412); g.lineTo(b.x + b.w - 22, 412); g.stroke();
          for (let tx = b.x + 42; tx < b.x + b.w - 30; tx += 36) {
            g.beginPath(); g.arc(tx, 412, 12, Math.PI, 0, false); g.stroke();
          }

          drawPostalText(g, 'CATHÉDRALE DE CHARTRES · 1F80', 300, b.y + b.h - 44, { color: '#F3D48E', font: 'bold 14.5px Georgia, serif' });
          drawPlateImprint(g, 'POSTES · ART GOTHIQUE', 'TAILLE-DOUCE', b.x + 28, b.x + b.w - 28, b.y + b.h - 18, '#C89E82');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #15 · 切手趣味周间·古桥与垂柳木版票（带上方色标边纸 + 水平真穿孔行！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_15', name: '古桥垂柳带顶边纸票', layout: 'stamp_top', shape: 'selvage_top_woodblock',
    pal: { dark: false, ink: '#1E2528', muted: '#576268', acc: '#C23829' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F8F4EA', fullPaperMode: true, xuan: true, seed: 1515,
        // Real horizontal alpha=0 sheet perforation row separating top selvage from lower woodblock stamp!
        perfRows: [{ x1: 30, y1: 326, x2: 570, y2: 326, pitch: 17.5, r: 4.1 }],
        postmark: { type: 'jp_comb', cx: 470, cy: 618, r: 52, rot: -0.18, color: '#1E1D1B', alpha: 0.52, top: '京都 · KYOTO', bot: '切手趣味週間', date: '33.4.20', dir: -1, seed: 1516 },
        drawPlate(g, b) {
          // TOP SELVAGE MARGIN (`y=20..326`): clean uncoated cotton paper with authentic color-control traffic lights!
          drawSelvageColorBars(g, 56, 62, false, U);
          drawPostalText(g, '大蔵省印刷局製造 · № 15-A', 540, 62, { align: 'right', color: '#4A4338', font: 'bold 12px "Songti SC", "Courier New", monospace' });
          // Delicate selvage crop marks
          g.strokeStyle = 'rgba(70,60,48,0.4)'; g.lineWidth = 1.0;
          g.beginPath(); g.moveTo(42, 88); g.lineTo(558, 88); g.stroke();
          // (Title sits cleanly in stamp_top y=110..306 on the authentic white selvage!)

          // LOWER FULL-BLEED JAPANESE WOODBLOCK STAMP (`x=44..556, y=344..714`)!
          const sx = 44, sy = 346, sw = 512, sh = 368;
          g.save();
          g.beginPath(); g.rect(sx, sy, sw, sh); g.clip();
          // Authentic Hiroshige rain-mist bokashi gradient
          drawBokashi(g, sx, sy, sw, sh, [
            [0, '#C8D9DE'], [0.28, '#EFE9D6'], [0.56, '#DCE4DF'], [0.74, '#6A94A6'], [1, '#2D5870'],
          ], 1517, U);
          // Distant misty bank & dark pine ridge
          g.fillStyle = '#4B6B64';
          g.beginPath(); g.moveTo(sx, 566); g.quadraticCurveTo(180, 520, 320, 546); g.quadraticCurveTo(440, 514, sx + sw, 558); g.lineTo(sx + sw, 588); g.lineTo(sx, 588); g.closePath(); g.fill();
          // Iconic vermilion & cedar arched wooden Taiko-bashi bridge!
          g.strokeStyle = '#332319'; g.lineWidth = 10;
          g.beginPath(); g.moveTo(76, 628); g.quadraticCurveTo(298, 496, 524, 628); g.stroke();
          g.strokeStyle = '#B8392B'; g.lineWidth = 6.5;
          g.beginPath(); g.moveTo(86, 608); g.quadraticCurveTo(298, 480, 514, 608); g.stroke();
          // Vertical timber pilings & bridge balusters
          g.strokeStyle = '#2B1F16'; g.lineWidth = 4.2;
          for (let px = 144; px <= 456; px += 78) {
            const by = 564 + Math.abs(px - 300) * 0.28;
            g.beginPath(); g.moveTo(px, by); g.lineTo(px, 694); g.stroke();
          }
          g.strokeStyle = '#B8392B'; g.lineWidth = 2.4;
          for (let px = 116; px <= 484; px += 28) {
            const t = (px - 86) / 428;
            const yDeck = (1 - t) * (1 - t) * 628 + 2 * (1 - t) * t * 496 + t * t * 628;
            g.beginPath(); g.moveTo(px, yDeck); g.lineTo(px, yDeck - 22); g.stroke();
          }
          // Graceful sweeping weeping willow fronds hanging from upper-left!
          g.strokeStyle = '#2C4A3B'; g.lineWidth = 3.2;
          g.beginPath(); g.moveTo(sx, 368); g.quadraticCurveTo(132, 378, 224, 424); g.stroke();
          g.strokeStyle = '#3E6B52'; g.lineWidth = 1.6;
          for (let vx = 72; vx <= 236; vx += 14) {
            const len = 110 + ((vx * 17) % 95);
            g.beginPath(); g.moveTo(vx, 376 + (vx - 72) * 0.25);
            g.quadraticCurveTo(vx - 16, 376 + len * 0.6, vx - 6, 376 + len);
            g.stroke();
          }
          // Horizontal indigo water reflection ripples
          g.strokeStyle = 'rgba(244,238,224,0.45)'; g.lineWidth = 1.5;
          for (let wy = 634; wy < 706; wy += 11) {
            g.beginPath(); g.moveTo(sx + 30 + (wy % 3) * 28, wy); g.lineTo(sx + sw - 50 - (wy % 2) * 40, wy); g.stroke();
          }
          // Japan Post stamp title & denomination inside lower woodblock stamp!
          drawPostalText(g, '日本郵便 · NIPPON', sx + 22, sy + 28, { align: 'left', color: '#1E2528', font: 'bold 16px "Songti SC", Georgia, serif' });
          drawValueTablet(g, sx + sw - 46, sy + 32, 52, 34, '10', { bg: '#FAF4E8', border: '#B8392B', fg: '#B8392B', font: 'bold 21px Georgia, serif' });
          drawRedSeal(g, sx + 22, sy + sh - 52, 28, '広', U);
          g.restore();
          g.strokeStyle = '#2D3A40'; g.lineWidth = 1.8;
          g.strokeRect(sx, sy, sw, sh);
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #16 · 中国邮政·12瓣菱花窗花剪纸镂空邮票 (China 12-Petal Scalloped Paper-Cut Blossom!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_16', name: '中秋窗花剪纸圆票', layout: 'stamp_mid', shape: 'blossom_papercut_cn',
    pal: { dark: true, ink: '#FDF3DE', muted: '#F2CFA6', acc: '#F5C96B' },
    render(ctx, rng, pal, U) {
      const cuts = [
        { type: 'quatrefoil', cx: 300, cy: 196, r: 50 },
        { type: 'diamond', cx: 192, cy: 220, rx: 24, ry: 24 },
        { type: 'diamond', cx: 408, cy: 220, rx: 24, ry: 24 },
        { type: 'quatrefoil', cx: 300, cy: 560, r: 48 },
        { type: 'diamond', cx: 192, cy: 536, rx: 24, ry: 24 },
        { type: 'diamond', cx: 408, cy: 536, rx: 24, ry: 24 },
      ];
      composeStamp(ctx, {
        sil: 'scallop_blossom_cn', paper: '#F9F4E8', seed: 1616,
        cutouts: cuts, cutRimColor: '#F3CB72',
        postmark: { type: 'double_ring_cn', cx: 432, cy: 198, r: 46, rot: -0.2, color: '#1A1210', alpha: 0.52, top: '苏州 · 江苏', bot: 'SUZHOU', date: '2016.9.15', seed: 1617 },
        drawPlate(g, b, sil) {
          const cx = 300, cy = 378;
          g.fillStyle = '#981D1A';
          g.fillRect(0, 0, W, H);
          // 12-petal gilded paper-cut scalloped inner outline
          g.strokeStyle = '#F5CF74'; g.lineWidth = 2.8;
          tracePts(g, insetClosedPoly(sil.innerPts, 7)); g.stroke();
          g.strokeStyle = 'rgba(245,207,116,0.58)'; g.lineWidth = 1.2;
          tracePts(g, insetClosedPoly(sil.innerPts, 16)); g.stroke();
          // Latticework framing top & bottom real cutouts
          g.strokeStyle = 'rgba(246,214,136,0.72)'; g.lineWidth = 1.8;
          g.beginPath();
          g.moveTo(116, 268); g.lineTo(484, 268);
          g.moveTo(116, 488); g.lineTo(484, 488);
          g.stroke();
          drawSkyEngraving(g, 114, 278, 372, 200, '#580C0A', 0.14, 0.14, 5.0, U);
          drawPostalText(g, '中国邮政  CHINA', cx, 130, { color: '#FAE8BA', font: 'bold 15px "Songti SC", Georgia, serif' });
          drawPostalText(g, '80分  ·  剪纸特种', cx, 626, { color: '#FAE8BA', font: 'bold 15px "Songti SC", Georgia, serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #17 · 自然博物铜版甲虫六角蜂巢邮票 (Entomology Beetle Hexagon Stamp)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_17', name: '铜版甲虫六角蜂巢票', layout: 'stamp_mid', shape: 'hex_entomology',
    pal: { dark: false, ink: '#1D281E', muted: '#4E604E', acc: '#8B4A23' },
    render(ctx, rng, pal, U) {
      // 3 real alpha=0 honeycomb hexagonal cutouts cleanly at bottom & upper corners!
      const cuts = [
        { type: 'hex', cx: 300, cy: 590, r: 30 },
        { type: 'hex', cx: 238, cy: 556, r: 22 },
        { type: 'hex', cx: 362, cy: 556, r: 22 },
      ];
      composeStamp(ctx, {
        sil: 'hex_fine', paper: '#F7F3E6', seed: 1717,
        cutouts: cuts, cutRimColor: '#5B6B4D',
        postmark: { type: 'wavy_killer', cx: 452, cy: 540, r: 44, rot: -0.2, color: '#26231C', alpha: 0.45, top: 'GENÈVE', bot: 'NATURA', date: '1978.6.4', dir: -1, seed: 1718 },
        drawPlate(g, b, sil) {
          g.fillStyle = '#F2ECD8';
          g.fillRect(0, 0, W, H);
          drawSkyEngraving(g, 40, 40, 520, 676, '#5A6B4C', 0.08, 0.08, 5.2, U);
          // Hexagonal double engraved border
          g.strokeStyle = '#364A32'; g.lineWidth = 2.4;
          tracePts(g, insetClosedPoly(sil.innerPts, 8)); g.stroke();
          g.strokeStyle = '#8B4A23'; g.lineWidth = 1.1;
          tracePts(g, insetClosedPoly(sil.innerPts, 16)); g.stroke();

          // 19th-century Natural History Copperplate Stag Beetle (Lucanus cervus) in upper hex (y=84..274)!
          g.save();
          g.translate(300, 184);
          // Fine anatomical elytra (wing-covers) with copperplate hatching
          g.fillStyle = '#4B2A1A';
          g.beginPath(); g.ellipse(0, 32, 34, 48, 0, 0, Math.PI * 2); g.fill();
          g.strokeStyle = '#F2ECD8'; g.lineWidth = 1.4;
          g.beginPath(); g.moveTo(0, -14); g.lineTo(0, 80); g.stroke();
          // Thorax & head
          g.fillStyle = '#2E1B11';
          g.beginPath(); g.ellipse(0, -24, 30, 18, 0, 0, Math.PI * 2); g.fill();
          g.beginPath(); g.ellipse(0, -48, 22, 13, 0, 0, Math.PI * 2); g.fill();
          // Iconic antlered stag-beetle mandibles!
          g.strokeStyle = '#6B2F18'; g.lineWidth = 4.2; g.lineCap = 'round';
          for (const s of [-1, 1]) {
            g.beginPath();
            g.moveTo(s * 12, -56);
            g.bezierCurveTo(s * 34, -84, s * 28, -112, s * 8, -120);
            g.moveTo(s * 24, -88); g.lineTo(s * 10, -82);
            g.moveTo(s * 22, -104); g.lineTo(s * 8, -102);
            g.stroke();
          }
          // 6 jointed entomology legs splayed symmetrically
          g.strokeStyle = '#2C1B12'; g.lineWidth = 2.2;
          for (const s of [-1, 1]) {
            g.beginPath();
            g.moveTo(s * 24, -32); g.lineTo(s * 58, -54); g.lineTo(s * 82, -74);
            g.moveTo(s * 28, 4); g.lineTo(s * 68, -4); g.lineTo(s * 94, 14);
            g.moveTo(s * 26, 44); g.lineTo(s * 64, 66); g.lineTo(s * 84, 92);
            g.stroke();
          }
          g.restore();

          // Honeycomb outline echoing the 3 real bottom cutouts
          g.strokeStyle = 'rgba(139,74,35,0.45)'; g.lineWidth = 1.4;
          for (const [hx, hy, hr] of [[176, 590, 22], [424, 590, 22], [300, 522, 22]]) {
            traceCutout(g, { type: 'hex', cx: hx, cy: hy, r: hr }); g.stroke();
          }

          // Scientific Latin caption & denomination cleanly flanking stamp_mid
          g.strokeStyle = 'rgba(54,74,50,0.42)'; g.lineWidth = 1.1;
          g.beginPath(); g.moveTo(116, 276); g.lineTo(484, 276); g.moveTo(116, 480); g.lineTo(484, 480); g.stroke();
          drawPostalText(g, 'LUCANUS CERVUS · PL. XII', 300, 496, { color: '#364A32', font: 'italic bold 13px Georgia, serif' });
          drawPostalText(g, 'NATURA · 60', 300, 660, { color: '#8B4A23', font: 'bold 17px Georgia, serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #18 · 瑞士阿尔卑斯高山铁路/高架石桥雕版票 (HELVETIA Alpine Viaduct Laser-Cut)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_18', name: '瑞士高山石桥雕版票', layout: 'stamp_bottom', shape: 'rect_helvetia_viaduct',
    pal: { dark: false, ink: '#1A2D24', muted: '#496356', acc: '#B8392B' },
    render(ctx, rng, pal, U) {
      // 3 real alpha=0 arched stone-bridge viaduct spans punched right through the bridge!
      const cuts = [
        { type: 'arch', cx: 170, cy: 318, w: 66, h: 124, pointed: false },
        { type: 'arch', cx: 300, cy: 318, w: 72, h: 124, pointed: false },
        { type: 'arch', cx: 430, cy: 318, w: 66, h: 124, pointed: false },
      ];
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F7F4EA', seed: 1818,
        cutouts: cuts, cutRimColor: '#485B4E',
        postmark: { type: 'wavy_killer', cx: 468, cy: 126, r: 50, rot: -0.15, color: '#1B221E', alpha: 0.52, top: 'ZÜRICH 1', bot: 'HELVETIA', date: '22.VIII.64', dir: -1, seed: 1819 },
        drawPlate(g, b) {
          g.fillStyle = '#F3EFE2';
          g.fillRect(b.x, b.y, b.w, b.h);
          drawGuillocheBorder(g, b.x + 8, b.y + 8, b.w - 16, b.h - 16, '#234C3B', '#8C5C38', 'simple', U);

          // Engraved Alpine snow peaks & spruce-green valley (y=58..410)
          g.save();
          g.beginPath(); g.rect(b.x + 18, b.y + 52, b.w - 36, 344); g.clip();
          drawSkyEngraving(g, b.x + 18, b.y + 52, b.w - 36, 170, '#234C3B', 0.24, 0.05, 3.8, U);
          // Jagged Alpine peaks (Matterhorn / Landwasser) with copperplate shadow faces
          const drawPeak = (x0, xTip, x1, yBase, yTip) => {
            g.fillStyle = '#EAE5D4';
            g.beginPath(); g.moveTo(x0, yBase); g.lineTo(xTip, yTip); g.lineTo(x1, yBase); g.closePath(); g.fill();
            g.fillStyle = '#2A5945';
            g.beginPath(); g.moveTo(xTip, yTip); g.lineTo(xTip + (x1 - xTip) * 0.24, yBase); g.lineTo(x1, yBase); g.closePath(); g.fill();
            g.strokeStyle = '#1B3B2D'; g.lineWidth = 1.6;
            g.beginPath(); g.moveTo(x0, yBase); g.lineTo(xTip, yTip); g.lineTo(x1, yBase); g.stroke();
          };
          drawPeak(46, 152, 276, 250, 110);
          drawPeak(220, 358, 520, 250, 96);
          drawPeak(388, 486, 566, 250, 134);

          // Engraved ochre-stone Landwasser Viaduct spanning across the gorge (pierced by 3 real cutouts!)
          g.fillStyle = '#8C5C38';
          g.fillRect(b.x + 18, 228, b.w - 36, 168);
          // Dressed stone block hatching on bridge piers
          g.strokeStyle = 'rgba(244,238,224,0.34)'; g.lineWidth = 1.0;
          for (let yy = 236; yy < 394; yy += 14) {
            g.beginPath(); g.moveTo(b.x + 18, yy); g.lineTo(b.x + b.w - 18, yy); g.stroke();
          }
          // Bridge railway parapet & tiny red Swiss mountain express train crossing top!
          g.fillStyle = '#234C3B';
          g.fillRect(b.x + 18, 224, b.w - 36, 10);
          g.fillStyle = '#B8392B';
          g.fillRect(156, 206, 86, 18);
          g.fillRect(252, 206, 82, 18);
          g.fillRect(344, 206, 82, 18);
          g.fillStyle = '#FAF4E8';
          for (let wx = 166; wx < 420; wx += 18) g.fillRect(wx, 210, 10, 7);
          g.restore();

          // Swiss Cross & HELVETIA top/bottom typography
          drawPostalText(g, 'H E L V E T I A', 220, b.y + 32, { color: '#1A3A2C', font: 'bold 18px Georgia, serif' });
          // Iconic Swiss white cross on red shield
          g.fillStyle = '#B8392B'; g.fillRect(b.x + 28, b.y + 18, 26, 28);
          g.fillStyle = '#FAF4E8'; g.fillRect(b.x + 38, b.y + 23, 6, 18); g.fillRect(b.x + 32, b.y + 29, 18, 6);
          drawValueTablet(g, b.x + b.w - 58, b.y + b.h - 46, 66, 38, '70', { bg: '#234C3B', border: '#8C5C38', fg: '#FAF4E6', font: 'bold 22px Georgia, serif' });
          drawPostalText(g, 'LANDWASSER · GRAUBÜNDEN', 238, b.y + b.h - 46, { color: '#234C3B', font: 'bold 13.5px Georgia, serif' });
          drawPlateImprint(g, 'PTT BERN · STAHLSTICH', 'K. BICKEL', b.x + 24, b.x + b.w - 24, b.y + b.h - 18, '#587062');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #19 · 经典维多利亚挂号/快递长票（右上 L 形缺角撕裂残票！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_19', name: '维多利亚挂号缺角票', layout: 'stamp_bottom', shape: 'l_torn_registered',
    pal: { dark: true, ink: '#FAF3E4', muted: '#B8D4D8', acc: '#E07A5F' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'l_torn_tr', paper: '#F6F1E4', seed: 1919,
        postmark: { type: 'wavy_killer', cx: 158, cy: 132, r: 50, rot: -0.1, color: '#12181A', alpha: 0.56, top: 'LONDON W.1', bot: 'REGISTERED', date: '3 NO 1908', dir: 1, seed: 1920 },
        drawPlate(g, b, sil) {
          // Deep Victorian slate-teal engraved plate following the L-shaped torn silhouette!
          g.fillStyle = '#183C46';
          g.fillRect(0, 0, W, H);
          drawBurinHatch(g, 0, 0, W, H, 5.2, 30, '#6CA0AD', 0.14, 0, 1921, U);

          // Crisp crimson & gold Victorian registered diagonal cross-straps (the signature of Registered mail!)
          g.strokeStyle = '#C94C3D'; g.lineWidth = 4.5;
          tracePts(g, insetClosedPoly(sil.innerPts, 10)); g.stroke();
          g.strokeStyle = '#E6C278'; g.lineWidth = 1.4;
          tracePts(g, insetClosedPoly(sil.innerPts, 18)); g.stroke();

          // Upper-left engraved Post Horn & Royal Crown Emblem (fitting neatly inside the intact left tower x=68..342!)
          g.save();
          drawPostalText(g, 'REGISTERED', 206, 94, { color: '#F2CE82', font: 'bold 17px Georgia, serif' });
          drawPostalText(g, 'E X P R E S S', 206, 118, { color: '#D4E4E8', font: 'bold 12px Georgia, serif' });
          // Engraved Victorian Post Horn coiled loop
          g.strokeStyle = '#F0CD80'; g.lineWidth = 4.2;
          g.beginPath(); g.arc(206, 206, 36, 0, Math.PI * 2); g.stroke();
          g.beginPath();
          g.moveTo(126, 186); g.lineTo(286, 186);
          g.moveTo(286, 186); g.lineTo(316, 168); g.lineTo(316, 204); g.closePath();
          g.fillStyle = '#F0CD80'; g.fill(); g.stroke();
          // Tassels hanging from horn
          g.strokeStyle = '#C94C3D'; g.lineWidth = 2.2;
          g.beginPath(); g.moveTo(186, 242); g.lineTo(186, 272); g.moveTo(226, 242); g.lineTo(226, 272); g.stroke();
          // Horizontal engraved registered mail band across mid-plate (y=288..410)
          g.fillStyle = '#112C34';
          g.fillRect(68, 294, 464, 102);
          g.strokeStyle = '#E6C278'; g.lineWidth = 1.6;
          g.strokeRect(68, 294, 464, 102);
          // Classic red 'R' registered box + tracking serial
          drawValueTablet(g, 118, 345, 58, 58, 'R', { bg: '#C94C3D', border: '#FAF3E4', fg: '#FAF3E4', font: 'bold 34px Georgia, serif' });
          drawPostalText(g, 'G.P.O. LONDON · NO. 7428', 336, 336, { color: '#F5EEDB', font: 'bold 16px "Courier New", monospace' });
          drawPostalText(g, 'INSURED POSTAL PACKET', 336, 362, { color: '#B4D0D6', font: 'bold 12px Georgia, serif' });
          g.restore();

          drawValueTablet(g, b.x + 62, b.y + b.h - 46, 62, 38, '6d', { bg: '#C94C3D', border: '#E6C278', fg: '#FAF3E4', font: 'bold 21px Georgia, serif' });
          drawPostalText(g, 'SIX PENCE · POSTAGE', 334, b.y + b.h - 46, { color: '#E8DFC8', font: 'bold 14.5px Georgia, serif' });
          drawPlateImprint(g, 'DE LA RUE & CO.', 'REGISTERED FEE', b.x + 28, b.x + b.w - 28, b.y + b.h - 18, '#8FB0B8');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #20 · 老式邮政行李/挂号航空吊牌票（真实铜眼穿绳孔 + 航图经纬线！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_20', name: '航空挂号铜眼吊牌票', layout: 'stamp_bottom', shape: 'tag_airmail_eyelet',
    pal: { dark: false, ink: '#1B2A3E', muted: '#52657D', acc: '#C2312B' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'tag_eyelet_fine', paper: '#F7F2E4', seed: 2020,
        cutouts: [{ type: 'circle', cx: 300, cy: 102, r: 23 }],
        cutRimColor: '#A87836',
        postmark: { type: 'par_avion_box', cx: 432, cy: 256, rot: 0.16, color: '#C2312B', alpha: 0.58, top: 'PAR AVION', date: 'EXPRESS · AIR', seed: 2021 },
        drawPlate(g, b, sil) {
          g.fillStyle = '#F5EFE0';
          g.fillRect(0, 0, W, H);
          // Classic red/blue diagonal airmail stripe frame inside the tag walls!
          drawGuillocheBorder(g, b.x + 6, 174, b.w - 12, b.y + b.h - 180, '#C2312B', '#1F4B85', 'airmail', U);
          // Brass metallic grommet reinforcement ring around the real alpha=0 eyelet!
          const gGrad = g.createRadialGradient(294, 96, 18, 300, 102, 42);
          gGrad.addColorStop(0, '#E8C574'); gGrad.addColorStop(0.55, '#B48238'); gGrad.addColorStop(1, '#78501E');
          g.fillStyle = gGrad;
          g.beginPath(); g.arc(300, 102, 39, 0, Math.PI * 2); g.fill();
          g.strokeStyle = '#543612'; g.lineWidth = 1.6; g.stroke();
          // Tag angled top outline rule
          g.strokeStyle = '#1F4B85'; g.lineWidth = 2.0;
          g.beginPath(); g.moveTo(b.x + 6, 174); g.lineTo(182, b.y + 8); g.lineTo(418, b.y + 8); g.lineTo(b.x + b.w - 6, 174); g.stroke();

          // Engraved vintage transcontinental airmail map graticule & compass rose (y=188..420)
          g.save();
          g.beginPath(); g.rect(b.x + 22, 188, b.w - 44, 232); g.clip();
          // Fine map latitude/longitude curves
          g.strokeStyle = 'rgba(31,75,133,0.22)'; g.lineWidth = 1.0;
          for (let lx = 80; lx <= 520; lx += 44) {
            g.beginPath(); g.moveTo(lx, 188); g.quadraticCurveTo(300 + (lx - 300) * 0.85, 304, lx, 420); g.stroke();
          }
          for (let ly = 216; ly <= 396; ly += 36) {
            g.beginPath(); g.moveTo(60, ly); g.quadraticCurveTo(300, ly - 16, 540, ly); g.stroke();
          }
          // Great-circle red dashed flight routes radiating from compass rose at (204, 304)
          g.strokeStyle = '#C2312B'; g.lineWidth = 2.0; g.setLineDash([7, 5]);
          g.beginPath();
          g.moveTo(94, 372); g.quadraticCurveTo(210, 272, 336, 250); g.quadraticCurveTo(436, 236, 514, 294);
          g.stroke();
          g.setLineDash([]);
          // Engraved 8-point nautical/airmail compass rose at (204, 304)
          g.translate(204, 304);
          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const len = i % 2 === 0 ? 58 : 34;
            g.fillStyle = i % 2 === 0 ? '#1F4B85' : '#C2312B';
            g.beginPath();
            g.moveTo(0, 0);
            g.lineTo(Math.cos(a - 0.18) * 10, Math.sin(a - 0.18) * 10);
            g.lineTo(Math.cos(a) * len, Math.sin(a) * len);
            g.closePath(); g.fill();
            g.strokeStyle = '#1F4B85'; g.lineWidth = 1.0;
            g.beginPath();
            g.moveTo(0, 0);
            g.lineTo(Math.cos(a + 0.18) * 10, Math.sin(a + 0.18) * 10);
            g.lineTo(Math.cos(a) * len, Math.sin(a) * len);
            g.closePath(); g.stroke();
          }
          g.beginPath(); g.arc(0, 0, 44, 0, Math.PI * 2); g.strokeStyle = '#1F4B85'; g.lineWidth = 1.4; g.stroke();
          g.restore();

          drawPostalText(g, 'AIR MAIL · SERVICE AÉRIEN', 300, 412, { color: '#1F4B85', font: 'bold 13.5px Georgia, serif' });
          drawPostalText(g, '№ 408-B  ·  2F00', 300, b.y + b.h - 44, { color: '#C2312B', font: 'bold 16px "Courier New", monospace' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #21 · 中国邮政·折扇形古典山水邮票 (China Folding-Fan Green-Blue Landscape)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_21', name: '折扇青绿山水邮票', layout: 'stamp_top', shape: 'fan_qinglv_cn',
    pal: { dark: false, ink: '#1B2D28', muted: '#4F6960', acc: '#B83428' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'fan_fine', paper: '#F7F3E7', xuan: true, seed: 2121,
        postmark: { type: 'double_ring_cn', cx: 392, cy: 590, r: 48, rot: 0.14, color: '#22211D', alpha: 0.46, top: '浙江 · 杭州', bot: 'HANGZHOU', date: '1988.10.20', seed: 2122 },
        drawPlate(g, b, sil) {
          // Pale antique celadon-silk folding fan paper (clean misty open sky in stamp_top!)
          drawBokashi(g, 0, 0, W, H, [
            [0, '#EAE4CE'], [0.36, '#F4EFE0'], [0.54, '#E2EADF'], [0.76, '#A8C7B8'], [1, '#689385'],
          ], 2123, U);

          // Delicate radiating bamboo folding-fan ribs from pivot (300, 1180)
          g.strokeStyle = 'rgba(130,114,82,0.22)'; g.lineWidth = 1.2;
          for (let i = -7; i <= 7; i++) {
            const a = -Math.PI / 2 + (i * 1.9 * Math.PI) / 180;
            g.beginPath();
            g.moveTo(300 + Math.cos(a) * 476, 1180 + Math.sin(a) * 476);
            g.lineTo(300 + Math.cos(a) * 1136, 1180 + Math.sin(a) * 1136);
            g.stroke();
          }

          // Classical Song-dynasty Blue-Green (青绿山水) layered karst peaks across lower fan (y=340..710)!
          const drawMountain = (pts, fill1, fill2, ridgeCol) => {
            g.save();
            const grad = g.createLinearGradient(0, 340, 0, 680);
            grad.addColorStop(0, fill1); grad.addColorStop(1, fill2);
            g.fillStyle = grad;
            g.beginPath();
            pts.forEach((p, idx) => idx === 0 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1]));
            g.closePath(); g.fill();
            g.strokeStyle = ridgeCol; g.lineWidth = 1.5; g.stroke();
            g.restore();
          };
          drawMountain([[80, 620], [168, 434], [244, 492], [326, 366], [406, 468], [486, 404], [540, 620]], '#55877E', '#C9DDD4', '#2F5750');
          drawMountain([[110, 660], [192, 502], [286, 566], [386, 444], [472, 534], [520, 660]], '#2D625A', '#8AB3A6', '#1D423C');
          // Misty white river band & solitary scholarly skiff (孤舟) at (280, 616)
          g.fillStyle = 'rgba(244,239,224,0.72)';
          g.beginPath(); g.ellipse(300, 620, 180, 38, 0, 0, Math.PI * 2); g.fill();
          // Tiny wooden awning boat + ripple lines
          g.fillStyle = '#2A241E';
          g.beginPath(); g.moveTo(246, 618); g.quadraticCurveTo(286, 630, 330, 616); g.lineTo(318, 624); g.lineTo(256, 624); g.closePath(); g.fill();
          g.fillStyle = '#B87838';
          g.beginPath(); g.arc(286, 616, 12, Math.PI, 0, false); g.fill();
          g.strokeStyle = 'rgba(45,98,90,0.48)'; g.lineWidth = 1.2;
          g.beginPath(); g.moveTo(212, 636); g.lineTo(366, 636); g.moveTo(244, 646); g.lineTo(334, 646); g.stroke();

          // Fan inner hairline rim
          g.strokeStyle = '#4B6B60'; g.lineWidth = 1.8;
          tracePts(g, insetClosedPoly(sil.innerPts, 7)); g.stroke();
          // China Post top-left / top-right fan legend cleanly above safe zone
          drawPostalText(g, '中国邮政  CHINA', 176, 86, { color: '#1F3A32', font: 'bold 15px "Songti SC", Georgia, serif' });
          drawPostalText(g, '80分', 442, 86, { color: '#B83428', font: 'bold 20px Georgia, "Songti SC", serif' });
          drawRedSeal(g, 198, 650, 26, '扇', U);
          drawPostalText(g, '青绿山水 · 折扇', 310, 678, { color: '#FAF4E6', font: 'bold 13px "Songti SC", serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #22 · 日本郵便·飞雁与芦苇竖版花鸟切手 (Tall Narrow Japan Geese & Dusk Reeds!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_22', name: '日本飞雁芦苇竖票', layout: 'stamp_top', shape: 'tall_jp_geese',
    pal: { dark: false, ink: '#261E18', muted: '#69594A', acc: '#B83A2A' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_tall_narrow', paper: '#F7F2E4', xuan: true, seed: 2222,
        postmark: { type: 'jp_comb', cx: 438, cy: 618, r: 48, rot: -0.16, color: '#241D18', alpha: 0.48, top: '京都 · 東山', bot: 'KYOTO', date: '56.10.22', dir: -1, seed: 2223 },
        drawPlate(g, b) {
          // Warm golden-amber autumn dusk bokashi above (`stamp_top`), rich deep indigo-brown marsh water below (`y=360..718`)!
          drawBokashi(g, b.x, b.y, b.w, b.h, [
            [0, '#E8D8BC'], [0.36, '#F4ECE0'], [0.54, '#D9C098'], [0.72, '#5E4B3A'], [1, '#2B221A'],
          ], 2224, U);
          g.strokeStyle = '#5E4B38'; g.lineWidth = 1.8;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);

          // Silhouetted dark-umber reeds & marshland rising across lower 52% (`y=340..710`)!
          g.save();
          // Golden water reflections on dark autumn marsh
          for (let ry = 556; ry <= 676; ry += 14) {
            g.strokeStyle = 'rgba(244,228,196,0.34)'; g.lineWidth = 1.4;
            g.beginPath(); g.moveTo(b.x + 28 + (ry % 3) * 18, ry); g.lineTo(b.x + b.w - 28 - (ry % 4) * 14, ry); g.stroke();
          }
          const reeds = [[134, 412, -16], [176, 356, 20], [224, 396, -10], [276, 336, 28], [334, 424, 14], [386, 384, -14], [434, 444, 18]];
          for (const [rx, ryTop, bend] of reeds) {
            g.strokeStyle = '#1E1812'; g.lineWidth = 3.0;
            g.beginPath(); g.moveTo(rx, 698); g.quadraticCurveTo(rx + bend * 0.5, (698 + ryTop) / 2, rx + bend, ryTop); g.stroke();
            g.strokeStyle = '#382B1E'; g.lineWidth = 1.8;
            g.beginPath(); g.moveTo(rx + bend * 0.25, 580); g.quadraticCurveTo(rx - 36, 520, rx - 50, 480); g.stroke();
            g.beginPath(); g.moveTo(rx + bend * 0.35, 540); g.quadraticCurveTo(rx + 36, 484, rx + 52, 456); g.stroke();
            g.fillStyle = '#C87838';
            g.beginPath(); g.ellipse(rx + bend, ryTop, 7.5, 24, bend * 0.015, 0, Math.PI * 2); g.fill();
          }
          // Five flying wild geese descending across lower-mid golden horizon (`y=330..460`)
          const drawGoose = (gx, gy, sc) => {
            g.save(); g.translate(gx, gy); g.scale(sc, sc);
            g.fillStyle = '#241B14';
            g.beginPath(); g.moveTo(-26, 2); g.quadraticCurveTo(-4, -10, 28, -4); g.quadraticCurveTo(4, 6, -26, 2); g.fill();
            g.beginPath(); g.moveTo(-6, -2); g.bezierCurveTo(-24, -36, 8, -44, 16, -26); g.bezierCurveTo(6, -18, 8, -8, 4, -2); g.fill();
            g.beginPath(); g.moveTo(-2, 4); g.bezierCurveTo(-18, 22, 10, 32, 22, 16); g.bezierCurveTo(10, 12, 8, 6, 4, 4); g.fill();
            g.restore();
          };
          drawGoose(172, 366, 0.88); drawGoose(256, 336, 0.74); drawGoose(326, 398, 0.84); drawGoose(412, 356, 0.68);
          g.restore();

          drawPostalText(g, '日本郵便 · NIPPON', b.x + 24, b.y + 34, { align: 'left', color: '#261E18', font: 'bold 16px "Songti SC", Georgia, serif' });
          drawPostalText(g, '50', b.x + b.w - 26, b.y + 36, { align: 'right', color: '#B83A2A', font: 'bold 28px Georgia, serif' });
          drawRedSeal(g, b.x + 24, b.y + b.h - 68, 28, '秋', U);
          drawPlateImprint(g, '花鳥風月シリーズ', 'TOKYO', b.x + 62, b.x + b.w - 24, b.y + b.h - 22, '#E8DAC2');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #23 · 美国国家公园铜版风景雕刻票 (1934 U.S. National Parks Intaglio)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_23', name: '美国国家公园铜版票', layout: 'stamp_bottom', shape: 'rect_us_parks',
    pal: { dark: true, ink: '#F5F2E6', muted: '#B8D4BE', acc: '#DFC074' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F6F3E8', seed: 2323,
        postmark: { type: 'wavy_killer', cx: 468, cy: 146, r: 52, rot: -0.14, color: '#111914', alpha: 0.56, top: 'YOSEMITE', bot: 'CALIF.', date: 'JUL 16 1934', dir: -1, seed: 2324 },
        drawPlate(g, b) {
          // Deep pine-forest green 1934 U.S. National Parks intaglio plate
          drawEngravedBackdrop(g, b, '#193C2B', '#72A88B', 0.16, U);
          // Classical fluted stone columns flanking left & right edges (the signature 1934 Parks border!)
          g.strokeStyle = '#E0E8DF'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);
          for (const cx of [b.x + 22, b.x + b.w - 38]) {
            g.fillStyle = '#25543D'; g.fillRect(cx, b.y + 60, 16, b.h - 120);
            g.strokeStyle = '#D2E2D6'; g.lineWidth = 1.0;
            for (let fl = 4; fl <= 12; fl += 4) {
              g.beginPath(); g.moveTo(cx + fl, b.y + 64); g.lineTo(cx + fl, b.y + b.h - 64); g.stroke();
            }
            g.strokeRect(cx - 4, b.y + 52, 24, 10);
            g.strokeRect(cx - 4, b.y + b.h - 62, 24, 10);
          }
          drawPostalText(g, 'U.S. POSTAGE  ·  YOSEMITE', 300, b.y + 34, { color: '#EEF2E8', font: 'bold 16px Georgia, serif' });

          // Finely engraved Yosemite El Capitan granite cliff, plunging waterfall & tall Sierra pines (y=64..414)
          g.save();
          g.fillStyle = '#112B1E';
          g.fillRect(b.x + 48, b.y + 58, b.w - 96, 344);
          drawSkyEngraving(g, b.x + 48, b.y + 58, b.w - 96, 175, '#E4EFE6', 0.28, 0.08, 3.6, U);
          g.strokeStyle = '#DCE8DF'; g.lineWidth = 1.8;
          g.strokeRect(b.x + 48, b.y + 58, b.w - 96, 344);

          // Left & right towering granite canyon walls with vertical copperplate cliff fissures
          g.fillStyle = '#D8E3D8';
          g.beginPath(); g.moveTo(b.x + 48, 128); g.lineTo(256, 154); g.lineTo(266, 368); g.lineTo(b.x + 48, 368); g.closePath(); g.fill();
          g.beginPath(); g.moveTo(b.x + b.w - 48, 118); g.lineTo(348, 146); g.lineTo(336, 368); g.lineTo(b.x + b.w - 48, 368); g.closePath(); g.fill();
          drawBurinHatch(g, b.x + 48, 128, 220, 240, 4.2, 86, '#193C2B', 0.56, 1.0, 2325, U);
          drawBurinHatch(g, 336, 118, 210, 250, 4.2, -84, '#193C2B', 0.62, 1.0, 2326, U);

          // Luminous vertical Bridalveil / Yosemite waterfall ribbon plunging down center cleft!
          g.fillStyle = '#F2F5EC';
          g.fillRect(288, 152, 24, 210);
          drawBurinHatch(g, 286, 152, 28, 210, 3.6, 90, '#2C6148', 0.35, 0, 2327, U);
          // Mist cloud at base of waterfall
          g.fillStyle = 'rgba(242,245,236,0.62)';
          g.beginPath(); g.ellipse(300, 364, 54, 18, 0, 0, Math.PI * 2); g.fill();

          // Dark foreground Sierra conifers framing bottom canyon floor
          const drawPine = (px, py, h) => {
            g.fillStyle = '#0D2217';
            g.beginPath(); g.moveTo(px, py - h); g.lineTo(px + h * 0.28, py); g.lineTo(px - h * 0.28, py); g.closePath(); g.fill();
          };
          for (const [px, ph] of [[116, 112], [154, 92], [192, 74], [412, 82], [448, 106], [486, 124]]) {
            drawPine(px, 402, ph);
          }
          g.restore();

          // Classic corner denomination ovals (`5¢`)
          drawValueTablet(g, b.x + 68, b.y + b.h - 44, 58, 36, '5¢', { shape: 'oval', bg: '#25543D', border: '#E4ECE5', fg: '#F8F5EA', font: 'bold 20px Georgia, serif' });
          drawValueTablet(g, b.x + b.w - 68, b.y + b.h - 44, 58, 36, '5¢', { shape: 'oval', bg: '#25543D', border: '#E4ECE5', fg: '#F8F5EA', font: 'bold 20px Georgia, serif' });
          drawPostalText(g, 'NATIONAL PARKS YEAR', 300, b.y + b.h - 44, { color: '#E4ECE5', font: 'bold 14px Georgia, serif' });
          drawPlateImprint(g, 'BUREAU OF ENGRAVING', 'SERIES 1934', b.x + 48, b.x + b.w - 48, b.y + b.h - 16, '#96B8A2');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #24 · 燕尾旗帜航海针孔票 (Swallowtail Pennant Tall Ship + PERFIN Anchor!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_24', name: '燕尾旗帜航海针孔票', layout: 'stamp_top', shape: 'pennant_tallship',
    pal: { dark: true, ink: '#FAF4E4', muted: '#B8CCE0', acc: '#E6B85C' },
    render(ctx, rng, pal, U) {
      // Twin real alpha=0 anchor-shaped PERFIN pinholes cleanly in lower pennant tails!
      const perfin = [
        ...makePerfinGrid(114, 578, ['..#..', '#####', '..#..', '#.#.#', '.###.'], 12, 3.2),
        ...makePerfinGrid(486, 578, ['..#..', '#####', '..#..', '#.#.#', '.###.'], 12, 3.2),
      ];
      composeStamp(ctx, {
        sil: 'pennant_fine', paper: '#F7F3E7', seed: 2424,
        perfin,
        postmark: { type: 'wavy_killer', cx: 468, cy: 428, r: 48, rot: -0.18, color: '#0A1320', alpha: 0.56, top: 'LISBOA', bot: 'CORREIOS', date: '1962.5.8', dir: -1, seed: 2425 },
        drawPlate(g, b, sil) {
          g.fillStyle = '#142945';
          g.fillRect(0, 0, W, H);
          drawSkyEngraving(g, 36, 36, 528, 300, '#7AA2CC', 0.14, 0.06, 4.8, U);
          // Swallowtail inner gold maritime rope-border
          g.strokeStyle = '#E5B960'; g.lineWidth = 2.4;
          tracePts(g, insetClosedPoly(sil.innerPts, 9)); g.stroke();
          g.strokeStyle = 'rgba(229,185,96,0.48)'; g.lineWidth = 1.0;
          tracePts(g, insetClosedPoly(sil.innerPts, 17)); g.stroke();

          drawPostalText(g, 'MARINA MERCANTE · 120', 300, 76, { color: '#F2CE7E', font: 'bold 16px Georgia, serif' });

          // Finely engraved three-masted caravel / tall ship in lower pennant (y=328..580)!
          g.save();
          // Sea horizon & intaglio wave lines
          for (let wy = 516; wy <= 582; wy += 9) {
            g.strokeStyle = wy % 18 === 0 ? 'rgba(235,240,248,0.62)' : 'rgba(128,168,208,0.42)';
            g.lineWidth = 1.5;
            g.beginPath();
            for (let wx = 78; wx <= 522; wx += 14) {
              const dy = Math.sin(wx * 0.07 + wy * 0.2) * 3.8;
              if (wx === 78) g.moveTo(wx, wy + dy); else g.lineTo(wx, wy + dy);
            }
            g.stroke();
          }
          // Hull of tall ship
          g.fillStyle = '#E6B85C';
          g.beginPath(); g.moveTo(192, 488); g.lineTo(416, 484); g.lineTo(392, 522); g.lineTo(222, 522); g.closePath(); g.fill();
          g.strokeStyle = '#142945'; g.lineWidth = 1.8; g.stroke();
          // Three tall masts & billowing engraved square sails
          g.strokeStyle = '#F2E8D0'; g.lineWidth = 2.4;
          for (const [mx, mh] of [[242, 136], [302, 166], [362, 128]]) {
            g.beginPath(); g.moveTo(mx, 488); g.lineTo(mx, 488 - mh); g.stroke();
          }
          const drawSail = (cx, y0, w, h) => {
            g.fillStyle = '#F2ECDC';
            g.beginPath();
            g.moveTo(cx - w / 2, y0);
            g.quadraticCurveTo(cx, y0 - 8, cx + w / 2, y0);
            g.quadraticCurveTo(cx + w * 0.62, y0 + h * 0.5, cx + w / 2, y0 + h);
            g.quadraticCurveTo(cx, y0 + h - 8, cx - w / 2, y0 + h);
            g.quadraticCurveTo(cx - w * 0.36, y0 + h * 0.5, cx - w / 2, y0);
            g.closePath(); g.fill();
            g.strokeStyle = '#1B3A63'; g.lineWidth = 1.2; g.stroke();
          };
          drawSail(242, 376, 48, 38); drawSail(242, 422, 56, 46);
          drawSail(302, 344, 54, 42); drawSail(302, 394, 66, 56);
          drawSail(362, 386, 46, 36); drawSail(362, 430, 52, 42);
          // Pennant flags fluttering at mastheads
          g.fillStyle = '#C83B2B';
          g.beginPath(); g.moveTo(302, 322); g.lineTo(336, 328); g.lineTo(302, 334); g.closePath(); g.fill();
          g.restore();
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #25 · 手撕毛边旧信封残票（不规则手撕右边 + 邮戳溢出！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_25', name: '手撕毛边旧信封残票', layout: 'stamp_bottom', shape: 'torn_right_remnant',
    pal: { dark: false, ink: '#2B2016', muted: '#6B5744', acc: '#9C3B2B' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'torn_right', paper: '#F1E6CE', xuan: true, seed: 2525,
        postmark: [
          { type: 'wavy_killer', cx: 472, cy: 174, r: 58, rot: -0.22, color: '#2B1F16', alpha: 0.58, top: 'MARSEILLE', bot: 'POSTE RESTANTE', date: '14.IX.1912', dir: -1, seed: 2526 },
          { type: 'oval_grid', cx: 486, cy: 360, r: 44, rot: 0.3, color: '#4A3422', alpha: 0.36, seed: 2527 },
        ],
        drawPlate(g, b) {
          // Aged sepia-parchment antique letter-mail engraving
          drawEngravedBackdrop(g, b, '#EDE0C4', '#8A6F4B', 0.16, U);
          // Classic engraved frame open on the torn right side for authentic remnant realism!
          g.strokeStyle = '#5B432C'; g.lineWidth = 2.2;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);
          g.strokeStyle = '#9C3B2B'; g.lineWidth = 1.0;
          g.strokeRect(b.x + 15, b.y + 15, b.w - 30, b.h - 30);

          drawPostalText(g, 'CORRESPONDANCE · POSTES', 274, b.y + 40, { color: '#46321F', font: 'bold 15px Georgia, serif' });

          // Finely engraved vintage quill pen, wax-sealed courier letter & telegraph lines (y=72..412)
          g.save();
          g.fillStyle = '#E3D2B0';
          g.fillRect(b.x + 26, b.y + 68, b.w - 52, 330);
          drawBurinHatch(g, b.x + 26, b.y + 68, b.w - 52, 330, 4.4, -24, '#7A5B36', 0.22, 0.8, 2528, U);
          g.strokeStyle = '#5B432C'; g.lineWidth = 1.5;
          g.strokeRect(b.x + 26, b.y + 68, b.w - 52, 330);

          // Engraved vintage sealed envelope resting diagonally
          g.save();
          g.translate(268, 248); g.rotate(-0.08);
          g.fillStyle = '#F7EFE0'; g.strokeStyle = '#4B3622'; g.lineWidth = 2.2;
          g.fillRect(-132, -82, 264, 164); g.strokeRect(-132, -82, 264, 164);
          g.beginPath(); g.moveTo(-132, -82); g.lineTo(0, 14); g.lineTo(132, -82); g.stroke();
          g.beginPath(); g.moveTo(-132, 82); g.lineTo(-32, -8); g.moveTo(132, 82); g.lineTo(32, -8); g.stroke();
          // Crimson wax seal in center of envelope
          g.fillStyle = '#9C3B2B';
          g.beginPath(); g.arc(0, 14, 22, 0, Math.PI * 2); g.fill();
          g.strokeStyle = '#F5E8D0'; g.lineWidth = 1.4;
          g.beginPath(); g.arc(0, 14, 15, 0, Math.PI * 2); g.stroke();
          g.restore();

          // Finely hatched feather quill crossing upper-left
          g.strokeStyle = '#3B2818'; g.lineWidth = 2.4;
          g.beginPath(); g.moveTo(114, 344); g.quadraticCurveTo(186, 220, 326, 120); g.stroke();
          g.strokeStyle = 'rgba(75,52,32,0.68)'; g.lineWidth = 1.1;
          for (let k = 0; k < 22; k++) {
            const t = 0.22 + k * 0.035;
            const qx = (1 - t) * (1 - t) * 114 + 2 * (1 - t) * t * 186 + t * t * 326;
            const qy = (1 - t) * (1 - t) * 344 + 2 * (1 - t) * t * 220 + t * t * 120;
            g.beginPath(); g.moveTo(qx, qy); g.lineTo(qx - 24, qy - 12); g.moveTo(qx, qy); g.lineTo(qx + 18, qy + 16); g.stroke();
          }
          g.restore();

          drawValueTablet(g, b.x + 56, b.y + b.h - 46, 58, 36, '15c', { bg: '#9C3B2B', border: '#46321F', fg: '#FAF2E2', font: 'bold 19px Georgia, serif' });
          drawPostalText(g, 'ARCHIVES POSTALES', 298, b.y + b.h - 46, { color: '#46321F', font: 'bold 14.5px Georgia, serif' });
          drawPlateImprint(g, 'TIMBRE OBLITÉRÉ', '1912', b.x + 24, b.x + b.w - 24, b.y + b.h - 18, '#7A6248');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #26 · 桂林/黄山雕刻套票·带左侧色标边纸 (Guilin Karst + Left CMYK Selvage!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_26', name: '桂林山水带左色标边纸', layout: 'vertical_left', shape: 'selvage_left_guilin',
    pal: { dark: false, ink: '#182A26', muted: '#4E6660', acc: '#B83428' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F8F5EC', fullPaperMode: true, xuan: true, seed: 2626,
        // Real vertical alpha=0 sheet perforation column at x=196 separating left selvage from right stamp!
        perfRows: [{ x1: 196, y1: 30, x2: 196, y2: 726, pitch: 17.5, r: 4.1 }],
        postmark: { type: 'double_ring_cn', cx: 472, cy: 146, r: 52, rot: -0.18, color: '#1B2220', alpha: 0.48, top: '广西 · 桂林', bot: 'GUILIN', date: '1980.10.25', seed: 2627 },
        drawPlate(g, b) {
          // LEFT SELVAGE MARGIN (`x=20..196`): clean white sheet selvage bearing CMYK traffic lights & "北京邮票厂"!
          // (Title sits cleanly in vertical_left: x=60..174, y=74..518!)
          drawSelvageColorBars(g, 56, 560, false, U);
          drawPostalText(g, '北京邮票厂', 112, 622, { color: '#3B4844', font: 'bold 14px "Songti SC", serif' });
          drawPostalText(g, 'T.57 (8-3) · 80分', 112, 646, { color: '#6E7A76', font: 'bold 11px "Courier New", monospace' });
          drawPostalText(g, '№ 08241', 112, 670, { color: '#B83428', font: 'bold 12px "Courier New", monospace' });

          // RIGHT FULL-BLEED GUILIN ENGRAVED KARST STAMP (`x=216..558, y=42..714`)!
          const sx = 216, sy = 42, sw = 342, sh = 672;
          g.save();
          g.beginPath(); g.rect(sx, sy, sw, sh); g.clip();
          // Emerald-celadon misty Li River engraved sky & water
          drawBokashi(g, sx, sy, sw, sh, [
            [0, '#D4E4DE'], [0.34, '#EEF3ED'], [0.64, '#A4C8BC'], [0.84, '#4C8478'], [1, '#23524A'],
          ], 2628, U);
          drawSkyEngraving(g, sx, sy, sw, 260, '#2B5B50', 0.16, 0.04, 4.4, U);

          // Iconic Guilin towering sugarloaf karst peaks (象鼻山 / 漓江奇峰) with intaglio vertical hatching
          const drawKarst = (cx, yTop, halfW, yBase, fillCol, lineCol) => {
            g.fillStyle = fillCol;
            g.beginPath();
            g.moveTo(cx - halfW, yBase);
            g.bezierCurveTo(cx - halfW * 0.85, yBase - (yBase - yTop) * 0.6, cx - halfW * 0.35, yTop, cx, yTop);
            g.bezierCurveTo(cx + halfW * 0.35, yTop, cx + halfW * 0.85, yBase - (yBase - yTop) * 0.6, cx + halfW, yBase);
            g.closePath(); g.fill();
            g.strokeStyle = lineCol; g.lineWidth = 1.4; g.stroke();
          };
          drawKarst(320, 178, 86, 476, '#6FA395', '#2F5C52');
          drawKarst(456, 134, 96, 476, '#4F877B', '#234C43');
          drawKarst(264, 246, 74, 496, '#2B6257', '#173A33');
          drawKarst(412, 224, 92, 496, '#1E5047', '#102E28');

          // Mirror water reflections & bamboo raft (漓江竹筏)
          g.fillStyle = 'rgba(238,243,237,0.45)';
          g.fillRect(sx, 488, sw, 28);
          for (let wy = 516; wy < 660; wy += 12) {
            g.strokeStyle = wy % 24 === 0 ? 'rgba(244,248,244,0.52)' : 'rgba(20,54,46,0.34)';
            g.lineWidth = 1.4;
            g.beginPath(); g.moveTo(sx + 20, wy); g.lineTo(sx + sw - 20, wy); g.stroke();
          }
          // Tiny bamboo raft & poleman
          g.fillStyle = '#192A26';
          g.fillRect(326, 566, 78, 6);
          g.beginPath(); g.moveTo(352, 566); g.lineTo(352, 544); g.lineTo(366, 554); g.strokeStyle = '#192A26'; g.lineWidth = 2.4; g.stroke();
          g.beginPath(); g.moveTo(346, 548); g.lineTo(394, 580); g.lineWidth = 1.6; g.stroke();

          // Authentic China Post legend inside right stamp
          drawPostalText(g, '中国邮政  CHINA', sx + 18, sy + 30, { align: 'left', color: '#18362F', font: 'bold 15px "Songti SC", Georgia, serif' });
          drawPostalText(g, '80分', sx + sw - 18, sy + 30, { align: 'right', color: '#B83428', font: 'bold 20px Georgia, "Songti SC", serif' });
          drawPostalText(g, '桂林山水 · 雕刻版', sx + sw / 2, sy + sh - 24, { color: '#F0F5EE', font: 'bold 14px "Songti SC", serif' });
          g.restore();
          g.strokeStyle = '#23524A'; g.lineWidth = 2.0;
          g.strokeRect(sx, sy, sw, sh);
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #27 · 古典盾牌纹章镂空邮票 (Heraldic Shield Coat-of-Arms Laser-Cut)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_27', name: '古典盾牌纹章镂空票', layout: 'stamp_top', shape: 'shield_heraldic',
    pal: { dark: true, ink: '#FAF2DF', muted: '#C4D6C8', acc: '#E6BD63' },
    render(ctx, rng, pal, U) {
      // 3 real alpha=0 heraldic laser cutouts cleanly in lower shield apex!
      const cuts = [
        { type: 'quatrefoil', cx: 300, cy: 586, r: 34 },
        { type: 'diamond', cx: 214, cy: 526, rx: 18, ry: 22 },
        { type: 'diamond', cx: 386, cy: 526, rx: 18, ry: 22 },
      ];
      composeStamp(ctx, {
        sil: 'shield_fine', paper: '#F7F3E7', seed: 2727,
        cutouts: cuts, cutRimColor: '#E6BD63',
        drawPlate(g, b, sil) {
          g.fillStyle = '#15362B';
          g.fillRect(0, 0, W, H);
          drawBurinHatch(g, 0, 0, W, H, 5.4, 45, '#598A74', 0.14, 0, 2728, U);
          // Heraldic shield gilded double rules
          g.strokeStyle = '#E6BD63'; g.lineWidth = 2.6;
          tracePts(g, insetClosedPoly(sil.innerPts, 8)); g.stroke();
          g.strokeStyle = 'rgba(230,189,99,0.5)'; g.lineWidth = 1.1;
          tracePts(g, insetClosedPoly(sil.innerPts, 16)); g.stroke();

          // Top postal legend cleanly above stamp_top
          drawPostalText(g, 'ARCHIVUM REGALE · 150', 300, 76, { color: '#F2CE7E', font: 'bold 16px Georgia, serif' });
          // Horizontal engraved chevron band dividing upper field & lower heraldry
          g.fillStyle = '#E6BD63';
          g.fillRect(68, 336, 464, 4);
          g.fillStyle = '#9E2E24';
          g.fillRect(68, 344, 464, 14);
          g.fillStyle = '#E6BD63';
          g.fillRect(68, 362, 464, 3);

          // Finely engraved Crossed Royal Keys & Foliate Mantling in lower shield (y=378..550)!
          g.save();
          g.translate(300, 446);
          for (const ang of [-0.62, 0.62]) {
            g.save(); g.rotate(ang);
            g.strokeStyle = '#F2CE7E'; g.lineWidth = 4.6;
            g.beginPath(); g.moveTo(0, -68); g.lineTo(0, 56); g.stroke();
            // Ornate key bow (handle)
            g.lineWidth = 3.2;
            g.beginPath(); g.arc(0, 68, 18, 0, Math.PI * 2); g.stroke();
            g.beginPath(); g.arc(-10, 62, 7, 0, Math.PI * 2); g.arc(10, 62, 7, 0, Math.PI * 2); g.stroke();
            // Key bit teeth
            g.fillStyle = '#F2CE7E';
            g.fillRect(0, -64, 22, 8); g.fillRect(0, -50, 16, 7); g.fillRect(14, -64, 8, 22);
            g.restore();
          }
          // Heraldic shield boss & acanthus scrolls
          g.fillStyle = '#9E2E24'; g.strokeStyle = '#F2CE7E'; g.lineWidth = 2.2;
          g.beginPath(); g.arc(0, 0, 22, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#F2CE7E';
          g.beginPath(); g.arc(0, 0, 7, 0, Math.PI * 2); g.fill();
          g.restore();
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #28 · 意大利文艺复兴城堡铜版票 (POSTE ITALIANE Campanile + 2 Laser Windows!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_28', name: '意大利城堡镂空铜版票', layout: 'stamp_bottom', shape: 'rect_italy_campanile',
    pal: { dark: false, ink: '#2B1914', muted: '#754C3E', acc: '#A83824' },
    render(ctx, rng, pal, U) {
      // 2 real alpha=0 arched Renaissance bell-tower belfry window cutouts!
      const cuts = [
        { type: 'arch', cx: 256, cy: 204, w: 38, h: 86, pointed: false },
        { type: 'arch', cx: 344, cy: 204, w: 38, h: 86, pointed: false },
      ];
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F7F2E6', seed: 2828,
        cutouts: cuts, cutRimColor: '#8A3B24',
        postmark: { type: 'wavy_killer', cx: 132, cy: 146, r: 50, rot: -0.12, color: '#2B1A14', alpha: 0.52, top: 'ROMA CENTRO', bot: 'ITALIA', date: '12.IV.1956', dir: 1, seed: 2829 },
        drawPlate(g, b) {
          g.fillStyle = '#F5EBDC';
          g.fillRect(b.x, b.y, b.w, b.h);
          drawGuillocheBorder(g, b.x + 8, b.y + 8, b.w - 16, b.h - 16, '#9B3822', '#C98A68', 'braid', U);
          drawPostalText(g, 'P O S T E   I T A L I A N E', 300, b.y + 38, { color: '#7D2818', font: 'bold 16px Georgia, serif' });

          // Finely hatched Tuscan Renaissance Campanile & Florentine Loggia (y=68..412)
          g.save();
          g.beginPath(); g.rect(b.x + 28, b.y + 62, b.w - 56, 340); g.clip();
          drawSkyEngraving(g, b.x + 28, b.y + 62, b.w - 56, 220, '#9B3822', 0.22, 0.05, 3.8, U);

          // Central Renaissance bell-tower shaft pierced by the 2 real alpha=0 belfry arches!
          g.fillStyle = '#B85438';
          g.fillRect(206, 134, 188, 266);
          // Spire roof & battlements
          g.fillStyle = '#7D2818';
          g.beginPath(); g.moveTo(192, 134); g.lineTo(300, 74); g.lineTo(408, 134); g.closePath(); g.fill();
          // Fine terracotta brick courses & shadowed entablature
          g.strokeStyle = 'rgba(245,235,220,0.42)'; g.lineWidth = 1.0;
          for (let yy = 144; yy < 394; yy += 14) {
            g.beginPath(); g.moveTo(206, yy); g.lineTo(394, yy); g.stroke();
          }
          // Flanking palazzo tiled wings & Italian cypress silhouettes
          g.fillStyle = '#D99E7C';
          g.fillRect(b.x + 28, 286, 178, 114);
          g.fillRect(394, 286, 178, 114);
          g.fillStyle = '#7D2818';
          g.fillRect(b.x + 28, 276, 178, 12);
          g.fillRect(394, 276, 178, 12);
          // Ground-floor arcade arches
          for (const ax of [104, 158, 442, 496]) {
            g.fillStyle = '#5E2012';
            g.beginPath(); g.arc(ax, 344, 18, Math.PI, 0, false); g.lineTo(ax + 18, 400); g.lineTo(ax - 18, 400); g.closePath(); g.fill();
          }
          // Slender dark Tuscan cypress trees framing tower
          for (const [cx, h] of [[116, 108], [148, 86], [454, 94], [488, 116]]) {
            g.fillStyle = '#4B281B';
            g.beginPath(); g.ellipse(cx, 276 - h * 0.45, 11, h * 0.5, 0, 0, Math.PI * 2); g.fill();
          }
          g.restore();
          g.strokeStyle = '#9B3822'; g.lineWidth = 1.8;
          g.strokeRect(b.x + 28, b.y + 62, b.w - 56, 340);

          drawValueTablet(g, b.x + b.w - 72, b.y + b.h - 46, 80, 38, 'L.200', { bg: '#9B3822', border: '#5E2012', fg: '#FAF2E4', font: 'bold 19px Georgia, serif' });
          drawPostalText(g, 'FIRENZE · CAMPANILE', b.x + 150, b.y + b.h - 46, { color: '#7D2818', font: 'bold 14px Georgia, serif' });
          drawPlateImprint(g, 'I.P.Z.S. ROMA', 'INC. M. COLOMBATI', b.x + 28, b.x + b.w - 28, b.y + b.h - 18, '#8B5A48');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #29 · 鸟居与雾海木版画邮票（带激光镂空传统组子窗！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_29', name: '朱红鸟居雾海镂空票', layout: 'stamp_bottom', shape: 'rect_torii_kumiko',
    pal: { dark: false, ink: '#182834', muted: '#4A6170', acc: '#C23426' },
    render(ctx, rng, pal, U) {
      // Real alpha=0 traditional Japanese kumiko lattice window cutouts in upper-left!
      const cuts = [
        { type: 'diamond', cx: 126, cy: 136, rx: 24, ry: 24 },
        { type: 'diamond', cx: 176, cy: 136, rx: 16, ry: 16 },
        { type: 'diamond', cx: 126, cy: 186, rx: 16, ry: 16 },
      ];
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F7F4EC', xuan: true, seed: 2929,
        cutouts: cuts, cutRimColor: '#2E5266',
        postmark: { type: 'jp_comb', cx: 468, cy: 144, r: 50, rot: -0.14, color: '#1B252E', alpha: 0.48, top: '宮島 · 広島', bot: 'MIYAJIMA', date: '60.8.15', dir: -1, seed: 2930 },
        drawPlate(g, b) {
          // Rich Hiroshige Prussian-blue night-mist sea in upper half (`y=40..420`) fading into misty cream sea fog in stamp_bottom!
          drawBokashi(g, b.x, b.y, b.w, b.h, [
            [0, '#1C3F5E'], [0.28, '#2C5C7C'], [0.50, '#5A89A2'], [0.58, '#E4EAEB'], [1, '#F2EDE1'],
          ], 2931, U);
          g.strokeStyle = '#2B4B5E'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);

          // Distant misty Seto Inland Sea mountains in deep indigo
          g.fillStyle = 'rgba(20,46,70,0.68)';
          g.beginPath(); g.moveTo(b.x + 12, 344); g.quadraticCurveTo(160, 286, 290, 326); g.quadraticCurveTo(430, 276, b.x + b.w - 12, 342); g.lineTo(b.x + b.w - 12, 392); g.lineTo(b.x + 12, 392); g.closePath(); g.fill();

          // Iconic Vermilion Miyajima Floating Torii Gate (大鳥居) rising out of the misty sea! (y=134..404)
          g.save();
          // Gently curved top kasagi lintel with upturned eaves & dark cap
          g.fillStyle = '#C23426';
          g.beginPath();
          g.moveTo(156, 178); g.quadraticCurveTo(300, 198, 444, 178);
          g.lineTo(434, 200); g.quadraticCurveTo(300, 214, 166, 200); g.closePath(); g.fill();
          g.fillStyle = '#1E2A34';
          g.beginPath();
          g.moveTo(148, 170); g.quadraticCurveTo(300, 190, 452, 170);
          g.lineTo(444, 182); g.quadraticCurveTo(300, 198, 156, 182); g.closePath(); g.fill();
          // Lower nuki tie-beam & central black tablet
          g.fillStyle = '#C23426';
          g.fillRect(194, 230, 212, 16);
          g.fillStyle = '#1E2A34';
          g.fillRect(284, 198, 32, 36);
          g.strokeStyle = '#E6B85C'; g.lineWidth = 1.4; g.strokeRect(288, 202, 24, 28);
          // Main vermilion pillars + flanking four-legged buttress struts
          g.fillStyle = '#B82E22';
          g.fillRect(226, 196, 20, 196);
          g.fillRect(354, 196, 20, 196);
          g.fillRect(202, 276, 14, 112);
          g.fillRect(384, 276, 14, 112);
          g.fillRect(202, 294, 44, 10);
          g.fillRect(354, 294, 44, 10);
          // Dark water pedestals & rippling vermilion water reflections
          g.fillStyle = '#243C4A';
          g.fillRect(220, 384, 32, 12); g.fillRect(348, 384, 32, 12);
          for (let ry = 402; ry <= 426; ry += 7) {
            g.strokeStyle = ry % 14 === 0 ? 'rgba(194,52,38,0.42)' : 'rgba(43,75,94,0.34)';
            g.lineWidth = 1.6;
            g.beginPath(); g.moveTo(192 + (ry - 402) * 1.4, ry); g.lineTo(408 - (ry - 402) * 1.4, ry); g.stroke();
          }
          g.restore();

          // Japan Post legend bottom
          drawPostalText(g, '日本郵便   NIPPON', b.x + 28, b.y + b.h - 46, { align: 'left', color: '#182834', font: 'bold 17px "Songti SC", Georgia, serif' });
          drawPostalText(g, '84', b.x + b.w - 30, b.y + b.h - 46, { align: 'right', color: '#C23426', font: 'bold 28px Georgia, serif' });
          drawPlateImprint(g, '厳島神社 · 透かし切手', '国立印刷局製造', b.x + 28, b.x + b.w - 28, b.y + b.h - 18, '#556B78');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #30 · 倒三角航空纪念票 (TRIANGLE #2 OF 2 · Classic Inverted Airmail Triangle!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_30', name: '倒三角航空纪念票', layout: 'stamp_tri_top', shape: 'triangle_down_airmail',
    pal: { dark: true, ink: '#FAF4E4', muted: '#B8CCE6', acc: '#E8BC5C' },
    render(ctx, rng, pal, U) {
      // Real alpha=0 diamond aperture cleanly near bottom apex!
      const cuts = [{ type: 'diamond', cx: 300, cy: 562, rx: 32, ry: 44 }];
      composeStamp(ctx, {
        sil: 'triangle_down_fine', paper: '#F7F4EA', seed: 3030,
        cutouts: cuts, cutRimColor: '#E8BC5C',
        postmark: { type: 'par_avion_box', cx: 300, cy: 360, rot: -0.1, color: '#0A1628', alpha: 0.48, top: 'PAR AVION', date: 'EXPRESS · 50¢', seed: 3031 },
        drawPlate(g, b, sil) {
          g.fillStyle = '#15315A';
          g.fillRect(0, 0, W, H);
          drawSkyEngraving(g, 36, 40, 528, 300, '#78A2D4', 0.14, 0.05, 4.5, U);
          // Double gold triangular security frame
          g.strokeStyle = '#E8BC5C'; g.lineWidth = 2.6;
          tracePts(g, insetClosedPoly(sil.innerPts, 8)); g.stroke();
          g.strokeStyle = 'rgba(232,188,92,0.52)'; g.lineWidth = 1.1;
          tracePts(g, insetClosedPoly(sil.innerPts, 16)); g.stroke();

          // Top airmail bar cleanly above stamp_tri_top
          drawPostalText(g, 'A I R   M A I L   ·   5 0 ¢', 300, 74, { color: '#F5D684', font: 'bold 16px Georgia, serif' });

          // Finely engraved gilded winged emblem & converging meridian flight arcs in lower triangle (y=292..500)!
          g.save();
          // Converging perspective route rays down toward bottom diamond cutout
          g.strokeStyle = 'rgba(232,188,92,0.36)'; g.lineWidth = 1.1;
          for (let dx = -160; dx <= 160; dx += 40) {
            g.beginPath(); g.moveTo(300 + dx, 290); g.lineTo(300, 562); g.stroke();
          }
          // Stylized Art-Deco engraved airmail wings
          g.fillStyle = '#E8BC5C';
          for (const s of [-1, 1]) {
            for (let f = 0; f < 4; f++) {
              g.beginPath();
              g.moveTo(300 + s * 16, 376 + f * 14);
              g.lineTo(300 + s * (132 - f * 18), 354 + f * 18);
              g.lineTo(300 + s * (120 - f * 18), 364 + f * 18);
              g.lineTo(300 + s * 16, 384 + f * 14);
              g.closePath(); g.fill();
            }
          }
          // Central aviation compass wheel
          g.fillStyle = '#15315A'; g.strokeStyle = '#F5D684'; g.lineWidth = 2.4;
          g.beginPath(); g.arc(300, 392, 26, 0, Math.PI * 2); g.fill(); g.stroke();
          g.strokeStyle = '#E8BC5C'; g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(300, 366); g.lineTo(300, 418); g.moveTo(274, 392); g.lineTo(326, 392); g.stroke();
          g.restore();
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #31 · 敦煌飞天飘带矿彩纪念小型张 (Dunhuang Souvenir Sheet with Inset Perf!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_31', name: '敦煌飞天矿彩小型张', layout: 'stamp_bottom', shape: 'souvenir_dunhuang',
    pal: { dark: false, ink: '#2B1D14', muted: '#6E4E38', acc: '#B83424' },
    render(ctx, rng, pal, U) {
      // Real alpha=0 micro-perforation holes framing the inset stamp (x=82..518, y=72..416) inside the souvenir sheet!
      const perfRows = [
        { x1: 82, y1: 72, x2: 518, y2: 72, pitch: 16.8, r: 3.6 },
        { x1: 82, y1: 416, x2: 518, y2: 416, pitch: 16.8, r: 3.6 },
        { x1: 82, y1: 72, x2: 82, y2: 416, pitch: 16.8, r: 3.6 },
        { x1: 518, y1: 72, x2: 518, y2: 416, pitch: 16.8, r: 3.6 },
      ];
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F4E8CE', fullPaperMode: true, xuan: true, seed: 3131,
        perfRows,
        drawPlate(g, b) {
          // Warm Dunhuang mineral-ochre souvenir sheet ground (calm natural space in stamp_bottom!)
          g.fillStyle = '#F2E5C6';
          g.fillRect(20, 20, 560, 716);
          // Ornate Dunhuang Caisson (藻井) mineral-pigment floral border around outer souvenir sheet!
          g.strokeStyle = '#9E3826'; g.lineWidth = 2.4;
          g.strokeRect(36, 36, 528, 684);
          g.strokeStyle = '#2B6E68'; g.lineWidth = 1.4;
          g.strokeRect(46, 46, 508, 664);
          // Lotus-petal mineral border ornaments along top & bottom margins
          for (let lx = 68; lx <= 532; lx += 38) {
            g.fillStyle = ((lx / 38) | 0) % 2 === 0 ? '#2B6E68' : '#B83826';
            g.beginPath(); g.arc(lx, 54, 4.5, 0, Math.PI * 2); g.arc(lx, 702, 4.5, 0, Math.PI * 2); g.fill();
          }

          // INSET PERFORATED DUNHUANG STAMP (`x=96..504, y=86..402`)!
          const sx = 96, sy = 86, sw = 408, sh = 316;
          g.save();
          g.beginPath(); g.rect(sx, sy, sw, sh); g.clip();
          // Rich mineral lapis-lazuli & malachite Dunhuang mural backdrop
          drawBokashi(g, sx, sy, sw, sh, [
            [0, '#1D4258'], [0.45, '#2A5C64'], [0.8, '#3B6E62'], [1, '#6E4B2E'],
          ], 3132, U);
          // Dunhuang caisson corner floral spandrels
          g.strokeStyle = '#EBC26E'; g.lineWidth = 2.0;
          g.strokeRect(sx + 6, sy + 6, sw - 12, sh - 12);

          // Flowing mineral-pigment Flying Apsara (敦煌飞天飘带) silk ribbons & pipa lute silhouette!
          g.strokeStyle = '#F3C872'; g.lineWidth = 7.5; g.lineCap = 'round';
          g.beginPath();
          g.moveTo(118, 298); g.bezierCurveTo(188, 174, 274, 296, 344, 184); g.bezierCurveTo(400, 118, 456, 178, 488, 146);
          g.stroke();
          g.strokeStyle = '#D95A3A'; g.lineWidth = 4.6;
          g.beginPath();
          g.moveTo(126, 326); g.bezierCurveTo(212, 238, 286, 336, 376, 224); g.bezierCurveTo(426, 166, 468, 212, 492, 186);
          g.stroke();
          g.strokeStyle = '#75C2A8'; g.lineWidth = 3.2;
          g.beginPath();
          g.moveTo(132, 266); g.bezierCurveTo(218, 134, 308, 228, 466, 128);
          g.stroke();

          // Stylized flying apsara silhouette holding pipa & scattering lotus blossoms
          g.fillStyle = '#F6DFB0';
          g.beginPath(); g.ellipse(298, 232, 34, 16, -0.35, 0, Math.PI * 2); g.fill();
          g.beginPath(); g.arc(262, 212, 11, 0, Math.PI * 2); g.fill(); // head with high chignon
          // Traditional pipa lute
          g.fillStyle = '#C96838'; g.strokeStyle = '#F6DFB0'; g.lineWidth = 1.4;
          g.beginPath(); g.ellipse(304, 216, 18, 11, -0.45, 0, Math.PI * 2); g.fill(); g.stroke();
          // Floating mineral clouds
          drawCloudSwirl(g, 182, 148, 0.82, '#F0CA7A', 1.6);
          drawCloudSwirl(g, 424, 314, 0.9, '#F0CA7A', 1.6);

          // Inset stamp denomination & legend
          drawPostalText(g, '中国邮政  CHINA', sx + 18, sy + 26, { align: 'left', color: '#FAF0D6', font: 'bold 14px "Songti SC", Georgia, serif' });
          drawPostalText(g, '6元', sx + sw - 18, sy + 26, { align: 'right', color: '#F5CE72', font: 'bold 21px Georgia, "Songti SC", serif' });
          drawPostalText(g, '莫高窟 · 飞天壁画', sx + sw / 2, sy + sh - 20, { color: '#F5E8CE', font: 'bold 13px "Songti SC", serif' });
          g.restore();

          // Souvenir sheet bottom commemorative inscription cleanly below safe zone
          drawRedSeal(g, 64, 650, 28, '敦', U);
          drawPostalText(g, '敦 煌 壁 画 · 小 型 张', 300, 668, { color: '#7D2818', font: 'bold 17px "Songti SC", serif' });
          drawPlateImprint(g, 'T.126M · 小型张', '售价 6.00元', 102, 536, 690, '#6E4E38');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #32 · 四角凹咬维多利亚印花税票 (Victorian Concave-Corner Revenue · stamp_top!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_32', name: '维多利亚四角凹咬税票', layout: 'stamp_top', shape: 'quad_bite_revenue',
    pal: { dark: true, ink: '#FAF2E1', muted: '#E0C6B2', acc: '#E8BE68' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'quad_bite_fine', paper: '#F6F0E4', seed: 3232,
        drawPlate(g, b) {
          drawEngravedBackdrop(g, b, '#4C1720', '#A85866', 0.16, U);
          g.strokeStyle = '#E8BE68'; g.lineWidth = 2.4;
          g.strokeRect(b.x + 18, b.y + 18, b.w - 36, b.h - 36);
          drawGuillocheBorder(g, b.x + 24, b.y + 24, b.w - 48, b.h - 48, '#E8BE68', '#A66838', 'braid', U);
          drawPostalText(g, 'I N L A N D   R E V E N U E', 300, b.y + 56, { color: '#F5DA96', font: 'bold 16px Georgia, serif' });

          // Huge Glowing Ivory-Gold Banknote Spirograph Guilloché Medallion in LOWER half (y=332..650)!
          g.save();
          const cx = 300, cy = 492;
          // Bright engraved ivory-parchment banknote guilloché disc (contrasts dramatically against deep mahogany top!)
          g.fillStyle = '#EFE5CC';
          g.beginPath(); g.arc(cx, cy, 146, 0, Math.PI * 2); g.fill();
          g.strokeStyle = '#E8BE68'; g.lineWidth = 3.2; g.stroke();
          g.strokeStyle = 'rgba(76,23,32,0.72)'; g.lineWidth = 1.1;
          for (let ring = 0; ring < 3; ring++) {
            const R = 136 - ring * 24, r = 24 - ring * 5, d = 28 - ring * 5;
            g.beginPath();
            for (let t = 0; t <= Math.PI * 16; t += 0.06) {
              const x = cx + (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
              const y = cy + (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
              if (t === 0) g.moveTo(x, y); else g.lineTo(x, y);
            }
            g.stroke();
          }
          g.fillStyle = '#4C1720'; g.strokeStyle = '#E8BE68'; g.lineWidth = 2.4;
          g.beginPath(); g.ellipse(cx, cy, 80, 52, 0, 0, Math.PI * 2); g.fill(); g.stroke();
          drawPostalText(g, 'FIVE SHILLINGS', cx, cy - 12, { color: '#F5DA96', font: 'bold 12px Georgia, serif' });
          drawPostalText(g, '5 / -', cx, cy + 14, { color: '#FAF2E1', font: 'bold 30px Georgia, serif' });
          g.restore();

          drawRosette(g, b.x + 68, 492, 24, '#E8BE68', '#380E16');
          drawRosette(g, b.x + b.w - 68, 492, 24, '#E8BE68', '#380E16');
          drawPlateImprint(g, 'SOMERSET HOUSE', 'VICTORIA REGINA', b.x + 48, b.x + b.w - 48, b.y + b.h - 32, '#E6C2A8');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #33 · 1853 好望角三角雕刻旧票 (TRIANGLE #1 OF 2 · Cape of Good Hope + Chipped!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_33', name: '好望角三角雕刻旧票', layout: 'stamp_tri_bottom', shape: 'triangle_up_cape',
    pal: { dark: true, ink: '#FAF2E2', muted: '#E8C5B8', acc: '#F2C978' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'triangle_up_fine', paper: '#F5EDE0', seed: 3333,
        // Authentic chipped tooth along upper-right triangular slope!
        silOpts: { chipped: [{ edge: 0, t0: 0.36, t1: 0.44, depth: 18, seed: 3334 }] },
        postmark: { type: 'oval_grid', cx: 336, cy: 254, r: 48, rot: -0.32, color: '#1A1110', alpha: 0.56, seed: 3335 },
        drawPlate(g, b, sil) {
          // Iconic 1853 Cape-of-Good-Hope Brick-Vermilion engraved ground
          g.fillStyle = '#7E241C';
          g.fillRect(0, 0, W, H);
          drawBurinHatch(g, 0, 0, W, H, 4.6, 30, '#440C08', 0.24, 0, 3336, U);
          drawBurinHatch(g, 0, 0, W, H, 4.6, -30, '#D48C78', 0.14, 0, 3337, U);

          // Ornate triangular security double rules & corner scrollwork
          g.strokeStyle = '#F4D8B0'; g.lineWidth = 2.6;
          tracePts(g, insetClosedPoly(sil.innerPts, 8)); g.stroke();
          g.strokeStyle = 'rgba(244,216,176,0.55)'; g.lineWidth = 1.2;
          tracePts(g, insetClosedPoly(sil.innerPts, 18)); g.stroke();

          // Finely engraved Allegorical Cape Hope Anchor & Brigantine Ship in upper triangle (y=158..470)!
          g.save();
          // Central triangular vignette inner frame
          tracePts(g, [[300, 128], [462, 466], [138, 466]]);
          g.fillStyle = '#631812'; g.fill();
          g.strokeStyle = '#F4D8B0'; g.lineWidth = 1.8; g.stroke();

          // Engraved Maritime Anchor of Good Hope
          g.strokeStyle = '#F7E4C4'; g.lineWidth = 4.4; g.lineCap = 'round';
          g.beginPath();
          g.moveTo(300, 232); g.lineTo(300, 412);
          g.moveTo(254, 272); g.lineTo(346, 272);
          g.arc(300, 368, 56, 0.22 * Math.PI, 0.78 * Math.PI, false);
          g.stroke();
          // Anchor ring & flukes
          g.beginPath(); g.arc(300, 218, 14, 0, Math.PI * 2); g.stroke();
          g.fillStyle = '#F7E4C4';
          g.beginPath(); g.moveTo(246, 396); g.lineTo(260, 382); g.lineTo(266, 404); g.closePath(); g.fill();
          g.beginPath(); g.moveTo(354, 396); g.lineTo(340, 382); g.lineTo(334, 404); g.closePath(); g.fill();
          // Engraved radiating nautical lines behind anchor
          g.strokeStyle = 'rgba(247,228,196,0.32)'; g.lineWidth = 1.0;
          for (let i = -3; i <= 3; i++) {
            g.beginPath(); g.moveTo(300, 326); g.lineTo(300 + i * 32, 456); g.stroke();
          }
          g.restore();

          // Iconic Cape of Good Hope triangular bottom legend cleanly below stamp_tri_bottom!
          drawPostalText(g, 'CAPE OF GOOD HOPE · FOUR PENCE', 300, 686, { color: '#F7E4C4', font: 'bold 14px Georgia, serif' });
          drawPostalText(g, '4d', 300, 114, { color: '#F7E4C4', font: 'bold 17px Georgia, serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #34 · 带右侧色标边纸的植物铜版蕨类票 (Botanical Fern + Right CMYK Selvage!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_34', name: '铜版蕨类带右色标边纸', layout: 'vertical_right', shape: 'selvage_right_fern',
    pal: { dark: false, ink: '#1E2A1E', muted: '#546652', acc: '#8B4A24' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F7F3E8', fullPaperMode: true, xuan: true, seed: 3434,
        // Real vertical alpha=0 sheet perforation column at x=402 separating left botanical stamp from right selvage!
        perfRows: [{ x1: 402, y1: 30, x2: 402, y2: 726, pitch: 17.5, r: 4.1 }],
        postmark: { type: 'wavy_killer', cx: 122, cy: 138, r: 48, rot: 0.14, color: '#222820', alpha: 0.44, top: 'KEW GARDENS', bot: 'SURREY', date: '1974.5.19', dir: 1, seed: 3435 },
        drawPlate(g, b) {
          // RIGHT SELVAGE MARGIN (`x=402..580`): clean white selvage with CMYK color dots & plate code!
          // (Title sits cleanly in vertical_right: x=426..540, y=74..518!)
          drawSelvageColorBars(g, 434, 566, false, U);
          drawPostalText(g, 'PLATE № 34-B', 490, 624, { color: '#3E4C3E', font: 'bold 12px "Courier New", monospace' });
          drawPostalText(g, 'FLORA · ENGRAVED', 490, 646, { color: '#687666', font: 'bold 10.5px Georgia, serif' });
          drawPostalText(g, 'HARRISON & SONS', 490, 668, { color: '#8B4A24', font: 'bold 10px Georgia, serif' });

          // LEFT FULL-BLEED DEEP BOTANICAL EMERALD ENGRAVED FERN STAMP (`x=42..382, y=42..714`) contrasting with crisp white right CMYK selvage!
          const sx = 42, sy = 42, sw = 340, sh = 672;
          g.save();
          g.beginPath(); g.rect(sx, sy, sw, sh); g.clip();
          g.fillStyle = '#1B3F2D';
          g.fillRect(sx, sy, sw, sh);
          drawSkyEngraving(g, sx, sy, sw, sh, '#6FA886', 0.16, 0.08, 4.6, U);
          drawGuillocheBorder(g, sx + 8, sy + 8, sw - 16, sh - 16, '#E8E4D0', '#7AA88C', 'simple', U);

          // Luminous ivory-white etched Sword Fern frond sweeping diagonally upward on deep herbarium green!
          g.strokeStyle = '#F2ECE0'; g.lineWidth = 3.4; g.lineCap = 'round';
          g.beginPath(); g.moveTo(156, 636); g.bezierCurveTo(176, 480, 212, 290, 286, 114); g.stroke();
          for (let i = 1; i <= 18; i++) {
            const t = i / 19;
            const px = (1 - t) * (1 - t) * 156 + 2 * (1 - t) * t * 194 + t * t * 286;
            const py = (1 - t) * (1 - t) * 636 + 2 * (1 - t) * t * 380 + t * t * 114;
            const span = Math.sin(t * Math.PI) * 94 + 12;
            for (const s of [-1, 1]) {
              g.fillStyle = i % 2 === 0 ? '#EFEAD8' : '#CFE0D0';
              g.beginPath();
              g.moveTo(px, py);
              g.quadraticCurveTo(px + s * span * 0.55, py - 14 - s * 4, px + s * span, py - 8);
              g.quadraticCurveTo(px + s * span * 0.5, py + 8, px, py + 4);
              g.closePath(); g.fill();
              g.strokeStyle = 'rgba(27,63,45,0.58)'; g.lineWidth = 0.9;
              g.beginPath(); g.moveTo(px, py); g.lineTo(px + s * span * 0.85, py - 6); g.stroke();
            }
          }
          g.strokeStyle = '#EFEAD8'; g.lineWidth = 2.6;
          g.beginPath(); g.moveTo(212, 636); g.quadraticCurveTo(286, 560, 296, 486); g.stroke();
          g.beginPath();
          for (let a = 0; a < Math.PI * 3.5; a += 0.2) {
            const rr = 18 - a * 1.4;
            const fx = 296 - 18 + Math.cos(a) * rr, fy = 486 + Math.sin(a) * rr;
            if (a === 0) g.moveTo(fx, fy); else g.lineTo(fx, fy);
          }
          g.stroke();

          drawPostalText(g, 'DRYOPTERIS · 90', sx + sw / 2, sy + 32, { color: '#F5EEDB', font: 'italic bold 16px Georgia, serif' });
          drawPostalText(g, 'HERBARIUM · BOTANICA', sx + sw / 2, sy + sh - 26, { color: '#D8E8DC', font: 'bold 13.5px Georgia, serif' });
          g.restore();
          g.strokeStyle = '#1B3F2D'; g.lineWidth = 2.0;
          g.strokeRect(sx, sy, sw, sh);
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #35 · 经典椭圆形古典柱廊浮雕邮票 (Neoclassical Oval Colonnade + PERFIN!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_35', name: '古典柱廊椭圆穿孔票', layout: 'stamp_mid', shape: 'oval_colonnade_perfin',
    pal: { dark: false, ink: '#1E2530', muted: '#576476', acc: '#8B3E2A' },
    render(ctx, rng, pal, U) {
      // Twin real alpha=0 PERFIN pinhole arcs cleanly in upper & lower oval crowns!
      const perfin = [];
      for (let i = -3; i <= 3; i++) {
        const a = -Math.PI / 2 + i * 0.16;
        perfin.push([300 + Math.cos(a) * 206, 378 + Math.sin(a) * 250, 3.5]);
        perfin.push([300 + Math.cos(-a) * 206, 378 + Math.sin(-a) * 250, 3.5]);
      }
      composeStamp(ctx, {
        sil: 'oval_fine', paper: '#F7F4EC', seed: 3535,
        perfin,
        postmark: { type: 'wavy_killer', cx: 432, cy: 196, r: 44, rot: 0.25, color: '#202630', alpha: 0.45, top: 'ATHÈNES', bot: 'HELLAS', date: '1954.6.10', dir: -1, seed: 3536 },
        drawPlate(g, b, sil) {
          const cx = 300, cy = 378;
          g.fillStyle = '#EFECE2';
          g.fillRect(0, 0, W, H);
          drawSkyEngraving(g, 40, 40, 520, 676, '#485A70', 0.12, 0.08, 4.6, U);

          // Classical beaded elliptical Greek-key border
          g.strokeStyle = '#2B3E56'; g.lineWidth = 2.8;
          g.beginPath(); g.ellipse(cx, cy, 246, 326, 0, 0, Math.PI * 2); g.stroke();
          g.strokeStyle = '#8B3E2A'; g.lineWidth = 1.2;
          g.beginPath(); g.ellipse(cx, cy, 232, 312, 0, 0, Math.PI * 2); g.stroke();
          // Pearl beads around oval perimeter
          g.fillStyle = '#2B3E56';
          for (let i = 0; i < 64; i++) {
            const a = (i / 64) * Math.PI * 2;
            g.beginPath(); g.arc(cx + Math.cos(a) * 239, cy + Math.sin(a) * 319, 2.2, 0, Math.PI * 2); g.fill();
          }

          // Upper classical Parthenon / Corinthian triangular pediment engraving (y=138..274)!
          g.save();
          g.fillStyle = '#2B3E56';
          g.beginPath(); g.moveTo(156, 224); g.lineTo(300, 152); g.lineTo(444, 224); g.closePath(); g.fill();
          g.fillStyle = '#EFECE2';
          g.beginPath(); g.moveTo(186, 214); g.lineTo(300, 166); g.lineTo(414, 214); g.closePath(); g.fill();
          // Pediment entablature & fluted column capitals
          g.fillStyle = '#2B3E56';
          g.fillRect(166, 224, 268, 12);
          for (let colX = 186; colX <= 414; colX += 38) {
            g.fillRect(colX - 8, 236, 16, 36);
            g.strokeStyle = '#EFECE2'; g.lineWidth = 1.2;
            g.beginPath(); g.moveTo(colX - 3, 238); g.lineTo(colX - 3, 270); g.moveTo(colX + 3, 238); g.lineTo(colX + 3, 270); g.stroke();
          }

          // Lower classical stone steps & engraved olive wreath pedestal (y=486..610)!
          g.fillStyle = '#2B3E56';
          g.fillRect(164, 486, 272, 10);
          g.fillRect(148, 500, 304, 12);
          g.fillRect(136, 516, 328, 14);
          drawPostalText(g, 'H E L L A S  ·  1 0 0', cx, 558, { color: '#8B3E2A', font: 'bold 18px Georgia, serif' });
          drawPostalText(g, 'DRACHMAI · POSTES', cx, 586, { color: '#2B3E56', font: 'bold 12px Georgia, serif' });
          g.restore();

          // Calm alabaster center medallion for title (`stamp_mid`)
          g.strokeStyle = 'rgba(43,62,86,0.42)'; g.lineWidth = 1.1;
          g.beginPath(); g.moveTo(126, 278); g.lineTo(474, 278); g.moveTo(126, 480); g.lineTo(474, 480); g.stroke();
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #36 · 故宫角楼/飞檐斗拱红墙雕刻票（金霞天空 + 红墙底座 + 银行针孔 PERFIN！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_36', name: '故宫角楼红墙穿孔票', layout: 'stamp_bottom', shape: 'tall_gugong_perfin',
    pal: { dark: true, ink: '#FDF4E0', muted: '#F0D0A8', acc: '#F2C35A' },
    render(ctx, rng, pal, U) {
      const perfin = makePerfinGrid(446, 146, [
        '#####',
        '#.#.#',
        '#####',
        '..#..',
        '#####',
      ], 12, 3.3);
      composeStamp(ctx, {
        sil: 'rect_tall_narrow', paper: '#F8F4EA', seed: 3636,
        perfin,
        postmark: { type: 'double_ring_cn', cx: 152, cy: 146, r: 48, rot: -0.18, color: '#2A1814', alpha: 0.52, top: '北京 · 故宫', bot: 'BEIJING', date: '1985.10.10', seed: 3637 },
        drawPlate(g, b) {
          // Imperial Palace Red lower wall + luminous golden-silk dawn sky behind the multi-eave Watchtower (`角楼`)!
          drawEngravedBackdrop(g, b, '#8A1E1B', '#480A08', 0.18, U);
          // Luminous warm gold-ivory silk sky filling upper plate (`y=48..396`)!
          g.save();
          const sky = g.createLinearGradient(0, b.y + 12, 0, 396);
          sky.addColorStop(0, '#F5E7C4'); sky.addColorStop(0.65, '#F0D89E'); sky.addColorStop(1, '#DFB468');
          g.fillStyle = sky;
          g.fillRect(b.x + 18, b.y + 18, b.w - 36, 378);
          drawSkyEngraving(g, b.x + 18, b.y + 18, b.w - 36, 210, '#8A3B1B', 0.16, 0.04, 4.4, U);

          const drawEave = (cx, y, w, h, tipLift) => {
            g.fillStyle = '#C98A2B';
            g.beginPath();
            g.moveTo(cx - w / 2 - 14, y + h - tipLift);
            g.quadraticCurveTo(cx - w * 0.25, y + h * 0.85, cx, y);
            g.quadraticCurveTo(cx + w * 0.25, y + h * 0.85, cx + w / 2 + 14, y + h - tipLift);
            g.lineTo(cx + w / 2, y + h + 6); g.lineTo(cx - w / 2, y + h + 6);
            g.closePath(); g.fill();
            g.strokeStyle = '#38120E'; g.lineWidth = 1.8; g.stroke();
          };
          g.fillStyle = '#8A1E1B'; g.fillRect(297, 94, 6, 30);
          drawEave(300, 118, 128, 42, 10);
          g.fillStyle = '#7D1916'; g.fillRect(242, 166, 116, 28);
          drawEave(300, 186, 212, 48, 14);
          g.fillStyle = '#8A1E1B'; g.fillRect(204, 240, 192, 34);
          g.strokeStyle = '#F2CA6E'; g.lineWidth = 1.8;
          for (let px = 218; px <= 382; px += 27) { g.beginPath(); g.moveTo(px, 240); g.lineTo(px, 274); g.stroke(); }
          drawEave(300, 266, 286, 52, 16);
          // Gleaming white Hanbaiyu marble terrace (汉白玉须弥座)
          g.fillStyle = '#FAF5E8'; g.fillRect(126, 328, 348, 38);
          g.fillStyle = '#D8CCB4'; g.fillRect(114, 366, 372, 34);
          g.strokeStyle = '#6B4834'; g.lineWidth = 1.4;
          for (let bx = 136; bx <= 464; bx += 22) { g.beginPath(); g.moveTo(bx, 322); g.lineTo(bx, 366); g.stroke(); }
          g.strokeStyle = '#8A1E1B'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 18, b.y + 18, b.w - 36, 378);
          g.restore();

          drawGuillocheBorder(g, b.x + 8, b.y + 8, b.w - 16, b.h - 16, '#E8BE67', '#5E110E', 'keyfret', U);
          drawPostalText(g, '中国邮政   CHINA', b.x + 26, b.y + b.h - 46, { align: 'left', color: '#FAF0D6', font: 'bold 16px "Songti SC", Georgia, serif' });
          drawPostalText(g, '1.20元', b.x + b.w - 26, b.y + b.h - 46, { align: 'right', color: '#F5CE72', font: 'bold 23px Georgia, "Songti SC", serif' });
          drawPlateImprint(g, '故宫博物院 · 角楼', '(4-1)T', b.x + 26, b.x + b.w - 26, b.y + b.h - 18, '#E6B882');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #37 · 日本传统折纸鹤/和纸剪纸镂空切手 (Japan Washi Origami Crane Laser-Cut!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_37', name: '和纸剪纸折鹤镂空票', layout: 'stamp_bottom', shape: 'rect_origami_laser',
    pal: { dark: false, ink: '#182A3D', muted: '#4C647A', acc: '#C23828' },
    render(ctx, rng, pal, U) {
      // Real alpha=0 geometric origami-crane folded wing & tail facets punched cleanly through upper washi!
      const cuts = [
        { type: 'poly', pts: [[286, 224], [140, 128], [240, 272]] }, // left soaring wing cutout
        { type: 'poly', pts: [[314, 224], [460, 128], [360, 272]] }, // right soaring wing cutout
        { type: 'poly', pts: [[266, 286], [300, 366], [334, 286]] }, // folded crane body diamond
      ];
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F5F3EC', xuan: true, seed: 3737,
        cutouts: cuts, cutRimColor: '#2B4C72',
        postmark: { type: 'jp_comb', cx: 468, cy: 136, r: 48, rot: -0.12, color: '#1B2A3C', alpha: 0.44, top: '大阪 · OSAKA', bot: '和紙切手', date: '06.5.5', dir: -1, seed: 3738 },
        drawPlate(g, b) {
          // Soft indigo-tinted Japanese washi paper with delicate gold Seigaiha (青海波) wave-scales!
          g.fillStyle = '#EAF0F4';
          g.fillRect(b.x, b.y, b.w, b.h);
          // Delicate low-contrast Seigaiha wave-scale print in upper half
          g.save();
          g.beginPath(); g.rect(b.x + 12, b.y + 12, b.w - 24, 398); g.clip();
          g.strokeStyle = 'rgba(43,76,114,0.22)'; g.lineWidth = 1.1;
          for (let wy = b.y + 30; wy <= 430; wy += 28) {
            const off = (((wy / 28) | 0) % 2) * 28;
            for (let wx = b.x + off; wx <= b.x + b.w + 28; wx += 56) {
              for (const rr of [24, 17, 10]) {
                g.beginPath(); g.arc(wx, wy, rr, Math.PI, 0, false); g.stroke();
              }
            }
          }
          g.restore();

          // Origami crane crimson head, slender neck, tail & gilded geometric fold-crease lines framing the 3 real cutouts!
          g.strokeStyle = '#C23828'; g.lineWidth = 2.4;
          g.beginPath();
          // Slender folded neck & origami beak
          g.moveTo(288, 224); g.lineTo(246, 152); g.lineTo(214, 168); g.lineTo(246, 174); g.lineTo(272, 240);
          // Folded tail crest
          g.moveTo(312, 224); g.lineTo(354, 154); g.lineTo(340, 236);
          g.stroke();
          g.fillStyle = '#C23828';
          g.beginPath(); g.moveTo(246, 152); g.lineTo(214, 168); g.lineTo(246, 174); g.closePath(); g.fill();
          // Gold-foil crease guidelines
          g.strokeStyle = '#C89B42'; g.lineWidth = 1.4; g.setLineDash([5, 4]);
          g.beginPath(); g.moveTo(140, 128); g.lineTo(300, 366); g.lineTo(460, 128); g.stroke();
          g.setLineDash([]);

          // Indigo Japanese frame hairline & bottom denomination
          g.strokeStyle = '#2B4C72'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);
          drawPostalText(g, '日本郵便   NIPPON', b.x + 28, b.y + b.h - 46, { align: 'left', color: '#182A3D', font: 'bold 17px "Songti SC", Georgia, serif' });
          drawPostalText(g, '120', b.x + b.w - 30, b.y + b.h - 46, { align: 'right', color: '#C23828', font: 'bold 28px Georgia, serif' });
          drawPlateImprint(g, '伝統和紙 · 折り鶴透かし', 'TOKYO', b.x + 28, b.x + b.w - 28, b.y + b.h - 18, '#52687E');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #38 · 英国维多利亚灯塔高面值铜版票 (Vertical-Right Royal Blue + Luminous Left Lighthouse!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_38', name: '英国灯塔高面值铜版票', layout: 'vertical_right', shape: 'vright_uk_lighthouse',
    pal: { dark: true, ink: '#F7F4EA', muted: '#B8CDE6', acc: '#E6BE68' },
    render(ctx, rng, pal, U) {
      const perfin = makePerfinGrid(114, 152, [
        '#.#.#',
        '#####',
        '.###.',
        '#####',
      ], 13, 3.5);
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F7F4EC', seed: 3838,
        perfin,
        postmark: { type: 'wavy_killer', cx: 142, cy: 598, r: 52, rot: 0.15, color: '#0B1220', alpha: 0.56, top: 'PLYMOUTH', bot: 'DEVON', date: '9 OC 1913', dir: 1, seed: 3839 },
        drawPlate(g, b) {
          // Royal deep ultramarine right vertical column (`vertical_right`), luminous pale-engraved Eddystone Lighthouse filling left 66%!
          drawEngravedBackdrop(g, b, '#132A54', '#729BD4', 0.16, U);

          // Luminous pale-ivory copperplate Atlantic & towering Lighthouse panel on LEFT (`x=56..406, y=56..668`)!
          g.save();
          g.fillStyle = '#EEF1F6';
          g.fillRect(b.x + 16, b.y + 18, 350, b.h - 76);
          drawSkyEngraving(g, b.x + 16, b.y + 18, 350, 380, '#1B3E78', 0.24, 0.05, 4.0, U);
          // Dramatic blue-engraved beacon searchlight cone fanning left & right!
          g.fillStyle = 'rgba(230,190,104,0.28)';
          g.beginPath(); g.moveTo(234, 174); g.lineTo(b.x + 16, 108); g.lineTo(b.x + 16, 224); g.closePath(); g.fill();
          g.beginPath(); g.moveTo(234, 174); g.lineTo(406, 118); g.lineTo(406, 220); g.closePath(); g.fill();
          // Tall granite Eddystone Lighthouse soaring vertically!
          g.fillStyle = '#132A54';
          g.beginPath(); g.moveTo(208, 206); g.lineTo(260, 206); g.lineTo(286, 530); g.lineTo(182, 530); g.closePath(); g.fill();
          g.fillStyle = '#F2EFE4';
          g.fillRect(202, 260, 64, 34);
          g.fillRect(194, 348, 80, 38);
          g.fillRect(188, 444, 92, 36);
          // Lantern house & cupola
          g.fillStyle = '#E6BE68'; g.fillRect(216, 158, 36, 40);
          g.fillStyle = '#132A54'; g.fillRect(200, 198, 68, 10);
          g.beginPath(); g.arc(234, 158, 20, Math.PI, 0, false); g.fill();
          // Surging foaming ultramarine sea waves at base (`y=520..652`)
          g.fillStyle = '#132A54';
          g.fillRect(b.x + 16, 534, 350, 124);
          for (let wy = 548; wy < 646; wy += 12) {
            g.strokeStyle = wy % 24 === 0 ? 'rgba(242,246,252,0.78)' : 'rgba(130,168,218,0.48)';
            g.lineWidth = 1.8;
            g.beginPath();
            for (let wx = b.x + 24; wx <= 398; wx += 14) {
              const dy = Math.sin(wx * 0.08 + wy * 0.25) * 4.5;
              if (wx === b.x + 24) g.moveTo(wx, wy + dy); else g.lineTo(wx, wy + dy);
            }
            g.stroke();
          }
          g.strokeStyle = '#E6BE68'; g.lineWidth = 2.2;
          g.strokeRect(b.x + 16, b.y + 18, 350, b.h - 76);
          g.restore();

          g.strokeStyle = '#E4EAF4'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);
          drawValueTablet(g, 482, b.y + b.h - 76, 74, 42, '2/-', { shape: 'oval', bg: '#1B3C73', border: '#E6BE68', fg: '#FAF4E4', font: 'bold 20px Georgia, serif' });
          drawPostalText(g, 'POSTAGE · TWO SHILLINGS', 230, b.y + b.h - 30, { color: '#F2F4F8', font: 'bold 14px Georgia, serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #39 · 双孔档案挂号海图票 (Hydrographic Archive Chart + Twin Left Binder Holes!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_39', name: '双孔档案灯塔海图票', layout: 'stamp_bottom', shape: 'binder_hydrographic',
    pal: { dark: false, ink: '#162A3A', muted: '#4D6678', acc: '#B8392A' },
    render(ctx, rng, pal, U) {
      // 2 prominent real alpha=0 left-margin archive binder holes cleanly above stamp_bottom!
      const cuts = [
        { type: 'circle', cx: 74, cy: 172, r: 21 },
        { type: 'circle', cx: 74, cy: 332, r: 21 },
      ];
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F6F3EA', seed: 3939,
        cutouts: cuts, cutRimColor: '#2E5670',
        postmark: { type: 'wavy_killer', cx: 468, cy: 138, r: 48, rot: 0.14, color: '#162838', alpha: 0.52, top: 'BREST · PORT', bot: 'HYDROGRAPHIE', date: '24.VI.1951', dir: -1, seed: 3940 },
        drawPlate(g, b) {
          g.fillStyle = '#F2EFE4';
          g.fillRect(b.x, b.y, b.w, b.h);
          // Archive binder spine rule separating left punch margin (`x=40..112`) from hydrographic map plate (`x=118..556`)!
          g.fillStyle = '#E4DEC8';
          g.fillRect(b.x, b.y, 72, 404);
          g.strokeStyle = '#2B516B'; g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(114, b.y + 8); g.lineTo(114, 412); g.stroke();
          // Brass reinforcement rings around twin binder holes
          g.strokeStyle = '#8C6234'; g.lineWidth = 4.5;
          g.beginPath(); g.arc(74, 172, 26, 0, Math.PI * 2); g.arc(74, 332, 26, 0, Math.PI * 2); g.stroke();

          // Detailed Engraved Deep Slate-Navy Hydrographic Chart in upper-right map plate (`x=122..546, y=54..410`)!
          g.save();
          g.beginPath(); g.rect(122, 54, 424, 356); g.clip();
          g.fillStyle = '#1B3A4E';
          g.fillRect(122, 54, 424, 356);
          // Fine hydrographic rhumb lines in pale ivory
          g.strokeStyle = 'rgba(232,240,244,0.22)'; g.lineWidth = 1.0;
          for (let i = 0; i < 16; i++) {
            const a = (i * Math.PI) / 8;
            g.beginPath(); g.moveTo(382, 268); g.lineTo(382 + Math.cos(a) * 320, 268 + Math.sin(a) * 320); g.stroke();
          }
          // Engraved pale parchment Brittany coastline peninsula
          g.fillStyle = '#E6DEC4'; g.strokeStyle = '#FAF6EA'; g.lineWidth = 2.0;
          g.beginPath();
          g.moveTo(122, 130); g.bezierCurveTo(186, 136, 224, 198, 256, 232);
          g.bezierCurveTo(212, 264, 178, 312, 196, 378); g.lineTo(122, 378); g.closePath();
          g.fill(); g.stroke();
          // Bathymetry dashed shoal contours
          g.strokeStyle = 'rgba(220,236,244,0.52)'; g.setLineDash([4, 4]);
          for (let off = 18; off <= 54; off += 18) {
            g.beginPath(); g.moveTo(122, 130 - off * 0.5); g.bezierCurveTo(200 + off, 140, 246 + off, 210, 274 + off, 240); g.bezierCurveTo(228 + off, 278, 212 + off, 340, 224 + off, 396); g.stroke();
          }
          g.setLineDash([]);
          // Luminous Mariner's Compass Rose at (382, 268)
          g.save(); g.translate(382, 268);
          g.strokeStyle = '#F2EFE4'; g.lineWidth = 1.8;
          g.beginPath(); g.arc(0, 0, 62, 0, Math.PI * 2); g.stroke();
          g.beginPath(); g.arc(0, 0, 52, 0, Math.PI * 2); g.stroke();
          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const len = i % 2 === 0 ? 52 : 34;
            g.fillStyle = i === 6 ? '#E05A48' : '#F2EFE4';
            g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - 0.16) * 10, Math.sin(a - 0.16) * 10); g.lineTo(Math.cos(a) * len, Math.sin(a) * len); g.closePath(); g.fill();
          }
          g.restore();
          g.fillStyle = '#D4E6F0'; g.font = 'bold 11px "Courier New", monospace';
          for (const [nx, ny, val] of [[292, 154, '42m'], [348, 178, '68m'], [274, 344, '19m'], [456, 356, '85m'], [486, 228, '54m']]) {
            g.fillText(val, nx, ny);
          }
          g.restore();
          g.strokeStyle = '#1D3E54'; g.lineWidth = 1.8;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);
          g.strokeRect(122, 54, 424, 356);

          drawPostalText(g, 'HYDROGRAPHIE MARINE · 1F50', 300, b.y + b.h - 46, { color: '#162A3A', font: 'bold 15px Georgia, serif' });
          drawPlateImprint(g, 'CARTE ARCHIVE · № 39', 'SERVICE HYDROGRAPHIQUE', b.x + 24, b.x + b.w - 24, b.y + b.h - 18, '#546E80');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #40 · 中国传统海棠四瓣花窗镂空邮票 (China Begonia Quatrefoil Garden Window!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_40', name: '海棠花窗园林镂空票', layout: 'stamp_bottom', shape: 'begonia_suzhou_window',
    pal: { dark: true, ink: '#F5F2E6', muted: '#C4D9CE', acc: '#E5BE6C' },
    render(ctx, rng, pal, U) {
      // Iconic Suzhou Garden quatrefoil lattice leak-window real alpha=0 cutouts in upper lobe!
      const cuts = [
        { type: 'quatrefoil', cx: 300, cy: 230, r: 74 },
        { type: 'circle', cx: 176, cy: 230, r: 22 },
        { type: 'circle', cx: 424, cy: 230, r: 22 },
      ];
      composeStamp(ctx, {
        sil: 'begonia_fine', paper: '#F7F4EA', seed: 4040,
        cutouts: cuts, cutRimColor: '#E5BE6C',
        postmark: { type: 'double_ring_cn', cx: 448, cy: 138, r: 46, rot: 0.14, color: '#0E1C18', alpha: 0.5, top: '江苏 · 苏州', bot: 'SUZHOU', date: '1984.10.25', seed: 4041 },
        drawPlate(g, b, sil) {
          // Deep Suzhou celadon-jade ink plate
          g.fillStyle = '#183C36';
          g.fillRect(0, 0, W, H);
          drawSkyEngraving(g, 40, 40, 520, 676, '#6FA89C', 0.14, 0.08, 4.8, U);

          // Begonia quatrefoil inner gilded garden-frame rules
          g.strokeStyle = '#E5BE6C'; g.lineWidth = 2.4;
          tracePts(g, insetClosedPoly(sil.innerPts, 9)); g.stroke();
          g.strokeStyle = 'rgba(229,190,108,0.48)'; g.lineWidth = 1.1;
          tracePts(g, insetClosedPoly(sil.innerPts, 17)); g.stroke();

          // Suzhou timber latticework beams (冰裂纹/花窗格) radiating from the real quatrefoil window!
          g.strokeStyle = 'rgba(232,196,120,0.68)'; g.lineWidth = 2.2;
          g.beginPath();
          g.moveTo(106, 230); g.lineTo(494, 230);
          g.moveTo(300, 108); g.lineTo(300, 396);
          g.moveTo(164, 134); g.lineTo(436, 330);
          g.moveTo(436, 134); g.lineTo(164, 330);
          g.stroke();
          // Decorative bamboo silhouettes softly flanking upper corners
          g.strokeStyle = 'rgba(182,216,204,0.48)'; g.lineWidth = 2.0;
          g.beginPath(); g.moveTo(118, 386); g.quadraticCurveTo(132, 260, 124, 144); g.stroke();
          g.beginPath(); g.moveTo(482, 386); g.quadraticCurveTo(468, 260, 476, 144); g.stroke();
          // Subtle cornice beam dividing upper leak-window from lower calligraphy field
          g.strokeStyle = '#E5BE6C'; g.lineWidth = 1.8;
          g.beginPath(); g.moveTo(92, 406); g.lineTo(508, 406); g.stroke();

          drawPostalText(g, '中国邮政 · 苏州园林', 300, 86, { color: '#F5E4B8', font: 'bold 16px "Songti SC", serif' });
          drawPostalText(g, '80分  ·  CHINA', 300, 672, { color: '#F2CE7E', font: 'bold 17px Georgia, "Songti SC", serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #41 · 青花瓷纹缠枝莲八角异形邮票 (Ming Blue-and-White Porcelain Octagon!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_41', name: '青花缠枝莲八角瓷票', layout: 'stamp_mid', shape: 'octagon_porcelain_cn',
    pal: { dark: false, ink: '#132D58', muted: '#466898', acc: '#B83428' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'octagon_fine', paper: '#F7F8FA', seed: 4141,
        postmark: { type: 'double_ring_cn', cx: 454, cy: 174, r: 46, rot: 0.16, color: '#142646', alpha: 0.44, top: '江西 · 景德镇', bot: 'JINGDEZHEN', date: '1999.10.1', seed: 4142 },
        drawPlate(g, b, sil) {
          // Glazed Jingdezhen porcelain white ground
          g.fillStyle = '#F4F6F9';
          g.fillRect(0, 0, W, H);
          // Ming Cobalt-Blue octagonal ruyi & double-ring border
          g.strokeStyle = '#1B4584'; g.lineWidth = 4.2;
          tracePts(g, insetClosedPoly(sil.innerPts, 8)); g.stroke();
          g.strokeStyle = '#3B6CB4'; g.lineWidth = 1.4;
          tracePts(g, insetClosedPoly(sil.innerPts, 18)); g.stroke();

          // Traditional Ming Blue-and-White Scrolling Lotus Tendrils (青花缠枝莲) in upper & lower bands!
          const drawBlueLotus = (cx, cy, sc) => {
            g.save(); g.translate(cx, cy); g.scale(sc, sc);
            // Symmetrical cobalt-blue scrolling vines
            g.strokeStyle = '#1B4584'; g.lineWidth = 2.6;
            for (const s of [-1, 1]) {
              g.beginPath();
              g.moveTo(0, 12);
              g.bezierCurveTo(s * 42, -36, s * 96, 48, s * 144, -8);
              g.bezierCurveTo(s * 168, -32, s * 194, 18, s * 168, 34);
              g.stroke();
              // Scrolling acanthus cobalt leaves
              for (const [lx, ly, lr] of [[s * 68, -12, 16], [s * 116, 16, 14], [s * 156, -16, 12]]) {
                g.fillStyle = '#2B5B9E';
                g.beginPath(); g.ellipse(lx, ly, lr, lr * 0.45, s * 0.5, 0, Math.PI * 2); g.fill();
              }
            }
            // Central cobalt blooming lotus blossom (缠枝莲心)
            for (let p = -3; p <= 3; p++) {
              const a = p * 0.34;
              g.fillStyle = Math.abs(p) % 2 === 0 ? '#1B4584' : '#4E7EC2';
              g.save(); g.rotate(a);
              g.beginPath(); g.moveTo(0, 8); g.quadraticCurveTo(14, -18, 0, -42); g.quadraticCurveTo(-14, -18, 0, 8); g.closePath(); g.fill();
              g.restore();
            }
            g.fillStyle = '#F4F6F9'; g.beginPath(); g.arc(0, -6, 8, 0, Math.PI * 2); g.fill();
            g.strokeStyle = '#1B4584'; g.lineWidth = 1.6; g.stroke();
            g.restore();
          };
          drawBlueLotus(300, 178, 1.0);
          drawBlueLotus(300, 576, 0.96);

          // Classic Qinghua porcelain ruyi-lappet divider bars framing center cartouche (`stamp_mid`)!
          g.strokeStyle = '#1B4584'; g.lineWidth = 2.0;
          g.beginPath(); g.moveTo(96, 268); g.lineTo(504, 268); g.moveTo(96, 488); g.lineTo(504, 488); g.stroke();
          for (let rx = 120; rx <= 480; rx += 36) {
            g.beginPath(); g.arc(rx, 268, 10, Math.PI, 0, false); g.stroke();
            g.beginPath(); g.arc(rx, 488, 10, 0, Math.PI, false); g.stroke();
          }

          drawPostalText(g, '中国邮政  ·  景德镇青花', 300, 92, { color: '#1B4584', font: 'bold 16px "Songti SC", serif' });
          drawPostalText(g, '1.50元  ·  CHINA', 300, 668, { color: '#B83428', font: 'bold 18px Georgia, "Songti SC", serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #42 · 德国魏玛/包豪斯几何版画航空票 (DEUTSCHE LUFTPOST + Right Punch Holes!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_42', name: '包豪斯航空版画打孔票', layout: 'stamp_bottom', shape: 'rect_bauhaus_punch',
    pal: { dark: false, ink: '#171716', muted: '#524F4A', acc: '#C83223' },
    render(ctx, rng, pal, U) {
      // Real alpha=0 right-edge inspection punch notch + twin cancellation drill holes!
      const cuts = [
        { type: 'circle', cx: 580, cy: 212, r: 22 },
        { type: 'circle', cx: 526, cy: 174, r: 9 },
        { type: 'circle', cx: 526, cy: 250, r: 9 },
      ];
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F6F1E2', seed: 4242,
        cutouts: cuts, cutRimColor: '#1E1D1B',
        postmark: { type: 'wavy_killer', cx: 124, cy: 146, r: 48, rot: -0.22, color: '#171716', alpha: 0.56, top: 'BERLIN C2', bot: 'LUFTPOST', date: '1928.9.4', dir: 1, seed: 4243 },
        drawPlate(g, b) {
          // 1920s Weimar warm newsprint cream ground
          g.fillStyle = '#F2EBD8';
          g.fillRect(b.x, b.y, b.w, b.h);
          // Crisp Bauhaus structural black outer frame
          g.strokeStyle = '#181817'; g.lineWidth = 4.0;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);

          // Bold High-Contrast Weimar Bauhaus Black/Vermilion/Ochre Constructivist Print in upper plate (`y=48..416`)!
          g.save();
          g.beginPath(); g.rect(b.x + 14, b.y + 14, b.w - 28, 392); g.clip();
          // Stark black left Constructivist block + bold vermilion right panel!
          g.fillStyle = '#181817';
          g.fillRect(b.x + 14, b.y + 14, 240, 392);
          g.fillStyle = '#C83223';
          g.fillRect(b.x + 254, b.y + 14, b.w - 268, 210);
          g.fillStyle = '#D9A026';
          g.beginPath(); g.moveTo(b.x + 14, 346); g.lineTo(486, 124); g.lineTo(526, 206); g.lineTo(b.x + 14, 406); g.closePath(); g.fill();
          // Stark white & black modernist airfoil piercing across the two color planes!
          g.fillStyle = '#F2EBD8';
          g.beginPath(); g.moveTo(118, 232); g.lineTo(446, 138); g.lineTo(414, 174); g.lineTo(106, 256); g.closePath(); g.fill();
          g.fillStyle = '#181817';
          g.beginPath(); g.moveTo(192, 276); g.lineTo(430, 210); g.lineTo(408, 238); g.lineTo(176, 296); g.closePath(); g.fill();
          g.fillRect(b.x + 14, 396, b.w - 28, 8);
          drawPostalText(g, 'DEUTSCHE', 164, b.y + 52, { color: '#F2EBD8', font: '900 20px "Arial Black", Impact, sans-serif' });
          drawPostalText(g, 'LUFTPOST', 410, b.y + 52, { color: '#F2EBD8', font: '900 20px "Arial Black", Impact, sans-serif' });
          g.restore();

          // Bold Weimar Bauhaus bottom denomination bar
          g.fillStyle = '#181817';
          g.fillRect(b.x + 18, b.y + b.h - 68, 112, 44);
          drawPostalText(g, '50 Pf', b.x + 74, b.y + b.h - 46, { color: '#F5EEDB', font: '900 22px "Arial Black", sans-serif' });
          drawPostalText(g, 'DEUTSCHES REICH · 1928', 356, b.y + b.h - 46, { color: '#181817', font: 'bold 15px Arial, sans-serif' });
          drawPlateImprint(g, 'REICHSDRUCKEREI BERLIN', 'WEIMAR', b.x + 22, b.x + b.w - 22, b.y + b.h - 14, '#524F4A');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #43 · 江户锦鲤与水波工笔邮票（带真实左侧手撕毛边纸纤维！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_43', name: '江户锦鲤手撕和纸票', layout: 'stamp_bottom', shape: 'torn_left_koi',
    pal: { dark: false, ink: '#1B2428', muted: '#526268', acc: '#C63826' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'torn_left', paper: '#F5EFE2', xuan: true, seed: 4343,
        postmark: { type: 'jp_comb', cx: 468, cy: 136, r: 48, rot: -0.14, color: '#1D2428', alpha: 0.48, top: '大阪中央', bot: 'OSAKA', date: '62.7.14', dir: -1, seed: 4344 },
        drawPlate(g, b) {
          // Warm handmade mulberry washi paper
          g.fillStyle = '#F2ECE0';
          g.fillRect(b.x, b.y, b.w, b.h);
          g.strokeStyle = '#3A5866'; g.lineWidth = 1.8;
          g.strokeRect(b.x + 6, b.y + 8, b.w - 14, b.h - 16);

          // Swirling concentric Edo water ripples & two graceful gliding Nishikigoi Koi (y=72..414)!
          g.save();
          // Soft translucent pond-blue water wash in upper half
          const wg = g.createRadialGradient(314, 240, 20, 314, 240, 220);
          wg.addColorStop(0, 'rgba(130,174,188,0.28)'); wg.addColorStop(1, 'rgba(242,236,224,0)');
          g.fillStyle = wg; g.fillRect(b.x + 12, b.y + 12, b.w - 24, 396);
          // Concentric delicate water ripple rings
          g.strokeStyle = 'rgba(58,104,124,0.34)'; g.lineWidth = 1.3;
          for (const [rx, ry, rr] of [[248, 224, 72], [248, 224, 108], [386, 286, 54], [386, 286, 86]]) {
            g.beginPath(); g.ellipse(rx, ry, rr, rr * 0.68, 0.2, 0, Math.PI * 2); g.stroke();
          }

          // Expressive Gongbi/Edo Koi helper
          const drawKoi = (kx, ky, rot, sc, bodyCol, spotCol) => {
            g.save(); g.translate(kx, ky); g.rotate(rot); g.scale(sc, sc);
            // Flowing forked tail & pectoral fins
            g.fillStyle = U.rgba(bodyCol, 0.72);
            g.beginPath(); g.moveTo(-66, 0); g.quadraticCurveTo(-98, -28, -112, -16); g.quadraticCurveTo(-92, 0, -112, 18); g.quadraticCurveTo(-96, 28, -66, 0); g.fill();
            g.beginPath(); g.moveTo(14, -14); g.quadraticCurveTo(-6, -48, -28, -32); g.quadraticCurveTo(-12, -18, -4, -12); g.fill();
            g.beginPath(); g.moveTo(14, 14); g.quadraticCurveTo(-6, 48, -28, 32); g.quadraticCurveTo(-12, 18, -4, 12); g.fill();
            // Graceful S-curved koi body
            g.fillStyle = bodyCol; g.strokeStyle = '#1E2428'; g.lineWidth = 1.6;
            g.beginPath();
            g.moveTo(56, 0);
            g.bezierCurveTo(36, -24, -22, -26, -70, 0);
            g.bezierCurveTo(-22, 26, 36, 24, 56, 0);
            g.closePath(); g.fill(); g.stroke();
            // Kohaku / Sanke mottled vermilion/ink markings
            g.fillStyle = spotCol;
            g.beginPath(); g.ellipse(22, -4, 18, 12, 0.2, 0, Math.PI * 2); g.fill();
            g.beginPath(); g.ellipse(-20, 5, 16, 10, -0.3, 0, Math.PI * 2); g.fill();
            // Whiskers & eye
            g.fillStyle = '#111'; g.beginPath(); g.arc(40, -7, 2.5, 0, Math.PI * 2); g.arc(40, 7, 2.5, 0, Math.PI * 2); g.fill();
            g.restore();
          };
          drawKoi(268, 214, -0.42, 1.12, '#FAF5EA', '#C63826');
          drawKoi(378, 304, 2.58, 0.94, '#C63826', '#1F2428');
          // Floating green duckweed leaves
          g.fillStyle = '#4B7858';
          for (const [dx, dy, dr] of [[168, 142, 10], [186, 152, 7], [444, 206, 9], [462, 218, 6]]) {
            g.beginPath(); g.arc(dx, dy, dr, 0.3, Math.PI * 1.9); g.lineTo(dx, dy); g.closePath(); g.fill();
          }
          g.restore();

          drawRedSeal(g, b.x + 24, b.y + 28, 28, '鯉', U);
          drawPostalText(g, '日本郵便 · NIPPON', b.x + 24, b.y + b.h - 46, { align: 'left', color: '#1B2428', font: 'bold 16px "Songti SC", Georgia, serif' });
          drawPostalText(g, '63', b.x + b.w - 26, b.y + b.h - 46, { align: 'right', color: '#C63826', font: 'bold 28px Georgia, serif' });
          drawPlateImprint(g, '江戸錦絵 · 手漉和紙', 'OSAKA', b.x + 24, b.x + b.w - 24, b.y + b.h - 18, '#586A70');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #44 · 斜切平行四边形特快专递航空票（带右侧检票咬口！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_44', name: '斜切特快航空钳咬票', layout: 'stamp_mid', shape: 'slant_express_air',
    pal: { dark: true, ink: '#FAF6EC', muted: '#B8CCE0', acc: '#E64838' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'slant_fine', paper: '#F7F4EC', seed: 4444,
        postmark: { type: 'par_avion_box', cx: 342, cy: 146, rot: -0.06, color: '#0A1320', alpha: 0.45, top: 'EXPRESS', date: 'PAR AVION', seed: 4445 },
        drawPlate(g, b, sil) {
          g.fillStyle = '#14263E';
          g.fillRect(0, 0, W, H);
          // Dynamic scarlet & silver slanted speed-frame following the parallelogram silhouette!
          g.strokeStyle = '#E04638'; g.lineWidth = 4.2;
          tracePts(g, insetClosedPoly(sil.innerPts, 9)); g.stroke();
          g.strokeStyle = '#DCE6F2'; g.lineWidth = 1.4;
          tracePts(g, insetClosedPoly(sil.innerPts, 18)); g.stroke();

          // Dynamic aerodynamic engraved speed-streaks & twin silver wings top & bottom (outside stamp_mid!)
          g.save();
          // Upper engraved silver-wing jet/propeller motif (y=116..268)
          for (let sy = 152; sy <= 246; sy += 16) {
            g.strokeStyle = sy % 32 === 0 ? 'rgba(232,240,248,0.52)' : 'rgba(224,70,56,0.58)';
            g.lineWidth = sy % 32 === 0 ? 2.2 : 1.5;
            g.beginPath(); g.moveTo(114, sy + 18); g.lineTo(488, sy - 26); g.stroke();
          }
          // Sleek Art-Deco swept silver monoplane silhouette slicing diagonally upward-right!
          g.fillStyle = '#F2F4F8';
          g.beginPath();
          g.moveTo(166, 224); g.lineTo(434, 152); g.lineTo(396, 192); g.lineTo(206, 246); g.closePath(); g.fill();
          g.fillStyle = '#E04638';
          g.beginPath(); g.moveTo(264, 196); g.lineTo(352, 118); g.lineTo(372, 128); g.lineTo(312, 192); g.closePath(); g.fill();

          // Lower aerodynamic chevron stripes & denomination (y=502..674)
          for (let cy = 516; cy <= 576; cy += 20) {
            g.strokeStyle = 'rgba(220,232,244,0.34)'; g.lineWidth = 2.0;
            g.beginPath(); g.moveTo(96, cy); g.lineTo(468, cy); g.stroke();
          }
          drawPostalText(g, 'EXPRESS  ·  PAR AVION', 286, 616, { color: '#F5EFE0', font: 'italic bold 17px Georgia, serif' });
          drawPostalText(g, 'POSTES  ·  3F00', 280, 650, { color: '#F06A5B', font: 'bold 20px Georgia, serif' });
          g.restore();

          // Subtle horizontal hairlines framing stamp_mid
          g.strokeStyle = 'rgba(220,230,242,0.42)'; g.lineWidth = 1.1;
          g.beginPath(); g.moveTo(108, 276); g.lineTo(494, 276); g.moveTo(94, 480); g.lineTo(480, 480); g.stroke();
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #45 · 奥地利式激光镂空音乐/提琴F孔纪念票 (Sculpted Violin-Waist Silhouette + Twin F-Holes!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_45', name: '提琴F孔激光音乐票', layout: 'stamp_bottom', shape: 'violin_waist_fholes',
    pal: { dark: true, ink: '#FAF2DF', muted: '#DFC5AE', acc: '#E6BC64' },
    render(ctx, rng, pal, U) {
      const cuts = [
        { type: 'fhole', cx: 204, cy: 256, s: 1.62, flip: 1 },
        { type: 'fhole', cx: 396, cy: 256, s: 1.62, flip: -1 },
      ];
      composeStamp(ctx, {
        sil: 'violin_waist_fine', paper: '#F7F2E6', seed: 4545,
        cutouts: cuts, cutRimColor: '#E6BC64',
        postmark: { type: 'wavy_killer', cx: 448, cy: 132, r: 46, rot: -0.15, color: '#140808', alpha: 0.54, top: 'SALZBURG', bot: 'MUSIKFEST', date: '27.I.1991', dir: -1, seed: 4546 },
        drawPlate(g, b, sil) {
          // Warm golden-amber Stradivarius sunburst violin lacquer fading to deep Cremona burgundy!
          const vGrad = g.createRadialGradient(300, 250, 30, 300, 380, 360);
          vGrad.addColorStop(0, '#9E4224'); vGrad.addColorStop(0.5, '#641D22'); vGrad.addColorStop(1, '#3A0E16');
          g.fillStyle = vGrad;
          g.fillRect(0, 0, W, H);
          // Warm flamed-maple wood-figure waves (tigering!)
          for (let yy = 40; yy < 720; yy += 12) {
            const gGrad = g.createLinearGradient(50, yy, 550, yy);
            const ph = Math.sin(yy * 0.06);
            gGrad.addColorStop(0, 'rgba(130,44,32,0.06)');
            gGrad.addColorStop(0.35 + ph * 0.1, 'rgba(220,130,68,0.22)');
            gGrad.addColorStop(0.65 - ph * 0.1, 'rgba(42,8,14,0.22)');
            gGrad.addColorStop(1, 'rgba(130,44,32,0.06)');
            g.fillStyle = gGrad;
            g.fillRect(40, yy, 520, 7);
          }

          // Sculpted ebony-and-gold inlaid violin purfling following the exact C-bout silhouette!
          g.strokeStyle = '#E6BC64'; g.lineWidth = 2.6;
          tracePts(g, insetClosedPoly(sil.innerPts, 8)); g.stroke();
          g.strokeStyle = '#1E080B'; g.lineWidth = 3.2;
          tracePts(g, insetClosedPoly(sil.innerPts, 14)); g.stroke();
          g.strokeStyle = '#E6BC64'; g.lineWidth = 1.0;
          tracePts(g, insetClosedPoly(sil.innerPts, 20)); g.stroke();

          g.save();
          // Ebony fingerboard extending from top
          g.fillStyle = '#1C090C'; g.strokeStyle = '#E6BC64'; g.lineWidth = 1.2;
          g.beginPath(); g.moveTo(274, 52); g.lineTo(326, 52); g.lineTo(334, 216); g.lineTo(266, 216); g.closePath(); g.fill(); g.stroke();
          // Carved maple bridge between the two real F-hole cutouts!
          g.fillStyle = '#F2D492'; g.strokeStyle = '#2B0D12'; g.lineWidth = 1.8;
          g.beginPath(); g.moveTo(260, 272); g.quadraticCurveTo(300, 254, 340, 272); g.lineTo(334, 296); g.lineTo(266, 296); g.closePath(); g.fill(); g.stroke();
          g.strokeStyle = '#F6DFA0'; g.lineWidth = 1.4;
          for (let i = 0; i < 4; i++) {
            const xTop = 282 + i * 12, xBot = 276 + i * 16;
            g.beginPath(); g.moveTo(xTop, 52); g.lineTo(xBot, 404); g.stroke();
          }
          g.strokeStyle = 'rgba(230,188,100,0.48)'; g.lineWidth = 1.1;
          for (let sy = 398; sy <= 414; sy += 4) {
            g.beginPath(); g.moveTo(96, sy); g.lineTo(504, sy); g.stroke();
          }
          g.restore();

          drawPostalText(g, 'ÖSTERREICH · MUSIK · 90', 300, 672, { color: '#F5DA96', font: 'bold 16px Georgia, serif' });
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #46 · 二十四节气·松竹梅工笔竖票（实寄右上缺2齿旧票 + 斜波浪戳！）
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_46', name: '二十四节气工笔竹缺齿票', layout: 'vertical_left', shape: 'rect_chipped_bamboo',
    pal: { dark: false, ink: '#1B2820', muted: '#4E6356', acc: '#B52D24' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F6F0E0', xuan: true, seed: 4646,
        // Authentic 2 missing/chipped teeth on upper-right edge!
        silOpts: { chipped: [{ edge: 0, t0: 0.78, t1: 0.87, depth: 19, seed: 4647 }] },
        postmark: { type: 'wavy_killer', cx: 454, cy: 598, r: 52, rot: -0.28, color: '#1F2420', alpha: 0.52, top: '浙江 · 绍兴', bot: 'SHAOXING', date: '2018.4.20', dir: -1, seed: 4648 },
        drawPlate(g, b) {
          // Warm Song-dynasty woven silk paper on vertical_left + rich celadon-jade garden panel on right 66%!
          g.fillStyle = '#F1E8D2';
          g.fillRect(b.x, b.y, b.w, b.h);
          // Deep Song celadon-jade vertical silk panel (`x=206..548, y=54..660`) behind luminous gongbi bamboo!
          g.fillStyle = '#244A3A';
          g.fillRect(204, b.y + 16, b.x + b.w - 218, b.h - 74);
          drawSkyEngraving(g, 204, b.y + 16, b.x + b.w - 218, b.h - 74, '#92C2AA', 0.16, 0.06, 4.8, U);
          g.strokeStyle = '#3E5B48'; g.lineWidth = 1.6;
          g.strokeRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);

          // Delicate Gongbi Fine-Line Luminous Jade-Ivory Bamboo Stalks & Crimson Plum Sprig on deep celadon panel!
          g.save();
          const drawBamboo = (xBot, xTop, w, col, nodeCol) => {
            const segs = 6;
            for (let i = 0; i < segs; i++) {
              const t0 = i / segs, t1 = (i + 1) / segs;
              const x0 = xBot + (xTop - xBot) * t0, y0 = 656 - t0 * 576;
              const x1 = xBot + (xTop - xBot) * t1, y1 = 656 - t1 * 576;
              g.strokeStyle = col; g.lineWidth = w * (1 - t0 * 0.28); g.lineCap = 'butt';
              g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1 - 3); g.stroke();
              g.strokeStyle = nodeCol; g.lineWidth = 2.4;
              g.beginPath(); g.moveTo(x1 - w * 0.65, y1); g.lineTo(x1 + w * 0.65, y1); g.stroke();
            }
          };
          drawBamboo(312, 344, 14, '#C8DEC8', '#F2ECD8');
          drawBamboo(416, 386, 11, '#98BEAA', '#DCEAD8');
          drawBamboo(474, 496, 8, '#729E88', '#C0D8C4');

          const drawLeaf = (lx, ly, ang, len, col) => {
            g.save(); g.translate(lx, ly); g.rotate(ang);
            g.fillStyle = col;
            g.beginPath();
            g.moveTo(0, 0); g.quadraticCurveTo(len * 0.35, -7, len, 0); g.quadraticCurveTo(len * 0.35, 7, 0, 0);
            g.closePath(); g.fill();
            g.restore();
          };
          const clusters = [
            [334, 212, -2.5, 86], [334, 212, -2.1, 74], [334, 212, -1.7, 68], [334, 212, 0.4, 82], [334, 212, 0.75, 72],
            [396, 326, -2.6, 78], [396, 326, -2.2, 66], [396, 326, 0.35, 84], [396, 326, 0.72, 68],
            [324, 462, -2.4, 80], [324, 462, -2.0, 68], [324, 462, 0.45, 76], [324, 462, 0.88, 62],
            [486, 166, -2.3, 66], [486, 166, -1.9, 54], [486, 166, 2.7, 72],
          ];
          for (const [cx, cy, ang, len] of clusters) {
            drawLeaf(cx, cy, ang, len, ang < 0 ? '#E4ECE0' : '#B2D2BE');
          }
          g.strokeStyle = '#18241C'; g.lineWidth = 2.6;
          g.beginPath(); g.moveTo(544, 434); g.quadraticCurveTo(446, 460, 356, 512); g.stroke();
          for (const [px, py] of [[494, 444], [446, 464], [398, 488], [364, 506]]) {
            g.fillStyle = '#D84434'; g.beginPath(); g.arc(px, py, 7.5, 0, Math.PI * 2); g.fill();
            g.fillStyle = '#FAF2D8'; g.beginPath(); g.arc(px, py, 2.4, 0, Math.PI * 2); g.fill();
          }
          g.restore();

          // Traditional vertical China Post seal & denomination cleanly at bottom-left
          drawRedSeal(g, b.x + 30, 560, 30, '谷', U);
          drawPostalText(g, '中国邮政', b.x + 30, b.y + b.h - 46, { align: 'left', color: '#1B2820', font: 'bold 17px "Songti SC", serif' });
          drawPostalText(g, '1.20元', b.x + b.w - 30, b.y + b.h - 46, { align: 'right', color: '#B52D24', font: 'bold 22px Georgia, "Songti SC", serif' });
          drawPlateImprint(g, '二十四节气 · 谷雨', 'CHINA (6-6)T', b.x + 30, b.x + b.w - 30, b.y + b.h - 18, '#546858');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #47 · 法国航空斜菱形雕刻票 (France 45° Diamond Par Avion Engraved!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_47', name: '法国航空菱形雕版票', layout: 'stamp_mid', shape: 'diamond_par_avion',
    pal: { dark: false, ink: '#142B52', muted: '#48648C', acc: '#C22C2C' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'diamond_fine', paper: '#F8F5EC', seed: 4747,
        postmark: { type: 'wavy_killer', cx: 382, cy: 202, r: 44, rot: 0.42, color: '#14223B', alpha: 0.46, top: 'LYON-AVION', bot: 'RHÔNE', date: '1952.6.8', dir: -1, seed: 4748 },
        drawPlate(g, b, sil) {
          g.fillStyle = '#F5F1E5';
          g.fillRect(0, 0, W, H);
          drawSkyEngraving(g, 20, 20, 560, 716, '#1E4684', 0.1, 0.08, 4.8, U);

          // French Tricolor Cobalt-Blue & Vermilion-Red 45° Diamond engraved rules!
          g.strokeStyle = '#1B4282'; g.lineWidth = 3.4;
          tracePts(g, insetClosedPoly(sil.innerPts, 8)); g.stroke();
          g.strokeStyle = '#C22C2C'; g.lineWidth = 2.0;
          tracePts(g, insetClosedPoly(sil.innerPts, 17)); g.stroke();
          g.strokeStyle = '#1B4282'; g.lineWidth = 1.0;
          tracePts(g, insetClosedPoly(sil.innerPts, 24)); g.stroke();

          // Upper engraved twin-propeller French mailplane wing & meridian rays (`y=116..270`)
          g.save();
          g.strokeStyle = 'rgba(27,66,130,0.34)'; g.lineWidth = 1.1;
          for (let i = -4; i <= 4; i++) {
            g.beginPath(); g.moveTo(300, 126); g.lineTo(300 + i * 34, 266); g.stroke();
          }
          // Stylized engraved French Air France winged seahorse / twin-prop chevron
          g.fillStyle = '#1B4282';
          g.beginPath(); g.moveTo(300, 152); g.lineTo(418, 224); g.lineTo(392, 238); g.lineTo(300, 184); g.lineTo(208, 238); g.lineTo(182, 224); g.closePath(); g.fill();
          g.fillStyle = '#C22C2C';
          g.beginPath(); g.moveTo(300, 188); g.lineTo(372, 236); g.lineTo(354, 246); g.lineTo(300, 212); g.lineTo(246, 246); g.lineTo(228, 236); g.closePath(); g.fill();
          drawPostalText(g, 'POSTES RF', 300, 134, { color: '#1B4282', font: 'bold 14px Georgia, serif' });

          // Lower diamond denomination & PAR AVION engraved chevron (`y=496..636`)
          g.strokeStyle = '#1B4282'; g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(156, 274); g.lineTo(444, 274); g.moveTo(156, 482); g.lineTo(444, 482); g.stroke();
          drawPostalText(g, 'P A R   A V I O N', 300, 514, { color: '#C22C2C', font: 'bold 16px Georgia, serif' });
          drawValueTablet(g, 300, 574, 72, 42, '5F', { shape: 'oval', bg: '#1B4282', border: '#C22C2C', fg: '#FAF5E8', font: 'bold 22px Georgia, serif' });
          g.restore();
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #48 · 昭和铁路/蒸汽机车纪念过桥连票 (Showa Railway Gutter Pair `过桥连票`!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_48', name: '昭和机车过桥连票', layout: 'stamp_mid', shape: 'gutter_pair_showa',
    pal: { dark: false, ink: '#1D252C', muted: '#54626E', acc: '#B83424' },
    render(ctx, rng, pal, U) {
      // TWO real horizontal alpha=0 perforation rows creating an authentic central bridge gutter (y=266..490)!
      const perfRows = [
        { x1: 30, y1: 266, x2: 570, y2: 266, pitch: 17.4, r: 4.1 },
        { x1: 30, y1: 490, x2: 570, y2: 490, pitch: 17.4, r: 4.1 },
      ];
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F7F3E7', fullPaperMode: true, seed: 4848,
        perfRows,
        postmark: { type: 'jp_comb', cx: 482, cy: 148, r: 46, rot: -0.15, color: '#1B2024', alpha: 0.48, top: '東京 · 鉄道', bot: 'SHOWA', date: '47.10.14', dir: -1, seed: 4849 },
        drawPlate(g, b) {
          // Authentic central gutter bridge (`y=266..490`) has delicate far-left/right railway track emblems & clean paper in stamp_mid!
          g.strokeStyle = 'rgba(42,62,78,0.34)'; g.lineWidth = 1.4;
          for (const gx of [62, 538]) {
            g.beginPath(); g.moveTo(gx - 8, 286); g.lineTo(gx - 8, 470); g.moveTo(gx + 8, 286); g.lineTo(gx + 8, 470); g.stroke();
            for (let gy = 294; gy <= 462; gy += 16) {
              g.beginPath(); g.moveTo(gx - 14, gy); g.lineTo(gx + 14, gy); g.stroke();
            }
          }

          // TOP MINIATURE STAMP (`x=42..558, y=40..250`): Showa D51 Steam Locomotive Engraved Stamp!
          const drawMiniStamp = (sy, mode) => {
            const sx = 42, sw = 516, sh = 210;
            g.save();
            g.beginPath(); g.rect(sx, sy, sw, sh); g.clip();
            g.fillStyle = mode === 'top' ? '#203B52' : '#2C4A3B';
            g.fillRect(sx, sy, sw, sh);
            drawSkyEngraving(g, sx, sy, sw, 110, '#E8EFEA', 0.24, 0.06, 4.0, U);
            g.strokeStyle = '#F0E8D4'; g.lineWidth = 2.0;
            g.strokeRect(sx + 6, sy + 6, sw - 12, sh - 12);

            if (mode === 'top') {
              // Engraved Japanese JNR Class D51 Steam Locomotive racing right-to-left!
              g.fillStyle = '#F2ECDC';
              g.fillRect(156, sy + 94, 198, 44); // boiler
              g.fillRect(354, sy + 72, 68, 66);  // cab
              g.fillRect(430, sy + 96, 84, 42);  // coal tender
              g.fillRect(172, sy + 66, 22, 28);  // funnel
              g.fillStyle = '#B83424';
              g.fillRect(156, sy + 132, 360, 8); // crimson running board stripe
              // Smoke deflectors & spoked driving wheels
              g.fillStyle = '#142636';
              g.fillRect(156, sy + 80, 34, 46);
              for (const wx of [192, 234, 276, 318, 382, 468]) {
                g.fillStyle = '#F2ECDC'; g.strokeStyle = '#142636'; g.lineWidth = 3.2;
                g.beginPath(); g.arc(wx, sy + 150, 15, 0, Math.PI * 2); g.fill(); g.stroke();
              }
              // Sweeping horizontal steam trail
              g.strokeStyle = 'rgba(242,236,220,0.62)'; g.lineWidth = 2.2;
              for (let k = 0; k < 4; k++) {
                g.beginPath(); g.moveTo(182, sy + 64); g.quadraticCurveTo(320, sy + 36 + k * 7, 536, sy + 50 + k * 6); g.stroke();
              }
              drawPostalText(g, '日本郵便 · 鉄道百年', sx + 20, sy + 28, { align: 'left', color: '#FAF4E4', font: 'bold 14px "Songti SC", serif' });
              drawPostalText(g, '20', sx + sw - 22, sy + 30, { align: 'right', color: '#F5CE72', font: 'bold 24px Georgia, serif' });
            } else {
              // Bottom miniature stamp: Showa Steel Arch Railway Bridge & Mountain Pass!
              g.fillStyle = '#182E23';
              g.beginPath(); g.moveTo(sx, sy + sh); g.lineTo(sx, sy + 104); g.lineTo(186, sy + 156); g.lineTo(414, sy + 156); g.lineTo(sx + sw, sy + 98); g.lineTo(sx + sw, sy + sh); g.closePath(); g.fill();
              // Steel truss arch bridge
              g.strokeStyle = '#F0E8D4'; g.lineWidth = 3.4;
              g.beginPath(); g.moveTo(sx + 12, sy + 116); g.lineTo(sx + sw - 12, sy + 116); g.stroke();
              g.beginPath(); g.moveTo(136, sy + 196); g.quadraticCurveTo(300, sy + 72, 464, sy + 196); g.stroke();
              g.lineWidth = 1.4;
              for (let vx = 166; vx <= 434; vx += 26) {
                g.beginPath(); g.moveTo(vx, sy + 116); g.lineTo(vx, sy + 158); g.stroke();
              }
              // Express passenger coaches crossing bridge
              g.fillStyle = '#E6B85C';
              for (let cx = 148; cx <= 388; cx += 80) g.fillRect(cx, sy + 96, 72, 18);
              drawPostalText(g, 'NIPPON · 過橋連票', sx + 20, sy + 28, { align: 'left', color: '#FAF4E4', font: 'bold 14px "Songti SC", Georgia, serif' });
              drawPostalText(g, '20', sx + sw - 22, sy + 30, { align: 'right', color: '#F5CE72', font: 'bold 24px Georgia, serif' });
            }
            g.restore();
          };
          drawMiniStamp(40, 'top');
          drawMiniStamp(506, 'bot');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #49 · 古塔折角缺齿实寄旧票 (3D Bottom-Left Dog-Ear Fold + Chipped Top + Double Cancel!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_49', name: '古塔折角缺齿实寄旧票', layout: 'stamp_top', shape: 'rect_dogear_pagoda',
    pal: { dark: true, ink: '#FAF2E0', muted: '#D4C8DC', acc: '#E8BD64' },
    render(ctx, rng, pal, U) {
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F5EDE0', seed: 4949,
        // Authentic chipped teeth on top edge + dramatic 3D bottom-left dog-ear fold exposing matte cream gum!
        silOpts: { chipped: [{ edge: 0, t0: 0.64, t1: 0.72, depth: 18, seed: 4950 }] },
        dogEar: { corner: 'bl', size: 146, gum: '#EAE0C6' },
        postmark: [
          { type: 'double_ring_cn', cx: 468, cy: 598, r: 52, rot: -0.22, color: '#140F18', alpha: 0.56, top: '山西 · 应县', bot: 'YINGXIAN', date: '1989.9.12', seed: 4951 },
          { type: 'wavy_killer', cx: 446, cy: 468, r: 44, rot: 0.12, color: '#1A1420', alpha: 0.42, top: '大同', bot: 'SHANXI', date: '89.9.13', dir: -1, seed: 4952 },
        ],
        drawPlate(g, b) {
          // Deep indigo-plum upper night sky (`stamp_top`) + luminous silver-ivory engraved pavilion courtyard below (`y=328..696`)!
          drawEngravedBackdrop(g, b, '#281E3B', '#8874A8', 0.14, U);
          // Luminous antique ivory engraved lower architectural scroll frame behind the Yingxian Pagoda!
          g.fillStyle = '#EFE6D2';
          g.fillRect(b.x + 26, 320, b.w - 52, b.y + b.h - 352);
          drawSkyEngraving(g, b.x + 26, 320, b.w - 52, 240, '#4A3666', 0.18, 0.04, 4.2, U);
          g.strokeStyle = '#E5BC68'; g.lineWidth = 2.0;
          g.strokeRect(b.x + 26, 320, b.w - 52, b.y + b.h - 352);
          drawGuillocheBorder(g, b.x + 8, b.y + 8, b.w - 16, b.h - 16, '#E5BC68', '#6B548C', 'keyfret', U);

          drawPostalText(g, '中国邮政  ·  古建木塔', 240, b.y + 40, { color: '#F2CE82', font: 'bold 16px "Songti SC", serif' });
          drawPostalText(g, '80分', b.x + b.w - 46, b.y + 40, { color: '#FAF2E0', font: 'bold 20px Georgia, "Songti SC", serif' });

          // Finely engraved Yingxian Seven-Tier Wooden Pagoda in deep indigo-plum ink against pale ivory!
          g.save();
          g.fillStyle = '#281E3B';
          g.fillRect(298, 330, 4, 30);
          g.beginPath(); g.arc(300, 344, 5, 0, Math.PI * 2); g.fill();
          for (let tier = 0; tier < 5; tier++) {
            const ty = 360 + tier * 54;
            const tw = 96 + tier * 32;
            g.fillStyle = '#4B366B'; g.strokeStyle = '#1E142D'; g.lineWidth = 1.4;
            g.fillRect(300 - tw * 0.36, ty + 18, tw * 0.72, 36);
            g.strokeRect(300 - tw * 0.36, ty + 18, tw * 0.72, 36);
            g.fillStyle = '#241838';
            g.beginPath();
            g.moveTo(300 - tw * 0.56, ty + 14);
            g.quadraticCurveTo(300 - tw * 0.25, ty + 16, 300, ty);
            g.quadraticCurveTo(300 + tw * 0.25, ty + 16, 300 + tw * 0.56, ty + 14);
            g.lineTo(300 + tw * 0.46, ty + 24);
            g.lineTo(300 - tw * 0.46, ty + 24);
            g.closePath(); g.fill();
            g.strokeStyle = '#E5BC68'; g.lineWidth = 1.1; g.stroke();
          }
          g.fillStyle = '#281E3B';
          g.fillRect(156, 630, 288, 32);
          drawCloudSwirl(g, 152, 412, 0.85, 'rgba(68,48,96,0.52)', 1.5);
          drawCloudSwirl(g, 456, 386, 0.82, 'rgba(68,48,96,0.52)', 1.5);
          g.restore();

          drawPlateImprint(g, '', '应县木塔 · 雕刻版', b.x + 152, b.x + b.w - 28, b.y + b.h - 18, '#E6D6F0');
        },
      }, U);
    },
  });

  // ───────────────────────────────────────────────────────────────────────────
  // #50 · 民国/早期航空加盖改值票 (Vintage Monochrome Biplane + Vermilion Overprint + Punches!)
  // ───────────────────────────────────────────────────────────────────────────
  PLATES.push({
    id: 'stamp_50', name: '民国航空加盖改值票', layout: 'stamp_bottom', shape: 'rect_surcharge_overprint',
    pal: { dark: false, ink: '#241C16', muted: '#645244', acc: '#C2261E' },
    render(ctx, rng, pal, U) {
      // 3 real alpha=0 inspection punch holes cleanly down upper-left margin!
      const cuts = [
        { type: 'circle', cx: 80, cy: 138, r: 9.5 },
        { type: 'circle', cx: 80, cy: 184, r: 9.5 },
        { type: 'circle', cx: 80, cy: 230, r: 9.5 },
      ];
      composeStamp(ctx, {
        sil: 'rect_fine', paper: '#F4EBDA', xuan: true, seed: 5050,
        cutouts: cuts, cutRimColor: '#524030',
        postmark: { type: 'double_ring_cn', cx: 466, cy: 146, r: 54, rot: -0.2, color: '#201812', alpha: 0.56, top: '上海 · 航空', bot: 'SHANGHAI', date: '1947.3.18', seed: 5051 },
        drawPlate(g, b) {
          // Aged sepia banknote paper monochrome intaglio base stamp
          drawEngravedBackdrop(g, b, '#EEE2CB', '#6E573E', 0.16, U);
          drawGuillocheBorder(g, b.x + 8, b.y + 8, b.w - 16, b.h - 16, '#4B3A28', '#876C4E', 'braid', U);
          drawPostalText(g, '中 華 郵 政   ·   航 空 郵 票', 300, b.y + 38, { color: '#3E2E1F', font: 'bold 16px "Songti SC", "SimSun", serif' });

          // Rich deep vintage sepia-brown intaglio Great Wall & mail-biplane base vignette (`y=72..404`) so the red surcharge pops!
          g.save();
          g.fillStyle = '#4B3624';
          g.fillRect(106, b.y + 66, b.w - 134, 326);
          drawSkyEngraving(g, 106, b.y + 66, b.w - 134, 210, '#E6D6B8', 0.24, 0.06, 3.8, U);
          g.strokeStyle = '#2B1D12'; g.lineWidth = 2.0;
          g.strokeRect(106, b.y + 66, b.w - 134, 326);

          g.fillStyle = '#2E1F13';
          g.beginPath(); g.moveTo(106, 392); g.lineTo(106, 328); g.quadraticCurveTo(240, 280, 360, 316); g.quadraticCurveTo(460, 286, 532, 318); g.lineTo(532, 392); g.closePath(); g.fill();
          g.fillStyle = '#E8D8B8';
          g.fillRect(356, 272, 44, 44);
          for (let cx = 356; cx <= 394; cx += 11) g.fillRect(cx, 264, 7, 8);
          // Luminous ivory vintage mail-plane soaring over the Great Wall
          g.fillStyle = '#F2E5C8';
          g.beginPath(); g.moveTo(186, 198); g.lineTo(418, 166); g.lineTo(408, 180); g.lineTo(192, 210); g.closePath(); g.fill();
          g.beginPath(); g.moveTo(212, 234); g.lineTo(392, 208); g.lineTo(384, 220); g.lineTo(218, 244); g.closePath(); g.fill();
          g.beginPath(); g.ellipse(302, 204, 20, 14, -0.14, 0, Math.PI * 2); g.fill();
          g.strokeStyle = '#F2E5C8'; g.lineWidth = 2.0;
          g.beginPath(); g.moveTo(248, 202); g.lineTo(248, 232); g.moveTo(356, 186); g.lineTo(356, 216); g.stroke();
          g.restore();

          // BOLD VERMILION LETTERPRESS OVERPRINT / SURCHARGE ("航空改值 · 拾圓") stamped crisply across mid-plate!
          g.save();
          g.translate(316, 294);
          g.rotate(-0.04);
          g.strokeStyle = '#C2261E'; g.lineWidth = 3.2;
          g.beginPath(); g.moveTo(-176, -34); g.lineTo(176, -34); g.moveTo(-176, 36); g.lineTo(176, 36); g.stroke();
          g.fillStyle = 'rgba(244,235,218,0.92)';
          g.fillRect(-176, -30, 352, 62);
          g.fillStyle = '#C2261E';
          g.font = 'bold 34px "Songti SC", "SimSun", serif';
          g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillText('航空改值 · 拾圓', 0, 2);
          g.restore();

          // Classic bottom-left original denomination crossed out with red surcharge bars + new value!
          drawValueTablet(g, b.x + 64, b.y + b.h - 46, 66, 36, '15分', { bg: '#E4D5B7', border: '#4B3A28', fg: '#4B3A28', font: 'bold 17px "Songti SC", serif' });
          g.strokeStyle = '#C2261E'; g.lineWidth = 2.6;
          g.beginPath(); g.moveTo(b.x + 34, b.y + b.h - 52); g.lineTo(b.x + 94, b.y + b.h - 40); g.moveTo(b.x + 34, b.y + b.h - 40); g.lineTo(b.x + 94, b.y + b.h - 52); g.stroke();
          drawPostalText(g, 'SURCHARGED · $10.00', 348, b.y + b.h - 46, { color: '#C2261E', font: 'bold 16px Georgia, serif' });
          drawPlateImprint(g, '大東書局印製', 'OVERPRINT 1947', b.x + 28, b.x + b.w - 28, b.y + b.h - 18, '#6B5640');
        },
      }, U);
    },
  });

  window.COVER_ARTISTS.stamp_journal = { plates: PLATES };
})();
