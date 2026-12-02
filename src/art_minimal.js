/* ═══════════════════════════════════════════════════════════════════════════
 * MoYue Cover Studio v6 · `minimal` (静谧极简 · Museum Editorial & Bookcraft)
 * 50 Completely Unique Bespoke Plates (26 Light / 24 Dark · ZERO Orbs/Suns)
 * Inspired by Faber & Faber, Penguin Clothbound, Kinfolk, Kenya Hara / MUJI,
 * Mack Books, Phaidon, Kyoto Bookbinding, Tadao Ando & Luis Barragán.
 * ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const W = 600;
  const H = 756;

  // ── Subtle Craft Helpers (strictly tactile bookbinding & architectural light) ──
  function foilGrad(ctx, x0, y0, x1, y1, baseHex, U) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0.0, U.adjustHex(baseHex, -22));
    g.addColorStop(0.32, U.adjustHex(baseHex, 30));
    g.addColorStop(0.55, baseHex);
    g.addColorStop(0.82, U.adjustHex(baseHex, 24));
    g.addColorStop(1.0, U.adjustHex(baseHex, -28));
    return g;
  }

  function fillPaper(ctx, hex, U, opts = {}) {
    ctx.fillStyle = hex;
    ctx.fillRect(0, 0, W, H);
    if (opts.ambient !== false) {
      const g = ctx.createLinearGradient(0, 0, W, H);
      if (opts.dark) {
        g.addColorStop(0, 'rgba(255,255,255,0.035)');
        g.addColorStop(0.55, 'rgba(255,255,255,0)');
        g.addColorStop(1, 'rgba(0,0,0,0.14)');
      } else {
        g.addColorStop(0, 'rgba(255,255,255,0.22)');
        g.addColorStop(0.6, 'rgba(255,255,255,0)');
        g.addColorStop(1, 'rgba(40,32,24,0.055)');
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    if (opts.texture === 'linen') {
      U.drawLinenWeave(ctx, opts.dark ? 0.055 : 0.042, !!opts.dark);
      U.drawPaperGrain(ctx, opts.dark ? 0.035 : 0.04, !!opts.dark);
    } else if (opts.texture === 'xuan') {
      U.drawXuanTexture(ctx, opts.seed || 41, !!opts.dark);
    } else if (opts.texture === 'stone') {
      U.drawPaperGrain(ctx, opts.dark ? 0.065 : 0.06, !!opts.dark);
      drawStoneTooth(ctx, opts.seed || 73, !!opts.dark);
    } else {
      U.drawPaperGrain(ctx, opts.dark ? 0.04 : 0.048, !!opts.dark);
    }
  }

  function drawStoneTooth(ctx, seed, dark) {
    const rng = window.CoverCommon.makeRng(seed + 509);
    ctx.save();
    for (let i = 0; i < 420; i++) {
      const x = rng() * W;
      const y = rng() * H;
      const w = 1 + rng() * 2.5;
      const h = 1 + rng() * 1.4;
      ctx.fillStyle = dark
        ? `rgba(255,255,255,${0.015 + rng() * 0.025})`
        : `rgba(50,42,35,${0.02 + rng() * 0.03})`;
      ctx.fillRect(x, y, w, h);
    }
    ctx.restore();
  }

  function drawClothRegion(ctx, x, y, w, h, color, dark, U, step = 5) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.065)' : 'rgba(0,0,0,0.05)';
    ctx.lineWidth = 1;
    for (let gx = x; gx < x + w; gx += step) {
      ctx.beginPath(); ctx.moveTo(gx + 0.5, y); ctx.lineTo(gx + 0.5, y + h); ctx.stroke();
    }
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.042)' : 'rgba(0,0,0,0.036)';
    for (let gy = y; gy < y + h; gy += step) {
      ctx.beginPath(); ctx.moveTo(x, gy + 0.5); ctx.lineTo(x + w, gy + 0.5); ctx.stroke();
    }
    U.drawPaperGrain(ctx, 0.038, dark);
    ctx.restore();
  }

  function drawRecessBevel(ctx, x, y, w, h, depth = 2, dark = false) {
    ctx.save();
    // Top & left recessed shadow
    ctx.fillStyle = dark ? 'rgba(0,0,0,0.52)' : 'rgba(28,22,18,0.22)';
    ctx.fillRect(x, y, w, depth);
    ctx.fillRect(x, y, depth, h);
    // Bottom & right catch-light
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.68)';
    ctx.fillRect(x, y + h - depth, w, depth);
    ctx.fillRect(x + w - depth, y, depth, h);
    ctx.restore();
  }

  function drawRaisedBevel(ctx, x, y, w, h, depth = 1.5, dark = false) {
    ctx.save();
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.75)';
    ctx.fillRect(x, y, w, depth);
    ctx.fillRect(x, y, depth, h);
    ctx.fillStyle = dark ? 'rgba(0,0,0,0.45)' : 'rgba(30,24,18,0.18)';
    ctx.fillRect(x, y + h - depth, w, depth);
    ctx.fillRect(x + w - depth, y, depth, h);
    ctx.restore();
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 50 BESPOKE MINIMALIST PLATES
  // ═══════════════════════════════════════════════════════════════════════════
  const plates = [

    // 01 · Quarter-Cloth Hardcover Binding (Light · bottom_right)
    {
      id: 'minimal_01',
      name: 'Quarter-Cloth',
      family: 'quarter_cloth',
      layout: 'bottom_right',
      pal: { bg: '#EFEAE0', cloth: '#1C2B3B', foil: '#C49F59', ink: '#1B222A', muted: '#596068', acc: '#8E6B32', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: false });
        // Classic 20% quarter-cloth left spine (x: 0..120, cleanly left of bottom_right x=132)
        const sw = 118;
        drawClothRegion(ctx, 0, 0, sw, H, pal.cloth, true, U, 5);
        // Subtle vertical step shadow cast onto cotton paper board
        const sh = ctx.createLinearGradient(sw, 0, sw + 16, 0);
        sh.addColorStop(0, 'rgba(20,24,30,0.20)');
        sh.addColorStop(0.35, 'rgba(20,24,30,0.06)');
        sh.addColorStop(1, 'rgba(20,24,30,0)');
        ctx.fillStyle = sh;
        ctx.fillRect(sw, 0, 16, H);
        // Crisp hot-stamped brass foil join rule
        ctx.fillStyle = foilGrad(ctx, sw - 2, 0, sw + 3, H, pal.foil, U);
        ctx.fillRect(sw - 1, 0, 3.5, H);
        // Secondary blind hairline alongside foil
        ctx.fillStyle = 'rgba(28,43,59,0.22)';
        ctx.fillRect(sw + 10, 0, 1, H);
        // Spine hinge crease & subtle blind-stamped spine bands
        U.drawSpineCrease(ctx, true, 24);
        ctx.fillStyle = foilGrad(ctx, 26, 0, sw - 14, 0, pal.foil, U);
        for (const ry of [88, 102, 654, 668]) {
          ctx.fillRect(28, ry, sw - 46, 1.5);
        }
        // Subtle publisher architectural blind-deboss bookplate frame at upper-right
        ctx.save();
        ctx.strokeStyle = 'rgba(28,43,59,0.28)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(392, 66, 152, 198);
        ctx.fillStyle = '#E4DDD0';
        ctx.fillRect(402, 76, 132, 178);
        drawRecessBevel(ctx, 402, 76, 132, 178, 1.5, false);
        // Minimalist spine-echo vertical bar inside upper-right plaque
        ctx.fillStyle = pal.cloth;
        ctx.fillRect(418, 96, 18, 138);
        ctx.fillStyle = foilGrad(ctx, 442, 96, 442, 234, pal.foil, U);
        ctx.fillRect(442, 96, 2, 138);
        ctx.restore();
      },
    },

    // 02 · Japanese Obi Belly-Band Edition (Light center obi over dark espresso cloth · center)
    {
      id: 'minimal_02',
      name: 'Japanese Obi Band',
      family: 'obi_belly_band',
      layout: 'center',
      pal: { bg: '#2C231E', obi: '#F3EEE4', rule: '#9E4834', ink: '#1E1916', muted: '#60574F', acc: '#9E4834', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Exposed dark espresso bookcloth upper & lower blind embossed micro-frame
        ctx.strokeStyle = 'rgba(243,238,228,0.14)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(34, 34, W - 68, H - 68);
        // Subtle blind-stamped geometric edition mark centered in upper exposed cloth
        ctx.strokeStyle = 'rgba(243,238,228,0.22)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(272, 98, 56, 56);
        ctx.beginPath();
        ctx.moveTo(272, 126); ctx.lineTo(328, 126);
        ctx.moveTo(300, 98); ctx.lineTo(300, 154);
        ctx.stroke();

        // Cast shadow of wraparound Japanese paper obi band
        const obiY = 236, obiH = 286;
        const shTop = ctx.createLinearGradient(0, obiY - 14, 0, obiY);
        shTop.addColorStop(0, 'rgba(0,0,0,0)');
        shTop.addColorStop(1, 'rgba(0,0,0,0.42)');
        ctx.fillStyle = shTop;
        ctx.fillRect(0, obiY - 14, W, 14);

        const shBot = ctx.createLinearGradient(0, obiY + obiH, 0, obiY + obiH + 22);
        shBot.addColorStop(0, 'rgba(0,0,0,0.55)');
        shBot.addColorStop(0.35, 'rgba(0,0,0,0.22)');
        shBot.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = shBot;
        ctx.fillRect(0, obiY + obiH, W, 22);

        // Crisp matte Japanese paper obi band
        ctx.save();
        ctx.beginPath(); ctx.rect(0, obiY, W, obiH); ctx.clip();
        ctx.fillStyle = pal.obi;
        ctx.fillRect(0, obiY, W, obiH);
        // Subtle wrap-around paper specular along left spine turn
        const wrapG = ctx.createLinearGradient(0, 0, 44, 0);
        wrapG.addColorStop(0, 'rgba(30,22,16,0.18)');
        wrapG.addColorStop(0.45, 'rgba(255,255,255,0.42)');
        wrapG.addColorStop(0.7, 'rgba(30,22,16,0.08)');
        wrapG.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = wrapG;
        ctx.fillRect(0, obiY, 44, obiH);
        U.drawXuanTexture(ctx, 202, false);
        // Terracotta publisher hairline strips framing obi top & bottom (outside center safe zone y:270..486)
        ctx.fillStyle = pal.rule;
        ctx.fillRect(0, obiY + 14, W, 2.2);
        ctx.fillRect(0, obiY + obiH - 16, W, 2.2);
        // Delicate Japanese right-margin vertical catalog rule (x=554, outside center x:78..522)
        ctx.fillStyle = 'rgba(30,25,22,0.22)';
        ctx.fillRect(554, obiY + 34, 1.2, obiH - 68);
        ctx.fillStyle = pal.rule;
        ctx.fillRect(551, obiY + 34, 7, 14);
        ctx.restore();
        U.drawSpineCrease(ctx, false, 20);
      },
    },

    // 03 · Architectural Concrete Plinth & Diagonal Sunlight Shaft (Dark · bottom)
    {
      id: 'minimal_03',
      name: 'Concrete Sun Shaft',
      family: 'concrete_plinth',
      layout: 'bottom',
      pal: { bg: '#23262A', lit: '#DBD3C6', litMid: '#A9A195', ink: '#F3EFE7', muted: '#B5B0A8', acc: '#D8BC8E', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: true, seed: 31 });
        // Architectural poured-concrete wall joints (upper field only)
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = 1;
        for (const xj of [150, 300, 450]) {
          ctx.beginPath(); ctx.moveTo(xj, 0); ctx.lineTo(xj, 458); ctx.stroke();
        }
        for (const yj of [152, 304, 458]) {
          ctx.beginPath(); ctx.moveTo(0, yj); ctx.lineTo(W, yj); ctx.stroke();
        }
        // Bright sunlit diagonal gallery shaft across upper-left concrete wall
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(428, 0);
        ctx.lineTo(192, 444);
        ctx.lineTo(0, 444);
        ctx.closePath();
        const sg = ctx.createLinearGradient(0, 0, 340, 444);
        sg.addColorStop(0, '#EBE3D6');
        sg.addColorStop(0.65, '#D2C8B8');
        sg.addColorStop(1, '#B3A99A');
        ctx.fillStyle = sg;
        ctx.fill();
        ctx.clip();
        U.drawPaperGrain(ctx, 0.055, false);
        // Subtle architectural concrete formwork tie-cone dimples (tiny crisp square pins, NOT orbs)
        ctx.fillStyle = 'rgba(42,38,34,0.34)';
        for (const [px, py] of [[75, 76], [225, 76], [75, 228], [225, 228], [75, 380]]) {
          ctx.fillRect(px - 2.5, py - 2.5, 5, 5);
        }
        ctx.restore();

        // Crisp secondary bounce-light plane on upper-right wall reveal
        ctx.fillStyle = 'rgba(219,211,198,0.16)';
        ctx.beginPath();
        ctx.moveTo(432, 0); ctx.lineTo(476, 0); ctx.lineTo(240, 444); ctx.lineTo(196, 444);
        ctx.closePath();
        ctx.fill();

        // Monolithic recessed plinth step separating sunlit upper gallery from quiet dark base
        ctx.fillStyle = '#191C20';
        ctx.fillRect(0, 444, W, 16);
        ctx.fillStyle = 'rgba(235,227,214,0.28)';
        ctx.fillRect(0, 444, 240, 2);
        // Subtle quiet floor plinth shadow line well below safe zone
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(42, 728, 516, 1);
      },
    },

    // 04 · Blind-Debossed Architectural Archway (Dark slate cotton · top)
    {
      id: 'minimal_04',
      name: 'Debossed Archway',
      family: 'blind_deboss_arch',
      layout: 'top',
      pal: { bg: '#21262D', well: '#7B838C', wellDeep: '#4B535D', ink: '#F3F1EC', muted: '#B2B8BF', acc: '#D4BE98', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: true, seed: 44 });
        // Upper quiet field (y: 0..268) clean for `top` layout.
        // Monumental sculpted blind-debossed archway rising from bottom edge (y: 292..756)
        const ax = 300, ay = 468, rOut = 204, rMid = 166, rIn = 128;

        const archPath = (r) => {
          ctx.beginPath();
          ctx.moveTo(ax - r, H + 4);
          ctx.lineTo(ax - r, ay);
          ctx.arc(ax, ay, r, Math.PI, 0, false);
          ctx.lineTo(ax + r, H + 4);
          ctx.closePath();
        };

        // Outer recessed arch chamber
        ctx.save();
        archPath(rOut);
        const g1 = ctx.createLinearGradient(ax - rOut, ay - rOut, ax + rOut, H);
        g1.addColorStop(0, '#3D444E');
        g1.addColorStop(0.5, '#59616B');
        g1.addColorStop(1, '#79818B');
        ctx.fillStyle = g1;
        ctx.fill();
        ctx.clip();
        U.drawPaperGrain(ctx, 0.05, false);
        // Directional inner top-left cast shadow into the deboss
        ctx.strokeStyle = 'rgba(10,12,16,0.58)';
        ctx.lineWidth = 10;
        archPath(rOut + 2);
        ctx.stroke();
        ctx.restore();

        // Crisp paper catch-light on right-side outer arch edge
        ctx.save();
        ctx.beginPath();
        ctx.arc(ax, ay, rOut, -Math.PI * 0.25, 0, false);
        ctx.lineTo(ax + rOut, H);
        ctx.strokeStyle = 'rgba(243,241,236,0.34)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        // Second stepped deboss arch
        ctx.save();
        archPath(rMid);
        const g2 = ctx.createLinearGradient(ax - rMid, ay - rMid, ax + rMid, H);
        g2.addColorStop(0, '#626A75');
        g2.addColorStop(0.6, '#879099');
        g2.addColorStop(1, '#A6AEB6');
        ctx.fillStyle = g2;
        ctx.fill();
        ctx.clip();
        ctx.strokeStyle = 'rgba(14,17,22,0.45)';
        ctx.lineWidth = 7;
        archPath(rMid + 1);
        ctx.stroke();
        ctx.restore();

        // Deepest luminous inner architectural stone recess
        ctx.save();
        archPath(rIn);
        const g3 = ctx.createLinearGradient(ax, ay - rIn, ax, H);
        g3.addColorStop(0, '#A5ADB5');
        g3.addColorStop(0.75, '#C8CFD4');
        g3.addColorStop(1, '#D8DDD9');
        ctx.fillStyle = g3;
        ctx.fill();
        U.drawPaperGrain(ctx, 0.045, false);
        ctx.restore();

        // Crisp subtle keystone tick at apex
        ctx.fillStyle = 'rgba(243,241,236,0.35)';
        ctx.fillRect(ax - 1, ay - rOut - 18, 2, 12);
        U.drawSpineCrease(ctx, true, 20);
      },
    },

    // 05 · Silk Ribbon Bookmark Draped Over Top Edge (Dark cypress · top_right)
    {
      id: 'minimal_05',
      name: 'Silk Bookmark',
      family: 'silk_ribbon',
      layout: 'top_right',
      pal: { bg: '#1B2E26', ribbon: '#E3CA92', ribDark: '#9D8047', ink: '#F4F0E6', muted: '#AFC0B6', acc: '#E5CC94', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Subtle blind-debossed framing groove around cover perimeter
        ctx.strokeStyle = 'rgba(244,240,230,0.14)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(28, 28, W - 56, H - 56);

        // Poetic satin silk bookmark ribbon anchored straight down left headcap (cleanly left of top_right x=132)
        // then curving gracefully in a sweeping silk S-drape across the lower cypress cover to a V-swallowtail!
        const w = 64;
        const traceRibbon = () => {
          ctx.beginPath();
          // Left edge of ribbon flowing down from (42, 0) -> sweeping right across lower half -> tail (376, 672)
          ctx.moveTo(42, 0);
          ctx.bezierCurveTo(40, 260, 48, 392, 166, 488);
          ctx.bezierCurveTo(256, 560, 326, 610, 368, 674);
          // Notched V-swallowtail tip
          ctx.lineTo(404, 636);
          ctx.lineTo(436, 650);
          // Right edge returning upward parallel in smooth perspective width
          ctx.bezierCurveTo(384, 574, 310, 514, 214, 440);
          ctx.bezierCurveTo(116, 364, 108, 250, 42 + w, 0);
          ctx.closePath();
        };

        // Soft ambient drop shadow lifting beneath the draped silk
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.58)';
        ctx.shadowBlur = 22;
        ctx.shadowOffsetX = 10;
        ctx.shadowOffsetY = 14;
        traceRibbon();
        const rg = ctx.createLinearGradient(42, 140, 420, 620);
        rg.addColorStop(0.0, '#C5A769');
        rg.addColorStop(0.24, '#F2E2B5');
        rg.addColorStop(0.46, '#C8A96B');
        rg.addColorStop(0.68, '#F6E8C0');
        rg.addColorStop(0.88, '#D6B97D');
        rg.addColorStop(1.0, '#A5884E');
        ctx.fillStyle = rg;
        ctx.fill();
        ctx.restore();

        // Fine satin cross-sheen & subtle stitched ribbon selvedge highlight
        ctx.save();
        traceRibbon();
        ctx.clip();
        ctx.fillStyle = 'rgba(120,88,36,0.10)';
        for (let y = 0; y < H; y += 3) {
          ctx.fillRect(0, y, W, 1);
        }
        // Subtle headcap fold shadow at very top edge
        const headSh = ctx.createLinearGradient(0, 0, 0, 42);
        headSh.addColorStop(0, 'rgba(20,14,6,0.38)');
        headSh.addColorStop(0.55, 'rgba(255,255,255,0.22)');
        headSh.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = headSh;
        ctx.fillRect(36, 0, 80, 42);
        // Specular ridge along the sweeping curve bend
        ctx.strokeStyle = 'rgba(255,250,235,0.48)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(64, 0);
        ctx.bezierCurveTo(62, 255, 76, 382, 188, 468);
        ctx.bezierCurveTo(278, 538, 348, 590, 398, 640);
        ctx.stroke();
        ctx.restore();

        // Subtle gold blind-stamped publisher rule at bottom-left balancing composition
        ctx.fillStyle = foilGrad(ctx, 56, 680, 210, 680, pal.ribbon, U);
        ctx.fillRect(56, 684, 146, 1.5);
        ctx.fillRect(56, 694, 72, 1);
      },
    },

    // 06 · Folded Paper Pleat / Origami Crease Relief (Light chalk · bottom)
    {
      id: 'minimal_06',
      name: 'Origami Pleat',
      family: 'origami_pleat',
      layout: 'bottom',
      pal: { bg: '#F0F2F3', darkFacet: '#76828C', midFacet: '#B4BEC6', ink: '#1B2127', muted: '#56616B', acc: '#3E5568', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: false });
        // Four bold sculptural accordion origami pleats across upper field (y: 0..448)
        const baseY = 446;
        const peaks = [
          { x0: 0,   x1: 86,  t0: 0, t1: 0, b0: baseY, b1: baseY - 26, c0: '#D4DCE2', c1: '#A0ACB6' },
          { x0: 86,  x1: 162, t0: 0, t1: 0, b0: baseY - 26, b1: baseY, c0: '#67747F', c1: '#85929D' },
          { x0: 162, x1: 258, t0: 0, t1: 0, b0: baseY, b1: baseY - 32, c0: '#F9FAFB', c1: '#DCE2E7' },
          { x0: 258, x1: 338, t0: 0, t1: 0, b0: baseY - 32, b1: baseY, c0: '#5D6A75', c1: '#7E8B96' },
          { x0: 338, x1: 438, t0: 0, t1: 0, b0: baseY, b1: baseY - 28, c0: '#FAFBFB', c1: '#D8DFE4' },
          { x0: 438, x1: 516, t0: 0, t1: 0, b0: baseY - 28, b1: baseY, c0: '#687580', c1: '#8B98A3' },
          { x0: 516, x1: 600, t0: 0, t1: 0, b0: baseY, b1: baseY - 18, c0: '#EEF1F3', c1: '#CFD7DD' },
        ];
        // Soft zigzag cast shadow underneath pleated paper edge
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        for (const p of peaks) { ctx.lineTo(p.x1, p.b1); }
        ctx.lineTo(W, baseY + 26);
        ctx.lineTo(0, baseY + 26);
        ctx.closePath();
        const sh = ctx.createLinearGradient(0, baseY - 24, 0, baseY + 24);
        sh.addColorStop(0, 'rgba(32,42,52,0.28)');
        sh.addColorStop(0.55, 'rgba(32,42,52,0.10)');
        sh.addColorStop(1, 'rgba(32,42,52,0)');
        ctx.fillStyle = sh;
        ctx.fill();
        ctx.restore();

        // Render each crisp diagonal folded paper facet
        for (const p of peaks) {
          ctx.beginPath();
          ctx.moveTo(p.x0, 0);
          ctx.lineTo(p.x1, 0);
          ctx.lineTo(p.x1, p.b1);
          ctx.lineTo(p.x0, p.b0);
          ctx.closePath();
          const fg = ctx.createLinearGradient(p.x0, 0, p.x1, baseY);
          fg.addColorStop(0, p.c0);
          fg.addColorStop(1, p.c1);
          ctx.fillStyle = fg;
          ctx.fill();
          // Crisp knife-edge fold highlight on ridge
          ctx.strokeStyle = 'rgba(255,255,255,0.55)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x1, 0); ctx.lineTo(p.x1, p.b1);
          ctx.stroke();
        }
        U.drawPaperGrain(ctx, 0.04, false);
      },
    },

    // 07 · Fine Swiss Hairline Frame with Recessed Corner Miters (Light · center)
    {
      id: 'minimal_07',
      name: 'Swiss Miter Frame',
      family: 'swiss_miter_frame',
      layout: 'center',
      pal: { bg: '#B7AEA0', inner: '#F6F3EC', ink: '#1A1C1E', muted: '#5D5A54', acc: '#8B4D36', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: false });
        // Deep crisp recessed museum catalog sheet
        const m = 56;
        ctx.save();
        ctx.shadowColor = 'rgba(35,28,20,0.22)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 5;
        ctx.fillStyle = pal.inner;
        ctx.fillRect(m, m, W - m * 2, H - m * 2);
        ctx.restore();
        U.drawPaperGrain(ctx, 0.035, false);

        // Precision double Swiss hairline frame with 45-degree corner miters
        const o1 = 74, o2 = 90;
        ctx.strokeStyle = 'rgba(26,28,30,0.65)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(o1, o1, W - o1 * 2, H - o1 * 2);
        ctx.strokeStyle = 'rgba(26,28,30,0.28)';
        ctx.lineWidth = 1;
        ctx.strokeRect(o2, o2, W - o2 * 2, H - o2 * 2);

        // Crisp 45-degree miter diagonals at all 4 corners
        ctx.strokeStyle = 'rgba(26,28,30,0.55)';
        ctx.lineWidth = 1.1;
        const corners = [
          [o1, o1, o2, o2],
          [W - o1, o1, W - o2, o2],
          [o1, H - o1, o2, H - o2],
          [W - o1, H - o1, W - o2, H - o2],
        ];
        for (const [x1, y1, x2, y2] of corners) {
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
        // Subtle editorial catalog divider bars well outside center safe zone (y:270..486)
        ctx.fillStyle = pal.acc;
        ctx.fillRect(274, 152, 52, 2.5);
        ctx.fillRect(274, 602, 52, 2.5);
        ctx.strokeStyle = 'rgba(26,28,30,0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(126, 206); ctx.lineTo(474, 206);
        ctx.moveTo(126, 550); ctx.lineTo(474, 550);
        ctx.stroke();
        // Tiny Swiss folio index ticks along outer frame
        ctx.fillStyle = 'rgba(26,28,30,0.55)';
        ctx.fillRect(298, 58, 4, 10);
        ctx.fillRect(298, H - 68, 4, 10);
      },
    },

    // 08 · Horizontal Split Horizon Two-Tone Linen (Light oat lower / warm terracotta upper · bottom)
    {
      id: 'minimal_08',
      name: 'Horizon Split Linen',
      family: 'horizon_split_linen',
      layout: 'bottom',
      pal: { top: '#A15E46', bot: '#F3EDE2', foil: '#D5AE64', ink: '#241B17', muted: '#655A53', acc: '#944D36', dark: false },
      render(ctx, rng, pal, U) {
        const splitY = 278; // Architectural 37/63 golden-horizon cloth split (warm clay linen above, sunlit oat below)
        drawClothRegion(ctx, 0, 0, W, splitY, pal.top, true, U, 5);
        drawClothRegion(ctx, 0, splitY, W, H - splitY, pal.bot, false, U, 6);

        // Subtle pressed seam shadow onto lower oat linen
        const sh = ctx.createLinearGradient(0, splitY, 0, splitY + 14);
        sh.addColorStop(0, 'rgba(60,30,20,0.22)');
        sh.addColorStop(1, 'rgba(60,30,20,0)');
        ctx.fillStyle = sh;
        ctx.fillRect(0, splitY, W, 14);

        // Metallic gold foil horizon rule
        ctx.fillStyle = foilGrad(ctx, 0, splitY, W, splitY, pal.foil, U);
        ctx.fillRect(0, splitY - 2, W, 4.5);

        // Delicate secondary foil micro-rules above & below seam
        ctx.strokeStyle = U.rgba(pal.foil, 0.58);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(42, splitY - 12); ctx.lineTo(558, splitY - 12);
        ctx.moveTo(42, splitY + 14); ctx.lineTo(558, splitY + 14);
        ctx.stroke();

        // Crisp subtle blind-debossed minimalist colophon bars in upper terracotta cloth
        ctx.fillStyle = 'rgba(243,237,226,0.28)';
        ctx.fillRect(42, 68, 152, 2);
        ctx.fillRect(42, 80, 76, 1.5);
        U.drawSpineCrease(ctx, false, 22);
      },
    },

    // 09 · Vertical Fluted Architectural Column Relief (Dark charcoal plinth + luminous limestone flutes · bottom)
    {
      id: 'minimal_09',
      name: 'Fluted Stone Frieze',
      family: 'fluted_column',
      layout: 'bottom',
      pal: { bg: '#1B1E22', ink: '#F3F0E9', muted: '#AEB4BC', acc: '#D8C298', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: true, seed: 91 });
        // 6 monumental sunlit travertine-limestone architectural flutes across upper 57% (y: 0..428)
        const fH = 428;
        const count = 6;
        const fw = W / count;
        for (let i = 0; i < count; i++) {
          const x = i * fw;
          // Bold sunlit marble concave flute lit warmly from upper-left
          const g = ctx.createLinearGradient(x, 0, x + fw, 0);
          g.addColorStop(0.0, '#22262B');
          g.addColorStop(0.14, '#505760');
          g.addColorStop(0.38, '#A9AEB2');
          g.addColorStop(0.68, '#DDD8CE');
          g.addColorStop(0.88, '#EFEBE2');
          g.addColorStop(0.95, '#626870');
          g.addColorStop(1.0, '#1F2328');
          ctx.fillStyle = g;
          ctx.fillRect(x, 0, fw, fH);
          // Crisp carved stone fillet highlight between flutes
          ctx.fillStyle = 'rgba(255,252,245,0.68)';
          ctx.fillRect(x + fw - 4, 0, 3, fH);
        }
        // Subtle architectural top cornice shadow
        const topSh = ctx.createLinearGradient(0, 0, 0, 56);
        topSh.addColorStop(0, 'rgba(12,14,18,0.42)');
        topSh.addColorStop(1, 'rgba(12,14,18,0)');
        ctx.fillStyle = topSh;
        ctx.fillRect(0, 0, W, 56);

        // Stepped classical architrave molding separating lit stone frieze from deep charcoal plinth
        ctx.fillStyle = '#C6C0B6';
        ctx.fillRect(0, fH, W, 7);
        ctx.fillStyle = '#42474F';
        ctx.fillRect(0, fH + 7, W, 14);
        ctx.fillStyle = '#111316';
        ctx.fillRect(0, fH + 21, W, 8);
        const dropSh = ctx.createLinearGradient(0, fH + 29, 0, fH + 54);
        dropSh.addColorStop(0, 'rgba(0,0,0,0.45)');
        dropSh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = dropSh;
        ctx.fillRect(0, fH + 29, W, 25);
        U.drawPaperGrain(ctx, 0.045, true);
      },
    },

    // 10 · Recessed Rectangular Die-Cut Tip-In Window (Light sage linen · bottom)
    {
      id: 'minimal_10',
      name: 'Recessed Tip-In',
      family: 'tip_in_window',
      layout: 'bottom',
      pal: { bg: '#D6DFD4', insetBg: '#252321', plateHi: '#C8BEB0', ink: '#18241C', muted: '#4F5E53', acc: '#6E4B3A', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: false });
        // Deep die-cut rectangular window centered in upper field (y: 64..436)
        const wx = 104, wy = 66, ww = 392, wh = 364;

        // Cut-board outer subtle rim highlight
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.fillRect(wx - 2, wy + wh, ww + 4, 2.5);
        ctx.fillRect(wx + ww, wy - 2, 2.5, wh + 4);

        // Deep inset well
        ctx.save();
        ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
        ctx.fillStyle = pal.insetBg;
        ctx.fillRect(wx, wy, ww, wh);

        // Minimalist tipped-in gallery architectural detail inside the sunken plate
        // Soft sunlit limestone wall + shadow doorway inside plate
        const mx = wx + 22, my = wy + 22, mw = ww - 44, mh = wh - 44;
        ctx.fillStyle = '#EAE4D9';
        ctx.fillRect(mx, my, mw, mh);
        // Inside plate: calm modernist sunlit stone wall & dark geometric threshold
        ctx.fillStyle = '#393633';
        ctx.fillRect(mx + 14, my + 14, mw - 28, mh - 28);
        // Illuminated architectural corner inside the photo print
        ctx.fillStyle = '#CFC4B4';
        ctx.beginPath();
        ctx.moveTo(mx + 14, my + 14);
        ctx.lineTo(mx + mw * 0.62, my + 14);
        ctx.lineTo(mx + mw * 0.62, my + mh * 0.72);
        ctx.lineTo(mx + 14, my + mh - 14);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#8F8476';
        ctx.beginPath();
        ctx.moveTo(mx + mw * 0.62, my + mh * 0.72);
        ctx.lineTo(mx + mw - 14, my + mh - 14);
        ctx.lineTo(mx + 14, my + mh - 14);
        ctx.closePath();
        ctx.fill();
        U.drawPaperGrain(ctx, 0.05, false);

        // Heavy die-cut inner wall shadows cast onto inset from top & left
        const shT = ctx.createLinearGradient(0, wy, 0, wy + 20);
        shT.addColorStop(0, 'rgba(0,0,0,0.62)');
        shT.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = shT; ctx.fillRect(wx, wy, ww, 20);
        const shL = ctx.createLinearGradient(wx, 0, wx + 18, 0);
        shL.addColorStop(0, 'rgba(0,0,0,0.52)');
        shL.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = shL; ctx.fillRect(wx, wy, 18, wh);
        ctx.restore();

        U.drawSpineCrease(ctx, false, 20);
      },
    },

    // 11 · Minimalist Topographic Contour Ridges (Light warm parchment · top_right)
    {
      id: 'minimal_11',
      name: 'Topo Contours',
      family: 'topo_contours',
      layout: 'top_right',
      pal: { bg: '#F2ECE0', t1: '#E2D6C2', t2: '#CBB99E', t3: '#9E896E', t4: '#5B4C3C', ink: '#221B15', muted: '#5D5247', acc: '#8B4B34', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: false });
        // Layered serene elevation contour terraces rising from lower-left (cleanly clear of top_right x:132..558, y:38..250!)
        const layers = [
          { yBase: 315, amp: 58, freq: 0.0055, ph: 0.4, fill: '#E5DAC7', stroke: '#8E7C66' },
          { yBase: 378, amp: 52, freq: 0.0062, ph: 1.1, fill: '#D7C7AE', stroke: '#7A6853' },
          { yBase: 444, amp: 46, freq: 0.0068, ph: 1.8, fill: '#C5B194', stroke: '#6A5844' },
          { yBase: 512, amp: 44, freq: 0.0074, ph: 2.4, fill: '#AD977A', stroke: '#544535' },
          { yBase: 582, amp: 38, freq: 0.0080, ph: 3.1, fill: '#877259', stroke: '#3F3326' },
          { yBase: 654, amp: 32, freq: 0.0086, ph: 3.7, fill: '#574838', stroke: '#2B2219' },
        ];
        const curveY = (x, l) => {
          // Gently slopes higher on far left (x < 100) and lower across right
          const slope = (x / W) * 95;
          return l.yBase + slope + Math.sin(x * l.freq + l.ph) * l.amp + Math.cos(x * l.freq * 1.9 - l.ph) * (l.amp * 0.36);
        };
        for (const l of layers) {
          ctx.beginPath();
          ctx.moveTo(0, H);
          for (let x = 0; x <= W; x += 6) {
            ctx.lineTo(x, curveY(x, l));
          }
          ctx.lineTo(W, H);
          ctx.closePath();
          ctx.fillStyle = l.fill;
          ctx.fill();

          // Crisp topographic elevation hairline
          ctx.beginPath();
          for (let x = 0; x <= W; x += 6) {
            const y = curveY(x, l);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = U.rgba(l.stroke, 0.72);
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // Intermediate subtle dashed sub-contour
          ctx.beginPath();
          for (let x = 0; x <= W; x += 6) {
            const y = curveY(x, l) + 26;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = U.rgba(l.stroke, 0.32);
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
        // Subtle cartographic left-margin elevation cross-marks (x=54, cleanly left of top_right x=132)
        ctx.strokeStyle = 'rgba(34,27,21,0.35)';
        ctx.lineWidth = 1;
        for (const my of [88, 162, 236]) {
          ctx.beginPath();
          ctx.moveTo(48, my); ctx.lineTo(62, my);
          ctx.moveTo(55, my - 7); ctx.lineTo(55, my + 7);
          ctx.stroke();
        }
        U.drawPaperGrain(ctx, 0.045, false);
      },
    },

    // 12 · Gallery Shadow of Window Mullions (Dark espresso umber · top)
    {
      id: 'minimal_12',
      name: 'Window Mullions',
      family: 'window_mullions',
      layout: 'top',
      pal: { bg: '#2B211C', paneHi: '#D4BEA4', paneLo: '#A38B72', ink: '#F5EFE6', muted: '#BFB3A6', acc: '#DFBD8E', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Soft angled afternoon sunlight streaming through a 2x3 gallery window frame across lower two-thirds (y: 288..728)
        ctx.save();
        // Skewed afternoon sun parallelogram grid
        const drawPane = (px, py, pw, ph, alpha) => {
          const skewX = 56;
          const shearY = -28;
          ctx.save();
          ctx.shadowColor = `rgba(218,195,166,${alpha * 0.45})`;
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.moveTo(px + skewX, py);
          ctx.lineTo(px + pw + skewX, py + shearY);
          ctx.lineTo(px + pw, py + ph + shearY);
          ctx.lineTo(px, py + ph);
          ctx.closePath();
          const g = ctx.createLinearGradient(px + skewX, py, px, py + ph);
          g.addColorStop(0, U.rgba('#E4D1B9', alpha));
          g.addColorStop(0.6, U.rgba('#C3A98E', alpha * 0.92));
          g.addColorStop(1, U.rgba('#8D745C', alpha * 0.78));
          ctx.fillStyle = g;
          ctx.fill();
          ctx.restore();
        };

        const cols = 3, rows = 2;
        const pw = 128, ph = 166, gapX = 22, gapY = 24;
        const startX = 62, startY = 336;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = startX + c * (pw + gapX) - r * 28;
            const y = startY + r * (ph + gapY) - c * 14;
            const fade = 0.95 - r * 0.14 - c * 0.06;
            drawPane(x, y, pw, ph, fade);
          }
        }
        ctx.restore();
        U.drawLinenWeave(ctx, 0.04, true);
        U.drawSpineCrease(ctx, true, 20);
      },
    },

    // 13 · Penguin-Style Three-Tier Editorial Banding (Dark Prussian center band · center)
    {
      id: 'minimal_13',
      name: 'Three-Tier Banding',
      family: 'penguin_tri_band',
      layout: 'center',
      pal: { light: '#EFEAE0', band: '#1D2F42', accBar: '#B96B49', ink: '#F5F1E8', muted: '#B2C0CE', acc: '#E0C080', dark: true },
      render(ctx, rng, pal, U) {
        // Light cream linen top & bottom + deep Prussian navy central band (classic editorial inverted polarity vs #02!)
        fillPaper(ctx, pal.light, U, { texture: 'paper', dark: false });
        const topH = 222, botY = 534;
        // Deep Prussian navy center band
        drawClothRegion(ctx, 0, topH, W, botY - topH, pal.band, true, U, 5);
        // Terracotta accent precision rules flanking central band
        ctx.fillStyle = pal.accBar;
        ctx.fillRect(0, topH - 9, W, 4);
        ctx.fillRect(0, botY + 5, W, 4);
        // Ultra-crisp inner ivory hairlines inside navy band
        ctx.fillStyle = 'rgba(245,241,232,0.34)';
        ctx.fillRect(42, topH + 16, W - 84, 1.2);
        ctx.fillRect(42, botY - 17, W - 84, 1.2);
        // Refined publisher geometric colophon bar in top cream band & bottom cream band
        ctx.fillStyle = pal.band;
        ctx.fillRect(42, 46, W - 84, 1.5);
        ctx.fillRect(42, H - 48, W - 84, 1.5);
        // Subtle architectural trio of vertical proportion bars in top cream center
        ctx.fillStyle = pal.band;
        ctx.fillRect(284, 96, 5, 52);
        ctx.fillStyle = pal.accBar;
        ctx.fillRect(297, 84, 6, 76);
        ctx.fillStyle = pal.band;
        ctx.fillRect(311, 96, 5, 52);
        // Mirror understated mark in bottom band
        ctx.fillStyle = 'rgba(29,47,66,0.45)';
        ctx.fillRect(250, 636, 100, 2);
        ctx.fillRect(274, 646, 52, 1.5);
        U.drawSpineCrease(ctx, false, 20);
      },
    },

    // 14 · Asymmetric L-Shaped Matte Passe-Partout Matboard (Light ivory mat · bottom_right)
    {
      id: 'minimal_14',
      name: 'L-Mat Passe-Partout',
      family: 'passe_partout_L',
      layout: 'bottom_right',
      pal: { well: '#28313A', mat: '#F3EEE5', bevel: '#FAF7F1', ink: '#1B2128', muted: '#5A6168', acc: '#94573D', dark: false },
      render(ctx, rng, pal, U) {
        // Upper-left recessed dark slate museum field
        fillPaper(ctx, pal.well, U, { texture: 'linen', dark: true });
        // Inside recessed well: subtle muted terracotta & stone architectural study
        ctx.fillStyle = '#384450';
        ctx.fillRect(36, 36, 330, 356);
        ctx.fillStyle = '#8F553E';
        ctx.fillRect(72, 82, 168, 256);
        ctx.strokeStyle = 'rgba(243,238,229,0.28)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(56, 60, 294, 308);

        // Thick elevated asymmetric L-shaped ivory archival matboard covering right column & lower tier
        const cutX = 404, cutY = 432;
        ctx.save();
        ctx.shadowColor = 'rgba(10,14,18,0.48)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetX = -6;
        ctx.shadowOffsetY = -6;
        ctx.beginPath();
        ctx.moveTo(cutX, 0);
        ctx.lineTo(W, 0);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.lineTo(0, cutY);
        ctx.lineTo(cutX, cutY);
        ctx.closePath();
        ctx.fillStyle = pal.mat;
        ctx.fill();
        ctx.restore();

        // Clip matboard to apply subtle cotton paper grain
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cutX, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H);
        ctx.lineTo(0, H); ctx.lineTo(0, cutY); ctx.lineTo(cutX, cutY);
        ctx.closePath();
        ctx.clip();
        U.drawPaperGrain(ctx, 0.042, false);
        ctx.restore();

        // Crisp 45-degree archival white foam-core mat bevel edge
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cutX + 2, 0); ctx.lineTo(cutX + 2, cutY + 2); ctx.lineTo(0, cutY + 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(40,49,58,0.25)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cutX + 6, 0); ctx.lineTo(cutX + 6, cutY + 6); ctx.lineTo(0, cutY + 6);
        ctx.stroke();
      },
    },

    // 15 · Delicate Vertical Rain-Stripe Weaving (Light dove-stone · top)
    {
      id: 'minimal_15',
      name: 'Rain-Stripe Weave',
      family: 'rain_stripe_weave',
      layout: 'top',
      pal: { bg: '#E7E9EB', s1: '#2A3A48', s2: '#5B6F7F', s3: '#95A2AC', ink: '#192128', muted: '#525E68', acc: '#3B5870', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: false });
        // Rhythmic woven vertical rain-stripes occupying lower two-thirds (y: 282..756), dense on right & fading left
        const startY = 282;
        ctx.fillStyle = 'rgba(42,58,72,0.22)';
        ctx.fillRect(0, startY, W, 1.5);

        const stripes = [
          [44, 2, pal.s3], [68, 4, pal.s2], [86, 2, pal.s3], [118, 6, pal.s2],
          [138, 2, pal.s1], [168, 10, pal.s3], [192, 4, pal.s1], [214, 14, pal.s2],
          [242, 3, pal.s1], [260, 8, pal.s3], [282, 18, pal.s1], [312, 4, pal.s2],
          [328, 22, pal.s2], [362, 6, pal.s1], [378, 14, pal.s3], [402, 28, pal.s1],
          [440, 8, pal.s2], [456, 36, pal.s1], [502, 6, pal.s3], [516, 44, pal.s1], [568, 32, pal.s2],
        ];
        for (const [sx, sw, col] of stripes) {
          ctx.fillStyle = col;
          ctx.fillRect(sx, startY + 2, sw, H - startY);
        }
        // Horizontal pale cotton weft cross-threads giving authentic textile hand-loom weave!
        ctx.fillStyle = 'rgba(231,233,235,0.28)';
        for (let y = startY + 4; y < H; y += 5) {
          ctx.fillRect(0, y, W, 1.4);
        }
        // Subtle woven top selvedge fringe shadow
        const sel = ctx.createLinearGradient(0, startY, 0, startY + 18);
        sel.addColorStop(0, 'rgba(25,33,40,0.14)');
        sel.addColorStop(1, 'rgba(25,33,40,0)');
        ctx.fillStyle = sel;
        ctx.fillRect(0, startY, W, 18);
        U.drawSpineCrease(ctx, false, 20);
      },
    },

    // 16 · Diagonal Folded Corner Crease (Dark indigo cloth + bright folded lower-left corner · top_right)
    {
      id: 'minimal_16',
      name: 'Diagonal Corner Fold',
      family: 'folded_corner',
      layout: 'top_right',
      pal: { bg: '#1F2633', under: '#D6BC93', flap: '#F4EFE5', ink: '#F4F1EA', muted: '#B0B8C4', acc: '#DFC18B', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Trompe-l'oeil bold folded lower-left corner ([0, 396] -> [360, 756])
        const fy = 396, fx = 360;

        // Warm ochre-sandstone exposed backing triangle revealed behind the turned corner
        ctx.beginPath();
        ctx.moveTo(0, fy);
        ctx.lineTo(fx, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        const ug = ctx.createLinearGradient(0, H, fx * 0.5, fy + (H - fy) * 0.5);
        ug.addColorStop(0, '#C2A67A');
        ug.addColorStop(1, '#E0CAA4');
        ctx.fillStyle = ug;
        ctx.fill();

        // Crisp tapered shadow cast by the folded paper flap onto the dark indigo cover
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, fy);
        ctx.lineTo(fx + 22, fy - 18);
        ctx.lineTo(fx, H);
        ctx.closePath();
        const sh = ctx.createLinearGradient(180, 560, 340, 410);
        sh.addColorStop(0, 'rgba(0,0,0,0.58)');
        sh.addColorStop(0.65, 'rgba(0,0,0,0.22)');
        sh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sh;
        ctx.fill();
        ctx.restore();

        // Folded luminous ivory cotton triangular flap ([0, fy] -> [fx, fy] -> [fx, H])
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, fy);
        ctx.lineTo(fx, fy);
        ctx.lineTo(fx, H);
        ctx.closePath();
        const fg = ctx.createLinearGradient(fx, fy, fx * 0.5, fy + (H - fy) * 0.5);
        fg.addColorStop(0, '#FAF7F0');
        fg.addColorStop(0.75, '#EDE6D8');
        fg.addColorStop(1, '#D5CCB9');
        ctx.fillStyle = fg;
        ctx.fill();
        ctx.clip();
        U.drawPaperGrain(ctx, 0.04, false);
        ctx.restore();

        // Razor-sharp paper crease highlight along diagonal fold
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, fy); ctx.lineTo(fx, H);
        ctx.stroke();
      },
    },

    // 17 · Minimalist Stair-Step Light Shadow (Light limestone · top_right)
    {
      id: 'minimal_17',
      name: 'Stair-Step Shadow',
      family: 'stair_step_shadow',
      layout: 'top_right',
      pal: { bg: '#F2ECE2', step1: '#2F3032', step2: '#5B5C5E', ink: '#1B1C1E', muted: '#595855', acc: '#8B4F37', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: false, seed: 17 });
        // Crisp stepped architectural staircase shadow descending from mid-left to bottom-right
        // Completely clear of top_right (x:132..558, y:38..250)!
        const traceSteps = (ox, oy) => {
          ctx.beginPath();
          ctx.moveTo(0, H);
          ctx.lineTo(0, 290 + oy);
          const pts = [
            [92, 290], [92, 368],
            [184, 368], [184, 448],
            [278, 448], [278, 528],
            [374, 528], [374, 608],
            [474, 608], [474, 688],
            [W, 688],
          ];
          for (const [px, py] of pts) ctx.lineTo(px + ox, py + oy);
          ctx.lineTo(W, H);
          ctx.closePath();
        };

        // Secondary ambient penumbra step layer (architectural double bounce shadow)
        ctx.save();
        traceSteps(22, -16);
        ctx.fillStyle = 'rgba(72,70,66,0.22)';
        ctx.fill();
        ctx.restore();

        // Crisp primary stair-step architectural umbra
        ctx.save();
        traceSteps(0, 0);
        const sg = ctx.createLinearGradient(0, 290, 420, H);
        sg.addColorStop(0, '#3D3E40');
        sg.addColorStop(0.55, '#2B2C2E');
        sg.addColorStop(1, '#1E1F21');
        ctx.fillStyle = sg;
        ctx.fill();
        ctx.clip();
        U.drawPaperGrain(ctx, 0.055, true);
        // Subtle architectural step riser vertical shading
        ctx.fillStyle = 'rgba(255,255,255,0.04)';
        for (const sx of [92, 184, 278, 374, 474]) {
          ctx.fillRect(sx - 18, 290, 18, H - 290);
        }
        ctx.restore();
      },
    },

    // 18 · Exposed Spine Japanese Stab-Binding Marks (Dark aizome indigo · bottom_right)
    {
      id: 'minimal_18',
      name: 'Japanese Stab-Bind',
      family: 'stab_binding',
      layout: 'bottom_right',
      pal: { bg: '#1D293A', spine: '#EBE3D3', thread: '#C9543D', slip: '#F2EBE0', ink: '#F3EFE7', muted: '#AAB5C2', acc: '#DF9B78', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'xuan', dark: true, seed: 18 });
        // Pale natural washi spine wrap on far left (x: 0..64)
        ctx.fillStyle = pal.spine;
        ctx.fillRect(0, 0, 64, H);
        U.drawPaperGrain(ctx, 0.04, false);
        // Crisp vertical folding hinge crease at x=98 (cleanly left of bottom_right x=132)
        ctx.fillStyle = 'rgba(0,0,0,0.42)';
        ctx.fillRect(96, 0, 2.5, H);
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.fillRect(99, 0, 1.2, H);

        // Authentic Kyoto Yotsume-Toji 4-hole stab-binding vermilion silk stitches
        const holeX = 76;
        const holes = [118, 290, 466, 638];
        ctx.save();
        ctx.strokeStyle = pal.thread;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        // Vertical spine stitch linking holes
        ctx.beginPath();
        ctx.moveTo(holeX, holes[0]); ctx.lineTo(holeX, holes[3]);
        ctx.stroke();
        // Horizontal wrap stitches around left spine edge
        for (const hy of holes) {
          ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(holeX, hy); ctx.stroke();
          // Tiny recessed punched eyelet hole
          ctx.fillStyle = '#0F1620';
          ctx.fillRect(holeX - 2.5, hy - 2.5, 5, 5);
        }
        // Classic top & bottom corner wrap-around stitches
        ctx.beginPath();
        ctx.moveTo(holeX, holes[0]); ctx.lineTo(holeX, 0);
        ctx.moveTo(holeX, holes[3]); ctx.lineTo(holeX, H);
        ctx.stroke();
        ctx.restore();

        // Traditional Japanese vertical pasted paper bookplate slip (daisen) at upper-right (y: 62..342)
        const sx = 432, sy = 62, sw = 104, sh = 278;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.42)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;
        ctx.fillStyle = pal.slip;
        ctx.fillRect(sx, sy, sw, sh);
        ctx.restore();
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(sx + 8, sy + 8, sw - 16, sh - 16);
        // Subtle minimalist ink brush vertical bar inside daisen slip
        ctx.fillStyle = '#2B3A4E';
        ctx.fillRect(sx + sw * 0.5 - 2, sy + 36, 4, 152);
        ctx.fillStyle = pal.thread;
        ctx.fillRect(sx + sw * 0.5 - 8, sy + 206, 16, 26);
      },
    },

    // 19 · Foil-Stamped Geometric Monogram Lozenge Frame (Dark oxblood cloth · top)
    {
      id: 'minimal_19',
      name: 'Foil Lozenge Crest',
      family: 'foil_lozenge_crest',
      layout: 'top',
      pal: { bg: '#3A1C23', panel: '#EFE5D6', foil: '#DFC186', ink: '#F6EFE6', muted: '#C7B0B5', acc: '#E5CA94', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Crisp single metallic foil outer frame
        ctx.strokeStyle = foilGrad(ctx, 28, 28, W - 28, H - 28, pal.foil, U);
        ctx.lineWidth = 1.6;
        ctx.strokeRect(28, 28, W - 56, H - 56);

        // Grand architectural double-hairline foil lozenge centered in LOWER field (cx=300, cy=500, safely below top y:38..250!)
        const cx = 300, cy = 500;
        const diamond = (rx, ry) => {
          ctx.beginPath();
          ctx.moveTo(cx, cy - ry);
          ctx.lineTo(cx + rx, cy);
          ctx.lineTo(cx, cy + ry);
          ctx.lineTo(cx - rx, cy);
          ctx.closePath();
        };

        // Recessed cream-parchment inlaid diamond center
        ctx.save();
        diamond(146, 174);
        ctx.fillStyle = pal.panel;
        ctx.fill();
        U.drawPaperGrain(ctx, 0.04, false);
        ctx.restore();

        // Outer & inner hot-stamped champagne gold foil lozenge frames
        ctx.strokeStyle = foilGrad(ctx, cx - 175, cy - 205, cx + 175, cy + 205, pal.foil, U);
        ctx.lineWidth = 2.6;
        diamond(174, 204);
        ctx.stroke();

        ctx.lineWidth = 1.4;
        diamond(160, 189);
        ctx.stroke();

        // Architectural geometric inner faceted crest inside the ivory lozenge
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 1.8;
        diamond(128, 154);
        ctx.stroke();
        ctx.lineWidth = 1.2;
        diamond(68, 84);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - 154); ctx.lineTo(cx, cy + 154);
        ctx.moveTo(cx - 128, cy); ctx.lineTo(cx + 128, cy);
        ctx.stroke();
        // Solid oxblood central tiny diamond jewel
        ctx.fillStyle = pal.bg;
        diamond(22, 28);
        ctx.fill();

        // Horizontal foil wings flanking lozenge tips
        ctx.fillStyle = foilGrad(ctx, 48, cy, 552, cy, pal.foil, U);
        ctx.fillRect(48, cy - 1, 66, 2);
        ctx.fillRect(486, cy - 1, 66, 2);
        U.drawSpineCrease(ctx, true, 20);
      },
    },

    // 20 · Architectural Cantilever Roofline Silhouette (Light architectural chalk · top)
    {
      id: 'minimal_20',
      name: 'Cantilever Roofline',
      family: 'cantilever_roof',
      layout: 'top',
      pal: { bg: '#EBEDED', slab: '#202429', pier: '#3A4047', shadow: '#7D858E', lower: '#CFD4D8', ink: '#181C20', muted: '#545C64', acc: '#34495E', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: false, seed: 20 });
        // Calm sunlit upper sky across y: 0..344 (completely unobstructed `top` safe zone)
        // Lower ground concrete plane (y: 416..756)
        ctx.fillStyle = pal.lower;
        ctx.fillRect(0, 416, W, H - 416);
        // Dramatic diagonal shadow wedge cast beneath the cantilever roof overhang
        ctx.fillStyle = pal.shadow;
        ctx.beginPath();
        ctx.moveTo(106, 416);
        ctx.lineTo(422, 416);
        ctx.lineTo(422, 656);
        ctx.lineTo(192, 656);
        ctx.closePath();
        ctx.fill();
        // Crisp deeper ambient under-slab shadow
        ctx.fillStyle = '#4B525A';
        ctx.beginPath();
        ctx.moveTo(106, 416);
        ctx.lineTo(422, 416);
        ctx.lineTo(422, 488);
        ctx.lineTo(138, 488);
        ctx.closePath();
        ctx.fill();

        // Monolithic setback right vertical structural concrete pier
        ctx.fillStyle = pal.pier;
        ctx.fillRect(422, 416, W - 422, H - 416);
        // Architectural vertical reveal line on pier
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.fillRect(422, 416, 2, H - 416);

        // Bold cantilevered horizontal concrete roof beam jutting cleanly across cover
        ctx.save();
        ctx.shadowColor = 'rgba(16,20,24,0.28)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 8;
        ctx.fillStyle = pal.slab;
        ctx.fillRect(106, 344, W - 106, 72);
        ctx.restore();
        // Top sunlit fascia highlight
        ctx.fillStyle = 'rgba(255,255,255,0.32)';
        ctx.fillRect(106, 344, W - 106, 3);
        // Subtle architectural hairline ground datum
        ctx.fillStyle = 'rgba(24,28,32,0.22)';
        ctx.fillRect(0, 656, 422, 1.5);
        U.drawPaperGrain(ctx, 0.04, false);
      },
    },

    // 21 · Fine Parallel Horizon Ripple Lines (Light celadon mist · top)
    {
      id: 'minimal_21',
      name: 'Horizon Ripples',
      family: 'horizon_ripples',
      layout: 'top',
      pal: { bg: '#E7EEEC', waterTop: '#4A636E', waterBot: '#1F313A', ink: '#16242A', muted: '#4F626A', acc: '#2F5566', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: false });
        // Still water horizon plane beginning calmly at y=362 (zero sun/moon!)
        const hy = 362;
        const wg = ctx.createLinearGradient(0, hy, 0, H);
        wg.addColorStop(0, '#5A737E');
        wg.addColorStop(0.35, '#38505B');
        wg.addColorStop(1, '#1A2A32');
        ctx.fillStyle = wg;
        ctx.fillRect(0, hy, W, H - hy);

        // Logarithmic parallel horizontal still-water light ripples receding toward horizon
        let y = hy + 3;
        let step = 3.2;
        let idx = 0;
        while (y < H - 8) {
          const t = (y - hy) / (H - hy);
          const alpha = 0.58 * (1 - t * 0.45);
          const lw = 0.9 + t * 2.2;
          // Gently modulated full-width & center-weighted quiet water sheen lines
          const inset = (idx % 3 === 0) ? 0 : (28 + ((idx * 37) % 85));
          ctx.fillStyle = `rgba(231,238,236,${alpha})`;
          ctx.fillRect(inset, y, W - inset * 2, lw);
          y += step;
          step *= 1.115;
          idx++;
        }
        // Crisp razor horizon edge
        ctx.fillStyle = 'rgba(22,36,42,0.55)';
        ctx.fillRect(0, hy - 1, W, 1.5);
        U.drawPaperGrain(ctx, 0.038, false);
      },
    },

    // 22 · Vertical Split Two-Tone Bookcloth with Tipped-In Title Plate (Light title plate · center)
    {
      id: 'minimal_22',
      name: 'Two-Tone Bookcloth',
      family: 'vertical_two_tone',
      layout: 'center',
      pal: { left: '#23352D', right: '#B49A7A', plate: '#F5F0E6', ink: '#1B241F', muted: '#5C584F', acc: '#8B4B36', dark: false },
      render(ctx, rng, pal, U) {
        // 62/38 vertical split full-height textured bookcloth (x=372 seam)
        const sx = 372;
        drawClothRegion(ctx, 0, 0, sx, H, pal.left, true, U, 5);
        drawClothRegion(ctx, sx, 0, W - sx, H, pal.right, false, U, 5);
        // Embossed vertical stitched seam between the two cloths
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.fillRect(sx - 2, 0, 3, H);
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.fillRect(sx + 1, 0, 1.5, H);
        // Fine saddle-stitch dashes running down seam
        ctx.strokeStyle = 'rgba(245,240,230,0.45)';
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(sx - 8, 22); ctx.lineTo(sx - 8, H - 22);
        ctx.moveTo(sx + 8, 22); ctx.lineTo(sx + 8, H - 22);
        ctx.stroke();
        ctx.setLineDash([]);

        // Authentic fine-press recessed pasted paper title plate straddling the cloth seam cleanly!
        const px = 62, py = 252, pw = 476, ph = 252;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.38)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 5;
        ctx.fillStyle = pal.plate;
        ctx.fillRect(px, py, pw, ph);
        ctx.restore();
        U.drawPaperGrain(ctx, 0.038, false);
        ctx.strokeStyle = 'rgba(35,53,45,0.38)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(px + 10, py + 10, pw - 20, ph - 20);
        U.drawSpineCrease(ctx, true, 20);
      },
    },

    // 23 · Minimalist Arch-and-Step Portal (Light Barragan blush-sandstone · top)
    {
      id: 'minimal_23',
      name: 'Arch & Step Portal',
      family: 'arch_step_portal',
      layout: 'top',
      pal: { bg: '#ECE0D5', wall: '#8F4D3B', recess: '#291713', step: '#C8A58D', ink: '#251713', muted: '#655049', acc: '#8F4D3B', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: false, seed: 23 });
        // Monumental Barragan terracotta monolith housing a deep shadowed arch portal & stepped approach
        const mx = 104, my = 294, mw = 392, mh = H - my;
        ctx.fillStyle = pal.wall;
        ctx.fillRect(mx, my, mw, mh);
        // Subtle sunlit left edge on monolith
        ctx.fillStyle = 'rgba(255,244,232,0.22)';
        ctx.fillRect(mx, my, 4, mh);
        ctx.fillStyle = 'rgba(40,18,12,0.28)';
        ctx.fillRect(mx + mw - 5, my, 5, mh);

        // Deep inner arch opening
        const ax = 300, ay = 474, ar = 112;
        ctx.beginPath();
        ctx.moveTo(ax - ar, H);
        ctx.lineTo(ax - ar, ay);
        ctx.arc(ax, ay, ar, Math.PI, 0, false);
        ctx.lineTo(ax + ar, H);
        ctx.closePath();
        const ig = ctx.createLinearGradient(ax, ay - ar, ax, H);
        ig.addColorStop(0, '#1C0F0C');
        ig.addColorStop(0.7, '#341D17');
        ig.addColorStop(1, '#4A2B22');
        ctx.fillStyle = ig;
        ctx.fill();

        // Inner arch sunlit right jamb reveal
        ctx.fillStyle = '#B8765E';
        ctx.beginPath();
        ctx.moveTo(ax + ar - 22, ay);
        ctx.lineTo(ax + ar, ay);
        ctx.lineTo(ax + ar, H);
        ctx.lineTo(ax + ar - 22, H);
        ctx.closePath();
        ctx.fill();

        // Three serene descending architectural stone threshold steps at base
        const steps = [
          { y: 662, h: 24, x: 162, w: 276, c: '#C6A38C' },
          { y: 690, h: 28, x: 126, w: 348, c: '#D8BFA9' },
          { y: 722, h: 34, x: 84,  w: 432, c: '#E6D4C4' },
        ];
        for (const st of steps) {
          ctx.fillStyle = st.c;
          ctx.fillRect(st.x, st.y, st.w, st.h);
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          ctx.fillRect(st.x, st.y, st.w, 2.5);
          ctx.fillStyle = 'rgba(40,20,14,0.32)';
          ctx.fillRect(st.x, st.y + st.h - 4, st.w, 4);
        }
        U.drawPaperGrain(ctx, 0.045, false);
      },
    },

    // 24 · Blind-Embossed Grid of 9 Recessed Squares (Dark midnight-slate · bottom)
    {
      id: 'minimal_24',
      name: 'Nine-Square Deboss',
      family: 'deboss_nine_grid',
      layout: 'bottom',
      pal: { bg: '#1F262E', cellDark: '#2B3440', cellLit: '#E5DFD2', cellMid: '#8C97A2', ink: '#F3F1EC', muted: '#A9B2BD', acc: '#DFC592', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Bold architectural 3x3 recessed letterpress square grid across upper field (y: 48..450)
        const size = 122, gap = 18;
        const total = size * 3 + gap * 2;
        const ox = (W - total) * 0.5;
        const oy = 48;
        // Bold staggered diagonal-asymmetric rhythm (5 luminous warm-stone & 2 pewter squares)
        const toneMap = [
          pal.cellLit, pal.cellDark, pal.cellLit,
          pal.cellMid, pal.cellDark, pal.cellLit,
          pal.cellLit, pal.cellLit,  pal.cellDark,
        ];
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const idx = r * 3 + c;
            const x = ox + c * (size + gap);
            const y = oy + r * (size + gap);
            const col = toneMap[idx];
            const isDarkCell = col === pal.cellDark;
            ctx.fillStyle = col;
            ctx.fillRect(x, y, size, size);
            drawRecessBevel(ctx, x, y, size, size, 2.5, isDarkCell);
            // Inner delicate letterpress hairline inset inside each square
            ctx.strokeStyle = isDarkCell ? 'rgba(243,241,236,0.14)' : 'rgba(31,38,46,0.22)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 12, y + 12, size - 24, size - 24);
          }
        }
        // Subtle Swiss baseline rule above bottom safe zone
        ctx.fillStyle = 'rgba(243,241,236,0.24)';
        ctx.fillRect(ox, oy + total + 18, total, 1.2);
        U.drawSpineCrease(ctx, true, 20);
      },
    },

    // 25 · Hanging Thread / Plumb-Line Weight (Dark olive-charcoal + lower-left stone measuring tablet · bottom_right)
    {
      id: 'minimal_25',
      name: 'Brass Plumb-Line',
      family: 'plumb_line',
      layout: 'bottom_right',
      pal: { bg: '#202723', tablet: '#E6DFD1', brass: '#DFBF7C', ink: '#F4F0E7', muted: '#AEB8B1', acc: '#E3C586', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: true, seed: 25 });
        // Architectural brushed-brass cantilevered mounting bar at upper-left (y: 44..62, x: 0..218)
        ctx.fillStyle = foilGrad(ctx, 0, 44, 218, 62, pal.brass, U);
        ctx.fillRect(0, 46, 214, 14);
        ctx.fillStyle = 'rgba(0,0,0,0.42)';
        ctx.fillRect(0, 60, 214, 4);

        // Luminous pale limestone vertical measuring plinth strictly in lower-left (x: 0..120, y: 414..756, cleanly left of bottom_right x=132!)
        const tx = 0, ty = 414, tw = 118, th = H - ty;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.46)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetX = 6;
        ctx.fillStyle = pal.tablet;
        ctx.fillRect(tx, ty, tw, th);
        ctx.restore();
        ctx.save();
        ctx.beginPath(); ctx.rect(tx, ty, tw, th); ctx.clip();
        U.drawPaperGrain(ctx, 0.045, false);
        ctx.restore();
        // Fine millimeter scale ticks incised along the stone measuring plinth
        ctx.fillStyle = 'rgba(32,39,35,0.42)';
        for (let gy = ty + 20; gy < H - 14; gy += 16) {
          const major = (gy - (ty + 20)) % 64 === 0;
          ctx.fillRect(0, gy, major ? 30 : 16, major ? 1.8 : 1.1);
          ctx.fillRect(tw - (major ? 22 : 10), gy, major ? 22 : 10, major ? 1.5 : 1);
        }

        // Subtle subtle upper architectural vertical guide rule on dark olive board
        ctx.fillStyle = 'rgba(230,223,209,0.14)';
        for (let gy = 96; gy < ty - 16; gy += 28) {
          ctx.fillRect(20, gy, 16, 1.2);
        }

        // Razor-sharp vertical brass plumb-line descending from cantilevered arm down x=76 straight onto stone tablet!
        const px = 76;
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fillRect(px + 3, 60, 2, 478);
        ctx.fillStyle = foilGrad(ctx, px, 60, px, 538, pal.brass, U);
        ctx.fillRect(px - 1.2, 60, 2.4, 478);

        // Sculpted dark-olive & brushed-brass faceted diamond-cone plumb weight resting dramatically against bright stone tablet!
        const wy = 532;
        ctx.save();
        ctx.shadowColor = 'rgba(18,22,20,0.42)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 5;
        ctx.shadowOffsetY = 7;
        // Left lit brass facet
        ctx.beginPath();
        ctx.moveTo(px, wy);
        ctx.lineTo(px - 24, wy + 44);
        ctx.lineTo(px, wy + 112);
        ctx.closePath();
        ctx.fillStyle = '#313B35';
        ctx.fill();
        // Right shaded facet with crisp gold edge
        ctx.beginPath();
        ctx.moveTo(px, wy);
        ctx.lineTo(px + 24, wy + 44);
        ctx.lineTo(px, wy + 112);
        ctx.closePath();
        ctx.fillStyle = '#181E1B';
        ctx.fill();
        ctx.strokeStyle = foilGrad(ctx, px - 24, wy, px + 24, wy + 112, pal.brass, U);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(px, wy); ctx.lineTo(px - 24, wy + 44); ctx.lineTo(px, wy + 112); ctx.lineTo(px + 24, wy + 44); ctx.closePath();
        ctx.stroke();
        ctx.restore();
      },
    },

    // 26 · Curved Paper Curl Shadow (Light cotton rag · top_right)
    {
      id: 'minimal_26',
      name: 'Curved Cotton Sheet',
      family: 'paper_curl_shadow',
      layout: 'top_right',
      pal: { bg: '#F4F0E8', under: '#37332F', ink: '#1E1B18', muted: '#5D5750', acc: '#8F563C', dark: false },
      render(ctx, rng, pal, U) {
        // Deep matte charcoal-taupe base revealed under the curling cotton page
        fillPaper(ctx, pal.under, U, { texture: 'linen', dark: true });

        // Sweeping sculptural S-curved cotton paper sheet keeping top_right (x:132..558, y:38..250) 100% bright & calm!
        // Curve runs from (78, 0) curving smoothly left-to-right below y=275 down to (448, 756)
        const traceCurl = (ox = 0) => {
          ctx.beginPath();
          ctx.moveTo(78 + ox, 0);
          ctx.bezierCurveTo(68 + ox, 235, 118 + ox, 352, 264 + ox, 476);
          ctx.bezierCurveTo(372 + ox, 568, 434 + ox, 650, 448 + ox, H);
          ctx.lineTo(W, H);
          ctx.lineTo(W, 0);
          ctx.closePath();
        };

        // Deep soft ambient shadow cast by lifted curled edge onto dark taupe backing
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.68)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetX = -16;
        ctx.shadowOffsetY = 10;
        traceCurl(0);
        ctx.fillStyle = pal.bg;
        ctx.fill();
        ctx.restore();

        // Sculptural cotton sheet shading (convex specular sheen near curl crest)
        ctx.save();
        traceCurl(0);
        ctx.clip();
        const cg = ctx.createLinearGradient(70, 320, 480, 180);
        cg.addColorStop(0.0, '#D4CBC0');
        cg.addColorStop(0.14, '#FAF7F1');
        cg.addColorStop(0.38, '#F4F0E8');
        cg.addColorStop(0.85, '#EEE8DD');
        cg.addColorStop(1.0, '#E3DBCE');
        ctx.fillStyle = cg;
        ctx.fillRect(0, 0, W, H);
        U.drawPaperGrain(ctx, 0.04, false);
        ctx.restore();

        // Crisp subtle bright paper thickness lip along the sweeping S-curve edge
        ctx.strokeStyle = 'rgba(255,255,255,0.72)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(78, 0);
        ctx.bezierCurveTo(68, 235, 118, 352, 264, 476);
        ctx.bezierCurveTo(372, 568, 434, 650, 448, H);
        ctx.stroke();
      },
    },

    // 27 · Editorial Index Margin Rule (Dark espresso charcoal + cream index column · bottom_right)
    {
      id: 'minimal_27',
      name: 'Index Margin Rule',
      family: 'index_margin_rule',
      layout: 'bottom_right',
      pal: { bg: '#221F1D', margin: '#EBE3D4', brass: '#C99F5F', ink: '#F5F0E7', muted: '#B8B0A6', acc: '#DFB676', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: true });
        // Crisp bright cream-linen full-height editorial index column on left (x: 0..102, safely left of bottom_right x=132)
        const mw = 102;
        ctx.fillStyle = pal.margin;
        ctx.fillRect(0, 0, mw, H);
        U.drawPaperGrain(ctx, 0.04, false);

        // Incised dark horizontal chapter index notches along the left column
        const count = 12;
        const step = (H - 80) / count;
        for (let i = 0; i < count; i++) {
          const y = 44 + i * step;
          const active = (i === 2 || i === 5 || i === 9);
          ctx.fillStyle = active ? '#221F1D' : 'rgba(34,31,29,0.28)';
          ctx.fillRect(active ? 0 : 48, y, active ? mw : 54, active ? 16 : 1.5);
          if (active) {
            ctx.fillStyle = pal.brass;
            ctx.fillRect(mw - 10, y, 10, 16);
          }
        }
        // Subtle brass vertical rule dividing index column from dark cover body
        ctx.fillStyle = foilGrad(ctx, mw, 0, mw + 4, H, pal.brass, U);
        ctx.fillRect(mw, 0, 3, H);

        // Understated editorial architectural horizontal bar schedule at upper-right (y: 78..212)
        ctx.fillStyle = 'rgba(235,227,212,0.16)';
        ctx.fillRect(156, 78, 396, 1.5);
        ctx.fillRect(156, 128, 396, 1.2);
        ctx.fillRect(156, 178, 396, 1.2);
        ctx.fillStyle = pal.margin;
        ctx.fillRect(156, 94, 184, 14);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(352, 94, 72, 14);
        ctx.fillStyle = 'rgba(235,227,212,0.48)';
        ctx.fillRect(156, 144, 286, 12);
        U.drawSpineCrease(ctx, false, 18);
      },
    },

    // 28 · Minimalist Mountain Ridge Silhouette Cutout (Dark twilight sky + bright chalk ridges · top · ZERO sun/moon!)
    {
      id: 'minimal_28',
      name: 'Ridge Cutout',
      family: 'mountain_ridge_cut',
      layout: 'top',
      pal: { bg: '#1B2834', far: '#738594', mid: '#B5C0C8', near: '#ECE7DC', ink: '#F3F1EC', muted: '#AAB8C4', acc: '#DFC48E', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: true });
        // Pure crisp layered luminous chalk-and-frost paper-cut mountain ridges across lower half — strictly ZERO celestial orbs!
        const drawRidge = (pts, col, highlight) => {
          ctx.save();
          ctx.shadowColor = 'rgba(8,14,20,0.42)';
          ctx.shadowBlur = 12;
          ctx.shadowOffsetY = -5;
          ctx.beginPath();
          ctx.moveTo(0, H);
          for (const [x, y] of pts) ctx.lineTo(x, y);
          ctx.lineTo(W, H);
          ctx.closePath();
          ctx.fillStyle = col;
          ctx.fill();
          ctx.restore();

          // Crisp sunlit paper-cut bevel catch-light along top ridge edge
          ctx.beginPath();
          pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
          ctx.strokeStyle = highlight;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        };

        drawRidge([[0, 428], [136, 344], [258, 398], [416, 322], [528, 384], [W, 356]], pal.far, 'rgba(243,241,236,0.45)');
        drawRidge([[0, 496], [104, 452], [234, 384], [368, 464], [492, 404], [W, 454]], pal.mid, 'rgba(255,255,255,0.62)');
        drawRidge([[0, 560], [156, 510], [318, 574], [464, 478], [W, 540]], pal.near, 'rgba(255,255,255,0.88)');
        U.drawPaperGrain(ctx, 0.042, false);
      },
    },

    // 29 · Corner-Triangled Half-Vellum Binding (Dark indigo-charcoal boards + pale vellum spine & corner tips · center)
    {
      id: 'minimal_29',
      name: 'Half-Cloth Corners',
      family: 'half_cloth_corners',
      layout: 'center',
      pal: { bg: '#222735', vellum: '#ECE4D5', foil: '#D7B570', ink: '#F4F1EA', muted: '#B1B7C5', acc: '#E2C384', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Left vellum-linen spine band (x: 0..76)
        const sw = 76;
        drawClothRegion(ctx, 0, 0, sw, H, pal.vellum, false, U, 6);
        // Gold foil spine fillet rule
        ctx.fillStyle = foilGrad(ctx, sw, 0, sw + 4, H, pal.foil, U);
        ctx.fillRect(sw, 0, 3.2, H);

        // Top-right & bottom-right classic triangular vellum corner tips
        const tri = 186;
        const drawCorner = (pts, foilLine) => {
          ctx.save();
          ctx.beginPath();
          pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
          ctx.closePath();
          ctx.clip();
          drawClothRegion(ctx, 0, 0, W, H, pal.vellum, false, U, 6);
          ctx.restore();
          // Gold foil diagonal corner fillet
          ctx.strokeStyle = foilGrad(ctx, foilLine[0], foilLine[1], foilLine[2], foilLine[3], pal.foil, U);
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          ctx.moveTo(foilLine[0], foilLine[1]);
          ctx.lineTo(foilLine[2], foilLine[3]);
          ctx.stroke();
        };

        drawCorner([[W - tri, 0], [W, 0], [W, tri]], [W - tri - 2, 0, W, tri + 2]);
        drawCorner([[W, H - tri], [W, H], [W - tri, H]], [W, H - tri - 2, W - tri - 2, H]);

        // Delicate centered gold-foil framing rules above & below center safe zone
        ctx.fillStyle = foilGrad(ctx, 176, 224, 424, 224, pal.foil, U);
        ctx.fillRect(176, 224, 248, 1.4);
        ctx.fillRect(176, 532, 248, 1.4);
        U.drawSpineCrease(ctx, false, 20);
      },
    },

    // 30 · Delicate Botanical Single Reed Shadow (Light gallery plaster · top_right)
    {
      id: 'minimal_30',
      name: 'Botanical Shadow',
      family: 'single_reed_shadow',
      layout: 'top_right',
      pal: { bg: '#EFE9DF', shadow: '#4A433C', ink: '#1F1C19', muted: '#605850', acc: '#7D4E38', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: false, seed: 30 });
        // Warm diagonal afternoon gallery sunlight wash from upper-right
        const sun = ctx.createLinearGradient(W, 0, 0, H);
        sun.addColorStop(0, 'rgba(255,250,240,0.42)');
        sun.addColorStop(0.55, 'rgba(240,232,218,0)');
        sun.addColorStop(1, 'rgba(90,78,66,0.16)');
        ctx.fillStyle = sun;
        ctx.fillRect(0, 0, W, H);

        // Poetic multi-layered feathered shadow of a slender arching botanical reed & leaves
        // Carefully curving up through left & lower center, leaving top_right (x:132..558, y:38..250) serene!
        const drawBotanical = (blur, alpha) => {
          ctx.save();
          ctx.filter = blur > 0 ? `blur(${blur}px)` : 'none';
          ctx.fillStyle = U.rgba(pal.shadow, alpha);
          ctx.strokeStyle = U.rgba(pal.shadow, alpha);
          ctx.lineCap = 'round';
          // Primary gracefully arching stem
          ctx.lineWidth = 9;
          ctx.beginPath();
          ctx.moveTo(26, H + 20);
          ctx.bezierCurveTo(64, 560, 92, 400, 122, 266);
          ctx.stroke();
          // Secondary diagonal reed stem sweeping toward lower right
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(78, H + 20);
          ctx.bezierCurveTo(170, 620, 276, 514, 422, 412);
          ctx.stroke();

          // Elongated pointed botanical blade leaves (pure organic leaf silhouettes)
          const leaf = (x0, y0, cx1, cy1, x1, y1, cx2, cy2) => {
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.quadraticCurveTo(cx1, cy1, x1, y1);
            ctx.quadraticCurveTo(cx2, cy2, x0, y0);
            ctx.closePath();
            ctx.fill();
          };
          leaf(74, 540, 18, 420, 24, 286, 86, 404);
          leaf(92, 464, 184, 378, 304, 332, 206, 434);
          leaf(178, 608, 288, 538, 474, 520, 326, 616);
          leaf(256, 536, 356, 444, 514, 416, 396, 504);
          leaf(124, 654, 242, 628, 392, 668, 252, 694);
          leaf(54, 636, -12, 520, 6, 398, 66, 518);
          ctx.restore();
        };

        drawBotanical(11, 0.34);
        drawBotanical(4, 0.42);
        U.drawPaperGrain(ctx, 0.04, false);
      },
    },

    // 31 · Precision Architectural Floorplan Minimal Lines (Dark Prussian base + sunlit museum plan plate · bottom)
    {
      id: 'minimal_31',
      name: 'Gallery Floorplan',
      family: 'gallery_floorplan',
      layout: 'bottom',
      pal: { bg: '#182738', room: '#E5DFD3', roomLit: '#F3EFE6', roomCool: '#C2CDD6', ink: '#F3EFE7', muted: '#A9BACB', acc: '#DFC28C', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: true });
        // Crisp sunlit architectural floorplan diagram plate across upper 58% (x: 48..552, y: 46..444)
        const gx = 48, gy = 48, gw = 504, gh = 394;

        // Luminous architectural plan room fields
        ctx.fillStyle = pal.room;
        ctx.fillRect(gx, gy, gw, gh);
        ctx.fillStyle = pal.roomLit;
        ctx.fillRect(gx + 168, gy + 10, 194, 232);
        ctx.fillStyle = pal.roomCool;
        ctx.fillRect(gx + 10, gy + 244, 246, 140);
        U.drawPaperGrain(ctx, 0.035, false);

        // Faint precision drafting structural grid inside plan
        ctx.strokeStyle = 'rgba(24,39,56,0.12)';
        ctx.lineWidth = 1;
        for (let x = gx + 48; x < gx + gw; x += 48) {
          ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, gy + gh); ctx.stroke();
        }
        for (let y = gy + 48; y < gy + gh; y += 48) {
          ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx + gw, y); ctx.stroke();
        }

        // Bold crisp Prussian-navy architectural poché structural walls
        ctx.fillStyle = pal.bg;
        // Outer perimeter walls with gallery doorway thresholds
        ctx.fillRect(gx, gy, 326, 12);
        ctx.fillRect(gx + 398, gy, 106, 12);
        ctx.fillRect(gx, gy, 12, gh);
        ctx.fillRect(gx + gw - 12, gy, 12, 260);
        ctx.fillRect(gx + gw - 12, gy + 328, 12, 66);
        ctx.fillRect(gx, gy + gh - 12, 206, 12);
        ctx.fillRect(gx + 282, gy + gh - 12, 222, 12);
        // Interior partition walls
        ctx.fillRect(gx + 164, gy, 10, 180);
        ctx.fillRect(gx + 164, gy + 238, 10, 152);
        ctx.fillRect(gx + 362, gy + 10, 10, 234);
        ctx.fillRect(gx + 10, gy + 236, 114, 10);
        ctx.fillRect(gx + 174, gy + 236, 254, 10);

        // Ultra-fine architectural quarter-arc door swings & scale markers
        ctx.strokeStyle = 'rgba(24,39,56,0.68)';
        ctx.lineWidth = 1.4;
        const doorSwing = (dx, dy, r, a0, a1, lx, ly) => {
          ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(lx, ly); ctx.stroke();
          ctx.beginPath(); ctx.arc(dx, dy, r, a0, a1, false); ctx.stroke();
        };
        doorSwing(gx + 326, gy + 12, 70, 0, Math.PI * 0.5, gx + 326, gy + 82);
        doorSwing(gx + 174, gy + 180, 56, 0, Math.PI * 0.5, gx + 230, gy + 180);
        doorSwing(gx + 206, gy + gh - 12, 74, -Math.PI * 0.5, 0, gx + 206, gy + gh - 86);

        // Exterior precision brass architectural dimension hairlines
        ctx.strokeStyle = U.rgba(pal.acc, 0.72);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(gx, gy - 16); ctx.lineTo(gx + gw, gy - 16);
        ctx.moveTo(gx, gy - 22); ctx.lineTo(gx, gy - 10);
        ctx.moveTo(gx + gw, gy - 22); ctx.lineTo(gx + gw, gy - 10);
        ctx.stroke();
      },
    },

    // 32 · Layered Deckle-Edge Torn Paper Strip (Light warm cotton + torn slate-washi upper ribbon · bottom)
    {
      id: 'minimal_32',
      name: 'Deckle Torn Paper',
      family: 'deckle_torn_strip',
      layout: 'bottom',
      pal: { bg: '#F3EDE1', strip: '#3A454F', strip2: '#6A757E', pulp: '#FAF7F0', ink: '#1C2228', muted: '#596066', acc: '#8B4D36', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'xuan', dark: false, seed: 32 });
        // Layered handmade charcoal-slate torn paper strip spanning gently diagonally across upper-middle chest!
        // Completely above `bottom` safe zone (y: 492..710), creating tactile Hanji/Tapies paper-strip craft!
        const topPts = [];
        const botPts = [];
        for (let x = 0; x <= W; x += 8) {
          const t = x / W;
          const yT = 132 - t * 38 + Math.sin(t * 6.4 + 0.5) * 18 + Math.cos(t * 16) * 6 + (rng() - 0.5) * 7;
          const yB = 386 - t * 52 + Math.sin(t * 5.8 + 1.9) * 22 + Math.cos(t * 14) * 7 + (rng() - 0.5) * 8;
          topPts.push([x, yT]);
          botPts.push([x, yB]);
        }

        // Secondary delicate pale-slate torn under-sheet peeking beneath bottom tear
        ctx.beginPath();
        topPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y + 36) : ctx.lineTo(x, y + 36)));
        for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i][0], botPts[i][1] + 34 + Math.sin(i * 0.6) * 5);
        ctx.closePath();
        ctx.fillStyle = pal.strip2;
        ctx.fill();

        // White fibrous hand-torn cotton pulp deckle rim + cast shadow
        ctx.save();
        ctx.shadowColor = 'rgba(20,26,32,0.34)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 7;
        ctx.beginPath();
        topPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y - 5) : ctx.lineTo(x, y - 5)));
        for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i][0], botPts[i][1] + 5);
        ctx.closePath();
        ctx.fillStyle = pal.pulp;
        ctx.fill();
        ctx.restore();

        // Primary rich weathered slate-charcoal handmade deckle strip inset cleanly inside white pulp lip
        ctx.save();
        ctx.beginPath();
        topPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y + 2) : ctx.lineTo(x, y + 2)));
        for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i][0], botPts[i][1] - 2);
        ctx.closePath();
        ctx.fillStyle = pal.strip;
        ctx.fill();
        ctx.clip();
        U.drawLinenWeave(ctx, 0.055, true);
        U.drawPaperGrain(ctx, 0.055, true);
        ctx.restore();
      },
    },

    // 33 · Minimalist Venetian Vertical Slats (Light warm sandstone + bold teal shadow slats · center)
    {
      id: 'minimal_33',
      name: 'Venetian Slats',
      family: 'venetian_slats',
      layout: 'center',
      pal: { bg: '#EFE9DD', slat: '#23363C', slatSoft: '#5A7076', ink: '#19262A', muted: '#546468', acc: '#8B5439', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: false });
        // Bold widely-spaced architectural Venetian shadow slats across top (y: 0..236) and bottom (y: 520..756)
        const drawSlats = (y0, y1, fadeDir) => {
          const count = 9;
          const pitch = W / count;
          for (let i = 0; i < count; i++) {
            const sx = i * pitch + 14;
            const sw = 30;
            const g = ctx.createLinearGradient(0, y0, 0, y1);
            if (fadeDir === 'down') {
              g.addColorStop(0.0, pal.slat);
              g.addColorStop(0.68, pal.slatSoft);
              g.addColorStop(1.0, 'rgba(239,233,221,0)');
            } else {
              g.addColorStop(0.0, 'rgba(239,233,221,0)');
              g.addColorStop(0.32, pal.slatSoft);
              g.addColorStop(1.0, pal.slat);
            }
            ctx.fillStyle = g;
            ctx.fillRect(sx, y0, sw, y1 - y0);
            // Delicate architectural penumbra edge on right of each vertical slat
            ctx.fillStyle = U.rgba(pal.slatSoft, 0.24);
            ctx.fillRect(sx + sw, y0, 7, y1 - y0);
          }
        };

        drawSlats(0, 236, 'down');
        drawSlats(520, H, 'up');

        // Crisp quiet horizontal architectural lintel hairlines bounding center safe zone
        ctx.fillStyle = 'rgba(35,54,60,0.42)';
        ctx.fillRect(42, 240, W - 84, 1.6);
        ctx.fillRect(42, 514, W - 84, 1.6);
        U.drawSpineCrease(ctx, false, 18);
      },
    },

    // 34 · Brass Foil Corner Brackets & Spine Bands (Dark espresso mahogany · top_right)
    {
      id: 'minimal_34',
      name: 'Brass Spine Bands',
      family: 'brass_spine_ribs',
      layout: 'top_right',
      pal: { bg: '#2C1E1A', panel: '#D8C9B4', foil: '#DFBF7A', ink: '#F5EFE6', muted: '#C0B1A8', acc: '#E5C686', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Left leather spine panel (x: 0..98) with 5 sculpted 3D raised horizontal binding ribs
        const sw = 96;
        ctx.fillStyle = '#221613';
        ctx.fillRect(0, 0, sw, H);
        ctx.fillStyle = 'rgba(0,0,0,0.48)';
        ctx.fillRect(sw, 0, 5, H);
        ctx.fillStyle = foilGrad(ctx, sw + 6, 0, sw + 8, H, pal.foil, U);
        ctx.fillRect(sw + 6, 0, 2, H);

        const ribs = [112, 236, 360, 484, 608];
        for (const ry of ribs) {
          const rg = ctx.createLinearGradient(0, ry - 12, 0, ry + 14);
          rg.addColorStop(0.0, '#160D0B');
          rg.addColorStop(0.28, '#5E4237');
          rg.addColorStop(0.48, '#7A594B');
          rg.addColorStop(0.76, '#2A1B17');
          rg.addColorStop(1.0, '#100908');
          ctx.fillStyle = rg;
          ctx.fillRect(0, ry - 12, sw, 26);
          // Crisp twin gold-foil fillets flanking each raised rib
          ctx.fillStyle = foilGrad(ctx, 4, ry, sw - 4, ry, pal.foil, U);
          ctx.fillRect(6, ry - 16, sw - 12, 2);
          ctx.fillRect(6, ry + 16, sw - 12, 2);
        }

        // Crisp brass foil corner L-brackets on right cover corners
        ctx.strokeStyle = foilGrad(ctx, 500, 30, 570, 720, pal.foil, U);
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(514, 34); ctx.lineTo(566, 34); ctx.lineTo(566, 86);
        ctx.moveTo(514, H - 34); ctx.lineTo(566, H - 34); ctx.lineTo(566, H - 86);
        ctx.stroke();

        // Warm archival sandstone recessed colophon panel in lower-right balancing the dark upper title zone
        const px = 148, py = 382, pw = 406, ph = 316;
        ctx.fillStyle = pal.panel;
        ctx.fillRect(px, py, pw, ph);
        drawRecessBevel(ctx, px, py, pw, ph, 2.5, false);
        ctx.strokeStyle = '#4B352D';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(px + 18, py + 18, pw - 36, ph - 36);
        // Subtle architectural blind geometric divider inside lower panel
        ctx.fillStyle = '#2C1E1A';
        ctx.fillRect(px + 42, py + 150, pw - 84, 2);
        ctx.fillRect(px + pw * 0.5 - 1, py + 44, 2, ph - 88);
      },
    },

    // 35 · Floating Matte Paper Card on Deeper Linen Field (Light card on deep moss · center)
    {
      id: 'minimal_35',
      name: 'Floating Card',
      family: 'floating_card',
      layout: 'center',
      pal: { bg: '#2B3A30', card: '#F5F1E8', ink: '#1A241D', muted: '#5A635B', acc: '#8A4F38', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Elevated museum archival cotton exhibition card centered with lush soft gallery drop shadow
        const cx = 62, cy = 166, cw = 476, ch = 424;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.48)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetX = 6;
        ctx.shadowOffsetY = 16;
        ctx.fillStyle = pal.card;
        ctx.fillRect(cx, cy, cw, ch);
        ctx.restore();

        // Subtle tactile card grain & crisp bevel edge
        ctx.save();
        ctx.beginPath(); ctx.rect(cx, cy, cw, ch); ctx.clip();
        U.drawPaperGrain(ctx, 0.04, false);
        ctx.restore();
        drawRaisedBevel(ctx, cx, cy, cw, ch, 1.5, false);

        // Minimalist exhibition catalog micro-details inside card header & footer (outside center safe zone y:270..486)
        ctx.fillStyle = pal.bg;
        ctx.fillRect(cx + 36, cy + 36, 44, 4);
        ctx.fillStyle = pal.acc;
        ctx.fillRect(cx + cw - 80, cy + 36, 44, 4);
        ctx.fillStyle = 'rgba(26,36,29,0.22)';
        ctx.fillRect(cx + 36, cy + 62, cw - 72, 1);
        ctx.fillRect(cx + 36, cy + ch - 62, cw - 72, 1);
        ctx.fillStyle = 'rgba(26,36,29,0.45)';
        ctx.fillRect(cx + cw * 0.5 - 24, cy + ch - 38, 48, 2);
        U.drawSpineCrease(ctx, true, 20);
      },
    },

    // 36 · Subtle Checker-Woven Jacquard Micro-Band (Dark obsidian cloth + bright woven band · bottom)
    {
      id: 'minimal_36',
      name: 'Jacquard Band',
      family: 'jacquard_band',
      layout: 'bottom',
      pal: { bg: '#221E1D', cream: '#EFE7D8', ochre: '#C79B58', clay: '#9E543E', ink: '#F5EFE6', muted: '#B8AEA4', acc: '#DFB674', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Rich tactile Anni Albers / Kasuri woven Jacquard band across upper chest (y: 112..344)
        const by = 112, bh = 232;
        ctx.fillStyle = pal.cream;
        ctx.fillRect(0, by, W, bh);

        // Woven geometric twill & stepped micro-checker grid inside the band
        const cell = 20;
        const rows = Math.floor((bh - 36) / cell);
        const cols = Math.ceil(W / cell);
        const oy = by + 18;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c * cell;
            const y = oy + r * cell;
            const diag = (r + c) % 4;
            const alt = (r % 2 === 0 && c % 2 === 1);
            if (r === 0 || r === rows - 1) {
              ctx.fillStyle = (c % 2 === 0) ? pal.bg : pal.ochre;
              ctx.fillRect(x, y, cell, cell * 0.5);
            } else if (diag === 0) {
              ctx.fillStyle = pal.bg;
              ctx.fillRect(x + 2, y + 2, cell - 4, cell - 4);
            } else if (diag === 2 && alt) {
              ctx.fillStyle = pal.clay;
              ctx.fillRect(x + 2, y + 2, cell - 4, cell - 4);
            } else if (diag === 1) {
              ctx.fillStyle = pal.ochre;
              ctx.fillRect(x + 4, y + 4, cell - 8, cell - 8);
            }
          }
        }
        // Subtle horizontal loom thread texture across the woven band
        ctx.fillStyle = 'rgba(239,231,216,0.22)';
        for (let y = by; y < by + bh; y += 4) {
          ctx.fillRect(0, y, W, 1);
        }
        // Crisp selvedge stitched borders top & bottom of Jacquard ribbon
        ctx.fillStyle = pal.ochre;
        ctx.fillRect(0, by, W, 4);
        ctx.fillRect(0, by + bh - 4, W, 4);
        // Drop shadow cast below woven band onto dark cloth
        const sh = ctx.createLinearGradient(0, by + bh, 0, by + bh + 18);
        sh.addColorStop(0, 'rgba(0,0,0,0.48)');
        sh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sh;
        ctx.fillRect(0, by + bh, W, 18);
        U.drawSpineCrease(ctx, true, 20);
      },
    },

    // 37 · Minimalist Bridge Span Line (Light pale mist · top)
    {
      id: 'minimal_37',
      name: 'Parabolic Bridge',
      family: 'bridge_span_line',
      layout: 'top',
      pal: { bg: '#EAECEE', pylon: '#1E2A34', water: '#BAC5CE', ink: '#172129', muted: '#515E68', acc: '#335269', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: false });
        // Serene water plane across bottom third (y: 572..756)
        const deckY = 548, waterY = 574;
        const wg = ctx.createLinearGradient(0, waterY, 0, H);
        wg.addColorStop(0, '#BFCAD2');
        wg.addColorStop(1, '#8C9BA6');
        ctx.fillStyle = wg;
        ctx.fillRect(0, waterY, W, H - waterY);

        // Two slender minimalist structural pylons (x=118 and x=482)
        const p1 = 118, p2 = 482, topY = 308;
        ctx.fillStyle = pal.pylon;
        ctx.fillRect(p1 - 7, topY, 14, H - topY);
        ctx.fillRect(p2 - 7, topY, 14, H - topY);
        // Subtle tower shadow reflections in water
        ctx.fillStyle = 'rgba(30,42,52,0.22)';
        ctx.fillRect(p1 - 11, waterY, 22, H - waterY);
        ctx.fillRect(p2 - 11, waterY, 22, H - waterY);

        // Crisp parabolic main suspension cables (quadratic catenary curves)
        ctx.strokeStyle = pal.pylon;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        // Left backstay
        ctx.moveTo(0, deckY);
        ctx.quadraticCurveTo(64, 464, p1, topY + 6);
        // Main parabolic central span
        ctx.quadraticCurveTo(300, 688, p2, topY + 6);
        // Right backstay
        ctx.quadraticCurveTo(536, 464, W, deckY);
        ctx.stroke();

        // Fine rhythmic vertical suspender hairlines hanging from cable to deck
        ctx.strokeStyle = 'rgba(30,42,52,0.52)';
        ctx.lineWidth = 1;
        for (let i = 1; i < 18; i++) {
          const t = i / 18;
          const x = p1 + (p2 - p1) * t;
          const cy = (1 - t) * (1 - t) * (topY + 6) + 2 * (1 - t) * t * 688 + t * t * (topY + 6);
          if (cy < deckY) {
            ctx.beginPath(); ctx.moveTo(x, cy); ctx.lineTo(x, deckY); ctx.stroke();
          }
        }
        // Clean horizontal bridge deck girder
        ctx.fillStyle = pal.pylon;
        ctx.fillRect(0, deckY, W, 10);
        // Subtle pale deck reflection line in water
        ctx.fillStyle = 'rgba(255,255,255,0.42)';
        ctx.fillRect(0, waterY + 2, W, 2);
      },
    },

    // 38 · Monochrome Architectural Corridor Perspective (Light alabaster gallery receding into dark sanctuary · bottom)
    {
      id: 'minimal_38',
      name: 'Corridor Perspective',
      family: 'corridor_perspective',
      layout: 'bottom',
      pal: { bg: '#EFECE6', ink: '#1B1E23', muted: '#595F66', acc: '#384A5E', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: false, seed: 38 });
        // 5 nested architectural rectangular doorways receding from bright sunlit plaster into deep dark sanctuary!
        const portals = [
          { x: 42,  y: 40,  w: 516, h: 410, c: '#DAD7D0' },
          { x: 108, y: 80,  w: 396, h: 332, c: '#B3B8BE' },
          { x: 170, y: 118, w: 286, h: 258, c: '#7D858E' },
          { x: 226, y: 154, w: 186, h: 190, c: '#48505A' },
          { x: 274, y: 188, w: 102, h: 124, c: '#191E24' },
        ];
        for (let i = 0; i < portals.length; i++) {
          const p = portals[i];
          ctx.fillStyle = p.c;
          ctx.fillRect(p.x, p.y, p.w, p.h);
          if (i < portals.length - 1) {
            ctx.strokeStyle = 'rgba(255,255,255,0.55)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(p.x, p.y, p.w, p.h);
          }
        }
        // Crisp diagonal perspective corridor sightlines
        const o = portals[0], inn = portals[portals.length - 1];
        ctx.strokeStyle = 'rgba(27,30,35,0.34)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(o.x, o.y); ctx.lineTo(inn.x, inn.y);
        ctx.moveTo(o.x + o.w, o.y); ctx.lineTo(inn.x + inn.w, inn.y);
        ctx.moveTo(o.x, o.y + o.h); ctx.lineTo(inn.x, inn.y + inn.h);
        ctx.moveTo(o.x + o.w, o.y + o.h); ctx.lineTo(inn.x + inn.w, inn.y + inn.h);
        ctx.stroke();

        // Subtle shadow spill from deep inner sanctuary onto bright gallery corridor floor
        ctx.fillStyle = 'rgba(25,30,36,0.12)';
        ctx.beginPath();
        ctx.moveTo(inn.x, inn.y + inn.h);
        ctx.lineTo(inn.x + inn.w, inn.y + inn.h);
        ctx.lineTo(o.x + o.w - 40, o.y + o.h);
        ctx.lineTo(o.x + 60, o.y + o.h);
        ctx.closePath();
        ctx.fill();
        U.drawPaperGrain(ctx, 0.038, false);
      },
    },

    // 39 · Soft Diagonal Fog-Paper Gradient Seam (Light sunlit alabaster lower-right · bottom_right)
    {
      id: 'minimal_39',
      name: 'Diagonal Linen Seam',
      family: 'diagonal_sheen_seam',
      layout: 'bottom_right',
      pal: { darkSide: '#1F2C39', lightSide: '#F2ECE2', foil: '#C9A45A', ink: '#19222B', muted: '#576069', acc: '#8B6532', dark: false },
      render(ctx, rng, pal, U) {
        // Light satin alabaster base across entire cover (100% clean behind bottom_right x:132..558, y:492..710!)
        fillPaper(ctx, pal.lightSide, U, { texture: 'paper', dark: false });
        // Diagonal cut from (0, 616) to (488, 0): at x=132, y=449 (< 492!), zero encroachment on bottom_right!
        const xTop = 488, yLeft = 616;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(xTop, 0);
        ctx.lineTo(0, yLeft);
        ctx.closePath();
        ctx.clip();
        drawClothRegion(ctx, 0, 0, W, H, pal.darkSide, true, U, 5);
        // Subtle diagonal satin sheen along the cloth surface
        const sheen = ctx.createLinearGradient(0, 0, xTop, yLeft);
        sheen.addColorStop(0, 'rgba(255,255,255,0.08)');
        sheen.addColorStop(0.55, 'rgba(255,255,255,0)');
        sheen.addColorStop(1, 'rgba(0,0,0,0.28)');
        ctx.fillStyle = sheen;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();

        // Crisp subtle paper cast shadow parallel to diagonal seam
        ctx.save();
        ctx.strokeStyle = 'rgba(20,30,42,0.16)';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(xTop + 5, 0); ctx.lineTo(0, yLeft + 5); ctx.stroke();
        ctx.restore();

        // Razor-crisp brushed gold foil inlay seam
        ctx.strokeStyle = foilGrad(ctx, 0, yLeft, xTop, 0, pal.foil, U);
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(xTop, 0); ctx.lineTo(0, yLeft);
        ctx.stroke();

        // Delicate parallel hairline offset into dark linen
        ctx.strokeStyle = 'rgba(242,236,226,0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(xTop - 18, 0); ctx.lineTo(0, yLeft - 22);
        ctx.stroke();
      },
    },

    // 40 · Minimalist Envelope Flap V-Crease (Dark charcoal folio + luminous ivory V-flap · center)
    {
      id: 'minimal_40',
      name: 'Envelope V-Flap',
      family: 'envelope_v_crease',
      layout: 'center',
      pal: { bg: '#232120', flap: '#EFE8DA', brass: '#D6B16A', ink: '#F4F0E8', muted: '#B5AEA6', acc: '#E0C082', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Crisp luminous parchment-ivory architectural V-flap descending cleanly to y=244 (safely above center y:270..486)
        const apexY = 244;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.58)';
        ctx.shadowBlur = 22;
        ctx.shadowOffsetY = 10;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(W, 0);
        ctx.lineTo(W, 24);
        ctx.lineTo(300, apexY);
        ctx.lineTo(0, 24);
        ctx.closePath();
        const fg = ctx.createLinearGradient(0, 0, 0, apexY);
        fg.addColorStop(0, '#F6F1E7');
        fg.addColorStop(0.7, '#EBE3D3');
        fg.addColorStop(1, '#DBD2C0');
        ctx.fillStyle = fg;
        ctx.fill();
        ctx.restore();

        // Subtle cotton grain & fine blind-stitch line inside ivory flap
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 24); ctx.lineTo(300, apexY); ctx.lineTo(0, 24); ctx.closePath();
        ctx.clip();
        U.drawPaperGrain(ctx, 0.04, false);
        ctx.strokeStyle = 'rgba(35,33,32,0.22)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(14, 18); ctx.lineTo(300, apexY - 14); ctx.lineTo(W - 14, 18);
        ctx.stroke();
        ctx.restore();

        // Crisp square matte-brass envelope clasp at V-apex (zero orbs!)
        ctx.save();
        ctx.translate(300, apexY);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = foilGrad(ctx, -10, -10, 10, 10, pal.brass, U);
        ctx.fillRect(-10, -10, 20, 20);
        ctx.strokeStyle = '#232120';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(-5, -5, 10, 10);
        ctx.restore();

        // Mirror subtle blind lower envelope fold crease at bottom (y: 580..756)
        ctx.strokeStyle = 'rgba(239,232,218,0.18)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, H - 24); ctx.lineTo(252, 578); ctx.lineTo(348, 578); ctx.lineTo(W, H - 24);
        ctx.stroke();
      },
    },

    // 41 · Recessed Horizontal Slot / Bookmark Slit (Light sage cardstock + deep Prussian tab · top)
    {
      id: 'minimal_41',
      name: 'Bookmark Slit Tab',
      family: 'bookmark_slit',
      layout: 'top',
      pal: { bg: '#E6E7DD', tab: '#1E3548', brass: '#C8A563', ink: '#19211B', muted: '#535D55', acc: '#284C69', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: false });
        // Crisp horizontal die-cut paper slit across middle (x: 84..516, y: 374)
        const sx = 84, sy = 374, sw = 432;
        ctx.fillStyle = 'rgba(255,255,255,0.68)';
        ctx.fillRect(sx, sy - 4, sw, 2.5);
        ctx.fillStyle = '#181C19';
        ctx.fillRect(sx, sy, sw, 7);

        // Peeking Prussian-blue architectural bookmark tab slipping out below the slit
        const tx = 166, tw = 268, th = 292;
        ctx.save();
        ctx.shadowColor = 'rgba(18,26,34,0.34)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 12;
        ctx.beginPath();
        ctx.moveTo(tx, sy + 5);
        ctx.lineTo(tx + tw, sy + 5);
        ctx.lineTo(tx + tw, sy + th - 26);
        ctx.lineTo(tx + tw - 26, sy + th);
        ctx.lineTo(tx + 26, sy + th);
        ctx.lineTo(tx, sy + th - 26);
        ctx.closePath();
        ctx.fillStyle = pal.tab;
        ctx.fill();
        ctx.restore();

        // Subtle top crease shadow where tab emerges from slot + cloth weave
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(tx, sy + 5); ctx.lineTo(tx + tw, sy + 5);
        ctx.lineTo(tx + tw, sy + th - 26); ctx.lineTo(tx + tw - 26, sy + th);
        ctx.lineTo(tx + 26, sy + th); ctx.lineTo(tx, sy + th - 26);
        ctx.closePath();
        ctx.clip();
        drawClothRegion(ctx, tx, sy, tw, th, pal.tab, true, U, 5);
        const topSh = ctx.createLinearGradient(0, sy + 5, 0, sy + 36);
        topSh.addColorStop(0, 'rgba(0,0,0,0.55)');
        topSh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = topSh;
        ctx.fillRect(tx, sy + 5, tw, 32);
        // Fine gold-foil twin vertical ornament down tab center
        ctx.fillStyle = foilGrad(ctx, tx + tw * 0.5, sy, tx + tw * 0.5, sy + th, pal.brass, U);
        ctx.fillRect(tx + tw * 0.5 - 4, sy + 32, 1.5, th - 68);
        ctx.fillRect(tx + tw * 0.5 + 3, sy + 32, 1.5, th - 68);
        ctx.restore();
      },
    },

    // 42 · Gallery Wall Dual-Frame Diptych (Light gallery chalk wall + twin deep color-field panels · bottom)
    {
      id: 'minimal_42',
      name: 'Gallery Diptych',
      family: 'gallery_diptych',
      layout: 'bottom',
      pal: { bg: '#F2EFE9', leftP: '#283C46', rightP: '#7F4435', ink: '#1B1F22', muted: '#595E63', acc: '#7F4435', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: false, seed: 42 });
        // Two serene tall minimalist framed museum color-field diptych panels side by side (y: 58..438)
        const pw = 232, ph = 376, y0 = 60;
        const drawPanel = (x, baseCol, tone2) => {
          ctx.save();
          ctx.shadowColor = 'rgba(26,28,32,0.24)';
          ctx.shadowBlur = 16;
          ctx.shadowOffsetY = 8;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(x, y0, pw, ph);
          ctx.restore();
          // Crisp gallery frame mat border framing deep serene color-field canvas
          ctx.fillStyle = baseCol;
          ctx.fillRect(x + 14, y0 + 14, pw - 28, ph - 28);
          drawRecessBevel(ctx, x + 14, y0 + 14, pw - 28, ph - 28, 2, true);
          // Calm architectural horizontal field shift inside diptych panel
          ctx.fillStyle = tone2;
          ctx.fillRect(x + 14, y0 + ph * 0.62, pw - 28, ph - ph * 0.62 - 14);
          U.drawPaperGrain(ctx, 0.04, true);
        };

        drawPanel(54, pal.leftP, '#1E2E36');
        drawPanel(314, pal.rightP, '#613125');

        // Crisp subtle gallery shelf hairline beneath diptych
        ctx.fillStyle = 'rgba(27,31,34,0.22)';
        ctx.fillRect(54, y0 + ph + 24, 492, 1.4);
      },
    },

    // 43 · Fine Cross-Axis Swiss Hairline + Foil Stud Accent (Dark smoked plum · bottom_right)
    {
      id: 'minimal_43',
      name: 'Cross-Axis Grid',
      family: 'swiss_cross_axis',
      layout: 'bottom_right',
      pal: { bg: '#25212E', leftCol: '#423952', study: '#DFD8CE', foil: '#DFBF7E', ink: '#F4F0F6', muted: '#B6AEBF', acc: '#E5C689', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Asymmetric Swiss quadrant cross-axes (vx=114 left of bottom_right x=132, hy=462 above y=492!)
        const vx = 114, hy = 462;
        // Subtle dusty-plum shaded upper-left quadrant
        ctx.fillStyle = pal.leftCol;
        ctx.fillRect(0, 0, vx, hy);
        U.drawLinenWeave(ctx, 0.04, true);

        // Luminous warm alabaster gallery study rectangle in grand upper-right quadrant
        const rx = 178, ry = 66, rw = 368, rh = 342;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.40)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 6;
        ctx.fillStyle = pal.study;
        ctx.fillRect(rx, ry, rw, rh);
        ctx.restore();
        U.drawPaperGrain(ctx, 0.038, false);
        // Subtle architectural nested corner crop inside the alabaster study
        ctx.fillStyle = '#332C40';
        ctx.fillRect(rx + 28, ry + 28, 128, 286);
        ctx.strokeStyle = 'rgba(37,33,46,0.34)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(rx + 18, ry + 18, rw - 36, rh - 36);

        // Razor-crisp champagne-silver cross-axis Swiss hairlines
        ctx.fillStyle = 'rgba(244,240,246,0.45)';
        ctx.fillRect(vx, 0, 1.4, H);
        ctx.fillRect(0, hy, W, 1.4);

        // Crisp brushed-brass diamond stud at cross-axis intersection (strictly angular, zero orbs!)
        ctx.save();
        ctx.translate(vx + 0.7, hy + 0.7);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = foilGrad(ctx, -9, -9, 9, 9, pal.foil, U);
        ctx.fillRect(-8, -8, 16, 16);
        ctx.restore();
      },
    },

    // 44 · Minimalist Wavy Silk Curtain Folds (Dark fjord petrol velvet · top)
    {
      id: 'minimal_44',
      name: 'Silk Curtain Folds',
      family: 'silk_curtain_folds',
      layout: 'top',
      pal: { bg: '#162A32', crest: '#DCE4E3', trough: '#0A161B', brass: '#D8BA7C', ink: '#F2F4F3', muted: '#A9BEC2', acc: '#E0C388', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'linen', dark: true });
        // Calm deep petrol architectural canopy across y: 0..274 (completely serene `top` safe zone)
        const rodY = 276;
        // 5 broad, sculptural luminous velvet-silk drapery waves across lower 63% (high tonal amplitude!)
        for (let x = 0; x < W; x += 2) {
          const wave = 0.5
            + 0.40 * Math.sin(x * 0.044 + 0.5)
            + 0.14 * Math.sin(x * 0.088 - 0.6)
            + 0.05 * Math.cos(x * 0.022);
          const k = Math.max(0, Math.min(1, wave));
          const col = U.mixHex(pal.trough, pal.crest, Math.pow(k, 1.15));
          ctx.fillStyle = col;
          ctx.fillRect(x, rodY + 4, 2.5, H - rodY);
        }
        // Soft vertical depth gradient along drapery folds (shadow tucked under top rod)
        const dg = ctx.createLinearGradient(0, rodY + 4, 0, H);
        dg.addColorStop(0.0, 'rgba(6,14,18,0.62)');
        dg.addColorStop(0.16, 'rgba(6,14,18,0.04)');
        dg.addColorStop(0.82, 'rgba(6,14,18,0.08)');
        dg.addColorStop(1.0, 'rgba(6,14,18,0.42)');
        ctx.fillStyle = dg;
        ctx.fillRect(0, rodY + 4, W, H - rodY);

        // Razor-crisp brushed brass architectural curtain rod rail
        ctx.fillStyle = foilGrad(ctx, 0, rodY, W, rodY, pal.brass, U);
        ctx.fillRect(0, rodY, W, 4.5);
        U.drawPaperGrain(ctx, 0.04, true);
      },
    },

    // 45 · Architectural Corner Lintel & Pillar (Dark basalt negative space + sunlit travertine L-monolith · bottom_right)
    {
      id: 'minimal_45',
      name: 'Lintel & Pillar',
      family: 'lintel_and_pillar',
      layout: 'bottom_right',
      pal: { bg: '#1F2328', lintel: '#ECE5D8', pillar: '#D7CFC0', ink: '#F4F1EA', muted: '#B0B6BE', acc: '#DFC186', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: true, seed: 45 });
        // Monumental sunlit travertine stone post-and-lintel framing top & left (pillar x:0..112 left of bottom_right x=132!)
        const lh = 192, pw = 112;

        // Soft directional shadow cast beneath the monumental stone lintel & right of pillar
        const shT = ctx.createLinearGradient(0, lh, 0, lh + 48);
        shT.addColorStop(0, 'rgba(0,0,0,0.52)');
        shT.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = shT;
        ctx.fillRect(pw, lh, W - pw, 48);

        const shL = ctx.createLinearGradient(pw, 0, pw + 24, 0);
        shL.addColorStop(0, 'rgba(0,0,0,0.42)');
        shL.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = shL;
        ctx.fillRect(pw, lh, 24, H - lh);

        // Vertical sunlit travertine stone pillar
        ctx.fillStyle = pal.pillar;
        ctx.fillRect(0, lh, pw, H - lh);
        // Heavy horizontal travertine stone lintel beam across full width
        ctx.fillStyle = pal.lintel;
        ctx.fillRect(0, 0, W, lh);
        // Crisp recessed shadow joint separating lintel from pillar
        ctx.fillStyle = 'rgba(31,35,40,0.34)';
        ctx.fillRect(0, lh - 3, W, 3);
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fillRect(0, lh - 5, W, 1.5);
        // Subtle architectural stone block vertical joints on lintel
        ctx.fillStyle = 'rgba(31,35,40,0.16)';
        ctx.fillRect(204, 0, 1.5, lh);
        ctx.fillRect(408, 0, 1.5, lh);
        U.drawPaperGrain(ctx, 0.045, false);
      },
    },

    // 46 · Editorial Monograph Numbered Spine Stripe (Light parchment + forest-emerald right ribbon · top)
    {
      id: 'minimal_46',
      name: 'Catalog Margin Strip',
      family: 'monograph_spine_stripe',
      layout: 'top',
      pal: { bg: '#F3EFE6', stripe: '#1D3B31', plate: '#DDD5C7', foil: '#D5B572', ink: '#182822', muted: '#53625C', acc: '#1D3B31', dark: false },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: false });
        // Bold full-height deep forest-emerald catalog ribbon along right edge (x: 544..600, right of top safe zone x:42..534!)
        const rx = 544, rw = W - rx;
        drawClothRegion(ctx, rx, 0, rw, H, pal.stripe, true, U, 5);
        ctx.fillStyle = foilGrad(ctx, rx - 3, 0, rx, H, pal.foil, U);
        ctx.fillRect(rx - 3, 0, 3, H);

        // Rhythmic catalog index rungs & geometric folio bars inside right ribbon
        ctx.fillStyle = foilGrad(ctx, rx + 10, 0, W - 10, 0, pal.foil, U);
        for (const ry of [52, 62, 260, 270, 504, 514, 700, 710]) {
          ctx.fillRect(rx + 12, ry, rw - 24, 2);
        }
        ctx.fillStyle = 'rgba(243,239,230,0.78)';
        ctx.fillRect(rx + 18, 92, rw - 36, 128);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(rx + 25, 108, rw - 50, 96);

        // Quiet recessed sandstone monograph study block across lower field (y: 296..704)
        const bx = 42, by = 298, bw = 472, bh = 408;
        ctx.fillStyle = pal.plate;
        ctx.fillRect(bx, by, bw, bh);
        drawRecessBevel(ctx, bx, by, bw, bh, 2, false);
        // Crisp dark emerald vertical book-margin spine bar inside lower study
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(bx + 24, by + 26, 20, bh - 52);
        ctx.fillStyle = foilGrad(ctx, bx + 56, by + 26, bx + 56, by + bh - 26, pal.foil, U);
        ctx.fillRect(bx + 54, by + 26, 2, bh - 52);
        // Subtle architectural horizontal grid lines inside study
        ctx.strokeStyle = 'rgba(29,59,49,0.22)';
        ctx.lineWidth = 1;
        for (const gy of [by + 136, by + 272]) {
          ctx.beginPath(); ctx.moveTo(bx + 76, gy); ctx.lineTo(bx + bw - 26, gy); ctx.stroke();
        }
      },
    },

    // 47 · Subtle Concentric Rectangular Frames (Light gallery well inside stepped optical rings · center · ZERO circles!)
    {
      id: 'minimal_47',
      name: 'Nested Rect Frames',
      family: 'concentric_rect_frames',
      layout: 'center',
      pal: { r0: '#EAE6DD', r1: '#9BA4AD', r2: '#434C57', r3: '#21272E', well: '#F5F2EB', ink: '#1B2026', muted: '#596068', acc: '#8B5038', dark: false },
      render(ctx, rng, pal, U) {
        // Josef Albers telescopic concentric rectangular frames stepping through alternating tones into a bright center well (ZERO circles!)
        const steps = [
          { mX: 0,  mY: 0,   c: pal.r0 },
          { mX: 16, mY: 56,  c: pal.r1 },
          { mX: 32, mY: 114, c: pal.r2 },
          { mX: 48, mY: 176, c: pal.r3 },
          { mX: 66, mY: 244, c: pal.well },
        ];
        for (let i = 0; i < steps.length; i++) {
          const s = steps[i];
          const w = W - s.mX * 2;
          const h = H - s.mY * 2;
          ctx.fillStyle = s.c;
          ctx.fillRect(s.mX, s.mY, w, h);
          if (i > 0) {
            drawRecessBevel(ctx, s.mX, s.mY, w, h, 2, i === 2 || i === 3);
          }
        }
        // Ultra-fine inner archival hairline inside bright center well
        ctx.strokeStyle = 'rgba(33,39,46,0.22)';
        ctx.lineWidth = 1;
        ctx.strokeRect(76, 254, W - 152, H - 508);
        U.drawPaperGrain(ctx, 0.038, false);
      },
    },

    // 48 · Minimalist Stacked Stone Slabs (Dark basalt gallery backdrop + 3 sunlit floating stone slabs · top_right)
    {
      id: 'minimal_48',
      name: 'Stacked Stone Slabs',
      family: 'stacked_stone_slabs',
      layout: 'top_right',
      pal: { bg: '#1E2227', s1: '#EAE2D4', s2: '#B7BFC4', s3: '#D5BFA2', ink: '#F4F1EA', muted: '#AEB4BC', acc: '#E2C48C', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'stone', dark: true, seed: 48 });
        // Three serene sunlit horizontal architectural stone monoliths resting in equilibrium across lower field (y: 320..696)
        const slabs = [
          { x: 56,  y: 324, w: 344, h: 92,  c: pal.s1 },
          { x: 186, y: 438, w: 368, h: 112, c: pal.s2 },
          { x: 74,  y: 572, w: 414, h: 120, c: pal.s3 },
        ];
        for (const s of slabs) {
          ctx.save();
          ctx.shadowColor = 'rgba(0,0,0,0.52)';
          ctx.shadowBlur = 18;
          ctx.shadowOffsetY = 10;
          ctx.fillStyle = s.c;
          ctx.fillRect(s.x, s.y, s.w, s.h);
          ctx.restore();
          ctx.save();
          ctx.beginPath(); ctx.rect(s.x, s.y, s.w, s.h); ctx.clip();
          U.drawPaperGrain(ctx, 0.052, false);
          ctx.fillStyle = 'rgba(255,255,255,0.62)';
          ctx.fillRect(s.x, s.y, s.w, 3);
          ctx.fillStyle = 'rgba(25,28,32,0.22)';
          ctx.fillRect(s.x, s.y + s.h - 4, s.w, 4);
          ctx.restore();
        }
        // Subtle architectural hairline ground datum beneath bottom slab
        ctx.fillStyle = 'rgba(244,241,234,0.28)';
        ctx.fillRect(42, 706, 516, 1.4);
      },
    },

    // 49 · Paper-Cut Chevron Valley Shadow (Dark ink-navy + right-lit asymmetric V-folds · bottom)
    {
      id: 'minimal_49',
      name: 'Chevron Valley',
      family: 'chevron_valley',
      layout: 'bottom',
      pal: { bg: '#182230', lit1: '#E5E9EE', lit2: '#BFCAD5', lit3: '#8EA2B4', ink: '#F3F1EC', muted: '#AAB6C4', acc: '#DFC18A', dark: true },
      render(ctx, rng, pal, U) {
        fillPaper(ctx, pal.bg, U, { texture: 'paper', dark: true });
        // Three sculpted asymmetric paper-cut chevron V-ridges across upper field (apex off-center left at x=236!)
        // Right slopes catch bright crisp gallery light; left slopes drop into velvety deep midnight-indigo!
        const apexX = 236;
        const chevrons = [
          { topY: 0,   tipY: 162, lit: pal.lit1, dark: '#233246' },
          { topY: 124, tipY: 294, lit: pal.lit2, dark: '#1C283A' },
          { topY: 252, tipY: 432, lit: pal.lit3, dark: '#131D2B' },
        ];
        for (const ch of chevrons) {
          ctx.save();
          ctx.shadowColor = 'rgba(0,0,0,0.52)';
          ctx.shadowBlur = 16;
          ctx.shadowOffsetY = 10;
          // Left shadowed wing
          ctx.beginPath();
          ctx.moveTo(0, ch.topY);
          ctx.lineTo(apexX, ch.tipY);
          ctx.lineTo(apexX, ch.tipY - 128);
          ctx.lineTo(0, Math.max(0, ch.topY - 128));
          ctx.closePath();
          ctx.fillStyle = ch.dark;
          ctx.fill();

          // Right illuminated wing
          ctx.beginPath();
          ctx.moveTo(W, ch.topY);
          ctx.lineTo(apexX, ch.tipY);
          ctx.lineTo(apexX, ch.tipY - 128);
          ctx.lineTo(W, Math.max(0, ch.topY - 128));
          ctx.closePath();
          const rg = ctx.createLinearGradient(W, ch.topY, apexX, ch.tipY);
          rg.addColorStop(0, U.adjustHex(ch.lit, 14));
          rg.addColorStop(1, U.adjustHex(ch.lit, -14));
          ctx.fillStyle = rg;
          ctx.fill();
          ctx.restore();

          // Crisp luminous knife-edge fold highlight along V valley bottom
          ctx.strokeStyle = 'rgba(255,255,255,0.55)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, ch.topY); ctx.lineTo(apexX, ch.tipY); ctx.lineTo(W, ch.topY);
          ctx.stroke();
        }
        // Subtle vertical ridge centerline highlight
        ctx.fillStyle = 'rgba(255,255,255,0.34)';
        ctx.fillRect(apexX - 1, 0, 2, 432);
        U.drawPaperGrain(ctx, 0.04, true);
      },
    },

    // 50 · Pure Fine-Press Cloth Edition with Double Foil Frame & Spine Hinge (Dark pine-charcoal · center)
    {
      id: 'minimal_50',
      name: 'Fine-Press Edition',
      family: 'fine_press_cloth',
      layout: 'center',
      pal: { rim: '#DDD6C7', bg: '#1C2924', foil: '#DFC183', ink: '#F5F1E8', muted: '#AEC0B7', acc: '#E4C688', dark: true },
      render(ctx, rng, pal, U) {
        // Museum encadré hardcover: pale warm stone-linen framing border wrapping deep pine-charcoal fine-press bookcloth
        drawClothRegion(ctx, 0, 0, W, H, pal.rim, false, U, 6);
        const m = 42;
        ctx.save();
        ctx.shadowColor = 'rgba(16,24,20,0.34)';
        ctx.shadowBlur = 12;
        ctx.fillStyle = pal.bg;
        ctx.fillRect(m, m, W - m * 2, H - m * 2);
        ctx.restore();
        drawClothRegion(ctx, m, m, W - m * 2, H - m * 2, pal.bg, true, U, 5);

        // Crisp double metallic champagne-gold foil frame rules
        ctx.strokeStyle = foilGrad(ctx, m, m, W - m, H - m, pal.foil, U);
        ctx.lineWidth = 2.2;
        ctx.strokeRect(m + 10, m + 10, W - (m + 10) * 2, H - (m + 10) * 2);
        ctx.lineWidth = 1.1;
        ctx.strokeRect(m + 20, m + 20, W - (m + 20) * 2, H - (m + 20) * 2);

        // Architectural stepped square gold-foil corner ornaments (zero circles!)
        const f1 = m + 10, f2 = m + 20, sz = 14;
        ctx.fillStyle = foilGrad(ctx, f1, f1, W - f1, H - f1, pal.foil, U);
        for (const [cx, cy] of [[f1, f1], [W - f1 - sz, f1], [f1, H - f1 - sz], [W - f1 - sz, H - f1 - sz]]) {
          ctx.fillRect(cx, cy, sz, sz);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(cx + 4, cy + 4, sz - 8, sz - 8);
          ctx.fillStyle = foilGrad(ctx, f1, f1, W - f1, H - f1, pal.foil, U);
        }

        // Symmetrical horizontal fine-press foil framing rules above & below center safe zone (y:270..486)
        ctx.fillStyle = foilGrad(ctx, 130, 220, 470, 220, pal.foil, U);
        ctx.fillRect(136, 222, 328, 1.8);
        ctx.fillRect(236, 232, 128, 1.1);
        ctx.fillRect(136, 534, 328, 1.8);
        ctx.fillRect(236, 524, 128, 1.1);

        // Fine tactile bookcloth spine hinge groove along left edge
        U.drawSpineCrease(ctx, false, 22);
      },
    },
  ];

  window.COVER_ARTISTS.minimal = { plates };
})();
