/* ═══════════════════════════════════════════════════════════════════════════
 * MoYue Cover Studio v6 · `brutal` (波普新粗野 / Neo-Brutalism & Street Zine)
 * 50 Bespoke Physical-Object & Tokyo/Swiss Street-Zine Covers (01..50)
 * Canvas: 600 x 756 | Strict Zero-Orb, Zero-Clone, WCAG >= 5.0:1 Safe Zones
 * ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const W = 600;
  const H = 756;

  // ── Neo-Brutalist Vector Craft Primitives ──────────────────────────────────
  function hardBox(ctx, U, x, y, w, h, fill, border = '#101014', shadow = '#101014', ox = 7, oy = 7, lw = 3.5, r = 0) {
    ctx.save();
    if (shadow && (ox || oy)) {
      ctx.fillStyle = shadow;
      if (r > 0) { U.drawRoundedRect(ctx, x + ox, y + oy, w, h, r); ctx.fill(); }
      else ctx.fillRect(x + ox, y + oy, w, h);
    }
    if (fill) {
      ctx.fillStyle = fill;
      if (r > 0) { U.drawRoundedRect(ctx, x, y, w, h, r); ctx.fill(); }
      else ctx.fillRect(x, y, w, h);
    }
    if (border && lw > 0) {
      ctx.strokeStyle = border;
      ctx.lineWidth = lw;
      if (r > 0) { U.drawRoundedRect(ctx, x, y, w, h, r); ctx.stroke(); }
      else ctx.strokeRect(x, y, w, h);
    }
    ctx.restore();
  }

  function safeRect(U, layout, padX = 14, padY = 10) {
    const z = U.SAFE_ZONES[layout] || U.SAFE_ZONES.bottom;
    const x = Math.max(10, z.x - padX);
    const y = Math.max(10, z.y - padY);
    const w = Math.min(W - x - 10, z.w + padX * 2);
    const h = Math.min(H - y - 10, z.h + padY * 2);
    return { x, y, w, h, z };
  }

  function drawCheckBand(ctx, x, y, w, h, cell, c1, c2) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = c1;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = c2;
    const cols = Math.ceil(w / cell) + 1;
    const rows = Math.ceil(h / cell) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if ((r + c) % 2 === 1) ctx.fillRect(x + c * cell, y + r * cell, cell, cell);
      }
    }
    ctx.restore();
  }

  function drawHazardStripe(ctx, x, y, w, h, stripeW, c1, c2, angleDeg = -45) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = c1;
    ctx.fillRect(x, y, w, h);
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((angleDeg * Math.PI) / 180);
    const span = Math.hypot(w, h) + stripeW * 4;
    ctx.fillStyle = c2;
    for (let px = -span; px < span; px += stripeW * 2) {
      ctx.fillRect(px, -span, stripeW, span * 2);
    }
    ctx.restore();
  }

  function drawMaskingTape(ctx, cx, cy, w, h, deg, fill, border = '#101014') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((deg * Math.PI) / 180);
    const teeth = Math.max(4, Math.round(h / 7));
    const th = h / teeth;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(w / 2, -h / 2);
    for (let i = 0; i < teeth; i++) {
      ctx.lineTo(w / 2 + (i % 2 === 0 ? 5 : -2), -h / 2 + (i + 0.5) * th);
      ctx.lineTo(w / 2, -h / 2 + (i + 1) * th);
    }
    ctx.lineTo(-w / 2, h / 2);
    for (let i = teeth - 1; i >= 0; i--) {
      ctx.lineTo(-w / 2 - (i % 2 === 0 ? 5 : -2), -h / 2 + (i + 0.5) * th);
      ctx.lineTo(-w / 2, -h / 2 + i * th);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawStarburst(ctx, cx, cy, rOut, rIn, spikes, fill, stroke = '#101014', lw = 3, shadow = null) {
    const trace = (ox, oy) => {
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const a = (i * Math.PI) / spikes - Math.PI / 2;
        const r = i % 2 === 0 ? rOut : rIn;
        const px = cx + ox + Math.cos(a) * r;
        const py = cy + oy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };
    ctx.save();
    if (shadow) { trace(5, 5); ctx.fillStyle = shadow; ctx.fill(); }
    trace(0, 0);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke && lw > 0) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
    ctx.restore();
  }

  function drawLightning(ctx, pts, fill, stroke = '#101014', lw = 3.5, shadow = '#101014', ox = 7, oy = 7) {
    const trace = (dx, dy) => {
      ctx.beginPath();
      pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0] + dx, p[1] + dy) : ctx.lineTo(p[0] + dx, p[1] + dy)));
      ctx.closePath();
    };
    ctx.save();
    if (shadow) { trace(ox, oy); ctx.fillStyle = shadow; ctx.fill(); }
    trace(0, 0);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'miter'; ctx.stroke(); }
    ctx.restore();
  }

  function drawPill(ctx, U, x, y, w, h, text, fill, ink, border = '#101014', shadow = null, fontSize = 15) {
    hardBox(ctx, U, x, y, w, h, fill, border, shadow, 4, 4, 2.8, h / 2);
    if (text) {
      ctx.save();
      ctx.fillStyle = ink;
      ctx.font = `900 ${fontSize}px "Arial Black", "Helvetica Neue", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, x + w / 2, y + h / 2 + 1);
      ctx.restore();
    }
  }

  function drawBlockArrow(ctx, cx, cy, len, thick, angleDeg, fill, stroke = '#101014', lw = 3, shadow = null) {
    const hl = len * 0.5;
    const hw = thick * 0.5;
    const headLen = Math.min(len * 0.42, thick * 1.45);
    const headW = thick * 1.15;
    const pts = [
      [-hl, -hw],
      [hl - headLen, -hw],
      [hl - headLen, -headW],
      [hl, 0],
      [hl - headLen, headW],
      [hl - headLen, hw],
      [-hl, hw],
    ];
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((angleDeg * Math.PI) / 180);
    const trace = (ox, oy) => {
      ctx.beginPath();
      pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0] + ox, p[1] + oy) : ctx.lineTo(p[0] + ox, p[1] + oy)));
      ctx.closePath();
    };
    if (shadow) { trace(5, 5); ctx.fillStyle = shadow; ctx.fill(); }
    trace(0, 0);
    ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'miter'; ctx.stroke(); }
    ctx.restore();
  }

  function drawZigzag(ctx, x1, y1, x2, y2, amp, segs, color, lw = 4) {
    ctx.save();
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const side = i === 0 || i === segs ? 0 : (i % 2 === 1 ? 1 : -1);
      const px = x1 + dx * t + nx * amp * side;
      const py = y1 + dy * t + ny * amp * side;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'miter';
    ctx.stroke();
    ctx.restore();
  }

  function drawSquiggle(ctx, x, y, len, amp, cycles, angleDeg, color, lw = 4.5) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((angleDeg * Math.PI) / 180);
    ctx.beginPath();
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = t * len;
      const py = Math.sin(t * Math.PI * 2 * cycles) * amp;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }

  function drawMono(ctx, text, x, y, size, color, align = 'left', bold = true) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `${bold ? '800' : '600'} ${size}px "Consolas", "Courier New", monospace`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawDisplay(ctx, text, x, y, size, color, align = 'left') {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `900 ${size}px "Arial Black", "Impact", sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawPaperFinish(ctx, U, dark) {
    U.drawPaperGrain(ctx, dark ? 0.036 : 0.044, dark);
  }

  // ── 50 COMPLETELY UNIQUE NEO-BRUTALIST / STREET ZINE PLATES ────────────────
  const plates = [
    // #01 Retro Mac / Desktop Browser Window (center, light)
    {
      id: 'brutal_01', name: 'OS Browser Window', shape: 'browser_window', layout: 'center',
      pal: { bg: '#D8F946', card: '#FFFFFF', ink: '#101014', muted: '#464956', acc: '#1A38D8', pop: '#FF3D8B', pop2: '#1F4BFF', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
        // Subtle pixel dot desktop wallpaper
        ctx.fillStyle = 'rgba(16,16,20,0.16)';
        for (let y = 14; y < H; y += 18) for (let x = 14; x < W; x += 18) ctx.fillRect(x, y, 3, 3);
        // Background stacked mini window
        hardBox(ctx, U, 34, 42, 340, 180, '#FF3D8B', '#101014', '#101014', 8, 8, 3.5);
        ctx.fillStyle = '#101014'; ctx.fillRect(34, 42, 340, 34);
        drawMono(ctx, 'INDEX.HTM // ZINE-OS 9.4', 48, 59, 13, '#D8F946');
        drawCheckBand(ctx, 48, 90, 120, 114, 14, '#FFFFFF', '#101014');
        drawDisplay(ctx, 'RAW', 246, 132, 38, '#FFFFFF', 'center');
        drawMono(ctx, '200 OK · 600x756', 246, 182, 13, '#101014', 'center');

        // Bottom-right status floating dialog
        hardBox(ctx, U, 240, 560, 326, 152, '#FFE436', '#101014', '#101014', 8, 8, 3.5);
        ctx.fillStyle = '#1F4BFF'; ctx.fillRect(240, 560, 326, 32);
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 3; ctx.strokeRect(240, 560, 326, 32);
        drawMono(ctx, 'TRANSFER_COMPLETE', 254, 576, 13, '#FFFFFF');
        U.drawMicroBarcode(ctx, 258, 610, 175, 42, '#101014', 101);
        drawPill(ctx, U, 448, 614, 100, 36, 'OPEN ->', '#FFFFFF', '#101014', '#101014', '#101014', 13);
        drawMono(ctx, 'CACHE: READY // PORT 8080', 258, 682, 13, '#101014');

        // Main Hero Browser Window framing center safe zone cleanly!
        const wx = 44, wy = 152, ww = 512, wh = 378;
        hardBox(ctx, U, wx, wy, ww, wh, '#FFFFFF', '#101014', '#101014', 10, 10, 4);
        // Cobalt title bar
        ctx.fillStyle = '#1F4BFF'; ctx.fillRect(wx, wy, ww, 44);
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5; ctx.strokeRect(wx, wy, ww, 44);
        // 3 traffic light dots
        [['#FF3D8B', 0], ['#FFE436', 1], ['#D8F946', 2]].forEach(([c, i]) => {
          ctx.beginPath(); ctx.arc(wx + 24 + i * 24, wy + 22, 7.5, 0, Math.PI * 2);
          ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#101014'; ctx.stroke();
        });
        drawMono(ctx, 'MOYUE://EDITION_01', wx + ww - 18, wy + 22, 13, '#FFFFFF', 'right');
        // URL bar strip
        ctx.fillStyle = '#F3F4F8'; ctx.fillRect(wx, wy + 44, ww, 46);
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 3; ctx.strokeRect(wx, wy + 44, ww, 46);
        drawMono(ctx, '< >', wx + 18, wy + 67, 14, '#101014');
        hardBox(ctx, U, wx + 54, wy + 53, ww - 146, 28, '#FFFFFF', '#101014', null, 0, 0, 2.2, 4);
        drawMono(ctx, 'https://tokyo.zine/vol-01/archive', wx + 64, wy + 67, 13, '#101014');
        hardBox(ctx, U, wx + ww - 82, wy + 53, 64, 28, '#D8F946', '#101014', null, 0, 0, 2.2, 4);
        drawMono(ctx, 'GO!', wx + ww - 50, wy + 67, 13, '#101014', 'center');
        // Scrollbar track on far right edge (outside safe zone x=78..522)
        ctx.fillStyle = '#EEF0F4'; ctx.fillRect(wx + ww - 22, wy + 90, 22, wh - 90);
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 2.5; ctx.strokeRect(wx + ww - 22, wy + 90, 22, wh - 90);
        ctx.fillStyle = '#101014'; ctx.fillRect(wx + ww - 17, wy + 124, 12, 76);

        // Decorative bottom-left retro desktop folder icon + cursor arrow
        hardBox(ctx, U, 36, 578, 128, 92, '#FFFFFF', '#101014', '#101014', 6, 6, 3.5);
        ctx.fillStyle = '#FF3D8B'; ctx.fillRect(36, 560, 62, 20);
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5; ctx.strokeRect(36, 560, 62, 20);
        drawMono(ctx, 'ZINE_01', 100, 624, 15, '#101014', 'center');
        drawBlockArrow(ctx, 182, 660, 82, 24, -36, '#FFFFFF', '#101014', 3.5, '#101014');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #02 Admit-One Cinema Ticket (center, dark)
    {
      id: 'brutal_02', name: 'Admit One Ticket', shape: 'cinema_ticket', layout: 'center',
      pal: { bg: '#FF381E', card: '#101116', ink: '#FAF8F0', muted: '#B8BDCB', acc: '#FFE12B', pop: '#00E5B4', border: '#101116', dark: true },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#FF381E'; ctx.fillRect(0, 0, W, H);
        // Bold vertical stripe pattern on outer red mat
        ctx.fillStyle = 'rgba(16,17,22,0.14)';
        for (let x = 0; x < W; x += 24) ctx.fillRect(x, 0, 10, H);

        // Ticket silhouette with semicircular side notches at y=222 and y=534
        const tx = 44, ty = 42, tw = 512, th = 672;
        const traceTicket = (ox, oy) => {
          ctx.beginPath();
          ctx.moveTo(tx + ox, ty + oy);
          ctx.lineTo(tx + tw + ox, ty + oy);
          ctx.lineTo(tx + tw + ox, 222 - 26 + oy);
          ctx.arc(tx + tw + ox, 222 + oy, 26, -Math.PI / 2, Math.PI / 2, true);
          ctx.lineTo(tx + tw + ox, 534 - 26 + oy);
          ctx.arc(tx + tw + ox, 534 + oy, 26, -Math.PI / 2, Math.PI / 2, true);
          ctx.lineTo(tx + tw + ox, ty + th + oy);
          ctx.lineTo(tx + ox, ty + th + oy);
          ctx.lineTo(tx + ox, 534 + 26 + oy);
          ctx.arc(tx + ox, 534 + oy, 26, Math.PI / 2, -Math.PI / 2, true);
          ctx.lineTo(tx + ox, 222 + 26 + oy);
          ctx.arc(tx + ox, 222 + oy, 26, Math.PI / 2, -Math.PI / 2, true);
          ctx.closePath();
        };
        traceTicket(10, 10); ctx.fillStyle = '#09090C'; ctx.fill();
        traceTicket(0, 0); ctx.fillStyle = '#101116'; ctx.fill();
        ctx.strokeStyle = '#FFE12B'; ctx.lineWidth = 4; ctx.stroke();

        // Top stub (yellow header)
        ctx.save();
        traceTicket(0, 0); ctx.clip();
        ctx.fillStyle = '#FFE12B'; ctx.fillRect(tx, ty, tw, 178);
        drawDisplay(ctx, 'ADMIT ONE', 300, 96, 46, '#101116', 'center');
        U.drawMicroBarcode(ctx, 84, 134, 290, 56, '#101116', 202);
        hardBox(ctx, U, 394, 134, 128, 56, '#101116', '#101116', null, 0, 0, 0);
        drawMono(ctx, 'ROW 04', 458, 152, 16, '#FFE12B', 'center');
        drawMono(ctx, 'SEAT 19', 458, 174, 15, '#FFFFFF', 'center');

        // Bottom stub (electric mint)
        ctx.fillStyle = '#00E5B4'; ctx.fillRect(tx, 536, tw, 180);
        drawMono(ctx, 'CINEMA BRUTAL · LATE SHOW 23:30', 300, 574, 15, '#101116', 'center');
        ctx.strokeStyle = '#101116'; ctx.lineWidth = 3;
        ctx.strokeRect(84, 602, 432, 76);
        ctx.beginPath(); ctx.moveTo(228, 602); ctx.lineTo(228, 678); ctx.moveTo(372, 602); ctx.lineTo(372, 678); ctx.stroke();
        drawMono(ctx, 'HALL B', 156, 626, 13, '#101116', 'center');
        drawDisplay(ctx, '35MM', 156, 654, 22, '#101116', 'center');
        drawMono(ctx, 'PRICE', 300, 626, 13, '#101116', 'center');
        drawDisplay(ctx, '¥1800', 300, 654, 22, '#101116', 'center');
        drawMono(ctx, 'SERIAL', 444, 626, 13, '#101116', 'center');
        drawDisplay(ctx, '#029', 444, 654, 22, '#101116', 'center');
        ctx.restore();

        // Perforated tear lines
        ctx.save();
        ctx.setLineDash([10, 8]);
        ctx.strokeStyle = '#FFE12B'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(76, 222); ctx.lineTo(524, 222); ctx.moveTo(76, 534); ctx.lineTo(524, 534); ctx.stroke();
        ctx.restore();

        // Clean inner frame inside dark center ticket body
        ctx.strokeStyle = 'rgba(255,225,43,0.45)'; ctx.lineWidth = 2;
        ctx.strokeRect(66, 246, 468, 264);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #03 Vinyl LP Record Sleeve (bottom, light)
    {
      id: 'brutal_03', name: 'Vinyl LP Sleeve', shape: 'vinyl_sleeve', layout: 'bottom',
      pal: { bg: '#FFE02E', card: '#FAF7F0', ink: '#101014', muted: '#484854', acc: '#D61C69', pop: '#1840E0', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#FFE02E'; ctx.fillRect(0, 0, W, H);
        U.drawHalftoneRect(ctx, 0, 0, W, 460, 14, 'rgba(16,16,20,0.12)', (nx, ny) => 2.2 * (1 - ny * 0.5));

        // Glossy black grooved LP disc peeking out right side of upper jacket
        const vx = 426, vy = 250, vr = 172;
        ctx.save();
        ctx.beginPath(); ctx.arc(vx + 7, vy + 7, vr, 0, Math.PI * 2); ctx.fillStyle = '#101014'; ctx.fill();
        ctx.beginPath(); ctx.arc(vx, vy, vr, 0, Math.PI * 2); ctx.fillStyle = '#14151B'; ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = '#0A0A0E'; ctx.stroke();
        // Micro vinyl grooves
        for (let r = 68; r < vr - 10; r += 9) {
          ctx.beginPath(); ctx.arc(vx, vy, r, 0, Math.PI * 2);
          ctx.strokeStyle = r % 18 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.07)';
          ctx.lineWidth = 1.2; ctx.stroke();
        }
        // Specular sheen wedges across grooves
        ctx.beginPath(); ctx.moveTo(vx, vy); ctx.arc(vx, vy, vr - 4, -0.75, -0.35); ctx.closePath();
        ctx.fillStyle = 'rgba(255,255,255,0.13)'; ctx.fill();
        ctx.beginPath(); ctx.moveTo(vx, vy); ctx.arc(vx, vy, vr - 4, 2.35, 2.75); ctx.closePath();
        ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill();
        // Colorful center record label
        ctx.beginPath(); ctx.arc(vx, vy, 62, 0, Math.PI * 2);
        ctx.fillStyle = '#FF2E7E'; ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = '#101014'; ctx.stroke();
        ctx.beginPath(); ctx.arc(vx, vy, 50, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.fillStyle = '#1840E0'; ctx.fill();
        ctx.beginPath(); ctx.arc(vx, vy, 11, 0, Math.PI * 2);
        ctx.fillStyle = '#FFE02E'; ctx.fill(); ctx.stroke();
        ctx.restore();

        // Main Square Record Sleeve Jacket on left (x=28..426, y=42..454)
        hardBox(ctx, U, 28, 42, 398, 412, '#FAF7F0', '#101014', '#101014', 9, 9, 4);
        // Spine fold crease on jacket left
        ctx.fillStyle = '#101014'; ctx.fillRect(28, 42, 32, 412);
        ctx.save(); ctx.translate(44, 248); ctx.rotate(-Math.PI / 2);
        drawMono(ctx, 'STEREO 33⅓ RPM · CAT.03', 0, 0, 12, '#FFE02E', 'center');
        ctx.restore();
        // Bold geometric Swiss jacket artwork inside sleeve
        ctx.fillStyle = '#1840E0'; ctx.fillRect(60, 42, 366, 134);
        ctx.fillStyle = '#FF2E7E'; ctx.fillRect(60, 176, 194, 146);
        drawCheckBand(ctx, 254, 176, 172, 146, 20, '#FAF7F0', '#101014');
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(60, 176); ctx.lineTo(426, 176); ctx.moveTo(60, 322); ctx.lineTo(426, 322); ctx.moveTo(254, 176); ctx.lineTo(254, 322); ctx.stroke();
        drawDisplay(ctx, 'LP-03', 243, 108, 52, '#FFE02E', 'center');
        drawDisplay(ctx, 'SIDE A', 157, 250, 30, '#FFFFFF', 'center');
        drawMono(ctx, 'HIGH FIDELITY PRESSING · TOKYO', 78, 360, 13, '#101014');
        U.drawMicroBarcode(ctx, 78, 386, 220, 44, '#101014', 303);
        drawPill(ctx, U, 316, 392, 92, 34, '180G', '#FFE02E', '#101014', '#101014', '#101014', 14);

        // Clean full-width bottom title card integrated cleanly below sleeve
        const s = safeRect(U, 'bottom', 16, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FAF7F0', '#101014', '#101014', 8, 8, 4);
        ctx.fillStyle = '#FF2E7E'; ctx.fillRect(s.x, s.y, s.w, 8);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #04 Checkerboard Punk Flyer (top, dark)
    {
      id: 'brutal_04', name: 'Checker Punk Flyer', shape: 'checker_flyer', layout: 'top',
      pal: { bg: '#101116', card: '#101116', ink: '#FAF8F0', muted: '#C4C8D4', acc: '#C8FF1A', pop: '#FF2D85', border: '#C8FF1A', dark: true },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#101116'; ctx.fillRect(0, 0, W, H);
        // Warped optical checkerboard wave across lower 60%
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 274, W, H - 274); ctx.clip();
        const cols = 12, rows = 10;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x0 = (c / cols) * W;
            const x1 = ((c + 1) / cols) * W;
            const wave0 = Math.sin(c * 0.65 + r * 0.45) * 18;
            const wave1 = Math.sin((c + 1) * 0.65 + r * 0.45) * 18;
            const y0 = 286 + r * 48 + wave0;
            const y1 = 286 + (r + 1) * 48 + wave0;
            const y0r = 286 + r * 48 + wave1;
            const y1r = 286 + (r + 1) * 48 + wave1;
            ctx.beginPath();
            ctx.moveTo(x0, y0); ctx.lineTo(x1, y0r); ctx.lineTo(x1, y1r); ctx.lineTo(x0, y1); ctx.closePath();
            ctx.fillStyle = (r + c) % 2 === 0 ? '#C8FF1A' : '#101116';
            ctx.fill();
            ctx.strokeStyle = '#101116'; ctx.lineWidth = 2; ctx.stroke();
          }
        }
        ctx.restore();

        // Bold diagonal punk flyer ribbon slashing across checker field
        ctx.save();
        ctx.translate(300, 500);
        ctx.rotate(-0.14);
        hardBox(ctx, U, -270, -56, 540, 112, '#FF2D85', '#101116', '#101116', 10, 10, 4.5);
        drawDisplay(ctx, 'NOISE // LIVE!', 0, -6, 46, '#FAF8F0', 'center');
        drawMono(ctx, 'SHIBUYA BASEMENT · DOORS 21:00 · FREE ZINE', 0, 34, 13, '#101116', 'center');
        ctx.restore();

        // Bottom stamp pills & jagged burst
        drawPill(ctx, U, 34, 668, 174, 46, 'PUNK VOL.04', '#C8FF1A', '#101116', '#101116', '#101116', 15);
        drawStarburst(ctx, 514, 650, 58, 36, 12, '#FFE02E', '#101116', 3.5, '#101116');
        drawDisplay(ctx, 'RAW', 514, 652, 20, '#101116', 'center');

        // Clean top title card with thick acid-lime border & masking tape corners
        const s = safeRect(U, 'top', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#101116', '#C8FF1A', '#FF2D85', 8, 8, 4);
        drawMaskingTape(ctx, 520, 46, 104, 28, 28, '#FFE02E', '#101116');
        drawMaskingTape(ctx, 48, 256, 94, 26, -24, '#00E5FF', '#101116');
        drawPaperFinish(ctx, U, true);
      },
    },

    // #05 Tokyo Express Air-Freight Shipping Label (bottom, light)
    {
      id: 'brutal_05', name: 'Tokyo Freight Label', shape: 'freight_label', layout: 'bottom',
      pal: { bg: '#F7F4EB', card: '#FFFFFF', ink: '#0E0E12', muted: '#464852', acc: '#D92B04', pop: '#FFE12B', border: '#0E0E12', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#F7F4EB'; ctx.fillRect(0, 0, W, H);
        // Outer heavy shipping label frame
        hardBox(ctx, U, 24, 24, 552, 708, '#FFFFFF', '#0E0E12', null, 0, 0, 4.5);

        // Top PRIORITY black banner
        ctx.fillStyle = '#0E0E12'; ctx.fillRect(24, 24, 376, 86);
        drawDisplay(ctx, 'PRIORITY', 46, 68, 48, '#FFE12B');
        ctx.fillStyle = '#FF381E'; ctx.fillRect(400, 24, 176, 86);
        drawDisplay(ctx, 'AIR', 488, 68, 48, '#FFFFFF', 'center');

        // Row 2: Routing code TYQ-08 + Upward cargo arrows
        ctx.strokeStyle = '#0E0E12'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(24, 110); ctx.lineTo(576, 110);
        ctx.moveTo(24, 252); ctx.lineTo(576, 252);
        ctx.moveTo(24, 374); ctx.lineTo(576, 374);
        ctx.moveTo(24, 472); ctx.lineTo(576, 472);
        ctx.moveTo(396, 110); ctx.lineTo(396, 252);
        ctx.moveTo(208, 252); ctx.lineTo(208, 374);
        ctx.stroke();

        drawMono(ctx, 'ORIGIN / HUB CODE', 42, 134, 13, '#464852');
        drawDisplay(ctx, 'TYQ-08', 42, 192, 66, '#0E0E12');
        // Twin upward arrows box
        ctx.fillStyle = '#FFE12B'; ctx.fillRect(398, 112, 176, 138);
        drawBlockArrow(ctx, 454, 180, 86, 22, -90, '#0E0E12', null, 0);
        drawBlockArrow(ctx, 518, 180, 86, 22, -90, '#0E0E12', null, 0);

        // Row 3: Weight / Zone + Huge Barcode
        drawMono(ctx, 'WT / KG', 42, 276, 13, '#464852');
        drawDisplay(ctx, '04.2', 42, 326, 48, '#0E0E12');
        U.drawMicroBarcode(ctx, 226, 270, 328, 66, '#0E0E12', 505);
        drawMono(ctx, '4902-8831-0059-JP', 390, 354, 14, '#0E0E12', 'center');

        // Row 4: Caution hazard stripe + fragile icon strip
        drawHazardStripe(ctx, 26, 376, 182, 94, 16, '#FFE12B', '#0E0E12');
        drawMono(ctx, 'EXPRESS DISPATCH · HANEDA CARGO', 226, 404, 14, '#0E0E12');
        drawPill(ctx, U, 226, 422, 148, 34, 'HANDLE FAST', '#FF381E', '#FFFFFF', '#0E0E12', null, 13);
        drawPill(ctx, U, 390, 422, 164, 34, 'ZONE 05 / A', '#0E0E12', '#FFE12B', '#0E0E12', null, 13);

        // Clean bottom recipient safe zone inside the shipping label (y=474..730)
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(28, 476, 544, 252);
        drawMono(ctx, 'CONSIGNEE // ARCHIVE EDITION', 44, 484, 11, '#D92B04');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #06 Boarding Pass / Subway Ticket Stub (top_right, dark)
    {
      id: 'brutal_06', name: 'Subway Boarding Pass', shape: 'boarding_pass', layout: 'top_right',
      pal: { bg: '#FFE02E', card: '#0D0F18', ink: '#F9F8F2', muted: '#B4BCD0', acc: '#00F0B8', pop: '#FF4F1F', border: '#00F0B8', dark: true },
      render(ctx, rng, pal, U) {
        // Bright chrome-yellow commuter ticket jacket outer ground
        ctx.fillStyle = '#FFE02E'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(13,15,24,0.14)'; ctx.lineWidth = 2;
        for (let i = -H; i < W + H; i += 28) {
          ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + H * 0.5, H); ctx.stroke();
        }

        // Main ticket body: crisp white/mint lower half + sleek obsidian upper-right header!
        hardBox(ctx, U, 24, 24, 552, 708, '#F6FAF8', '#0D0F18', '#0D0F18', 9, 9, 4.5);
        // Obsidian top_right safe zone panel (x=108..574, y=26..272)
        ctx.fillStyle = '#0D0F18'; ctx.fillRect(108, 26, 466, 248);

        // Left magnetic stripe column (x=26..108, stays strictly left of top_right safe zone x=132!)
        ctx.fillStyle = '#FF4F1F'; ctx.fillRect(26, 26, 82, 704);
        ctx.fillStyle = '#0D0F18'; ctx.fillRect(42, 26, 22, 704);
        ctx.strokeStyle = '#0D0F18'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(108, 24); ctx.lineTo(108, 732); ctx.stroke();
        ctx.save(); ctx.translate(84, 378); ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'TOKYO METRO // EXPRESS PASS', 0, 0, 22, '#FAF8F0', 'center');
        ctx.restore();

        // Perforated horizontal seam separating dark top header & bright lower gate stub
        ctx.save();
        ctx.setLineDash([12, 8]);
        ctx.strokeStyle = '#00F0B8'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(108, 274); ctx.lineTo(574, 274); ctx.stroke();
        ctx.restore();

        // Bright electric-mint route banner: TYO -> OSA
        ctx.fillStyle = '#00F0B8'; ctx.fillRect(110, 286, 462, 108);
        ctx.strokeStyle = '#0D0F18'; ctx.lineWidth = 3.5; ctx.strokeRect(110, 286, 462, 108);
        drawDisplay(ctx, 'TYO', 136, 342, 60, '#0D0F18');
        drawBlockArrow(ctx, 342, 340, 86, 24, 0, '#FF4F1F', '#0D0F18', 3, '#0D0F18');
        drawDisplay(ctx, 'OSA', 548, 342, 60, '#0D0F18', 'right');

        // Crisp white gate table cells with bold black rules
        const gx = 132, gy = 416, gw = 418, gh = 148;
        hardBox(ctx, U, gx, gy, gw, gh, '#FFFFFF', '#0D0F18', '#0D0F18', 6, 6, 3.5);
        ctx.strokeStyle = '#0D0F18'; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(gx, gy + 74); ctx.lineTo(gx + gw, gy + 74);
        ctx.moveTo(gx + 140, gy); ctx.lineTo(gx + 140, gy + gh);
        ctx.moveTo(gx + 280, gy); ctx.lineTo(gx + 280, gy + gh);
        ctx.stroke();

        const cells = [
          ['GATE', 'B-14', 0, 0], ['CAR', '06', 1, 0], ['SEAT', '12A', 2, 0],
          ['BOARD', '22:45', 0, 1], ['CLASS', 'NEO', 1, 1], ['ZONE', '01', 2, 1],
        ];
        cells.forEach(([k, v, c, r]) => {
          const cx = gx + c * 140 + 14;
          const cy = gy + r * 74;
          drawMono(ctx, k, cx, cy + 20, 12, '#FF4F1F');
          drawDisplay(ctx, v, cx, cy + 50, 26, '#0D0F18');
        });

        // Bottom barcode strip & bold chevrons
        hardBox(ctx, U, 132, 588, 418, 92, '#FFE02E', '#0D0F18', '#0D0F18', 6, 6, 3.5);
        U.drawMicroBarcode(ctx, 150, 602, 290, 64, '#0D0F18', 606);
        drawDisplay(ctx, '>>>', 534, 634, 34, '#FF4F1F', 'right');
        drawMono(ctx, 'NON-TRANSFERABLE · VALID ALL LINES', 342, 706, 12, '#0D0F18', 'center');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #07 Comic Book 4-Panel Action Gutter Layout (bottom_right, light)
    {
      id: 'brutal_07', name: '4-Panel Comic Gutter', shape: 'comic_panels', layout: 'bottom_right',
      pal: { bg: '#FFFFFF', card: '#FFFFFF', ink: '#0E0E12', muted: '#464854', acc: '#D91A60', pop: '#00D8FF', pop2: '#FFE12B', border: '#0E0E12', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
        // Panel 1 (Top-Left): Speed-line starburst action panel in chrome yellow & hot pink
        ctx.save();
        ctx.beginPath(); ctx.rect(24, 24, 312, 232); ctx.clip();
        ctx.fillStyle = '#FFE12B'; ctx.fillRect(24, 24, 312, 232);
        for (let i = 0; i < 28; i++) {
          const a = (i / 28) * Math.PI * 2;
          ctx.beginPath(); ctx.moveTo(180, 140);
          ctx.lineTo(180 + Math.cos(a) * 260, 140 + Math.sin(a) * 260);
          ctx.lineTo(180 + Math.cos(a + 0.08) * 260, 140 + Math.sin(a + 0.08) * 260);
          ctx.closePath();
          ctx.fillStyle = i % 2 === 0 ? '#FF2A7A' : '#0E0E12';
          ctx.globalAlpha = i % 2 === 0 ? 0.35 : 0.14;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        drawStarburst(ctx, 180, 140, 92, 50, 11, '#FF2A7A', '#0E0E12', 4, '#0E0E12');
        drawDisplay(ctx, 'ZAP!', 180, 144, 36, '#FFE12B', 'center');
        ctx.restore();
        ctx.strokeStyle = '#0E0E12'; ctx.lineWidth = 5; ctx.strokeRect(24, 24, 312, 232);

        // Panel 2 (Top-Right): Cyan Ben-Day halftone zoom panel with giant arrow
        ctx.save();
        ctx.beginPath(); ctx.rect(352, 24, 224, 232); ctx.clip();
        ctx.fillStyle = '#00D8FF'; ctx.fillRect(352, 24, 224, 232);
        U.drawHalftoneRect(ctx, 352, 24, 224, 232, 14, '#1838C8', (nx, ny) => 1.5 + ny * 3.6);
        drawBlockArrow(ctx, 464, 140, 146, 36, 135, '#FFE12B', '#0E0E12', 4, '#0E0E12');
        ctx.restore();
        ctx.strokeStyle = '#0E0E12'; ctx.lineWidth = 5; ctx.strokeRect(352, 24, 224, 232);

        // Panel 3 (Mid-Wide): Bold manga speed-lines + electric bolt
        ctx.save();
        ctx.beginPath(); ctx.rect(24, 272, 552, 186); ctx.clip();
        ctx.fillStyle = '#1838C8'; ctx.fillRect(24, 272, 552, 186);
        for (let y = 278; y < 458; y += 11) {
          ctx.fillStyle = y % 22 === 0 ? '#FFFFFF' : '#00D8FF';
          ctx.fillRect(24, y, 160 + (y * 17 % 260), 3.5);
        }
        drawLightning(ctx, [[340, 280], [272, 366], [334, 366], [280, 452], [416, 344], [352, 344]], '#FFE12B', '#0E0E12', 4, '#0E0E12', 8, 6);
        hardBox(ctx, U, 44, 300, 174, 52, '#FFFFFF', '#0E0E12', '#0E0E12', 5, 5, 3.5);
        drawDisplay(ctx, 'ISSUE #07', 131, 327, 22, '#0E0E12', 'center');
        ctx.restore();
        ctx.strokeStyle = '#0E0E12'; ctx.lineWidth = 5; ctx.strokeRect(24, 272, 552, 186);

        // Panel 4A (Bottom-Left narrow strip): Checker + exclamation column (x=24..104)
        ctx.save();
        ctx.beginPath(); ctx.rect(24, 474, 82, 258); ctx.clip();
        drawCheckBand(ctx, 24, 474, 82, 258, 20, '#FF2A7A', '#0E0E12');
        ctx.restore();
        ctx.strokeStyle = '#0E0E12'; ctx.lineWidth = 5; ctx.strokeRect(24, 474, 82, 258);

        // Panel 4B (Bottom-Right Hero Caption Panel = safe zone bottom_right!)
        hardBox(ctx, U, 122, 474, 454, 258, '#FFFFFF', '#0E0E12', null, 0, 0, 5);
        // Tiny comic caption strip along top edge above safe zone (y=474..490)
        ctx.fillStyle = '#FFE12B'; ctx.fillRect(124, 476, 178, 16);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #08 Retro VHS Video Tape Spine & Label Sleeve (bottom, dark)
    {
      id: 'brutal_08', name: 'Retro VHS Sleeve', shape: 'vhs_sleeve', layout: 'bottom',
      pal: { bg: '#F4EFE4', card: '#111216', ink: '#FAF8F0', muted: '#C0C4D0', acc: '#FFE63B', pop: '#FF2454', pop2: '#FF6B2B', border: '#FAF8F0', dark: true },
      render(ctx, rng, pal, U) {
        // Iconic 80s white-top collector VHS cardboard sleeve (upper bright ivory, lower matte black!)
        ctx.fillStyle = '#F4EFE4'; ctx.fillRect(0, 0, W, 456);
        ctx.fillStyle = '#111216'; ctx.fillRect(0, 456, W, H - 456);

        // Molded cassette spine ribs on far left
        ctx.fillStyle = '#1C1E26'; ctx.fillRect(0, 0, 40, H);
        ctx.fillStyle = '#FFE63B';
        for (let y = 18; y < 448; y += 16) ctx.fillRect(8, y, 24, 6);
        ctx.fillStyle = '#08090C';
        for (let y = 468; y < H; y += 14) ctx.fillRect(8, y, 24, 5);
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(40, H); ctx.stroke();

        // Iconic 80s VHS sweeping racing stripes across bright ivory upper half!
        const stripes = ['#FF1F4B', '#FF6B2B', '#FFB800', '#FFE63B', '#00D9A5', '#1C6BFF'];
        stripes.forEach((col, i) => {
          const y = 38 + i * 44;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(40, y);
          ctx.lineTo(402, y);
          ctx.lineTo(600, y + 132);
          ctx.lineTo(600, y + 170);
          ctx.lineTo(392, y + 38);
          ctx.lineTo(40, y + 38);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#111216'; ctx.lineWidth = 2.5; ctx.stroke();
        });

        // Glossy VHS badge top-left
        hardBox(ctx, U, 62, 46, 174, 76, '#111216', '#111216', '#FF1F4B', 7, 7, 3.5);
        drawDisplay(ctx, 'VHS', 149, 86, 46, '#FAF8F0', 'center');
        drawPill(ctx, U, 254, 62, 146, 46, 'E-180 HQ', '#FFE63B', '#111216', '#111216', '#111216', 16);

        // Tracking spec strip separating upper sleeve & dark bottom label
        ctx.fillStyle = '#FFE63B'; ctx.fillRect(40, 412, W - 40, 48);
        ctx.strokeStyle = '#111216'; ctx.lineWidth = 4; ctx.strokeRect(40, 412, W - 40, 48);
        drawMono(ctx, 'HI-FI STEREO · SP / LP · NTSC', 62, 436, 15, '#111216');
        drawMono(ctx, 'REC ●', 574, 436, 15, '#FF1F4B', 'right');

        // Crisp dark obsidian label card at bottom with neon-yellow & vermilion double border
        const s = safeRect(U, 'bottom', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#0D0E12', '#FAF8F0', '#FF6B2B', 8, 8, 4);
        ctx.fillStyle = '#FF1F4B'; ctx.fillRect(s.x, s.y, s.w, 8);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #09 Risograph 2-Color Overprint Offset Grid (top, light)
    {
      id: 'brutal_09', name: 'Riso Overprint Grid', shape: 'riso_overprint', layout: 'top',
      pal: { bg: '#F9F4E8', card: '#F9F4E8', ink: '#121218', muted: '#4C4C58', acc: '#0068B8', pop: '#FF2B80', pop2: '#00B4E6', border: '#121218', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#F9F4E8'; ctx.fillRect(0, 0, W, H);
        // Subtle graph grid across whole sheet
        ctx.strokeStyle = 'rgba(18,18,24,0.06)'; ctx.lineWidth = 1;
        for (let x = 24; x < W; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
        for (let y = 24; y < H; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

        // Lower 60%: authentic 2-color + yellow Risograph multiply misregistration blocks!
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        // Layer 1: Riso Fluorescent Pink
        ctx.fillStyle = '#FF3888';
        ctx.fillRect(46, 304, 214, 186);
        ctx.fillRect(298, 422, 248, 174);
        ctx.fillRect(88, 560, 172, 138);
        // Layer 2: Riso Process Cyan (misregistered by +14, -10!)
        ctx.fillStyle = '#00AEEF';
        ctx.fillRect(60, 294, 214, 186);
        ctx.fillRect(284, 434, 248, 174);
        ctx.fillRect(360, 292, 178, 114);
        // Layer 3: Riso Sunflower Yellow (misregistered by -12, +14!)
        ctx.fillStyle = '#FFD400';
        ctx.fillRect(162, 368, 198, 224);
        ctx.fillRect(74, 574, 172, 138);
        ctx.restore();

        // Crisp halftone riso texture on blocks
        U.drawHalftoneRect(ctx, 46, 304, 214, 186, 12, 'rgba(249,244,232,0.38)', (nx) => 2.2 * (1 - nx * 0.5));
        U.drawHalftoneRect(ctx, 298, 422, 248, 174, 12, 'rgba(18,18,24,0.22)', (nx, ny) => 1.8 + ny * 1.4);

        // Bold crisp architectural black hairline overlay + crop marks
        ctx.strokeStyle = '#121218'; ctx.lineWidth = 3;
        ctx.strokeRect(46, 294, 508, 418);
        ctx.beginPath(); ctx.moveTo(278, 294); ctx.lineTo(278, 712); ctx.moveTo(46, 514); ctx.lineTo(554, 514); ctx.stroke();
        U.drawRegistrationMark(ctx, 46, 294, 14, '#121218', 0.9);
        U.drawRegistrationMark(ctx, 554, 294, 14, '#121218', 0.9);
        U.drawRegistrationMark(ctx, 46, 712, 14, '#121218', 0.9);
        U.drawRegistrationMark(ctx, 554, 712, 14, '#121218', 0.9);
        drawMono(ctx, 'RISO DRUM: FLUORO PINK + CYAN + YELLOW', 300, 736, 12, '#121218', 'center');

        // Clean framed top safe zone
        const s = safeRect(U, 'top', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#F9F4E8', '#121218', '#00AEEF', 7, 7, 3.5);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #10 Cassette Tape J-Card Foldout (bottom_right, dark)
    {
      id: 'brutal_10', name: 'Cassette J-Card', shape: 'cassette_jcard', layout: 'bottom_right',
      pal: { bg: '#161124', card: '#120E1D', ink: '#FAF8F2', muted: '#C0B8D4', acc: '#FFE033', pop: '#FF3E96', pop2: '#00F0C0', border: '#FFE033', dark: true },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#161124'; ctx.fillRect(0, 0, W, H);
        // Left vertical spine foldout (x=0..108, stays left of bottom_right safe zone x=132!)
        ctx.fillStyle = '#FFE033'; ctx.fillRect(0, 0, 108, H);
        ctx.strokeStyle = '#120E1D'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(108, 0); ctx.lineTo(108, H); ctx.stroke();
        // Dashed crease fold line
        ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = '#00F0C0'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(116, 0); ctx.lineTo(116, H); ctx.stroke(); ctx.restore();
        // Spine vertical typography
        ctx.save(); ctx.translate(54, 240); ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'SIDE A  //  C-60', 0, 0, 32, '#120E1D', 'center');
        ctx.restore();
        hardBox(ctx, U, 18, 560, 72, 152, '#FF3E96', '#120E1D', '#120E1D', 4, 4, 3);
        drawMono(ctx, 'TYPE', 54, 594, 14, '#FFFFFF', 'center');
        drawDisplay(ctx, 'II', 54, 636, 42, '#FFE033', 'center');
        drawMono(ctx, 'CrO2', 54, 682, 14, '#FFFFFF', 'center');

        // Upper right: Graphic flat cassette shell diagram (no big sun orb—precision twin hexagonal tape hubs inside dark window!)
        hardBox(ctx, U, 140, 36, 426, 250, '#221B38', '#00F0C0', '#090710', 8, 8, 3.5, 10);
        // Inner tape label band
        ctx.fillStyle = '#FF3E96'; ctx.fillRect(160, 56, 386, 56);
        drawDisplay(ctx, 'CHROME HIGH BIAS', 353, 84, 24, '#FAF8F2', 'center');
        // Central translucent tape viewing slot
        hardBox(ctx, U, 198, 134, 310, 82, '#0D0A16', '#FFE033', null, 0, 0, 3, 6);
        // Twin mechanical cassette sprockets (precision small gear hubs)
        [264, 442].forEach((hx) => {
          ctx.beginPath(); ctx.arc(hx, 175, 24, 0, Math.PI * 2);
          ctx.fillStyle = '#FAF8F2'; ctx.fill();
          ctx.beginPath(); ctx.arc(hx, 175, 11, 0, Math.PI * 2);
          ctx.fillStyle = '#0D0A16'; ctx.fill();
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx.fillStyle = '#0D0A16';
            ctx.fillRect(hx + Math.cos(a) * 14 - 2.5, 175 + Math.sin(a) * 14 - 2.5, 5, 5);
          }
        });
        // Tape meter bar between hubs
        ctx.fillStyle = '#00F0C0'; ctx.fillRect(306, 166, 94, 18);
        // Bottom trapezoidal cassette grip
        ctx.beginPath(); ctx.moveTo(212, 286); ctx.lineTo(234, 244); ctx.lineTo(472, 244); ctx.lineTo(494, 286); ctx.closePath();
        ctx.fillStyle = '#120E1D'; ctx.fill(); ctx.strokeStyle = '#00F0C0'; ctx.lineWidth = 2.5; ctx.stroke();

        // Ruled tracklist lines between y=314..456
        drawMono(ctx, 'TRACK INDEX // DOLBY B NR', 142, 318, 13, '#FFE033');
        for (let i = 0; i < 4; i++) {
          const ly = 348 + i * 32;
          ctx.strokeStyle = 'rgba(0,240,192,0.45)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(142, ly); ctx.lineTo(566, ly); ctx.stroke();
          drawMono(ctx, `0${i + 1}  --------------------  0${3 + i}:1${i * 2}`, 142, ly - 11, 13, '#C0B8D4');
        }

        // Clean dark bottom_right title box
        const s = safeRect(U, 'bottom_right', 12, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#100C1A', '#FFE033', '#FF3E96', 7, 7, 3.5);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #11 Supermarket Thermal Receipt / Price-Tag Collage (center, light)
    {
      id: 'brutal_11', name: 'Thermal Price Receipt', shape: 'thermal_receipt', layout: 'center',
      pal: { bg: '#163BE0', card: '#FAF9F4', ink: '#101014', muted: '#4E505C', acc: '#D92600', pop: '#FFE12B', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#163BE0'; ctx.fillRect(0, 0, W, H);
        // Subtle blue grid backdrop
        ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.5;
        for (let x = 0; x < W; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
        for (let y = 0; y < H; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

        // Jagged zig-zag thermal receipt paper centered vertically
        const rx = 56, rw = 488, ry0 = 36, ry1 = 720;
        const traceReceipt = (ox, oy) => {
          const teeth = 24;
          const tw = rw / teeth;
          ctx.beginPath();
          ctx.moveTo(rx + ox, ry0 + oy);
          for (let i = 0; i < teeth; i++) {
            ctx.lineTo(rx + ox + (i + 0.5) * tw, ry0 - 14 + oy);
            ctx.lineTo(rx + ox + (i + 1) * tw, ry0 + oy);
          }
          ctx.lineTo(rx + rw + ox, ry1 + oy);
          for (let i = teeth - 1; i >= 0; i--) {
            ctx.lineTo(rx + ox + (i + 0.5) * tw, ry1 + 14 + oy);
            ctx.lineTo(rx + ox + i * tw, ry1 + oy);
          }
          ctx.closePath();
        };
        traceReceipt(10, 10); ctx.fillStyle = '#09154D'; ctx.fill();
        traceReceipt(0, 0); ctx.fillStyle = '#FAF9F4'; ctx.fill();
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5; ctx.stroke();

        // Receipt header (above center safe zone y=270)
        drawDisplay(ctx, 'MART // TOKYO', 300, 86, 32, '#101014', 'center');
        drawMono(ctx, 'STORE #011 · REG 04 · 2026/12/01', 300, 120, 13, '#4E505C', 'center');
        ctx.save(); ctx.setLineDash([7, 5]); ctx.strokeStyle = '#101014'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(82, 146); ctx.lineTo(518, 146); ctx.stroke(); ctx.restore();
        drawMono(ctx, '01  ZINE PAPERBACK           ¥1,200', 86, 174, 15, '#101014');
        drawMono(ctx, '02  RISO INK REFILL            ¥650', 86, 202, 15, '#101014');
        drawMono(ctx, '03  TAX (10%)                  ¥185', 86, 230, 15, '#4E505C');
        ctx.save(); ctx.setLineDash([7, 5]); ctx.strokeStyle = '#101014'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(82, 254); ctx.lineTo(518, 254); ctx.stroke(); ctx.restore();

        // Receipt footer (below center safe zone y=486)
        ctx.save(); ctx.setLineDash([7, 5]); ctx.strokeStyle = '#101014'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(82, 504); ctx.lineTo(518, 504); ctx.stroke(); ctx.restore();
        drawDisplay(ctx, 'TOTAL', 86, 544, 30, '#101014');
        drawDisplay(ctx, '¥2,035', 514, 544, 34, '#D92600', 'right');
        U.drawMicroBarcode(ctx, 114, 584, 372, 68, '#101014', 1111);
        drawMono(ctx, '* THANK YOU FOR READING *', 300, 678, 14, '#101014', 'center');

        // Bold tilted fluorescent vermilion/yellow supermarket price sticker on top-right
        ctx.save();
        ctx.translate(486, 174); ctx.rotate(0.16);
        hardBox(ctx, U, -78, -42, 156, 84, '#FF341A', '#101014', '#101014', 6, 6, 3.5, 8);
        ctx.fillStyle = '#FFE12B'; ctx.fillRect(-68, -32, 136, 22);
        drawMono(ctx, 'SPECIAL PRICE', 0, -21, 12, '#101014', 'center');
        drawDisplay(ctx, '¥980', 0, 18, 34, '#FFFFFF', 'center');
        ctx.restore();
        drawPaperFinish(ctx, U, false);
      },
    },

    // #12 Brutalist Swiss Typography Poster (bottom_right, dark)
    {
      id: 'brutal_12', name: 'Swiss Display Numeral', shape: 'swiss_numeral', layout: 'bottom_right',
      pal: { bg: '#0E0F14', card: '#0E0F14', ink: '#FAF8F0', muted: '#C0C4D0', acc: '#FF3D1F', pop: '#D4FF26', border: '#FAF8F0', dark: true },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#0E0F14'; ctx.fillRect(0, 0, W, H);
        // Swiss modernist vertical grid columns
        ctx.strokeStyle = 'rgba(250,248,240,0.12)'; ctx.lineWidth = 1.5;
        for (let i = 1; i < 6; i++) {
          ctx.beginPath(); ctx.moveTo(i * 100, 0); ctx.lineTo(i * 100, H); ctx.stroke();
        }
        // Oversized monumental sculptural numeral "76" spanning upper half
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 0, W, 468); ctx.clip();
        ctx.font = '900 390px "Arial Black", "Impact", sans-serif';
        ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillStyle = '#FF3D1F'; ctx.fillText('76', 28, 34);
        ctx.fillStyle = '#FAF8F0'; ctx.fillText('76', 14, 20);
        ctx.strokeStyle = '#0E0F14'; ctx.lineWidth = 4; ctx.strokeText('76', 14, 20);
        ctx.restore();

        // Bold structural Swiss diagonal slash & square bracket bars
        ctx.fillStyle = '#D4FF26';
        ctx.beginPath(); ctx.moveTo(396, 20); ctx.lineTo(448, 20); ctx.lineTo(132, 466); ctx.lineTo(80, 466); ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#0E0F14'; ctx.lineWidth = 4; ctx.stroke();

        // Heavy vertical left architectural bar (x=26..96, strictly left of bottom_right safe zone)
        ctx.fillStyle = '#FF3D1F'; ctx.fillRect(26, 488, 72, 236);
        ctx.strokeStyle = '#FAF8F0'; ctx.lineWidth = 3; ctx.strokeRect(26, 488, 72, 236);
        ctx.save(); ctx.translate(62, 606); ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'BASEL // 2026', 0, 0, 22, '#0E0F14', 'center');
        ctx.restore();

        // Crisp heavy rule above bottom_right safe zone
        ctx.fillStyle = '#FAF8F0'; ctx.fillRect(126, 468, 444, 8);
        ctx.fillStyle = '#D4FF26'; ctx.fillRect(126, 468, 128, 8);
        drawMono(ctx, 'HELVETICA // BRUTAL ARCHIVE', 566, 452, 13, '#D4FF26', 'right');
        drawPaperFinish(ctx, U, true);
      },
    },

    // #13 Warning Hazard Caution Tape & Stencil Crate (center, light)
    {
      id: 'brutal_13', name: 'Caution Stencil Crate', shape: 'hazard_crate', layout: 'center',
      pal: { bg: '#E6DEC8', card: '#FFFFFF', ink: '#101014', muted: '#464852', acc: '#C82200', pop: '#FFD900', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#E6DEC8'; ctx.fillRect(0, 0, W, H);
        // Crate timber seam planks
        ctx.strokeStyle = 'rgba(16,16,20,0.16)'; ctx.lineWidth = 2;
        for (let y = 126; y < H; y += 126) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

        // Top & bottom bold black/yellow hazard caution bands
        drawHazardStripe(ctx, 0, 0, W, 86, 26, '#FFD900', '#101014', -45);
        drawHazardStripe(ctx, 0, H - 86, W, 86, 26, '#FFD900', '#101014', -45);
        ctx.fillStyle = '#101014'; ctx.fillRect(0, 86, W, 6); ctx.fillRect(0, H - 92, W, 6);

        // Industrial stencil header & footer
        drawDisplay(ctx, 'CAUTION // HEAVY', 300, 134, 34, '#101014', 'center');
        drawMono(ctx, 'SPEC-13 · DO NOT STACK · DRY CARGO ONLY', 300, 174, 14, '#C82200', 'center');
        // Industrial block arrows & corner stencil brackets
        drawBlockArrow(ctx, 114, 594, 86, 24, -90, '#101014', null, 0);
        drawBlockArrow(ctx, 184, 594, 86, 24, -90, '#101014', null, 0);
        hardBox(ctx, U, 260, 552, 286, 86, '#FFD900', '#101014', '#101014', 6, 6, 3.5);
        drawMono(ctx, 'GROSS WT: 42.0 KG', 280, 578, 15, '#101014');
        drawMono(ctx, 'LOT #B-2026-13', 280, 610, 16, '#C82200');

        // Stencil corner brackets around center title plaque
        const s = safeRect(U, 'center', 18, 14);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FFFFFF', '#101014', '#101014', 9, 9, 4.5);
        // Heavy stencil corner ticks
        ctx.strokeStyle = '#C82200'; ctx.lineWidth = 6;
        const m = 18;
        [[s.x - 10, s.y - 10, 1, 1], [s.x + s.w + 10, s.y - 10, -1, 1], [s.x - 10, s.y + s.h + 10, 1, -1], [s.x + s.w + 10, s.y + s.h + 10, -1, -1]].forEach(([cx, cy, dx, dy]) => {
          ctx.beginPath(); ctx.moveTo(cx, cy + dy * m); ctx.lineTo(cx, cy); ctx.lineTo(cx + dx * m, cy); ctx.stroke();
        });
        drawPaperFinish(ctx, U, false);
      },
    },

    // #14 Retro Game Cartridge Label (bottom, dark)
    {
      id: 'brutal_14', name: 'Retro Game Cartridge', shape: 'game_cartridge', layout: 'bottom',
      pal: { bg: '#DDE2EC', card: '#10121A', ink: '#FAF8F2', muted: '#B8C0D2', acc: '#00F0FF', pop: '#FF2D85', pop2: '#FFE02E', border: '#00F0FF', dark: true },
      render(ctx, rng, pal, U) {
        // Iconic retro GameBoy/SNES bright molded cool-silver cartridge shell with beveled top-right corner!
        ctx.fillStyle = '#181A24'; ctx.fillRect(0, 0, W, H);
        ctx.beginPath();
        ctx.moveTo(16, 16); ctx.lineTo(516, 16); ctx.lineTo(584, 84); ctx.lineTo(584, 740); ctx.lineTo(16, 740); ctx.closePath();
        ctx.fillStyle = '#DDE2EC'; ctx.fill();
        ctx.strokeStyle = '#10121A'; ctx.lineWidth = 5; ctx.stroke();

        // Top molded horizontal plastic grip grooves
        for (let i = 0; i < 5; i++) {
          const gy = 34 + i * 16;
          ctx.fillStyle = '#9BA4B8'; ctx.fillRect(44, gy, 448, 7);
          ctx.fillStyle = '#FFFFFF'; ctx.fillRect(44, gy + 7, 448, 3);
        }
        // Molded embossed pill header
        hardBox(ctx, U, 146, 124, 308, 38, '#C8CFE0', '#7B849A', null, 0, 0, 2.5, 19);
        drawMono(ctx, 'SUPER 16-BIT CARTRIDGE', 300, 144, 14, '#181A24', 'center');

        // Main recessed cartridge label sticker
        hardBox(ctx, U, 38, 178, 524, 544, '#10121A', '#10121A', '#8D96AA', 0, 6, 4.5, 12);
        // Pixel checkerboard top border inside label
        drawCheckBand(ctx, 42, 182, 516, 36, 18, '#FF2D85', '#FFE02E');
        // Bold bright angled arcade action stripes across upper label (y=218..460)
        ctx.save();
        ctx.beginPath(); ctx.rect(42, 218, 516, 244); ctx.clip();
        ctx.fillStyle = '#00F0FF'; ctx.fillRect(42, 218, 516, 244);
        [['#FF2D85', 220], ['#FFE02E', 284], ['#FFFFFF', 348]].forEach(([c, sx]) => {
          ctx.fillStyle = c;
          ctx.beginPath(); ctx.moveTo(sx, 218); ctx.lineTo(sx + 58, 218); ctx.lineTo(sx - 66, 462); ctx.lineTo(sx - 124, 462); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#10121A'; ctx.lineWidth = 3; ctx.stroke();
        });
        hardBox(ctx, U, 356, 250, 174, 124, '#10121A', '#FFE02E', '#10121A', 7, 7, 3.5);
        drawDisplay(ctx, '64M', 443, 296, 46, '#00F0FF', 'center');
        drawMono(ctx, 'ROM VER 1.4', 443, 344, 14, '#FFE02E', 'center');
        drawPill(ctx, U, 64, 396, 184, 44, 'PRESS START', '#FFE02E', '#10121A', '#10121A', '#10121A', 15);
        ctx.restore();

        // Crisp neon divider line above clean dark bottom label zone
        ctx.fillStyle = '#00F0FF'; ctx.fillRect(42, 462, 516, 6);
        ctx.fillStyle = '#10121A'; ctx.fillRect(42, 468, 516, 250);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #15 Subway Transit Map Diagram (top_right, light)
    {
      id: 'brutal_15', name: 'Subway Transit Map', shape: 'subway_map', layout: 'top_right',
      pal: { bg: '#F5F4EE', card: '#FFFFFF', ink: '#101216', muted: '#464A56', acc: '#1740D6', pop: '#FF2D1E', pop2: '#00A86B', pop3: '#FFB800', border: '#101216', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#F5F4EE'; ctx.fillRect(0, 0, W, H);
        // Subtle cartographic grid
        ctx.strokeStyle = 'rgba(16,18,22,0.07)'; ctx.lineWidth = 1;
        for (let x = 30; x < W; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
        for (let y = 30; y < H; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

        const drawLine = (pts, color, lw = 14) => {
          ctx.save();
          ctx.beginPath();
          pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.strokeStyle = '#101216'; ctx.lineWidth = lw + 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
          ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
          ctx.restore();
        };
        const drawStation = (x, y, interchange = false) => {
          ctx.save();
          ctx.beginPath(); ctx.arc(x, y, interchange ? 13 : 8, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF'; ctx.fill();
          ctx.strokeStyle = '#101216'; ctx.lineWidth = interchange ? 4.5 : 3; ctx.stroke();
          ctx.restore();
        };

        // Bold 45-degree transit routes weaving cleanly across left column & bottom 60%
        drawLine([[58, 0], [58, 390], [210, 542], [600, 542]], '#FF2D1E');
        drawLine([[92, 0], [92, 310], [260, 478], [410, 478], [520, 368], [600, 368]], '#1740D6');
        drawLine([[0, 624], [186, 624], [322, 488], [322, 316], [472, 316], [600, 444]], '#00A86B');
        drawLine([[0, 452], [164, 452], [358, 646], [534, 646], [534, 756]], '#FFB800');
        drawLine([[240, 756], [240, 580], [398, 422], [600, 422]], '#E01E84');

        // Crisp station interchange nodes
        [[58, 120, false], [58, 280, false], [92, 220, false], [58, 390, true], [92, 310, true],
         [164, 452, true], [260, 478, true], [322, 488, true], [322, 316, true], [410, 478, true],
         [210, 542, true], [358, 646, true], [480, 542, false], [534, 646, false], [472, 316, true]
        ].forEach(([x, y, inter]) => drawStation(x, y, inter));

        // Bottom-left transit legend box
        hardBox(ctx, U, 24, 658, 226, 76, '#FFFFFF', '#101216', '#101216', 5, 5, 3);
        drawMono(ctx, 'METRO LINE MAP', 38, 680, 13, '#101216');
        [['#FF2D1E', 'M1'], ['#1740D6', 'M2'], ['#00A86B', 'M3'], ['#FFB800', 'M4']].forEach(([c, t], i) => {
          ctx.fillStyle = c; ctx.fillRect(38 + i * 50, 696, 40, 24);
          ctx.strokeStyle = '#101216'; ctx.lineWidth = 2; ctx.strokeRect(38 + i * 50, 696, 40, 24);
          drawMono(ctx, t, 58 + i * 50, 708, 12, '#FFFFFF', 'center');
        });

        // Clean white top_right title legend card
        const s = safeRect(U, 'top_right', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FFFFFF', '#101216', '#101216', 8, 8, 4);
        ctx.fillStyle = '#1740D6'; ctx.fillRect(s.x, s.y, s.w, 10);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #16 Sticker-Bomb Notebook Cover (center, dark)
    {
      id: 'brutal_16', name: 'Sticker-Bomb Cover', shape: 'sticker_bomb', layout: 'center',
      pal: { bg: '#C8FF1A', card: '#0D0E13', ink: '#FAF8F0', muted: '#C2C6D4', acc: '#FF4CA6', pop: '#C8FF1A', pop2: '#00E5FF', pop3: '#FFE02E', border: '#FAF8F0', dark: true },
      render(ctx, rng, pal, U) {
        // Blazing acid-lime notebook cover plastered edge-to-edge with pop stickers!
        ctx.fillStyle = '#C8FF1A'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(13,14,19,0.14)'; ctx.lineWidth = 2;
        for (let y = 24; y < H; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

        // Perimeter sticker bomb collage (strictly ringing outside center safe zone!)
        ctx.save(); ctx.translate(124, 92); ctx.rotate(-0.18);
        drawPill(ctx, U, -96, -32, 192, 64, 'NO RULES!', '#FF4CA6', '#FAF8F0', '#101116', '#101116', 22);
        ctx.restore();
        ctx.save(); ctx.translate(310, 76); ctx.rotate(0.08);
        hardBox(ctx, U, -92, -32, 184, 64, '#FFFFFF', '#101116', '#101116', 6, 6, 3.5);
        drawCheckBand(ctx, -90, -30, 180, 60, 18, '#101116', '#FFFFFF');
        ctx.restore();
        drawStarburst(ctx, 496, 118, 78, 46, 13, '#FFE02E', '#101116', 3.5, '#101116');
        drawDisplay(ctx, 'NEW', 496, 120, 26, '#101116', 'center');
        ctx.save(); ctx.translate(214, 190); ctx.rotate(0.06);
        hardBox(ctx, U, -110, -34, 220, 68, '#00E5FF', '#101116', '#101116', 6, 6, 3.5);
        U.drawMicroBarcode(ctx, -92, -18, 184, 36, '#101116', 1616);
        ctx.restore();
        drawLightning(ctx, [[22, 230], [72, 230], [44, 330], [74, 330], [18, 466], [42, 354], [14, 354]], '#FF4CA6', '#101116', 3.5, '#101116', 5, 5);
        drawBlockArrow(ctx, 560, 380, 132, 28, 90, '#FFFFFF', '#101116', 3.5, '#101116');
        ctx.save(); ctx.translate(148, 622); ctx.rotate(0.14);
        hardBox(ctx, U, -112, -52, 224, 104, '#FF4D1A', '#101116', '#101116', 7, 7, 3.5, 10);
        drawDisplay(ctx, 'TOKYO 26', 0, -10, 30, '#FAF8F0', 'center');
        drawMono(ctx, 'STREET EDITION // 16', 0, 26, 13, '#FFE02E', 'center');
        ctx.restore();
        ctx.save(); ctx.translate(330, 564); ctx.rotate(-0.08);
        drawPill(ctx, U, -88, -28, 176, 56, 'FRAGILE!', '#FFFFFF', '#101116', '#101116', '#101116', 20);
        ctx.restore();
        ctx.save(); ctx.translate(476, 650); ctx.rotate(-0.12);
        hardBox(ctx, U, -88, -48, 176, 96, '#1F4BFF', '#101116', '#101116', 7, 7, 3.5);
        drawDisplay(ctx, 'DIY★', 0, 2, 36, '#FFE02E', 'center');
        ctx.restore();

        // Crisp matte jet-black center title plaque with thick white + pink offset border!
        const s = safeRect(U, 'center', 18, 14);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#0D0E13', '#FAF8F0', '#101116', 10, 10, 4.5);
        ctx.strokeStyle = '#FF4CA6'; ctx.lineWidth = 3;
        ctx.strokeRect(s.x + 8, s.y + 8, s.w - 16, s.h - 16);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #17 Hard-Shadow Bento Card Mosaic (top, light)
    {
      id: 'brutal_17', name: 'Hard-Shadow Bento', shape: 'bento_mosaic', layout: 'top',
      pal: { bg: '#9EF7D2', card: '#FFFFFF', ink: '#101014', muted: '#464854', acc: '#1A38D8', pop: '#FF3D8B', pop2: '#FFE02E', pop3: '#1F4BFF', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#9EF7D2'; ctx.fillRect(0, 0, W, H);
        // Cell 1 (Top Hero Card = safe zone top!)
        const s = safeRect(U, 'top', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FFFFFF', '#101014', '#101014', 8, 8, 4, 14);

        // Cell 2 (Mid-Left tall hot-pink card)
        hardBox(ctx, U, 28, 286, 218, 256, '#FF3D8B', '#101014', '#101014', 8, 8, 4, 14);
        drawDisplay(ctx, '17', 137, 378, 96, '#FFFFFF', 'center');
        drawPill(ctx, U, 52, 466, 170, 44, 'BENTO UI', '#FFE02E', '#101014', '#101014', '#101014', 16);

        // Cell 3 (Mid-Right wide cobalt card with halftone)
        hardBox(ctx, U, 268, 286, 300, 152, '#1F4BFF', '#101014', '#101014', 8, 8, 4, 14);
        U.drawHalftoneRect(ctx, 276, 294, 284, 136, 14, 'rgba(255,255,255,0.22)', (nx) => 1.5 + nx * 2.5);
        drawBlockArrow(ctx, 418, 362, 168, 36, 0, '#FFE02E', '#101014', 3.5, '#101014');

        // Cell 4 (Lower-Right chrome-yellow barcode card)
        hardBox(ctx, U, 268, 460, 300, 124, '#FFE02E', '#101014', '#101014', 8, 8, 4, 14);
        U.drawMicroBarcode(ctx, 290, 480, 256, 54, '#101014', 1717);
        drawMono(ctx, 'MODULAR GRID · 05 CELLS', 418, 558, 13, '#101014', 'center');

        // Cell 5 (Bottom-Left checker square card)
        hardBox(ctx, U, 28, 566, 218, 154, '#FFFFFF', '#101014', '#101014', 8, 8, 4, 14);
        ctx.save(); U.drawRoundedRect(ctx, 30, 568, 214, 150, 12); ctx.clip();
        drawCheckBand(ctx, 28, 566, 218, 154, 26, '#FFFFFF', '#101014');
        ctx.restore();

        // Cell 6 (Bottom-Right electric orange pill strip)
        hardBox(ctx, U, 268, 606, 300, 114, '#FF681F', '#101014', '#101014', 8, 8, 4, 14);
        drawDisplay(ctx, 'POP//26', 418, 664, 38, '#FFFFFF', 'center');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #18 Retro Terminal / DOS CRT Command Window (bottom, dark)
    {
      id: 'brutal_18', name: 'DOS CRT Terminal', shape: 'dos_terminal', layout: 'bottom',
      pal: { bg: '#E6E0CE', card: '#09100C', ink: '#F2FFF6', muted: '#9CC7AC', acc: '#33FF77', pop: '#FFE02E', border: '#33FF77', dark: true },
      render(ctx, rng, pal, U) {
        // 1984 sculptural retro beige-putty CRT monitor housing!
        ctx.fillStyle = '#E6E0CE'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#101214'; ctx.lineWidth = 4.5; ctx.strokeRect(10, 10, W - 20, H - 20);

        // Top sculpted CRT hood with cooling vent slots + chunky red power rocker switch
        for (let i = 0; i < 12; i++) {
          ctx.fillStyle = '#181A1E'; ctx.fillRect(30 + i * 24, 28, 12, 42);
        }
        hardBox(ctx, U, 336, 26, 134, 46, '#FAF7EF', '#101214', '#101214', 4, 4, 3);
        drawDisplay(ctx, 'CRT-18', 403, 50, 22, '#101214', 'center');
        // Red power toggle switch & green LED
        hardBox(ctx, U, 490, 26, 44, 46, '#FF341A', '#101214', '#101214', 4, 4, 3);
        drawMono(ctx, 'I/O', 512, 49, 13, '#FFFFFF', 'center');
        ctx.beginPath(); ctx.arc(558, 49, 10, 0, Math.PI * 2);
        ctx.fillStyle = '#33FF77'; ctx.fill(); ctx.strokeStyle = '#101214'; ctx.lineWidth = 3; ctx.stroke();

        // Recessed phosphor-black CRT screen window!
        hardBox(ctx, U, 24, 92, 552, 636, '#09100C', '#101214', '#ABA38F', 0, 6, 4.5, 10);
        // Bright phosphor-green DOS header bar
        ctx.fillStyle = '#33FF77'; ctx.fillRect(26, 94, 548, 44);
        drawMono(ctx, 'C:\\MOYUE\\ZINE_OS.EXE', 44, 116, 17, '#09100C');
        drawMono(ctx, '[ _ ] [ □ ] [ X ]', 556, 116, 15, '#09100C', 'right');

        // Bright filled DOS BIOS status banner + progress block in upper CRT (y=154..450)
        hardBox(ctx, U, 44, 156, 512, 114, '#183622', '#33FF77', null, 0, 0, 3);
        drawDisplay(ctx, 'BRUTAL-DOS v6.4', 64, 192, 30, '#33FF77');
        drawMono(ctx, '640KB RAM OK · EGA COLOR · DRV C: READY', 64, 238, 15, '#FAF8F0');

        // Glowing segmented yellow/green progress bar
        hardBox(ctx, U, 44, 290, 512, 58, '#101E16', '#33FF77', null, 0, 0, 3);
        for (let i = 0; i < 16; i++) {
          ctx.fillStyle = i < 10 ? '#33FF77' : (i < 13 ? '#FFE02E' : 'rgba(51,255,119,0.20)');
          ctx.fillRect(56 + i * 30.5, 302, 23, 34);
        }
        drawMono(ctx, '> EXEC TITLE_RENDERER.COM _', 46, 384, 18, '#FFE02E');
        ctx.fillStyle = '#33FF77'; ctx.fillRect(366, 371, 18, 24);

        // Bright solid green DOS function-key bar separating upper UI & clean bottom viewport!
        ctx.fillStyle = '#33FF77'; ctx.fillRect(26, 434, 548, 34);
        drawMono(ctx, 'F1 HELP   F2 PRINT   F5 RUN   F10 EXIT', 44, 451, 14, '#09100C');
        drawPaperFinish(ctx, U, true);
      },
    },

    // #19 Zine Stapled Fold Spine (top_right, light)
    {
      id: 'brutal_19', name: 'Stapled Fold Zine', shape: 'stapled_zine', layout: 'top_right',
      pal: { bg: '#F4EFE4', card: '#FAF7F0', ink: '#121216', muted: '#4D4D58', acc: '#D91A60', pop: '#FF3680', pop2: '#FFE02E', pop3: '#1840E0', border: '#121216', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#F4EFE4'; ctx.fillRect(0, 0, W, H);
        // Spine fold gutter shadow on far left (x=0..86)
        ctx.fillStyle = '#E2DAC9'; ctx.fillRect(0, 0, 68, H);
        U.drawSpineCrease(ctx, false, 58);
        ctx.strokeStyle = '#121216'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(68, 0); ctx.lineTo(68, H); ctx.stroke();

        // Heavy metallic wire saddle-stitch staples along left spine!
        [152, 378, 604].forEach((sy) => {
          // Staple punch holes
          ctx.fillStyle = '#121216';
          ctx.fillRect(20, sy - 38, 12, 8); ctx.fillRect(20, sy + 30, 12, 8);
          // Metallic chrome wire bar
          hardBox(ctx, U, 26, sy - 36, 12, 72, '#D8DCE4', '#121216', 'rgba(18,18,22,0.55)', 4, 3, 2.5, 4);
          ctx.fillStyle = '#FFFFFF'; ctx.fillRect(29, sy - 30, 3, 60);
        });

        // Lower-left & bottom cut-out punk collage paper scraps + halftone corner
        U.drawHalftoneRect(ctx, 68, 460, 532, 296, 14, 'rgba(24,64,224,0.22)', (nx, ny) => 1.2 + ny * 3.4);

        // Tilted paper scrap 1 (hot pink)
        ctx.save(); ctx.translate(226, 424); ctx.rotate(-0.11);
        hardBox(ctx, U, -138, -74, 276, 148, '#FF3680', '#121216', '#121216', 9, 9, 3.5);
        drawDisplay(ctx, 'COPY', 0, -14, 52, '#FAF7F0', 'center');
        drawDisplay(ctx, 'PASTE', 0, 36, 46, '#FFE02E', 'center');
        ctx.restore();

        // Tilted paper scrap 2 (cobalt + checker strip)
        ctx.save(); ctx.translate(432, 546); ctx.rotate(0.09);
        hardBox(ctx, U, -134, -84, 268, 168, '#1840E0', '#121216', '#121216', 9, 9, 3.5);
        drawCheckBand(ctx, -124, -74, 248, 36, 18, '#FAF7F0', '#121216');
        drawMono(ctx, 'XEROX ZINE · 300 COPIES', 0, 6, 14, '#FAF7F0', 'center');
        U.drawMicroBarcode(ctx, -96, 28, 192, 38, '#FFE02E', 1919);
        ctx.restore();

        // Torn yellow masking strip & corner stamp
        drawMaskingTape(ctx, 168, 636, 170, 42, -8, '#FFE02E', '#121216');
        drawMono(ctx, 'HAND STAPLED', 168, 637, 14, '#121216', 'center');

        // Clean top_right title paper scrap
        const s = safeRect(U, 'top_right', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FAF7F0', '#121216', '#121216', 8, 8, 4);
        drawMaskingTape(ctx, s.x + s.w - 30, s.y + 8, 88, 24, 24, '#FF3680', '#121216');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #20 Pop-Art Halftone Lightning Bolt & Zigzag Wave (bottom_right, dark)
    {
      id: 'brutal_20', name: 'Halftone Bolt Wave', shape: 'lightning_pop', layout: 'bottom_right',
      pal: { bg: '#0E194D', card: '#0D0E14', ink: '#FAF8F0', muted: '#BCC2D4', acc: '#FFE12B', pop: '#FF2D85', pop2: '#00E5FF', border: '#FFE12B', dark: true },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#0E194D'; ctx.fillRect(0, 0, W, H);
        // Dramatic cyan Ben-Day halftone gradient field
        U.drawHalftoneRect(ctx, 0, 0, W, H, 15, '#00E5FF', (nx, ny) => 0.8 + (1 - ny * 0.65) * 4.0);

        // Bold kinetic zigzag waves across upper-right & left edge
        drawZigzag(ctx, 290, 64, 584, 64, 18, 12, '#FF2D85', 8);
        drawZigzag(ctx, 290, 114, 584, 114, 18, 12, '#FFE12B', 6);
        drawZigzag(ctx, 56, 420, 56, 728, 18, 12, '#00E5FF', 7);

        // Giant jagged electric lightning bolt slashing across top-left to mid-right!
        const bolt = [
          [242, 26], [94, 280], [218, 280], [116, 474],
          [378, 224], [246, 224], [362, 26],
        ];
        // Hot-pink offset echo
        drawLightning(ctx, bolt, '#FF2D85', '#0D0E14', 4, null, 18, 14);
        // Chrome-yellow primary bolt
        drawLightning(ctx, bolt, '#FFE12B', '#0D0E14', 4.5, '#0D0E14', 8, 8);

        // Graphic voltage pill badge
        drawPill(ctx, U, 396, 366, 170, 52, '10,000V!', '#FF2D85', '#FAF8F0', '#0D0E14', '#0D0E14', 20);
        drawStarburst(ctx, 494, 230, 62, 34, 10, '#00E5FF', '#0D0E14', 3.5, '#0D0E14');
        drawDisplay(ctx, '⚡', 494, 232, 30, '#0D0E14', 'center');

        // Clean obsidian bottom_right title box with thick chrome-yellow outline
        const s = safeRect(U, 'bottom_right', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#0D0E14', '#FFE12B', '#FF2D85', 8, 8, 4);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #21 Exhibition Pass / VIP Lanyard Badge (bottom, light)
    {
      id: 'brutal_21', name: 'VIP Press Pass', shape: 'vip_lanyard', layout: 'bottom',
      pal: { bg: '#FF3E1D', card: '#FFFFFF', ink: '#101014', muted: '#4A4D5A', acc: '#183BD6', pop: '#FFE02E', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#FF3E1D'; ctx.fillRect(0, 0, W, H);
        // Diagonal subtle lanyard stripe backdrop
        drawHazardStripe(ctx, 0, 0, W, H, 36, '#FF3E1D', '#E83012', -35);

        // Woven lanyard strap descending from top edge into metal clip
        ctx.fillStyle = '#101014'; ctx.fillRect(262, 0, 76, 86);
        ctx.fillStyle = '#FFE02E'; ctx.fillRect(274, 0, 10, 86); ctx.fillRect(316, 0, 10, 86);
        // Metal lobster clasp & ring
        hardBox(ctx, U, 276, 70, 48, 44, '#D6DCE6', '#101014', '#101014', 4, 4, 3.5, 8);

        // Physical rounded laminated VIP badge card
        hardBox(ctx, U, 30, 96, 540, 634, '#FFFFFF', '#101014', '#101014', 10, 10, 4.5, 22);
        // Top punched horizontal lanyard slot oval
        hardBox(ctx, U, 232, 118, 136, 26, '#FF3E1D', '#101014', null, 0, 0, 3.5, 13);

        // Bold vertical cobalt PRESS stripe on upper-left + right pass blocks
        ctx.fillStyle = '#183BD6'; ctx.fillRect(32, 166, 172, 294);
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(30, 166); ctx.lineTo(570, 166);
        ctx.moveTo(30, 460); ctx.lineTo(570, 460);
        ctx.moveTo(204, 166); ctx.lineTo(204, 460);
        ctx.stroke();

        ctx.save(); ctx.translate(118, 314); ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'PRESS', 0, 0, 58, '#FFE02E', 'center');
        ctx.restore();

        // Right upper badge details
        drawDisplay(ctx, 'ALL ACCESS', 226, 214, 38, '#101014');
        hardBox(ctx, U, 226, 248, 318, 82, '#FFE02E', '#101014', '#101014', 6, 6, 3.5);
        drawDisplay(ctx, 'PASS 26', 385, 290, 44, '#101014', 'center');
        U.drawMicroBarcode(ctx, 226, 354, 318, 56, '#101014', 2121);
        drawMono(ctx, 'EXHIBITION · BACKSTAGE · VIP', 226, 434, 14, '#183BD6');

        // Bottom clean area inside badge card is naturally the `bottom` safe zone!
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(36, 466, 528, 254);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #22 Skateboard Deck / Streetwear Hang-Tag (top, dark)
    {
      id: 'brutal_22', name: 'Streetwear Hang-Tag', shape: 'skate_hangtag', layout: 'top',
      pal: { bg: '#FF5C1A', card: '#111217', ink: '#FAF8F0', muted: '#C0C5D0', acc: '#C8FF1A', pop: '#FF5C1A', pop2: '#FFFFFF', border: '#C8FF1A', dark: true },
      render(ctx, rng, pal, U) {
        // Punchy blaze-orange streetwear woven hang-tag ground!
        ctx.fillStyle = '#FF5C1A'; ctx.fillRect(0, 0, W, H);
        // Woven heavy canvas micro-stitch border around whole hang-tag
        ctx.save();
        ctx.setLineDash([12, 8]);
        ctx.strokeStyle = '#111217'; ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, W - 36, H - 36);
        ctx.restore();

        // Top-right metallic grommet eyelet dot (outside top safe zone x=42..534!)
        ctx.beginPath(); ctx.arc(558, 52, 17, 0, Math.PI * 2);
        ctx.fillStyle = '#FAF8F0'; ctx.fill(); ctx.strokeStyle = '#111217'; ctx.lineWidth = 3.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(558, 52, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#111217'; ctx.fill();

        // Lower 60%: bold high-contrast white / acid-lime / black racing chevrons!
        ctx.save();
        ctx.beginPath(); ctx.rect(32, 282, 536, 438); ctx.clip();
        ctx.fillStyle = '#FAF8F0'; ctx.fillRect(32, 282, 536, 438);
        const chevCols = ['#C8FF1A', '#111217', '#FAF8F0', '#FF5C1A', '#C8FF1A', '#111217'];
        for (let i = 0; i < 6; i++) {
          const cy = 264 + i * 74;
          ctx.fillStyle = chevCols[i];
          ctx.beginPath();
          ctx.moveTo(32, cy); ctx.lineTo(300, cy + 88); ctx.lineTo(568, cy);
          ctx.lineTo(568, cy + 50); ctx.lineTo(300, cy + 138); ctx.lineTo(32, cy + 50);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#111217'; ctx.lineWidth = 3.5; ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = '#111217'; ctx.lineWidth = 4.5; ctx.strokeRect(32, 282, 536, 438);

        // Crisp white woven streetwear care label patch pinned over chevrons
        hardBox(ctx, U, 140, 510, 320, 170, '#FAF8F0', '#111217', '#111217', 9, 9, 4);
        drawDisplay(ctx, 'HEAVY 420G', 300, 558, 32, '#111217', 'center');
        drawMono(ctx, 'SIZE: OS · 100% COTTON · LOT 22', 300, 598, 13, '#FF5C1A', 'center');
        U.drawMicroBarcode(ctx, 180, 622, 240, 40, '#111217', 2222);

        // Clean dark obsidian top hang-tag box
        const s = safeRect(U, 'top', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#111217', '#C8FF1A', '#111217', 7, 7, 4);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #23 Brutalist File Folder with Top Stepped Index Tab (bottom_right, light)
    {
      id: 'brutal_23', name: 'Stepped File Folder', shape: 'file_folder', layout: 'bottom_right',
      pal: { bg: '#FF2D85', card: '#FAF5E4', ink: '#121216', muted: '#4E4B44', acc: '#1538C8', pop: '#FFE02E', border: '#121216', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#FF2D85'; ctx.fillRect(0, 0, W, H);
        // Back manila divider peeking slightly behind
        ctx.fillStyle = '#FFE02E';
        ctx.beginPath(); ctx.moveTo(260, 42); ctx.lineTo(540, 42); ctx.lineTo(568, 92); ctx.lineTo(568, 720); ctx.lineTo(44, 720); ctx.lineTo(44, 92); ctx.closePath();
        ctx.fill(); ctx.strokeStyle = '#121216'; ctx.lineWidth = 4; ctx.stroke();

        // Front Hero File Folder with stepped top-left index tab!
        const traceFolder = (ox, oy) => {
          ctx.beginPath();
          ctx.moveTo(26 + ox, 34 + oy);
          ctx.lineTo(256 + ox, 34 + oy);
          ctx.lineTo(286 + ox, 94 + oy);
          ctx.lineTo(566 + ox, 94 + oy);
          ctx.lineTo(566 + ox, 730 + oy);
          ctx.lineTo(26 + ox, 730 + oy);
          ctx.closePath();
        };
        traceFolder(9, 9); ctx.fillStyle = '#121216'; ctx.fill();
        traceFolder(0, 0); ctx.fillStyle = '#FAF5E4'; ctx.fill();
        ctx.strokeStyle = '#121216'; ctx.lineWidth = 4; ctx.stroke();

        // Tab label
        drawMono(ctx, 'FILE // NO.23', 48, 68, 17, '#121216');
        ctx.fillStyle = '#1538C8'; ctx.fillRect(28, 94, 536, 12);

        // Metallic bent paperclip graphic clipping top-right edge!
        ctx.save();
        ctx.strokeStyle = '#121216'; ctx.lineWidth = 11; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(476, 170); ctx.lineTo(476, 68); ctx.arc(496, 68, 20, Math.PI, 0);
        ctx.lineTo(516, 194); ctx.arc(499, 194, 17, 0, Math.PI); ctx.lineTo(482, 108);
        ctx.stroke();
        ctx.strokeStyle = '#E2E6EE'; ctx.lineWidth = 5; ctx.stroke();
        ctx.restore();

        // Ruled dossier index grid in upper half (y=130..456)
        ctx.strokeStyle = 'rgba(21,56,200,0.22)'; ctx.lineWidth = 1.5;
        for (let x = 48; x <= 544; x += 28) { ctx.beginPath(); ctx.moveTo(x, 130); ctx.lineTo(x, 456); ctx.stroke(); }
        for (let y = 130; y <= 456; y += 28) { ctx.beginPath(); ctx.moveTo(48, y); ctx.lineTo(544, y); ctx.stroke(); }
        ctx.strokeStyle = '#121216'; ctx.lineWidth = 3; ctx.strokeRect(48, 130, 496, 326);

        // Bold dossier stamp & classification sticker inside upper grid
        hardBox(ctx, U, 74, 162, 344, 94, '#1538C8', '#121216', '#121216', 6, 6, 3.5);
        drawDisplay(ctx, 'DOSSIER 23', 246, 210, 38, '#FFE02E', 'center');
        ctx.save(); ctx.translate(216, 356); ctx.rotate(-0.12);
        hardBox(ctx, U, -124, -44, 248, 88, '#FFFFFF', '#D92200', null, 0, 0, 4.5, 6);
        drawDisplay(ctx, 'TOP SECRET', 0, 2, 28, '#D92200', 'center');
        ctx.restore();
        U.drawMicroBarcode(ctx, 376, 314, 146, 104, '#121216', 2323);

        // Left archive index strip (x=28..108)
        ctx.fillStyle = '#121216'; ctx.fillRect(48, 480, 62, 228);
        ctx.save(); ctx.translate(79, 594); ctx.rotate(-Math.PI / 2);
        drawMono(ctx, 'CONFIDENTIAL · ARCHIVE', 0, 0, 14, '#FFE02E', 'center');
        ctx.restore();

        // Clean cream bottom_right face (y=480..718, x=122..556)
        ctx.fillStyle = '#FAF5E4'; ctx.fillRect(122, 480, 434, 236);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #24 Vintage Arcade High-Score Frame (top_right, dark)
    {
      id: 'brutal_24', name: 'Arcade High-Score', shape: 'arcade_hiscore', layout: 'top_right',
      pal: { bg: '#090A14', card: '#090A14', ink: '#FAF8F2', muted: '#B8C2DC', acc: '#00F0FF', pop: '#FF2D85', pop2: '#FFE02E', border: '#00F0FF', dark: true },
      render(ctx, rng, pal, U) {
        // Bold dark-CRT upper arcade cabinet + neon pixel scoreboard + blazing arcade control deck below!
        ctx.fillStyle = '#090A14'; ctx.fillRect(0, 0, W, H);

        // Left vertical retro arcade cabinet side-art panel (x=0..108, strictly left of top_right safe zone!)
        ctx.fillStyle = '#FF2D85'; ctx.fillRect(0, 0, 106, H);
        drawCheckBand(ctx, 0, 0, 106, 92, 18, '#FFE02E', '#090A14');
        drawCheckBand(ctx, 0, H - 92, 106, 92, 18, '#00F0FF', '#090A14');
        ctx.strokeStyle = '#090A14'; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(106, 0); ctx.lineTo(106, H); ctx.stroke();
        ctx.save(); ctx.translate(53, 378); ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'ARCADE · 1UP', 0, 2, 36, '#FAF8F2', 'center');
        ctx.restore();

        // Stepped 8-bit pixel corner frame around `top_right` high-score CRT title screen!
        const s = safeRect(U, 'top_right', 12, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#090A14', '#00F0FF', '#FF2D85', 7, 7, 4);
        // Pixel corner teeth on CRT frame
        ctx.fillStyle = '#FFE02E';
        [[s.x - 4, s.y - 4], [s.x + s.w - 14, s.y - 4], [s.x - 4, s.y + s.h - 14], [s.x + s.w - 14, s.y + s.h - 14]].forEach(([px, py]) => {
          ctx.fillRect(px, py, 18, 18);
        });

        // Mid-section: Pixel Space-Invader Arena + Glowing Yellow High-Score Table (y=282..524)
        hardBox(ctx, U, 124, 282, 452, 238, '#121528', '#FFE02E', '#00F0FF', 6, 6, 4);
        // Top HUD bar inside arena
        ctx.fillStyle = '#FFE02E'; ctx.fillRect(126, 284, 448, 44);
        drawDisplay(ctx, 'HI-SCORE 999990', 350, 307, 26, '#090A14', 'center');
        // Pixel alien sprites marching across CRT
        [184, 266, 350, 434, 516].forEach((px, idx) => {
          ctx.fillStyle = idx % 2 === 0 ? '#C8FF1A' : '#FF2D85';
          ctx.fillRect(px - 18, 350, 36, 11);
          ctx.fillRect(px - 24, 361, 48, 11);
          ctx.fillRect(px - 16, 372, 10, 9); ctx.fillRect(px + 6, 372, 10, 9);
          ctx.fillStyle = '#090A14';
          ctx.fillRect(px - 10, 361, 6, 6); ctx.fillRect(px + 4, 361, 6, 6);
        });
        // Segmented neon Power / Shield bar
        drawMono(ctx, 'SHIELD', 146, 424, 14, '#00F0FF');
        for (let i = 0; i < 12; i++) {
          ctx.fillStyle = i < 4 ? '#FF2D85' : (i < 8 ? '#FFE02E' : (i < 11 ? '#00F0FF' : '#262C46'));
          ctx.fillRect(222 + i * 28, 410, 22, 26);
        }
        drawMono(ctx, '1ST  MOY   999,990   STAGE 50', 350, 466, 14, '#FAF8F2', 'center');
        drawMono(ctx, '2ND  TYO   784,200   STAGE 38', 350, 494, 14, '#C8FF1A', 'center');

        // Bottom blazing cyan/yellow physical arcade control deck (y=544..732)
        hardBox(ctx, U, 124, 544, 452, 188, '#00F0FF', '#090A14', '#FF2D85', 6, 6, 4);
        drawDisplay(ctx, 'INSERT COIN', 350, 588, 36, '#090A14', 'center');
        // Chunky tactile arcade action buttons
        hardBox(ctx, U, 148, 628, 120, 76, '#FF2D85', '#090A14', '#090A14', 5, 5, 3.5, 10);
        drawDisplay(ctx, '1P', 208, 668, 32, '#FAF8F2', 'center');
        hardBox(ctx, U, 290, 628, 120, 76, '#FAF8F2', '#090A14', '#090A14', 5, 5, 3.5, 10);
        drawMono(ctx, '25¢', 350, 668, 24, '#090A14', 'center');
        hardBox(ctx, U, 432, 628, 120, 76, '#FFE02E', '#090A14', '#090A14', 5, 5, 3.5, 10);
        drawDisplay(ctx, '2P', 492, 668, 32, '#090A14', 'center');
        drawPaperFinish(ctx, U, true);
      },
    },

    // #25 Poster Tear-Off Tabs Flyer (top, light)
    {
      id: 'brutal_25', name: 'Tear-Off Tabs Flyer', shape: 'tearoff_flyer', layout: 'top',
      pal: { bg: '#FFE02E', card: '#FFFFFF', ink: '#101014', muted: '#484852', acc: '#D92200', pop: '#1840E0', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        // Exposed dark urban wall along bottom where tabs are torn off!
        ctx.fillStyle = '#1E2028'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2;
        for (let y = 520; y < H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

        // Main yellow flyer body (y=0..562)
        ctx.fillStyle = '#FFE02E'; ctx.fillRect(0, 0, W, 562);
        // Tear-off strip tabs along bottom (8 tabs; tabs 2 & 5 ripped off!)
        const tabW = W / 8;
        for (let i = 0; i < 8; i++) {
          if (i === 2 || i === 5) continue; // torn off!
          const tx = i * tabW;
          ctx.save();
          if (i === 6) { ctx.translate(tx + tabW / 2, 562); ctx.rotate(0.08); ctx.translate(-(tx + tabW / 2), -562); }
          ctx.fillStyle = i % 2 === 0 ? '#FFE02E' : '#FAF7EC';
          ctx.fillRect(tx, 562, tabW, 184);
          ctx.strokeStyle = '#101014'; ctx.lineWidth = 3; ctx.strokeRect(tx, 562, tabW, 184);
          ctx.save(); ctx.translate(tx + tabW / 2, 654); ctx.rotate(-Math.PI / 2);
          drawMono(ctx, 'CALL 03-555-25', 0, 0, 14, '#101014', 'center');
          ctx.restore();
          ctx.restore();
        }
        // Horizontal dashed tear line
        ctx.save(); ctx.setLineDash([10, 7]); ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(0, 562); ctx.lineTo(W, 562); ctx.stroke(); ctx.restore();

        // Mid-band bold geometric megaphone + directional arrows (y=282..540)
        hardBox(ctx, U, 34, 286, 532, 248, '#1840E0', '#101014', '#101014', 8, 8, 4);
        // Geometric megaphone horn
        ctx.fillStyle = '#FF381E';
        ctx.beginPath(); ctx.moveTo(96, 384); ctx.lineTo(256, 324); ctx.lineTo(256, 492); ctx.lineTo(96, 434); ctx.closePath();
        ctx.fill(); ctx.strokeStyle = '#101014'; ctx.lineWidth = 4; ctx.stroke();
        hardBox(ctx, U, 64, 382, 42, 54, '#FFFFFF', '#101014', null, 0, 0, 3.5);
        hardBox(ctx, U, 114, 434, 32, 62, '#101014', '#101014', null, 0, 0, 0);
        // Acoustic jagged sound beams
        drawBlockArrow(ctx, 374, 348, 128, 22, -16, '#FFE02E', '#101014', 3.5, '#101014');
        drawBlockArrow(ctx, 412, 410, 152, 26, 0, '#FFFFFF', '#101014', 3.5, '#101014');
        drawBlockArrow(ctx, 374, 472, 128, 22, 16, '#FFE02E', '#101014', 3.5, '#101014');

        // Clean white top card
        const s = safeRect(U, 'top', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FFFFFF', '#101014', '#101014', 8, 8, 4);
        drawMaskingTape(ctx, 300, 26, 134, 28, -2, '#FF381E', '#101014');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #26 Memphis 1980s Pattern Mix (bottom_right, dark)
    {
      id: 'brutal_26', name: 'Memphis 80s Pattern', shape: 'memphis_mix', layout: 'bottom_right',
      pal: { bg: '#C6B4FF', card: '#110E1F', ink: '#FAF8F2', muted: '#C2BCD8', acc: '#FF4CA6', pop: '#00F0C0', pop2: '#FFE02E', border: '#00F0C0', dark: true },
      render(ctx, rng, pal, U) {
        // Electric 80s cyber-lavender Memphis ground with crisp dark confetti dots!
        ctx.fillStyle = '#C6B4FF'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(17,14,31,0.18)';
        for (let y = 18; y < H; y += 26) for (let x = 18; x < W; x += 26) ctx.fillRect(x, y, 4, 4);

        // Stepped diagonal grid block top-left
        hardBox(ctx, U, 30, 30, 224, 174, '#00F0C0', '#110E1F', '#110E1F', 10, 10, 4);
        ctx.strokeStyle = '#110E1F'; ctx.lineWidth = 2.5;
        for (let x = 58; x < 254; x += 28) { ctx.beginPath(); ctx.moveTo(x, 30); ctx.lineTo(x, 204); ctx.stroke(); }
        for (let y = 58; y < 204; y += 28) { ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(254, y); ctx.stroke(); }

        // Bold angled black-and-white striped Memphis slab
        ctx.save(); ctx.translate(422, 162); ctx.rotate(0.14);
        hardBox(ctx, U, -138, -68, 276, 136, '#FAF8F2', '#110E1F', '#FF4CA6', 10, 10, 4);
        drawHazardStripe(ctx, -136, -66, 272, 132, 16, '#FAF8F2', '#110E1F', 45);
        ctx.restore();

        // Scattered crisp Memphis confetti triangles (NO big orbs!)
        const tris = [
          [320, 62, 36, '#FFE02E', 0.3], [520, 314, 42, '#FF4CA6', -0.4], [116, 320, 46, '#FFE02E', 0.8],
          [364, 368, 38, '#00F0C0', -0.2], [58, 520, 36, '#FF4CA6', 0.5], [68, 666, 40, '#FFE02E', -0.6],
        ];
        tris.forEach(([cx, cy, r, col, rot]) => {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
          ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r * 0.92, r * 0.75); ctx.lineTo(-r * 0.92, r * 0.75); ctx.closePath();
          ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#110E1F'; ctx.lineWidth = 3.5; ctx.stroke();
          ctx.restore();
        });

        // Bold Memphis sine squiggles & zigzag ribbons
        drawSquiggle(ctx, 44, 250, 214, 16, 3, -8, '#FF2D85', 8);
        drawZigzag(ctx, 218, 306, 466, 276, 18, 10, '#110E1F', 7);
        drawSquiggle(ctx, 40, 414, 240, 14, 4, 12, '#FAF8F2', 8);
        drawZigzag(ctx, 36, 490, 94, 718, 16, 9, '#110E1F', 6.5);

        // Stepped Z-stair motif
        ctx.fillStyle = '#FF4CA6';
        ctx.beginPath();
        ctx.moveTo(354, 384); ctx.lineTo(426, 384); ctx.lineTo(426, 344); ctx.lineTo(498, 344);
        ctx.lineTo(498, 392); ctx.lineTo(466, 392); ctx.lineTo(466, 434); ctx.lineTo(354, 434); ctx.closePath();
        ctx.fill(); ctx.strokeStyle = '#110E1F'; ctx.lineWidth = 3.5; ctx.stroke();

        // Clean obsidian bottom_right title box with neon-mint border & hot-pink offset shadow!
        const s = safeRect(U, 'bottom_right', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#110E1F', '#00F0C0', '#FF4CA6', 9, 9, 4.5);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #27 Ransom / Collage Magazine Cutout Blocks (top_right, light)
    {
      id: 'brutal_27', name: 'Ransom Cutout Blocks', shape: 'ransom_collage', layout: 'top_right',
      pal: { bg: '#ECE4D2', card: '#FFFFFF', ink: '#101014', muted: '#484852', acc: '#D92200', pop: '#1840E0', pop2: '#C8FF1A', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#ECE4D2'; ctx.fillRect(0, 0, W, H);
        // Subtle editorial halftone background on left & bottom
        U.drawHalftoneRect(ctx, 0, 260, W, H - 260, 14, 'rgba(16,16,20,0.09)', () => 2.2);

        // Left vertical cutout strip (stays left of top_right safe zone x=132!)
        ctx.save(); ctx.translate(62, 174); ctx.rotate(-0.05);
        hardBox(ctx, U, -38, -142, 76, 284, '#101014', '#101014', '#FF341A', 7, 7, 3);
        ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'CUTOUT', 0, 2, 34, '#C8FF1A', 'center');
        ctx.restore();

        // Cascading tilted ransom magazine cutout letter & color blocks across lower 60%
        const cutouts = [
          { x: 110, y: 344, w: 124, h: 112, rot: -0.11, bg: '#FF341A', txt: 'R', fg: '#FFFFFF', fz: 74 },
          { x: 244, y: 334, w: 114, h: 102, rot: 0.08, bg: '#101014', txt: 'A', fg: '#FFE02E', fz: 68 },
          { x: 374, y: 348, w: 122, h: 108, rot: -0.07, bg: '#C8FF1A', txt: 'W', fg: '#101014', fz: 64 },
          { x: 506, y: 336, w: 98,  h: 104, rot: 0.12, bg: '#1840E0', txt: '!', fg: '#FFFFFF', fz: 72 },
          { x: 162, y: 492, w: 224, h: 92,  rot: 0.05, bg: '#FFFFFF', txt: 'ZINE', fg: '#101014', fz: 54 },
          { x: 432, y: 496, w: 234, h: 88,  rot: -0.06, bg: '#FF2D85', txt: 'NO.27', fg: '#FAF8F0', fz: 44 },
        ];
        cutouts.forEach((b) => {
          ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
          hardBox(ctx, U, -b.w / 2, -b.h / 2, b.w, b.h, b.bg, '#101014', '#101014', 8, 8, 3.8);
          drawDisplay(ctx, b.txt, 0, 3, b.fz, b.fg, 'center');
          ctx.restore();
        });

        // Bottom magazine strip with barcode & halftone swatch
        ctx.save(); ctx.translate(300, 646); ctx.rotate(-0.02);
        hardBox(ctx, U, -264, -48, 528, 96, '#FFE02E', '#101014', '#101014', 8, 8, 3.8);
        drawCheckBand(ctx, -254, -38, 126, 76, 19, '#101014', '#FFFFFF');
        U.drawMicroBarcode(ctx, -104, -26, 212, 52, '#101014', 2727);
        drawDisplay(ctx, 'PRINT', 188, 2, 30, '#D92200', 'center');
        ctx.restore();

        // Clean top_right cutout title sheet
        const s = safeRect(U, 'top_right', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FFFFFF', '#101014', '#101014', 8, 8, 4);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #28 Retro Calculator / Synth Grid Sticker Card (top, dark)
    {
      id: 'brutal_28', name: 'Synth Button Matrix', shape: 'synth_calc', layout: 'top',
      pal: { bg: '#E4E7EE', card: '#0D1411', ink: '#EFFFF4', muted: '#9EC2AE', acc: '#FF6B1A', pop: '#C8FF1A', pop2: '#00E5FF', border: '#C8FF1A', dark: true },
      render(ctx, rng, pal, U) {
        // Iconic Teenage Engineering OP-1 / Braun anodized silver-aluminum synth faceplate!
        ctx.fillStyle = '#C9CEDB'; ctx.fillRect(0, 0, W, H);
        hardBox(ctx, U, 16, 16, W - 32, H - 32, '#E8EBF2', '#101216', null, 0, 0, 4.5, 16);

        // Clean recessed deep-obsidian OLED display housing for `top` safe zone!
        const s = safeRect(U, 'top', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#0D1411', '#101216', '#9CA3B5', 0, 6, 4.5, 10);
        ctx.strokeStyle = '#C8FF1A'; ctx.lineWidth = 2; ctx.strokeRect(s.x + 6, s.y + 6, s.w - 12, s.h - 12);

        // Synth control header strip below OLED
        drawMono(ctx, 'OP-28 // STEP SEQUENCER', 42, 286, 15, '#101216');
        ['#FF6B1A', '#C8FF1A', '#00E5FF', '#FF2D85'].forEach((c, i) => {
          ctx.fillStyle = c; ctx.fillRect(418 + i * 36, 275, 24, 20);
          ctx.strokeStyle = '#101216'; ctx.lineWidth = 2.8; ctx.strokeRect(418 + i * 36, 275, 24, 20);
        });

        // Chunky 4x4 tactile square synth button matrix in lower half (bright crisp tactile keycaps!)
        const btnW = 114, btnH = 88, gap = 20, sx = 42, sy = 314;
        const labels = [
          ['7', '#FFFFFF', '#101216'], ['8', '#FFFFFF', '#101216'], ['9', '#FFFFFF', '#101216'], ['REC', '#FF381E', '#FAF8F0'],
          ['4', '#FFFFFF', '#101216'], ['5', '#FFFFFF', '#101216'], ['6', '#FFFFFF', '#101216'], ['BPM', '#FF6B1A', '#101216'],
          ['1', '#FFFFFF', '#101216'], ['2', '#FFFFFF', '#101216'], ['3', '#FFFFFF', '#101216'], ['FX',  '#00E5FF', '#101216'],
          ['0', '#FFE02E', '#101216'], ['.', '#FFE02E', '#101216'], ['CLR', '#FF2D85', '#FAF8F0'], ['RUN', '#C8FF1A', '#101216'],
        ];
        labels.forEach(([lbl, bg, fg], idx) => {
          const r = Math.floor(idx / 4), c = idx % 4;
          const bx = sx + c * (btnW + gap);
          const by = sy + r * (btnH + gap);
          hardBox(ctx, U, bx, by, btnW, btnH, bg, '#101216', '#101216', 6, 7, 3.5, 10);
          drawDisplay(ctx, lbl, bx + btnW / 2, by + btnH / 2 + 2, lbl.length > 1 ? 24 : 34, fg, 'center');
        });
        drawPaperFinish(ctx, U, false);
      },
    },

    // #29 Highway Road Sign / Traffic Arrow Poster (bottom, dark — reflective expressway green!)
    {
      id: 'brutal_29', name: 'Highway Fork Sign', shape: 'highway_sign', layout: 'bottom',
      pal: { bg: '#0A4A34', card: '#0A4A34', ink: '#FFFFFF', muted: '#C4E8D8', acc: '#FFE02E', pop: '#FF5A1F', border: '#FFFFFF', dark: true },
      render(ctx, rng, pal, U) {
        // Overhead bright daylight sky + steel highway gantry truss holding the reflective sign!
        ctx.fillStyle = '#E8EEF5'; ctx.fillRect(0, 0, W, 118);
        // Steel gantry horizontal beam & twin vertical mounting brackets
        ctx.fillStyle = '#9BA6B8'; ctx.fillRect(0, 34, W, 24);
        ctx.strokeStyle = '#101418'; ctx.lineWidth = 3.5; ctx.strokeRect(-2, 34, W + 4, 24);
        [136, 464].forEach((bx) => {
          hardBox(ctx, U, bx - 18, 0, 36, 118, '#C8D0DC', '#101418', '#101418', 5, 0, 3.5);
        });

        // Main reflective highway sign panel (y=96..740)
        hardBox(ctx, U, 14, 92, W - 28, H - 106, '#0A4A34', '#101418', null, 0, 0, 4.5, 28);
        // Reflective double white rim border
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8;
        U.drawRoundedRect(ctx, 26, 104, W - 52, H - 130, 22); ctx.stroke();

        // Giant bright chrome-yellow expressway exit header banner!
        hardBox(ctx, U, 44, 122, W - 88, 92, '#FFE02E', '#06261B', '#06261B', 0, 5, 4, 10);
        hardBox(ctx, U, 58, 134, 122, 68, '#0A4A34', '#06261B', null, 0, 0, 3, 8);
        drawDisplay(ctx, 'E-29', 119, 170, 34, '#FFE02E', 'center');
        drawDisplay(ctx, 'TOKYO BAY', 202, 156, 34, '#06261B');
        drawMono(ctx, 'EXIT 04  ·  2.5 KM AHEAD', 204, 192, 16, '#06261B');

        // Huge bold white & yellow directional fork arrows across upper-mid!
        drawBlockArrow(ctx, 412, 336, 206, 48, -90, '#FFFFFF', '#06261B', 4, '#06261B');
        drawBlockArrow(ctx, 198, 332, 196, 48, -135, '#FFE02E', '#06261B', 4, '#06261B');

        // Distance pills beside arrows
        drawPill(ctx, U, 54, 414, 168, 42, 'EXIT 500M', '#FF5A1F', '#FFFFFF', '#06261B', '#06261B', 15);
        drawPill(ctx, U, 342, 414, 204, 42, 'THRU TRAFFIC', '#FFFFFF', '#0A4A34', '#06261B', '#06261B', 15);

        // Seamless crisp white rule separating arrows from clean bottom highway sign field!
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(42, 472, W - 84, 6);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #30 Blueprint Brutal Construction Spec Sheet (bottom_right, dark)
    {
      id: 'brutal_30', name: 'Brutal Truss Spec', shape: 'blueprint_truss', layout: 'bottom_right',
      pal: { bg: '#D8F3FF', card: '#091744', ink: '#F7FAFF', muted: '#AFC6EE', acc: '#00F0FF', pop: '#FFE02E', border: '#F7FAFF', dark: true },
      render(ctx, rng, pal, U) {
        // High-contrast bright cyan-white structural drafting sheet framing deep blueprint spec block!
        ctx.fillStyle = '#D8F3FF'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(11,29,84,0.14)'; ctx.lineWidth = 1.2;
        for (let x = 24; x < W; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
        for (let y = 24; y < H; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

        // Thick double construction spec border
        ctx.strokeStyle = '#091744'; ctx.lineWidth = 5; ctx.strokeRect(18, 18, W - 36, H - 36);
        ctx.strokeStyle = '#1840E0'; ctx.lineWidth = 2; ctx.strokeRect(28, 28, W - 56, H - 56);

        // Giant architectural X-bracing steel truss bays across upper half (y=44..446)
        const tx = 44, ty = 44, tw = 512, th = 398;
        const midX = tx + tw / 2, midY = ty + th / 2;
        const drawXBay = (bx, by, bw, bh, bgCol, beamCol) => {
          ctx.save();
          ctx.fillStyle = bgCol; ctx.fillRect(bx, by, bw, bh);
          ctx.strokeStyle = '#091744'; ctx.lineWidth = 4; ctx.strokeRect(bx, by, bw, bh);
          ctx.strokeStyle = '#091744'; ctx.lineWidth = 22;
          ctx.beginPath();
          ctx.moveTo(bx + 10, by + 10); ctx.lineTo(bx + bw - 10, by + bh - 10);
          ctx.moveTo(bx + bw - 10, by + 10); ctx.lineTo(bx + 10, by + bh - 10);
          ctx.stroke();
          ctx.strokeStyle = beamCol; ctx.lineWidth = 12; ctx.stroke();
          hardBox(ctx, U, bx + bw / 2 - 18, by + bh / 2 - 18, 36, 36, '#FFFFFF', '#091744', null, 0, 0, 3);
          ctx.restore();
        };
        drawXBay(tx, ty, tw / 2, th / 2, '#FFFFFF', '#FFE02E');
        drawXBay(midX, ty, tw / 2, th / 2, '#00D8FF', '#FFFFFF');
        drawXBay(tx, midY, tw / 2, th / 2, '#FFE02E', '#091744');
        drawXBay(midX, midY, tw / 2, th / 2, '#FFFFFF', '#FF4D1A');

        // Architectural dimension ruler & left vertical spec bar (x=44..110)
        drawMono(ctx, '◄════════ SPAN 5040MM · TRUSS SPEC 30 ════════►', 300, 462, 13, '#091744', 'center');
        hardBox(ctx, U, 44, 480, 66, 232, '#FFE02E', '#091744', '#091744', 5, 5, 3.5);
        ctx.save(); ctx.translate(77, 596); ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'DWG NO.30', 0, 2, 24, '#091744', 'center');
        ctx.restore();

        // Deep blueprint indigo bottom_right architectural title block!
        const s = safeRect(U, 'bottom_right', 12, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#091744', '#091744', '#00D8FF', 8, 8, 4);
        ctx.strokeStyle = '#F7FAFF'; ctx.lineWidth = 2.5; ctx.strokeRect(s.x + 6, s.y + 6, s.w - 12, s.h - 12);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #31 Vinyl Sticker Sheet Die-Cut Layout (top, light)
    {
      id: 'brutal_31', name: 'Die-Cut Sticker Sheet', shape: 'sticker_sheet', layout: 'top',
      pal: { bg: '#EDE7F6', card: '#FFFFFF', ink: '#101014', muted: '#4C4A58', acc: '#6A1CD6', pop: '#FF2D85', pop2: '#C8FF1A', pop3: '#00D8FF', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#EDE7F6'; ctx.fillRect(0, 0, W, H);
        // Sticker backing sheet gloss dots
        ctx.fillStyle = 'rgba(106,28,214,0.12)';
        for (let y = 16; y < H; y += 20) for (let x = 16; x < W; x += 20) ctx.fillRect(x, y, 2.5, 2.5);

        // Top clean die-cut header sticker (with dashed peel-cut border!)
        const s = safeRect(U, 'top', 14, 12);
        ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = '#6A1CD6'; ctx.lineWidth = 2.5;
        U.drawRoundedRect(ctx, s.x - 8, s.y - 8, s.w + 16, s.h + 16, 18); ctx.stroke(); ctx.restore();
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FFFFFF', '#101014', '#101014', 6, 6, 3.8, 12);

        // 2 rows x 3 columns of crisp die-cut pop vinyl stickers below!
        const drawDieCell = (cx, cy, w, h, drawIcon) => {
          ctx.save();
          ctx.setLineDash([7, 5]); ctx.strokeStyle = '#6A1CD6'; ctx.lineWidth = 2;
          U.drawRoundedRect(ctx, cx - w / 2, cy - h / 2, w, h, 16); ctx.stroke();
          ctx.setLineDash([]);
          hardBox(ctx, U, cx - w / 2 + 10, cy - h / 2 + 10, w - 20, h - 20, '#FFFFFF', '#101014', '#101014', 5, 5, 3, 12);
          drawIcon(cx, cy);
          ctx.restore();
        };

        // 1: Bold Arrow
        drawDieCell(116, 378, 166, 174, (cx, cy) => {
          drawBlockArrow(ctx, cx, cy, 96, 28, -35, '#C8FF1A', '#101014', 3.5);
        });
        // 2: Electric Lightning Bolt
        drawDieCell(300, 378, 166, 174, (cx, cy) => {
          drawLightning(ctx, [[cx + 12, cy - 52], [cx - 32, cy + 4], [cx - 2, cy + 4], [cx - 18, cy + 54], [cx + 34, cy - 10], [cx + 2, cy - 10]], '#FFE02E', '#101014', 3.5, null);
        });
        // 3: 4-Point Spark Star
        drawDieCell(484, 378, 166, 174, (cx, cy) => {
          drawStarburst(ctx, cx, cy, 56, 18, 4, '#FF2D85', '#101014', 3.5);
        });
        // 4: Geometric Pop Eye
        drawDieCell(116, 586, 166, 174, (cx, cy) => {
          ctx.beginPath(); ctx.moveTo(cx - 56, cy); ctx.quadraticCurveTo(cx, cy - 48, cx + 56, cy);
          ctx.quadraticCurveTo(cx, cy + 48, cx - 56, cy); ctx.closePath();
          ctx.fillStyle = '#00D8FF'; ctx.fill(); ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5; ctx.stroke();
          ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fillStyle = '#101014'; ctx.fill();
          ctx.beginPath(); ctx.arc(cx - 5, cy - 5, 5, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
        });
        // 5: Diamond Gem
        drawDieCell(300, 586, 166, 174, (cx, cy) => {
          ctx.beginPath(); ctx.moveTo(cx, cy - 52); ctx.lineTo(cx + 48, cy); ctx.lineTo(cx, cy + 52); ctx.lineTo(cx - 48, cy); ctx.closePath();
          ctx.fillStyle = '#FF6B1A'; ctx.fill(); ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx, cy - 52); ctx.lineTo(cx + 16, cy); ctx.lineTo(cx, cy + 52); ctx.moveTo(cx - 48, cy); ctx.lineTo(cx + 48, cy); ctx.stroke();
        });
        // 6: Retro Cursor Pointer
        drawDieCell(484, 586, 166, 174, (cx, cy) => {
          ctx.beginPath();
          ctx.moveTo(cx - 26, cy - 46); ctx.lineTo(cx - 26, cy + 36); ctx.lineTo(cx - 4, cy + 16);
          ctx.lineTo(cx + 14, cy + 48); ctx.lineTo(cx + 30, cy + 38); ctx.lineTo(cx + 12, cy + 8);
          ctx.lineTo(cx + 38, cy + 8); ctx.closePath();
          ctx.fillStyle = '#1840E0'; ctx.fill(); ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5; ctx.stroke();
        });

        drawMono(ctx, 'PEEL HERE · VINYL DIE-CUT SHEET · #31', 300, 718, 13, '#6A1CD6', 'center');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #32 Matchbook Vintage Graphic Cover (center, dark)
    {
      id: 'brutal_32', name: 'Vintage Matchbook', shape: 'matchbook_cover', layout: 'center',
      pal: { bg: '#FAF2E1', card: '#140A0D', ink: '#FAF6EC', muted: '#D4BEC4', acc: '#FFB82E', pop: '#FF381E', border: '#FFB82E', dark: true },
      render(ctx, rng, pal, U) {
        // Vintage warm cream-cardboard matchbook outer cover with bright vermilion top flap & terracotta striker!
        ctx.fillStyle = '#FAF2E1'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#140A0D'; ctx.lineWidth = 4; ctx.strokeRect(18, 18, W - 36, H - 36);

        // Vintage matchbook top fold-flap (y=0..168) with realistic crease shadow!
        ctx.fillStyle = '#FF381E'; ctx.fillRect(0, 0, W, 166);
        ctx.fillStyle = 'rgba(20,10,13,0.34)'; ctx.fillRect(0, 166, W, 16);
        ctx.strokeStyle = '#FFE02E'; ctx.lineWidth = 3.5;
        ctx.strokeRect(24, 20, W - 48, 124);
        drawDisplay(ctx, 'CLOSE COVER', 300, 66, 36, '#FAF6EC', 'center');
        drawMono(ctx, 'BEFORE STRIKING · SAFETY MATCHES', 300, 114, 15, '#FFE02E', 'center');

        // Graphic matchsticks flanking above center safe zone
        const drawMatch = (mx, my, ang) => {
          ctx.save(); ctx.translate(mx, my); ctx.rotate(ang);
          hardBox(ctx, U, -6, 0, 12, 46, '#FFE02E', '#140A0D', null, 0, 0, 2.5);
          hardBox(ctx, U, -10, -18, 20, 24, '#FF381E', '#140A0D', null, 0, 0, 2.5, 9);
          ctx.restore();
        };
        drawMatch(104, 212, -0.35); drawMatch(496, 212, 0.35);
        drawDisplay(ctx, '★ TOKYO CLUB ★', 300, 216, 22, '#140A0D', 'center');

        // Bottom friction striker strip (y=572..710) with gritty amber/dark halftone sandpaper!
        ctx.fillStyle = '#FF7A24'; ctx.fillRect(0, 572, W, 134);
        ctx.fillStyle = '#140A0D'; ctx.fillRect(0, 566, W, 8); ctx.fillRect(0, 706, W, 8);
        U.drawHalftoneRect(ctx, 14, 580, W - 28, 118, 10, '#2B0E0A', (nx, ny) => 2.2 + ((nx * 17 + ny * 11) % 1.4));
        drawMono(ctx, 'STRIKE HERE · 20 STEMS · NO.32', 300, 736, 13, '#140A0D', 'center');
        // Bottom metal staple holding matchbook
        hardBox(ctx, U, 240, 532, 120, 18, '#D6DCE6', '#140A0D', '#140A0D', 4, 4, 3, 5);

        // Clean framed deep-oxblood center matchbook emblem card (`dark: true`!)
        const s = safeRect(U, 'center', 18, 14);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#140A0D', '#140A0D', '#FF381E', 9, 9, 4);
        ctx.strokeStyle = '#FFB82E'; ctx.lineWidth = 3;
        ctx.strokeRect(s.x + 7, s.y + 7, s.w - 14, s.h - 14);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #33 Acid-Graphics Kinetic Wireframe Grid (center, dark)
    {
      id: 'brutal_33', name: 'Acid Wireframe Tunnel', shape: 'kinetic_wireframe', layout: 'center',
      pal: { bg: '#090B0E', card: '#090B0E', ink: '#F6FFF2', muted: '#B2C8BA', acc: '#C8FF1A', pop: '#00F0FF', pop2: '#FF2D85', border: '#C8FF1A', dark: true },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#090B0E'; ctx.fillRect(0, 0, W, H);
        // Blazing high-contrast 3D perspective checkerboard ceiling & floor tunnel converging at (300, 378)!
        const vx = 300, vy = 378;
        const drawPlane = (isTop) => {
          const yEdge = isTop ? 0 : H;
          const yNear = isTop ? 248 : 508;
          const rows = 7;
          const cols = 10;
          for (let r = 0; r < rows; r++) {
            const t0 = Math.pow(r / rows, 1.5);
            const t1 = Math.pow((r + 1) / rows, 1.5);
            const y0 = yNear + (yEdge - yNear) * t0;
            const y1 = yNear + (yEdge - yNear) * t1;
            const span0 = 190 + (W * 1.48 - 190) * t0;
            const span1 = 190 + (W * 1.48 - 190) * t1;
            for (let c = 0; c < cols; c++) {
              const u0 = -0.5 + c / cols;
              const u1 = -0.5 + (c + 1) / cols;
              ctx.beginPath();
              ctx.moveTo(vx + u0 * span0, y0);
              ctx.lineTo(vx + u1 * span0, y0);
              ctx.lineTo(vx + u1 * span1, y1);
              ctx.lineTo(vx + u0 * span1, y1);
              ctx.closePath();
              ctx.fillStyle = (r + c) % 2 === 0
                ? (isTop ? '#00F0FF' : '#C8FF1A')
                : (isTop ? '#101420' : '#121810');
              ctx.fill();
              ctx.strokeStyle = '#090B0E';
              ctx.lineWidth = 2.5;
              ctx.stroke();
            }
          }
        };
        drawPlane(true);
        drawPlane(false);

        // Left & right bright kinetic side perspective rails
        ctx.fillStyle = '#FF2D85';
        ctx.fillRect(0, 248, 36, 260); ctx.fillRect(W - 36, 248, 36, 260);
        ctx.fillStyle = '#FAF8F0';
        ctx.fillRect(36, 248, 12, 260); ctx.fillRect(W - 48, 248, 12, 260);

        // Sharp pitch-black center title card with double neon border
        const s = safeRect(U, 'center', 18, 14);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#090B0E', '#C8FF1A', '#FF2D85', 9, 9, 4.5);
        hardBox(ctx, U, 152, 212, 296, 30, '#090B0E', '#00F0FF', null, 0, 0, 2.5);
        drawMono(ctx, 'WIREFRAME // KINETIC 33', 300, 228, 13, '#00F0FF', 'center');
        hardBox(ctx, U, 142, 514, 316, 30, '#090B0E', '#C8FF1A', null, 0, 0, 2.5);
        drawMono(ctx, 'XYZ: 0.00 · FOV 90° · ACID-OS', 300, 530, 13, '#C8FF1A', 'center');
        drawPaperFinish(ctx, U, true);
      },
    },

    // #34 Bold Diagonal Split-Screen Color Clash (top_right, light)
    {
      id: 'brutal_34', name: 'Diagonal Color Clash', shape: 'diagonal_clash', layout: 'top_right',
      pal: { bg: '#FAF7EF', card: '#FAF7EF', ink: '#101014', muted: '#484854', acc: '#D92200', pop: '#FF3618', pop2: '#1638D8', pop3: '#FFE02E', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        // Upper-right clean warm cream half (covers top_right safe zone cleanly!)
        ctx.fillStyle = '#FAF7EF'; ctx.fillRect(0, 0, W, H);
        // Razor-sharp 30° diagonal clash: electric vermilion & cobalt lower-left!
        ctx.beginPath();
        ctx.moveTo(0, 198); ctx.lineTo(W, 476); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        ctx.fillStyle = '#FF3618'; ctx.fill();
        // Secondary deep cobalt wedge at bottom-right
        ctx.beginPath();
        ctx.moveTo(190, H); ctx.lineTo(W, 522); ctx.lineTo(W, H); ctx.closePath();
        ctx.fillStyle = '#1638D8'; ctx.fill();

        // Heavy 7px black diagonal seam + sawtooth graphic ticks along seam
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(0, 198); ctx.lineTo(W, 476); ctx.stroke();
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(190, H); ctx.lineTo(W, 522); ctx.stroke();

        // Graphic scale ticks perpendicular to diagonal seam
        for (let k = 0; k < 14; k++) {
          const t = (k + 0.5) / 14;
          const sx = t * W, sy = 198 + t * (476 - 198);
          ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 12, sy + 24); ctx.stroke();
        }

        // Bold halftone strip & starburst badge in lower-left vermilion quadrant
        U.drawHalftoneRect(ctx, 24, 340, 260, 260, 14, 'rgba(16,16,20,0.22)', (nx, ny) => 1.5 + (1 - nx) * 2.5);
        drawStarburst(ctx, 166, 514, 96, 58, 14, '#FFE02E', '#101014', 4, '#101014');
        drawDisplay(ctx, 'CLASH', 166, 504, 32, '#101014', 'center');
        drawMono(ctx, '30° SPLIT', 166, 540, 14, '#D92200', 'center');

        // Cobalt bottom-right geometric barcode & arrow
        U.drawMicroBarcode(ctx, 354, 646, 212, 54, '#FAF7EF', 3434);
        drawDisplay(ctx, '34', 524, 594, 56, '#FFE02E', 'center');

        // Top-left vertical tag strip (x=20..104, left of top_right safe zone x=132)
        hardBox(ctx, U, 24, 34, 78, 128, '#1638D8', '#101014', '#101014', 6, 6, 3.5);
        drawDisplay(ctx, 'VS', 63, 98, 38, '#FFE02E', 'center');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #35 Retro Polaroid Instant Film Stack (bottom, light)
    {
      id: 'brutal_35', name: 'Polaroid Film Stack', shape: 'polaroid_stack', layout: 'bottom',
      pal: { bg: '#00D8E8', card: '#FFFFFF', ink: '#101014', muted: '#4B4E5A', acc: '#D91A60', pop: '#FF2D85', pop2: '#FFE02E', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#00D8E8'; ctx.fillRect(0, 0, W, H);
        // Desk dot grid
        ctx.fillStyle = 'rgba(16,16,20,0.18)';
        for (let y = 16; y < H; y += 20) for (let x = 16; x < W; x += 20) ctx.fillRect(x, y, 3, 3);

        // Rear skewed Polaroid frame peeking out top-left
        ctx.save(); ctx.translate(230, 260); ctx.rotate(-0.14);
        hardBox(ctx, U, -196, -210, 392, 456, '#FAF7F0', '#101014', '#101014', 10, 10, 4);
        hardBox(ctx, U, -170, -184, 340, 326, '#FF2D85', '#101014', null, 0, 0, 3.5);
        drawCheckBand(ctx, -168, -182, 336, 120, 24, '#FFE02E', '#101014');
        ctx.restore();

        // Front Hero Instant Film Frame aligned straight so its wide white chin IS the `bottom` safe zone!
        hardBox(ctx, U, 34, 62, 532, 666, '#FFFFFF', '#101014', '#101014', 10, 10, 4.5);
        // Glossy instant photo aperture (y=90..464)
        hardBox(ctx, U, 62, 90, 476, 374, '#141828', '#101014', null, 0, 0, 4);
        // Pop-art architectural graphic scene inside Polaroid photo
        ctx.save(); ctx.beginPath(); ctx.rect(64, 92, 472, 370); ctx.clip();
        ctx.fillStyle = '#1838D8'; ctx.fillRect(64, 92, 472, 230);
        drawHazardStripe(ctx, 64, 322, 472, 140, 22, '#FFE02E', '#101014', -35);
        // Bold geometric pop-art building blocks inside photo
        hardBox(ctx, U, 108, 152, 134, 248, '#FF2D85', '#101014', '#101014', 8, 8, 4);
        hardBox(ctx, U, 264, 206, 126, 194, '#C8FF1A', '#101014', '#101014', 8, 8, 4);
        hardBox(ctx, U, 412, 130, 96, 270, '#FFFFFF', '#101014', '#101014', 8, 8, 4);
        // Windows grid on buildings
        ctx.fillStyle = '#101014';
        for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) ctx.fillRect(128 + c * 52, 174 + r * 48, 34, 28);
        for (let r = 0; r < 5; r++) ctx.fillRect(430, 152 + r * 44, 60, 22);
        // Instant timestamp stamp in photo corner
        drawMono(ctx, "'26 12 01", 434, 444, 15, '#FF681F');
        ctx.restore();

        // Masking tape holding Polaroid at top corners
        drawMaskingTape(ctx, 84, 64, 114, 30, -28, '#FFE02E', '#101014');
        drawMaskingTape(ctx, 514, 68, 106, 28, 22, '#FF2D85', '#101014');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #36 Music Festival Wristband / Stage Lineup Poster (top_right, dark)
    {
      id: 'brutal_36', name: 'Festival Stage Lineup', shape: 'festival_lineup', layout: 'top_right',
      pal: { bg: '#0E0D14', card: '#0E0D14', ink: '#FAF8F0', muted: '#C4C0D2', acc: '#FFE02E', pop: '#FF2D85', pop2: '#00F0B8', border: '#FF2D85', dark: true },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#0E0D14'; ctx.fillRect(0, 0, W, H);
        // Left vertical serrated festival wristband (x=18..106, left of top_right safe zone x=132!)
        ctx.fillStyle = '#FF2D85'; ctx.fillRect(20, 24, 84, 708);
        ctx.strokeStyle = '#FAF8F0'; ctx.lineWidth = 3.5; ctx.strokeRect(20, 24, 84, 708);
        // Serrated security notches along wristband top/bottom
        ctx.fillStyle = '#0E0D14';
        for (let i = 0; i < 4; i++) {
          ctx.beginPath(); ctx.arc(20 + 12 + i * 20, 24, 6, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(20 + 12 + i * 20, 732, 6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.save(); ctx.translate(62, 378); ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'FESTIVAL 26 · VIP BAND', 0, 0, 28, '#0E0D14', 'center');
        ctx.restore();

        // Stacked bold horizontal lineup ribbons across lower 60% (y=282..724)
        const ribbons = [
          { y: 286, h: 74, bg: '#FFE02E', fg: '#0E0D14', l: 'STAGE 01', r: '20:00 · MAIN' },
          { y: 374, h: 74, bg: '#00F0B8', fg: '#0E0D14', l: 'SUB-BASS', r: '21:30 · HALL B' },
          { y: 462, h: 74, bg: '#FF2D85', fg: '#FAF8F0', l: 'SYNTH LAB', r: '23:00 · ROOF' },
          { y: 550, h: 74, bg: '#1E46FF', fg: '#FAF8F0', l: 'AFTER HRS', r: '01:00 · CLUB' },
        ];
        ribbons.forEach((rb, i) => {
          hardBox(ctx, U, 128, rb.y, 444, rb.h, rb.bg, '#FAF8F0', '#000000', 6, 6, 3);
          drawDisplay(ctx, rb.l, 148, rb.y + rb.h / 2 + 1, 30, rb.fg);
          ctx.strokeStyle = rb.fg; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(368, rb.y + 12); ctx.lineTo(368, rb.y + rb.h - 12); ctx.stroke();
          drawMono(ctx, rb.r, 554, rb.y + rb.h / 2, 15, rb.fg, 'right');
        });

        // Bottom ticket barcode bar
        hardBox(ctx, U, 128, 646, 444, 80, '#FAF8F0', '#0E0D14', '#FF2D85', 6, 6, 3);
        U.drawMicroBarcode(ctx, 146, 660, 290, 52, '#0E0D14', 3636);
        drawDisplay(ctx, 'LIVE', 548, 686, 34, '#FF2D85', 'right');

        // Clean top_right stage header frame
        const s = safeRect(U, 'top_right', 12, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#0E0D14', '#FFE02E', '#00F0B8', 7, 7, 3.5);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #37 Bauhaus-Punk Optical Striped Escalator (top, light)
    {
      id: 'brutal_37', name: 'Optical Stair Escalator', shape: 'optical_escalator', layout: 'top',
      pal: { bg: '#F7F3EA', card: '#FFFFFF', ink: '#101014', muted: '#4A4B54', acc: '#D62800', pop: '#183CD8', pop2: '#FFE02E', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#F7F3EA'; ctx.fillRect(0, 0, W, H);
        // Subtle architectural grid
        ctx.strokeStyle = 'rgba(16,16,20,0.08)'; ctx.lineWidth = 1;
        for (let x = 24; x < W; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }

        // Bold Bauhaus-punk stepped escalator blocks climbing diagonally from bottom-left to right!
        const steps = [
          { x: 24,  y: 620, w: 552, h: 112, c: '#101014', stripe: '#FAF7EF' },
          { x: 108, y: 540, w: 468, h: 96,  c: '#FF381E', stripe: '#101014' },
          { x: 196, y: 460, w: 380, h: 96,  c: '#FFE02E', stripe: '#101014' },
          { x: 284, y: 380, w: 292, h: 96,  c: '#183CD8', stripe: '#FFFFFF' },
          { x: 372, y: 300, w: 204, h: 96,  c: '#00D89B', stripe: '#101014' },
        ];
        steps.forEach((st, idx) => {
          hardBox(ctx, U, st.x, st.y, st.w, st.h, st.c, '#101014', '#101014', 8, 8, 4);
          // Optical vertical pinstripe band on right half of each stair riser
          ctx.fillStyle = st.stripe;
          for (let sx = st.x + st.w - 110; sx < st.x + st.w - 12; sx += 14) {
            ctx.fillRect(sx, st.y + 10, 6, st.h - 20);
          }
          drawDisplay(ctx, `0${5 - idx}`, st.x + 22, st.y + st.h / 2 + 2, 34, idx === 2 || idx === 4 ? '#101014' : '#FFFFFF');
        });

        // Upward-right bold escalator directional arrow floating above stairs
        drawBlockArrow(ctx, 166, 396, 152, 34, -40, '#FF381E', '#101014', 4, '#101014');
        drawPill(ctx, U, 34, 480, 126, 40, 'UP ->', '#FFE02E', '#101014', '#101014', '#101014', 15);

        // Clean white top card
        const s = safeRect(U, 'top', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FFFFFF', '#101014', '#101014', 8, 8, 4);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #38 Graphic Novel Speech-Bubble & Action Caption Card (center, light)
    {
      id: 'brutal_38', name: 'Comic Speech Caption', shape: 'speech_bubble', layout: 'center',
      pal: { bg: '#FFE02E', card: '#FFFFFF', ink: '#101014', muted: '#464854', acc: '#D91A60', pop: '#FF2D85', pop2: '#00D8FF', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#FFE02E'; ctx.fillRect(0, 0, W, H);
        // Heavy Ben-Day pop-art halftone dot field across chrome-yellow ground
        U.drawHalftoneRect(ctx, 0, 0, W, H, 16, '#FF2D85', (nx, ny) => {
          const d = Math.hypot(nx - 0.5, ny - 0.5);
          return Math.max(0.8, 1.4 + d * 4.4);
        });

        // Top & bottom bold graphic comic action borders
        ctx.fillStyle = '#00D8FF'; ctx.fillRect(0, 0, W, 94);
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(0, 94); ctx.lineTo(W, 94); ctx.stroke();
        drawDisplay(ctx, 'MEANWHILE...', 36, 49, 36, '#101014');
        drawPill(ctx, U, 444, 26, 124, 44, 'CH.38', '#FF2D85', '#FFFFFF', '#101014', '#101014', 18);

        // Bottom caption strip
        ctx.fillStyle = '#101014'; ctx.fillRect(0, H - 86, W, 86);
        drawDisplay(ctx, 'TO BE CONTINUED >>>', 300, H - 42, 28, '#FFE02E', 'center');

        // Crisp angular speech-bubble polygon framing the `center` safe zone with sharp pointer tail!
        const s = safeRect(U, 'center', 22, 18);
        const traceBubble = (ox, oy) => {
          ctx.beginPath();
          ctx.moveTo(s.x + ox, s.y + oy);
          ctx.lineTo(s.x + s.w + ox, s.y + oy);
          ctx.lineTo(s.x + s.w + ox, s.y + s.h + oy);
          ctx.lineTo(s.x + 178 + ox, s.y + s.h + oy);
          // Sharp graphic comic speech pointer tail pointing down-left!
          ctx.lineTo(s.x + 84 + ox, s.y + s.h + 98 + oy);
          ctx.lineTo(s.x + 104 + ox, s.y + s.h + oy);
          ctx.lineTo(s.x + ox, s.y + s.h + oy);
          ctx.closePath();
        };
        traceBubble(12, 12); ctx.fillStyle = '#101014'; ctx.fill();
        traceBubble(0, 0); ctx.fillStyle = '#FFFFFF'; ctx.fill();
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 5; ctx.lineJoin = 'miter'; ctx.stroke();

        // Exclamation comic starbursts outside the bubble
        drawStarburst(ctx, 518, 160, 58, 32, 11, '#FFFFFF', '#101014', 3.5, '#101014');
        drawDisplay(ctx, 'POW!', 518, 163, 20, '#D91A60', 'center');
        drawStarburst(ctx, 474, 588, 56, 30, 10, '#00D8FF', '#101014', 3.5, '#101014');
        drawDisplay(ctx, 'BAM', 474, 591, 20, '#101014', 'center');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #39 Brutalist Calendar Tear-Off Daily Sheet (bottom, light)
    {
      id: 'brutal_39', name: 'Tear-Off Calendar', shape: 'tearoff_calendar', layout: 'bottom',
      pal: { bg: '#1D1F26', card: '#FAF8F2', ink: '#101014', muted: '#4A4B54', acc: '#D92200', pop: '#FF3218', pop2: '#183CD8', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        // Dark desk backing behind wall calendar pad
        ctx.fillStyle = '#1D1F26'; ctx.fillRect(0, 0, W, H);
        // Stacked paper sheet layers at bottom edge
        hardBox(ctx, U, 34, 72, 532, 658, '#E6E2D6', '#101014', null, 0, 0, 3.5);
        hardBox(ctx, U, 28, 64, 544, 658, '#FAF8F2', '#101014', null, 0, 0, 4);

        // Bold vermilion calendar month header strip
        ctx.fillStyle = '#FF3218'; ctx.fillRect(30, 66, 540, 112);
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(28, 178); ctx.lineTo(572, 178); ctx.stroke();

        // Top twin punched binder holes + heavy metallic spiral rings!
        [152, 448].forEach((rx) => {
          ctx.beginPath(); ctx.arc(rx, 106, 17, 0, Math.PI * 2);
          ctx.fillStyle = '#1D1F26'; ctx.fill(); ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5; ctx.stroke();
          hardBox(ctx, U, rx - 9, 18, 18, 92, '#E2E6EE', '#101014', '#101014', 4, 2, 3.5, 9);
          ctx.fillStyle = '#FFFFFF'; ctx.fillRect(rx - 4, 24, 4, 76);
        });
        drawDisplay(ctx, 'DEC 2026', 300, 134, 44, '#FAF8F2', 'center');

        // Crisp 7-column brutalist day-block calendar grid (y=194..456)
        const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
        const gx = 48, gy = 194, cw = 72, ch = 50;
        days.forEach((d, c) => {
          ctx.fillStyle = c >= 5 ? '#183CD8' : '#101014';
          ctx.fillRect(gx + c * cw, gy, cw, 34);
          ctx.strokeStyle = '#101014'; ctx.lineWidth = 2.5; ctx.strokeRect(gx + c * cw, gy, cw, 34);
          drawMono(ctx, d, gx + c * cw + cw / 2, gy + 17, 15, '#FAF8F2', 'center');
        });
        let dayNum = 1;
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 7; c++) {
            const bx = gx + c * cw, by = gy + 34 + r * ch;
            const isHi = dayNum === 18;
            ctx.fillStyle = isHi ? '#FF3218' : (c === 6 ? '#FFF3D0' : '#FFFFFF');
            ctx.fillRect(bx, by, cw, ch);
            ctx.strokeStyle = '#101014'; ctx.lineWidth = 2.5; ctx.strokeRect(bx, by, cw, ch);
            drawDisplay(ctx, String(dayNum).padStart(2, '0'), bx + cw / 2, by + ch / 2 + 1, 20, isHi ? '#FFFFFF' : '#101014', 'center');
            dayNum++;
          }
        }

        // Perforated tear seam separating upper grid & clean white bottom daily notes sheet!
        ctx.save(); ctx.setLineDash([9, 7]); ctx.strokeStyle = '#101014'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(32, 466); ctx.lineTo(568, 466); ctx.stroke(); ctx.restore();
        ctx.fillStyle = '#FAF8F2'; ctx.fillRect(34, 472, 532, 242);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #40 Vintage Motel Key-Tag Diamond Plaque (center, dark)
    {
      id: 'brutal_40', name: 'Motel Diamond Keytag', shape: 'motel_keytag', layout: 'center',
      pal: { bg: '#FFE02E', card: '#101116', ink: '#FAF8F0', muted: '#BFC4D4', acc: '#FFE02E', pop: '#FF3D8B', border: '#FFE02E', dark: true },
      render(ctx, rng, pal, U) {
        // Vibrant retro 1960s motel chrome-yellow & cream diagonal wallpaper stripes!
        drawHazardStripe(ctx, 0, 0, W, H, 38, '#FFE02E', '#FAF5E4', 38);
        // Subtle crisp coral pinstripe accents on wallpaper
        ctx.strokeStyle = 'rgba(255,61,139,0.28)'; ctx.lineWidth = 3;
        for (let i = -H; i < W + H; i += 76) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i - H * 0.78, H); ctx.stroke(); }

        // Top metallic split keyring loop
        ctx.beginPath(); ctx.arc(300, 56, 32, 0, Math.PI * 2);
        ctx.strokeStyle = '#101116'; ctx.lineWidth = 14; ctx.stroke();
        ctx.strokeStyle = '#E6EAF2'; ctx.lineWidth = 7; ctx.stroke();

        // Iconic vintage beveled diamond/rhombus motel key-tag silhouette!
        const poly = [[254, 68], [346, 68], [568, 378], [346, 720], [254, 720], [32, 378]];
        const traceTag = (ox, oy) => {
          ctx.beginPath();
          poly.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0] + ox, p[1] + oy) : ctx.lineTo(p[0] + ox, p[1] + oy)));
          ctx.closePath();
        };
        traceTag(12, 12); ctx.fillStyle = '#101116'; ctx.fill();
        traceTag(0, 0); ctx.fillStyle = '#101116'; ctx.fill();
        ctx.strokeStyle = '#FF3D8B'; ctx.lineWidth = 6; ctx.stroke();

        // Inner chrome-yellow diamond trim
        const inner = [[264, 92], [336, 92], [538, 378], [336, 694], [264, 694], [62, 378]];
        ctx.beginPath();
        inner.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
        ctx.closePath();
        ctx.strokeStyle = '#FFE02E'; ctx.lineWidth = 3.5; ctx.stroke();

        // Keyring grommet hole at top of diamond
        ctx.beginPath(); ctx.arc(300, 122, 16, 0, Math.PI * 2);
        ctx.fillStyle = '#FFE02E'; ctx.fill(); ctx.strokeStyle = '#FAF8F0'; ctx.lineWidth = 4; ctx.stroke();

        // Vintage room number & drop-in-mailbox stamps top & bottom inside diamond
        drawDisplay(ctx, 'RM 404', 300, 198, 40, '#FFE02E', 'center');
        drawMono(ctx, 'NO VACANCY · MIDNIGHT', 300, 548, 14, '#FF3D8B', 'center');
        drawDisplay(ctx, 'MOTEL', 300, 594, 34, '#FAF8F0', 'center');
        drawMono(ctx, 'DROP IN ANY MAILBOX', 300, 636, 12, '#BFC4D4', 'center');

        // Clean dark horizontal center title band cutting crisply across waist of diamond!
        const s = safeRect(U, 'center', 18, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#101116', '#FFE02E', '#FF3D8B', 0, 8, 4.5);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #41 Street Poster Wheatpaste Layered Corner Peel (bottom_right, light)
    {
      id: 'brutal_41', name: 'Wheatpaste Corner Peel', shape: 'wheatpaste_peel', layout: 'bottom_right',
      pal: { bg: '#FAF7F0', card: '#FAF7F0', ink: '#101014', muted: '#484954', acc: '#D91A60', pop: '#FF2D85', pop2: '#C8FF1A', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        // Electric neon under-poster layer revealed beneath peeled top-left corner!
        ctx.fillStyle = '#FF2D85'; ctx.fillRect(0, 0, W, H);
        drawCheckBand(ctx, 0, 0, 440, 440, 26, '#FF2D85', '#C8FF1A');
        drawDisplay(ctx, 'UNDER', 132, 118, 52, '#101014', 'center');
        drawDisplay(ctx, 'LAYER', 96, 174, 46, '#FFFFFF', 'center');

        // Top cream wheatpaste poster sheet with big peeled triangular top-left corner!
        const cutX = 368, cutY = 398;
        ctx.beginPath();
        ctx.moveTo(cutX, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.lineTo(0, cutY);
        ctx.closePath();
        ctx.fillStyle = '#FAF7F0'; ctx.fill();
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 4.5; ctx.stroke();

        // Poster interior bold brutalist graphics on top sheet (strictly outside bottom_right safe zone!)
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 4;
        ctx.strokeRect(24, 434, 86, 294);
        ctx.fillStyle = '#101014'; ctx.fillRect(24, 434, 86, 294);
        ctx.save(); ctx.translate(67, 581); ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'POST NO BILLS', 0, 0, 26, '#C8FF1A', 'center');
        ctx.restore();
        drawPill(ctx, U, 404, 34, 168, 46, 'LAYER // 41', '#101014', '#FAF7F0', '#101014', '#FF2D85', 16);
        U.drawMicroBarcode(ctx, 412, 102, 156, 48, '#101014', 4141);
        drawMono(ctx, 'WHEATPASTE ARCHIVE', 566, 172, 13, '#D91A60', 'right');

        // Realistic cast shadow of the folded paper curl onto top poster
        ctx.beginPath();
        ctx.moveTo(cutX, 0); ctx.lineTo(0, cutY); ctx.lineTo(cutX - 18, cutY - 12); ctx.closePath();
        ctx.fillStyle = 'rgba(16,16,20,0.28)'; ctx.fill();

        // Folded triangular paper peel curl (backside of poster curled forward!)
        const grad = ctx.createLinearGradient(0, cutY, cutX, 0);
        grad.addColorStop(0, '#DCD6C6');
        grad.addColorStop(0.55, '#FAF7F0');
        grad.addColorStop(1, '#CFC8B4');
        ctx.beginPath();
        ctx.moveTo(cutX, 0);
        ctx.lineTo(0, cutY);
        ctx.quadraticCurveTo(cutX * 0.72, cutY * 0.76, cutX - 36, cutY - 38);
        ctx.quadraticCurveTo(cutX * 0.96, cutY * 0.56, cutX, 0);
        ctx.closePath();
        ctx.fillStyle = grad; ctx.fill();
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 4; ctx.stroke();

        // Crisp border rule above clean bottom_right title zone
        ctx.fillStyle = '#101014'; ctx.fillRect(132, 468, 434, 6);
        ctx.fillStyle = '#FF2D85'; ctx.fillRect(132, 468, 124, 6);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #42 Sound-Wave Equalizer Brutal Block Bars (top, dark)
    {
      id: 'brutal_42', name: 'Equalizer Block Bars', shape: 'eq_block_bars', layout: 'top',
      pal: { bg: '#DDE2EB', card: '#0D0E12', ink: '#FAF8F0', muted: '#BCC2D0', acc: '#00F0A8', pop: '#FFE02E', pop2: '#FF341A', border: '#00F0A8', dark: true },
      render(ctx, rng, pal, U) {
        // Machined silver brutalist 19" studio rack faceplate!
        ctx.fillStyle = '#DDE2EB'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#101216'; ctx.lineWidth = 4.5; ctx.strokeRect(14, 14, W - 28, H - 28);
        // Studio rack ear mounting screws at 4 corners
        [[30, 30], [W - 30, 30], [30, H - 30], [W - 30, H - 30]].forEach(([cx, cy]) => {
          ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2);
          ctx.fillStyle = '#9BA4B5'; ctx.fill(); ctx.strokeStyle = '#101216'; ctx.lineWidth = 2.5; ctx.stroke();
        });

        // Header divider strip between top OLED & equalizer deck
        hardBox(ctx, U, 28, 266, 544, 38, '#FFE02E', '#101216', '#101216', 5, 5, 3.5);
        drawMono(ctx, 'SPECTRUM ANALYZER // 9-BAND GRAPHIC EQ', 44, 285, 13, '#101216');
        drawMono(ctx, '+12dB', 556, 285, 14, '#D92200', 'right');

        // Crisp white meter backdrop behind 9 chunky segmented EQ bars!
        hardBox(ctx, U, 28, 318, 544, 408, '#FAF8F2', '#101216', '#101216', 6, 6, 4);
        ctx.strokeStyle = 'rgba(16,18,22,0.12)'; ctx.lineWidth = 1.5;
        for (let y = 344; y <= 684; y += 34) {
          ctx.beginPath(); ctx.moveTo(32, y); ctx.lineTo(568, y); ctx.stroke();
        }

        // 9 chunky segmented neo-brutalist vertical equalizer bars rising from bottom!
        const heights = [7, 10, 8, 11, 6, 9, 11, 7, 5];
        const barW = 46, gap = 12, startX = 44, baseY = 688, segH = 25, segGap = 7;
        heights.forEach((segs, i) => {
          const bx = startX + i * (barW + gap);
          for (let s = 0; s < 11; s++) {
            const by = baseY - (s + 1) * (segH + segGap);
            const active = s < segs;
            const col = s >= 9 ? '#FF341A' : (s >= 6 ? '#FFE02E' : '#00E096');
            if (active) {
              hardBox(ctx, U, bx, by, barW, segH, col, '#101216', '#101216', 4, 4, 2.5);
            } else {
              ctx.fillStyle = '#E6E9F0';
              ctx.fillRect(bx, by, barW, segH);
            }
          }
          const peakY = baseY - Math.min(11, segs + 1) * (segH + segGap);
          ctx.fillStyle = '#101216'; ctx.fillRect(bx, peakY + 12, barW, 8);
          const freqs = ['60', '125', '250', '500', '1K', '2K', '4K', '8K', '16K'];
          drawMono(ctx, freqs[i], bx + barW / 2, 708, 12, '#101216', 'center');
        });

        // Clean recessed jet-black OLED display frame for `top` safe zone (`dark: true`!)
        const s = safeRect(U, 'top', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#0D0E12', '#101216', '#00E096', 7, 7, 4);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #43 Pop-Art Op-Checkers & Diagonal Arrow Target (center, light)
    {
      id: 'brutal_43', name: 'Op-Checker Chevrons', shape: 'op_chevron_target', layout: 'center',
      pal: { bg: '#FFFFFF', card: '#FFFFFF', ink: '#101014', muted: '#464854', acc: '#183CD8', pop: '#FF5418', pop2: '#FFE02E', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
        // Crisp optical checkerboard vertical side rails on far left & far right
        drawCheckBand(ctx, 0, 0, 56, H, 28, '#101014', '#FFFFFF');
        drawCheckBand(ctx, W - 56, 0, 56, H, 28, '#101014', '#FFFFFF');
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(56, 0); ctx.lineTo(56, H); ctx.moveTo(W - 56, 0); ctx.lineTo(W - 56, H); ctx.stroke();

        // Bold thick directional chevrons pointing INWARD from top & bottom toward center target!
        const drawChevBand = (yBase, dir, colors) => {
          colors.forEach((col, i) => {
            const y = yBase + dir * i * 52;
            ctx.beginPath();
            ctx.moveTo(58, y);
            ctx.lineTo(300, y + dir * 74);
            ctx.lineTo(W - 58, y);
            ctx.lineTo(W - 58, y + dir * 36);
            ctx.lineTo(300, y + dir * 110);
            ctx.lineTo(58, y + dir * 36);
            ctx.closePath();
            ctx.fillStyle = col; ctx.fill();
            ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5; ctx.stroke();
          });
        };
        drawChevBand(18, 1, ['#FF5418', '#FFE02E', '#183CD8']);
        drawChevBand(H - 18, -1, ['#183CD8', '#FFE02E', '#FF5418']);

        // Center crisp white target title plaque with hard offset shadow & thick black double border
        const s = safeRect(U, 'center', 20, 14);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FFFFFF', '#101014', '#101014', 10, 10, 4.5);
        ctx.strokeStyle = '#FF5418'; ctx.lineWidth = 3;
        ctx.strokeRect(s.x + 8, s.y + 8, s.w - 16, s.h - 16);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #44 Cassette Boombox Graphic Silhouette (bottom, dark)
    {
      id: 'brutal_44', name: 'Pop Boombox Deck', shape: 'boombox_vector', layout: 'bottom',
      pal: { bg: '#00E5FF', card: '#0E0C1A', ink: '#FAF8F0', muted: '#C0BCD6', acc: '#C8FF1A', pop: '#FF2D85', pop2: '#00E5FF', border: '#C8FF1A', dark: true },
      render(ctx, rng, pal, U) {
        // Electric cyan pop sound-wave backdrop upper + obsidian lower base!
        ctx.fillStyle = '#00E5FF'; ctx.fillRect(0, 0, W, 466);
        ctx.fillStyle = '#131024'; ctx.fillRect(0, 466, W, H - 466);
        ctx.strokeStyle = 'rgba(14,12,26,0.14)'; ctx.lineWidth = 3;
        for (let y = 26; y < 460; y += 22) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

        // Flat-vector neo-brutal Boombox in crisp chrome-white & acid-lime spanning upper half!
        ctx.strokeStyle = '#0E0C1A'; ctx.lineWidth = 26;
        ctx.beginPath(); ctx.moveTo(148, 126); ctx.lineTo(148, 56); ctx.lineTo(452, 56); ctx.lineTo(452, 126); ctx.stroke();
        ctx.strokeStyle = '#C8FF1A'; ctx.lineWidth = 14; ctx.stroke();

        // Main Boombox chassis (bright retro white/silver street blaster!)
        hardBox(ctx, U, 32, 122, 536, 314, '#FAF8F2', '#0E0C1A', '#0E0C1A', 10, 10, 4.5, 14);
        // Top tuner frequency dial bar
        hardBox(ctx, U, 54, 142, 492, 44, '#0E0C1A', '#0E0C1A', null, 0, 0, 3);
        for (let x = 74; x < 528; x += 18) {
          ctx.fillStyle = x === 344 ? '#FF2D85' : '#FAF8F0';
          ctx.fillRect(x, x === 344 ? 146 : 154, x === 344 ? 6 : 2, x === 344 ? 36 : 20);
        }
        drawMono(ctx, 'FM 88 - 108 MHz', 74, 164, 12, '#C8FF1A');

        // Twin chamfered square speaker louver grilles (zero big orbs! Crisp architectural mesh!)
        [54, 394].forEach((gx, idx) => {
          hardBox(ctx, U, gx, 204, 152, 208, idx === 0 ? '#FF2D85' : '#FFE02E', '#0E0C1A', '#0E0C1A', 5, 5, 3.8, 8);
          ctx.fillStyle = '#0E0C1A';
          for (let ly = 220; ly < 400; ly += 16) ctx.fillRect(gx + 14, ly, 124, 7);
          hardBox(ctx, U, gx + 48, 280, 56, 56, '#FAF8F2', '#0E0C1A', null, 0, 0, 3.5);
          drawDisplay(ctx, idx === 0 ? 'L' : 'R', gx + 76, 310, 28, '#0E0C1A', 'center');
        });

        // Central tape deck bay & chunky mechanical play buttons
        hardBox(ctx, U, 222, 204, 156, 130, '#0E0C1A', '#0E0C1A', null, 0, 0, 3, 6);
        ctx.fillStyle = '#00E5FF'; ctx.fillRect(238, 222, 124, 44);
        drawDisplay(ctx, 'DECK-44', 300, 246, 20, '#0E0C1A', 'center');
        ctx.fillStyle = '#C8FF1A'; ctx.fillRect(256, 286, 28, 24); ctx.fillRect(316, 286, 28, 24);
        ['#FF2D85', '#C8FF1A', '#FFE02E', '#00E5FF', '#FAF8F2'].forEach((c, i) => {
          hardBox(ctx, U, 222 + i * 32, 354, 27, 56, c, '#0E0C1A', '#0E0C1A', 3, 3, 2.8, 4);
        });

        // Clean dark bottom plaque
        const s = safeRect(U, 'bottom', 16, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#0E0C1A', '#C8FF1A', '#FF2D85', 8, 8, 4);
        drawPaperFinish(ctx, U, true);
      },
    },

    // #45 Editorial Tabloid Headline Grid (top_right, light)
    {
      id: 'brutal_45', name: 'Tabloid Extra Grid', shape: 'tabloid_grid', layout: 'top_right',
      pal: { bg: '#F4F0E4', card: '#F4F0E4', ink: '#101014', muted: '#4A4B54', acc: '#D91C00', pop: '#FFE02E', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#F4F0E4'; ctx.fillRect(0, 0, W, H);
        // Heavy newspaper rules framing whole tabloid page
        ctx.fillStyle = '#101014';
        ctx.fillRect(22, 22, W - 44, 8);
        ctx.fillRect(22, 264, W - 44, 6);
        ctx.fillRect(22, 276, W - 44, 2.5);
        ctx.fillRect(22, 570, W - 44, 5);
        ctx.fillRect(22, H - 30, W - 44, 8);

        // Left vertical masthead/edition strip (x=22..114, left of top_right safe zone x=132!)
        ctx.fillStyle = '#D91C00'; ctx.fillRect(22, 36, 90, 222);
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5; ctx.strokeRect(22, 36, 90, 222);
        ctx.save(); ctx.translate(67, 147); ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'EXTRA!', 0, 2, 42, '#FFE02E', 'center');
        ctx.restore();

        // Mid-page 3-column tabloid editorial layout (y=292..556)
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(212, 286); ctx.lineTo(212, 564); ctx.moveTo(400, 286); ctx.lineTo(400, 564); ctx.stroke();

        // Col 1: Bold halftone tabloid photo box
        hardBox(ctx, U, 24, 294, 174, 184, '#FFE02E', '#101014', null, 0, 0, 3);
        U.drawHalftoneRect(ctx, 28, 298, 166, 176, 10, '#101014', (nx, ny) => 1.2 + Math.abs(nx - 0.5) * 4.4);
        drawDisplay(ctx, 'NO.45', 111, 386, 44, '#D91C00', 'center');
        drawMono(ctx, 'FIG.1 · LATE EDITION', 24, 498, 12, '#101014');
        for (let i = 0; i < 3; i++) { ctx.fillStyle = '#101014'; ctx.fillRect(24, 518 + i * 14, 164 - i * 24, 6); }

        // Col 2: Bold giant pull-quote & news copy bars
        drawDisplay(ctx, 'SPECIAL', 226, 318, 30, '#101014');
        drawDisplay(ctx, 'REPORT', 226, 354, 30, '#D91C00');
        for (let i = 0; i < 9; i++) {
          ctx.fillStyle = i % 3 === 0 ? '#101014' : '#585A64';
          ctx.fillRect(226, 386 + i * 18, i === 8 ? 104 : 158, 7);
        }

        // Col 3: Price pill + barcode + column rules
        drawPill(ctx, U, 416, 296, 158, 42, '¥250 DAILY', '#101014', '#FFE02E', '#101014', null, 15);
        for (let i = 0; i < 6; i++) { ctx.fillStyle = '#101014'; ctx.fillRect(416, 358 + i * 18, 158, 6); }
        U.drawMicroBarcode(ctx, 416, 480, 158, 66, '#101014', 4545);

        // Bottom banner screaming headline bar
        ctx.fillStyle = '#101014'; ctx.fillRect(22, 588, W - 44, 122);
        drawDisplay(ctx, 'THE BRUTAL TIMES', 300, 634, 44, '#F4F0E4', 'center');
        drawMono(ctx, 'VOL. 06  ·  TOKYO METRO PRESS  ·  ALL PRINTED MATTER', 300, 682, 14, '#FFE02E', 'center');
        drawPaperFinish(ctx, U, false);
      },
    },

    // #46 Pixel-Art Isometric Cube Stack (top, dark)
    {
      id: 'brutal_46', name: 'Pixel Iso Cube Stack', shape: 'isometric_cubes', layout: 'top',
      pal: { bg: '#E6FFF4', card: '#0D0E14', ink: '#FAF8F0', muted: '#B8C0D0', acc: '#C8FF1A', pop: '#00E5FF', pop2: '#FF2D85', border: '#C8FF1A', dark: true },
      render(ctx, rng, pal, U) {
        // Crisp bright electric-mint isometric drafting surface framing bold dark top title card!
        ctx.fillStyle = '#E6FFF4'; ctx.fillRect(0, 0, W, H);
        // Crisp isometric 30° lattice lines across whole background
        ctx.strokeStyle = 'rgba(13,14,20,0.12)'; ctx.lineWidth = 1.5;
        for (let i = -H; i < W + H; i += 44) {
          ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + H * 1.732, H); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i - H * 1.732, H); ctx.stroke();
        }

        // Helper to draw crisp 3D beveled isometric cube with thick black outlines
        const drawIsoCube = (cx, cy, s, cTop, cLeft, cRight) => {
          const dx = s * 0.866, dy = s * 0.5;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx, cy - s); ctx.lineTo(cx + dx, cy - dy); ctx.lineTo(cx, cy); ctx.lineTo(cx - dx, cy - dy); ctx.closePath();
          ctx.fillStyle = cTop; ctx.fill(); ctx.strokeStyle = '#0D0E14'; ctx.lineWidth = 4; ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(cx - dx, cy - dy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + s); ctx.lineTo(cx - dx, cy + dy); ctx.closePath();
          ctx.fillStyle = cLeft; ctx.fill(); ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(cx + dx, cy - dy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + s); ctx.lineTo(cx + dx, cy + dy); ctx.closePath();
          ctx.fillStyle = cRight; ctx.fill(); ctx.stroke();
          ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(cx - dx * 0.6, cy - dy); ctx.lineTo(cx, cy - s * 0.72); ctx.lineTo(cx + dx * 0.6, cy - dy); ctx.stroke();
          ctx.restore();
        };

        // Bold large architectural stepped isometric pixel cube pyramid across lower 60%!
        const S = 62, stepX = S * 0.866, stepY = S * 0.5;
        const originX = 300, originY = 474;
        const voxels = [
          [0, 0, 2], [0, 0, 1], [0, 0, 0],
          [1, 0, 1], [1, 0, 0], [0, 1, 1], [0, 1, 0],
          [2, 0, 0], [1, 1, 1], [1, 1, 0], [0, 2, 0],
          [2, 1, 0], [1, 2, 0], [2, 2, 0],
          [-1, 1, 0], [1, -1, 0], [-1, 2, 0], [2, -1, 0],
        ];
        voxels.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]) || a[2] - b[2]);
        voxels.forEach(([gx, gy, gz]) => {
          const cx = originX + (gx - gy) * stepX;
          const cy = originY + (gx + gy) * stepY - gz * S;
          const alt = (gx + gy + gz) % 2 === 0;
          drawIsoCube(cx, cy, S, alt ? '#C8FF1A' : '#FFE02E', alt ? '#00D8FF' : '#1F4BFF', alt ? '#FF2D85' : '#8A2BFF');
        });

        drawPill(ctx, U, 152, 700, 296, 36, 'ISO-8BIT // VOXEL 46', '#0D0E14', '#C8FF1A', '#0D0E14', '#FF2D85', 14);

        // Clean pitch-black top frame (`dark: true`!)
        const s = safeRect(U, 'top', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#0D0E14', '#0D0E14', '#FF2D85', 8, 8, 4);
        ctx.strokeStyle = '#C8FF1A'; ctx.lineWidth = 3; ctx.strokeRect(s.x + 6, s.y + 6, s.w - 12, s.h - 12);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #47 Retro Floppy Label Brutalist Edition (bottom, light)
    {
      id: 'brutal_47', name: 'Brutal Floppy Shell', shape: 'floppy_brutal', layout: 'bottom',
      pal: { bg: '#183CD8', card: '#FAF8F2', ink: '#101014', muted: '#484954', acc: '#D92200', pop: '#FF381E', pop2: '#FFE02E', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#183CD8'; ctx.fillRect(0, 0, W, H);
        // Subtle technical dot field on cobalt background
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        for (let y = 16; y < H; y += 22) for (let x = 16; x < W; x += 22) ctx.fillRect(x, y, 2.5, 2.5);

        // Iconic 3.5-inch floppy disk shell with beveled top-right corner!
        const traceFloppy = (ox, oy) => {
          ctx.beginPath();
          ctx.moveTo(28 + ox, 26 + oy);
          ctx.lineTo(506 + ox, 26 + oy);
          ctx.lineTo(572 + ox, 92 + oy);
          ctx.lineTo(572 + ox, 730 + oy);
          ctx.lineTo(28 + ox, 730 + oy);
          ctx.closePath();
        };
        traceFloppy(10, 10); ctx.fillStyle = '#091656'; ctx.fill();
        traceFloppy(0, 0); ctx.fillStyle = '#FF381E'; ctx.fill();
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 4.5; ctx.stroke();

        // Top metallic sliding shutter assembly
        hardBox(ctx, U, 128, 28, 304, 214, '#E0E4EC', '#101014', null, 0, 0, 4);
        // Shutter dark magnetic read window slot
        hardBox(ctx, U, 316, 54, 78, 160, '#181B24', '#101014', null, 0, 0, 3.5, 4);
        // Metallic brushed highlight streaks on shutter
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(148, 36, 18, 198); ctx.fillRect(178, 36, 8, 198);
        drawMono(ctx, 'HD 1.44MB', 222, 134, 15, '#101014', 'center');

        // Left directional insertion triangle + right write-protect notch
        ctx.fillStyle = '#101014';
        ctx.beginPath(); ctx.moveTo(76, 62); ctx.lineTo(100, 96); ctx.lineTo(52, 96); ctx.closePath(); ctx.fill();
        hardBox(ctx, U, 488, 128, 44, 44, '#183CD8', '#101014', null, 0, 0, 3.5);
        hardBox(ctx, U, 62, 128, 40, 40, '#101014', '#101014', null, 0, 0, 0);

        // Large adhesive color-blocked floppy paper label occupying lower 62% (y=282..724)!
        hardBox(ctx, U, 42, 284, 516, 438, '#FAF8F2', '#101014', null, 0, 0, 4, 10);
        // Bold diagonal racing index header band across top of label (y=284..456)
        ctx.save();
        U.drawRoundedRect(ctx, 44, 286, 512, 174, 8); ctx.clip();
        ctx.fillStyle = '#FFE02E'; ctx.fillRect(44, 286, 512, 174);
        drawHazardStripe(ctx, 44, 286, 512, 54, 22, '#101014', '#FFE02E', -45);
        ctx.fillStyle = '#00E5FF'; ctx.fillRect(44, 340, 512, 46);
        drawDisplay(ctx, 'DATA DISK // 47', 66, 364, 28, '#101014');
        drawMono(ctx, 'FORMATTED · IBM / TOKYO-DOS', 66, 424, 15, '#101014');
        ctx.restore();
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(42, 462); ctx.lineTo(558, 462); ctx.stroke();

        // Clean bottom area of adhesive label IS the `bottom` safe zone!
        ctx.fillStyle = '#FAF8F2'; ctx.fillRect(46, 468, 508, 248);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #48 Japanese Convenience-Store Bento Label / Stamp Card (bottom_right, light)
    {
      id: 'brutal_48', name: 'Konbini Stamp Card', shape: 'konbini_stamp', layout: 'bottom_right',
      pal: { bg: '#FAF7EE', card: '#FFFFFF', ink: '#101014', muted: '#484B54', acc: '#007A48', pop: '#FF5418', pop2: '#00B86B', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#FAF7EE'; ctx.fillRect(0, 0, W, H);
        // Iconic konbini 3-stripe convenience store fascia banner along top!
        ctx.fillStyle = '#FF5418'; ctx.fillRect(0, 0, W, 36);
        ctx.fillStyle = '#00B86B'; ctx.fillRect(0, 36, W, 36);
        ctx.fillStyle = '#183CD8'; ctx.fillRect(0, 72, W, 24);
        ctx.fillStyle = '#101014'; ctx.fillRect(0, 96, W, 5);

        // Card header
        drawDisplay(ctx, 'POINT CARD', 32, 134, 38, '#101014');
        drawPill(ctx, U, 412, 114, 156, 40, '24H OPEN', '#FF5418', '#FFFFFF', '#101014', '#101014', 15);

        // 2x5 (10-box) loyalty stamp grid across upper-mid (y=174..446)
        const gx = 30, gy = 174, cw = 108, ch = 128;
        const stamped = new Set([0, 1, 2, 5]);
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 5; c++) {
            const idx = r * 5 + c;
            const bx = gx + c * cw, by = gy + r * ch;
            hardBox(ctx, U, bx, by, cw, ch, idx === 9 ? '#FFE02E' : '#FFFFFF', '#101014', null, 0, 0, 3.5);
            drawMono(ctx, String(idx + 1).padStart(2, '0'), bx + 12, by + 20, 13, '#484B54');
            if (stamped.has(idx)) {
              // Bold tilted red Japanese/konbini hankō checkmark stamp!
              ctx.save(); ctx.translate(bx + cw / 2, by + ch / 2 + 8); ctx.rotate((idx % 2 === 0 ? -1 : 1) * 0.15);
              ctx.strokeStyle = '#D92200'; ctx.lineWidth = 4.5;
              ctx.strokeRect(-32, -32, 64, 64);
              ctx.beginPath(); ctx.moveTo(-18, 2); ctx.lineTo(-4, 18); ctx.lineTo(22, -16); ctx.stroke();
              ctx.restore();
            } else if (idx === 9) {
              drawDisplay(ctx, 'FREE', bx + cw / 2, by + ch / 2 + 12, 22, '#D92200', 'center');
            }
          }
        }

        // Left vertical bento barcode column (x=30..108, left of bottom_right safe zone x=132!)
        hardBox(ctx, U, 30, 468, 78, 250, '#00B86B', '#101014', '#101014', 5, 5, 3.5);
        ctx.save(); ctx.translate(69, 593); ctx.rotate(-Math.PI / 2);
        drawDisplay(ctx, 'KONBINI #48', 0, 0, 24, '#FFFFFF', 'center');
        ctx.restore();

        // Clean white bottom_right title box with thick konbini border
        const s = safeRect(U, 'bottom_right', 14, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FFFFFF', '#101014', '#101014', 7, 7, 4);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #49 Brutalist Architectural Arch & Pillar Monolith (top_right, dark)
    {
      id: 'brutal_49', name: 'Brutal Arch Monolith', shape: 'brutal_arch', layout: 'top_right',
      pal: { bg: '#D6DBE4', card: '#101116', ink: '#FAF8F0', muted: '#C0C4D2', acc: '#FF681F', pop: '#FF2D85', pop2: '#FFE02E', border: '#FAF8F0', dark: true },
      render(ctx, rng, pal, U) {
        // Sculptural raw concrete-silver brutalist architectural monument + blazing neon portal!
        ctx.fillStyle = '#D6DBE4'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(16,17,22,0.12)'; ctx.lineWidth = 1.5;
        for (let x = 28; x < W; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }

        // Left monolithic fluted concrete pillar rising full height (x=16..106, left of top_right safe zone!)
        hardBox(ctx, U, 18, 24, 88, 708, '#EEF0F5', '#101116', '#101116', 7, 7, 4);
        for (let fx = 34; fx < 94; fx += 16) {
          ctx.fillStyle = '#101116'; ctx.fillRect(fx, 56, 6, 644);
        }
        hardBox(ctx, U, 12, 24, 100, 34, '#FF681F', '#101116', null, 0, 0, 3.5);
        hardBox(ctx, U, 12, 698, 100, 34, '#FF681F', '#101116', null, 0, 0, 3.5);

        // Stepped brutalist monumental archway across lower 60% (y=282..732) with blazing neon interior core!
        const drawSteppedArch = (x, y, w, h, fill, stroke, lw = 4) => {
          const r = w * 0.5;
          ctx.beginPath();
          ctx.moveTo(x, y + h);
          ctx.lineTo(x, y + r);
          ctx.arc(x + r, y + r, r, Math.PI, 0, false);
          ctx.lineTo(x + w, y + h);
          ctx.closePath();
          ctx.fillStyle = fill; ctx.fill();
          ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke();
        };
        // Outer raw concrete monolith slab framing arch
        hardBox(ctx, U, 128, 286, 446, 446, '#FAF8F2', '#101116', '#101116', 9, 9, 4.5);
        // Nested stepped telescopic arch portals receding inward to neon core!
        drawSteppedArch(166, 326, 370, 406, '#101116', '#101116', 4);
        drawSteppedArch(204, 372, 294, 360, '#FF681F', '#101116', 4);
        drawSteppedArch(242, 422, 218, 310, '#FF2D85', '#101116', 4);
        drawSteppedArch(280, 474, 142, 258, '#FFE02E', '#101116', 4);
        // Inner monolithic stair steps ascending into the bright portal
        for (let i = 0; i < 5; i++) {
          const sw = 142 - i * 16;
          ctx.fillStyle = i % 2 === 0 ? '#101116' : '#FAF8F2';
          ctx.fillRect(351 - sw / 2, 712 - i * 24, sw, 24);
          ctx.strokeStyle = '#101116'; ctx.lineWidth = 2.5;
          ctx.strokeRect(351 - sw / 2, 712 - i * 24, sw, 24);
        }

        // Clean obsidian top_right architectural title block (`dark: true`!)
        const s = safeRect(U, 'top_right', 12, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#101116', '#101116', '#FF681F', 8, 8, 4);
        ctx.strokeStyle = '#FAF8F0'; ctx.lineWidth = 2.5; ctx.strokeRect(s.x + 6, s.y + 6, s.w - 12, s.h - 12);
        drawPaperFinish(ctx, U, false);
      },
    },

    // #50 Graphic Printmaker Proof Sheet (top_right, light)
    {
      id: 'brutal_50', name: 'Printmaker Proof Sheet', shape: 'proof_sheet', layout: 'top_right',
      pal: { bg: '#FFFFFF', card: '#FFFFFF', ink: '#101014', muted: '#484A56', acc: '#0068C8', pop: '#00AEEF', pop2: '#EC008C', pop3: '#FFF200', border: '#101014', dark: false },
      render(ctx, rng, pal, U) {
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
        // 4 precision printmaker corner crop & registration marks
        const drawCropCorner = (cx, cy, sx, sy) => {
          ctx.strokeStyle = '#101014'; ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cx + sx * 8, cy); ctx.lineTo(cx + sx * 26, cy);
          ctx.moveTo(cx, cy + sy * 8); ctx.lineTo(cx, cy + sy * 26);
          ctx.stroke();
        };
        drawCropCorner(16, 16, 1, 1); drawCropCorner(W - 16, 16, -1, 1);
        drawCropCorner(16, H - 16, 1, -1); drawCropCorner(W - 16, H - 16, -1, -1);

        // Left vertical CMYK + Spot Ink calibration swatch column (x=24..102, left of top_right safe zone!)
        const swatches = [
          ['C', '#00AEEF', '#101014'], ['M', '#EC008C', '#FFFFFF'], ['Y', '#FFF200', '#101014'], ['K', '#101014', '#FFFFFF'],
          ['S1', '#FF4D1A', '#FFFFFF'], ['S2', '#C8FF1A', '#101014'], ['S3', '#1840E0', '#FFFFFF'],
        ];
        swatches.forEach(([lbl, col, fg], i) => {
          const sy = 36 + i * 96;
          hardBox(ctx, U, 24, sy, 76, 86, col, '#101014', null, 0, 0, 3);
          drawDisplay(ctx, lbl, 62, sy + 44, 24, fg, 'center');
        });

        // Lower-right bold proof sheet test plate (y=284..660)
        hardBox(ctx, U, 124, 284, 444, 376, '#FAF9F4', '#101014', '#101014', 8, 8, 4);
        // 4 CMYK halftone screen-angle test quadrants!
        const qw = 210, qh = 148;
        ctx.fillStyle = '#00AEEF'; ctx.fillRect(136, 296, qw, qh);
        U.drawHalftoneRect(ctx, 136, 296, qw, qh, 12, '#101014', (nx) => 0.8 + nx * 3.8);
        ctx.fillStyle = '#EC008C'; ctx.fillRect(346, 296, qw, qh);
        U.drawHalftoneRect(ctx, 346, 296, qw, qh, 12, '#FFF200', (nx, ny) => 1.0 + ny * 3.6);
        ctx.fillStyle = '#FFF200'; ctx.fillRect(136, 444, qw, qh);
        U.drawHalftoneRect(ctx, 136, 444, qw, qh, 12, '#EC008C', (nx, ny) => 1.0 + (1 - nx) * 3.6);
        drawCheckBand(ctx, 346, 444, qw, qh, 20, '#101014', '#FFFFFF');
        ctx.strokeStyle = '#101014'; ctx.lineWidth = 3.5;
        ctx.strokeRect(136, 296, 420, 296);
        ctx.beginPath(); ctx.moveTo(346, 296); ctx.lineTo(346, 592); ctx.moveTo(136, 444); ctx.lineTo(556, 444); ctx.stroke();

        // Central registration target bullseye & press spec line
        U.drawRegistrationMark(ctx, 346, 444, 28, '#101014', 1);
        drawMono(ctx, 'PROOF SHEET #50 · 175 LPI · 4C+SPOT', 140, 626, 14, '#101014');
        U.drawRegistrationMark(ctx, 536, 626, 14, '#EC008C', 0.95);

        // Bottom densitometer 10-step grayscale calibration bar (y=684..724)
        for (let i = 0; i < 10; i++) {
          const v = Math.round(255 - (i / 9) * 240);
          ctx.fillStyle = `rgb(${v},${v},${v})`;
          ctx.fillRect(124 + i * 44.4, 684, 44.4, 38);
          ctx.strokeStyle = '#101014'; ctx.lineWidth = 2;
          ctx.strokeRect(124 + i * 44.4, 684, 44.4, 38);
        }

        // Clean top_right proof title frame with crisp press hairline & Cyan offset shadow
        const s = safeRect(U, 'top_right', 12, 12);
        hardBox(ctx, U, s.x, s.y, s.w, s.h, '#FFFFFF', '#101014', '#00AEEF', 7, 7, 3.5);
        drawPaperFinish(ctx, U, false);
      },
    },
  ];

  window.COVER_ARTISTS.brutal = { plates };
})();
