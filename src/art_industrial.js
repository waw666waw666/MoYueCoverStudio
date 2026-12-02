/* ═══════════════════════════════════════════════════════════════════════════
 * MoYue Cover Studio v6 · Style: industrial (工业仪器工程哑灰)
 * 50 Bespoke Dieter Rams / Teenage Engineering / NASA / Braun / Vintage Hardware Plates
 * Canvas: 600 x 756 -> 300 x 378 WebP
 * ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const W = 600;
  const H = 756;

  // ── Curated Industrial Hardware Material Palettes (22 Light + 28 Dark) ────
  const P = {
    // LIGHT (22)
    BRAUN_CERAMIC:      { bg: '#EDEBE4', panel: '#E0DDD4', recess: '#C7C3B8', ink: '#181A1C', muted: '#565A60', acc: '#D94E1F', acc2: '#23755B', dark: false },
    BRUSHED_SILVER:     { bg: '#D6D9DD', panel: '#E5E8EC', recess: '#B6BBC2', ink: '#14171A', muted: '#4A5159', acc: '#DF5019', acc2: '#225687', dark: false },
    TITANIUM_SAND:      { bg: '#DDD6C8', panel: '#EBE5D9', recess: '#BEB5A3', ink: '#1C1A16', muted: '#595348', acc: '#C4421A', acc2: '#2C6961', dark: false },
    IBM_MANILA:         { bg: '#EFE6CE', panel: '#F7F1E1', recess: '#D6CAAE', ink: '#1B1813', muted: '#5B5342', acc: '#B8381E', acc2: '#1D4B7A', dark: false },
    TE_CHALK:           { bg: '#E8E9E4', panel: '#F4F5F0', recess: '#CDCFD0', ink: '#16181A', muted: '#53585E', acc: '#F24D18', acc2: '#1B80C2', dark: false },
    LAB_GRAPH_PAPER:    { bg: '#F2EFE7', panel: '#FAF9F4', recess: '#DBD8CC', ink: '#182026', muted: '#505F6A', acc: '#C83E2B', acc2: '#1E6B7B', dark: false },
    PUTTY_BEIGE:        { bg: '#D9D2C3', panel: '#E7E1D4', recess: '#B8AF9D', ink: '#1D1A16', muted: '#564F45', acc: '#C64B1C', acc2: '#2F5D4A', dark: false },
    LEICA_CHROME:       { bg: '#E2E3E0', panel: '#EFF0ED', recess: '#C4C6C2', ink: '#151617', muted: '#515458', acc: '#C92424', acc2: '#25272A', dark: false },
    STEEL_MILL:         { bg: '#CED4D8', panel: '#DEE3E7', recess: '#A9B2B9', ink: '#14191D', muted: '#46515A', acc: '#D4551A', acc2: '#284E6B', dark: false },
    DRAFTING_VELLUM:    { bg: '#EAE7DF', panel: '#F5F3EC', recess: '#CFCBC0', ink: '#171E24', muted: '#4D5963', acc: '#1C4B82', acc2: '#C64522', dark: false },
    WARM_PLATINUM:      { bg: '#E4DFD7', panel: '#F1EDE6', recess: '#C8C1B5', ink: '#1B1917', muted: '#57524C', acc: '#D44B1E', acc2: '#245A52', dark: false },
    ANODIZED_CHAMPAGNE: { bg: '#DED5C3', panel: '#ECE4D4', recess: '#C0B59F', ink: '#1D1A15', muted: '#5B5346', acc: '#B83D1B', acc2: '#2A4E42', dark: false },
    CONCRETE_SLAB:      { bg: '#D3D4CF', panel: '#E2E3DE', recess: '#B4B6AF', ink: '#181A19', muted: '#4E524F', acc: '#D9531E', acc2: '#285B75', dark: false },
    SAFETY_SAND:        { bg: '#E5DEC9', panel: '#F1EBDA', recess: '#C7BEA5', ink: '#181713', muted: '#545044', acc: '#D14317', acc2: '#1C1C1C', dark: false },
    SILVER_MIST:        { bg: '#DCE2E6', panel: '#ECF0F3', recess: '#BBC4CB', ink: '#141A1F', muted: '#485560', acc: '#C8431B', acc2: '#1E607A', dark: false },
    BONE_PLASTIC:       { bg: '#EAE5D9', panel: '#F5F1E7', recess: '#CDC7B7', ink: '#1C1A15', muted: '#565146', acc: '#216951', acc2: '#D44C1E', dark: false },
    GALVANIZED_ZINC:    { bg: '#CFD5D8', panel: '#DFE4E7', recess: '#B0B8BD', ink: '#151A1D', muted: '#4B545A', acc: '#CC4B19', acc2: '#2A5270', dark: false },
    METRIC_IVORY:       { bg: '#EFECE1', panel: '#F9F7EF', recess: '#D4CFC0', ink: '#171715', muted: '#55534B', acc: '#B83B1D', acc2: '#20596E', dark: false },
    RAW_BILLET:         { bg: '#D4D7D9', panel: '#E4E6E8', recess: '#B5BAC0', ink: '#14171A', muted: '#4B5258', acc: '#D9521B', acc2: '#27637A', dark: false },
    STUDIO_ASH:         { bg: '#DDDCD7', panel: '#EBEAE5', recess: '#BFBEB7', ink: '#171819', muted: '#505356', acc: '#CC4219', acc2: '#266B58', dark: false },
    RACK_ALUMINUM:      { bg: '#D8DCDE', panel: '#E7EAEC', recess: '#B8BFC4', ink: '#15181B', muted: '#4A5259', acc: '#D9501C', acc2: '#266858', dark: false },
    OLIVE_DRAB_LT:      { bg: '#CDD0C0', panel: '#DCE0D1', recess: '#AEB3A0', ink: '#191D16', muted: '#4A5243', acc: '#C9501C', acc2: '#2C3E2D', dark: false },

    // DARK (28)
    ANODIZED_BLACK:     { bg: '#181A1C', panel: '#23262A', recess: '#101214', ink: '#F2F0EA', muted: '#9BA0A6', acc: '#FF5A24', acc2: '#4FB3A5', dark: true },
    BRAUN_SLATE:        { bg: '#23272B', panel: '#2F343A', recess: '#181B1E', ink: '#F3F1EB', muted: '#A3AAB2', acc: '#EB6324', acc2: '#58A86F', dark: true },
    CRT_PHOSPHOR:       { bg: '#0E1914', panel: '#15251E', recess: '#09110D', ink: '#E4F7E9', muted: '#7FB392', acc: '#38E07B', acc2: '#D9A738', dark: true },
    PRUSSIAN_BLUEPRINT: { bg: '#132B47', panel: '#19375A', recess: '#0D1F35', ink: '#F0F5FA', muted: '#9AB5D1', acc: '#F2A43A', acc2: '#64C2E8', dark: true },
    AVIATION_NAVY:      { bg: '#151E2B', panel: '#1E2A3C', recess: '#0E1520', ink: '#F0F3F7', muted: '#95A5BA', acc: '#F57B20', acc2: '#4FB5E6', dark: true },
    PCB_EMERALD:        { bg: '#0F261E', panel: '#16362B', recess: '#0A1B15', ink: '#EEF5EE', muted: '#91B4A4', acc: '#E6B545', acc2: '#52C78E', dark: true },
    CARBON_ORANGE:      { bg: '#1C1C1E', panel: '#28282B', recess: '#121214', ink: '#F4F3EE', muted: '#9E9FA5', acc: '#FF641A', acc2: '#E5C158', dark: true },
    APOLLO_CHARCOAL:    { bg: '#1F2224', panel: '#2A2E31', recess: '#141718', ink: '#EFF1EE', muted: '#9DA4A8', acc: '#6AE368', acc2: '#F0B032', dark: true },
    NIXIE_OBSIDIAN:     { bg: '#171514', panel: '#231F1D', recess: '#0E0D0C', ink: '#F6EFE6', muted: '#AE9E8E', acc: '#FF7A29', acc2: '#E8B84B', dark: true },
    FLUKE_GRAPHITE:     { bg: '#202428', panel: '#2C3238', recess: '#15181B', ink: '#F3F4F0', muted: '#A0AAB2', acc: '#F2B824', acc2: '#EB5634', dark: true },
    SUBMARINE_GUNMETAL: { bg: '#182226', panel: '#223036', recess: '#10171A', ink: '#ECF3F5', muted: '#8FA7B0', acc: '#F06A2B', acc2: '#5AC2C9', dark: true },
    OPTICAL_INDIGO:     { bg: '#141928', panel: '#1E253A', recess: '#0C101B', ink: '#F0F2F8', muted: '#96A0BD', acc: '#FF4D4D', acc2: '#4FC4E8', dark: true },
    EURORACK_MIDNIGHT:  { bg: '#1A1D21', panel: '#252A30', recess: '#111317', ink: '#F2F2ED', muted: '#9BA2AA', acc: '#F25C2A', acc2: '#3EA8D6', dark: true },
    AMP_WALNUT_DARK:    { bg: '#1D1917', panel: '#292320', recess: '#13100E', ink: '#F5EFE8', muted: '#B0A294', acc: '#E68A35', acc2: '#C4B89B', dark: true },
    RADAR_SLATE:        { bg: '#121C22', panel: '#1B2830', recess: '#0B1216', ink: '#EAF4F7', muted: '#8BA8B5', acc: '#4CD4B0', acc2: '#F28C28', dark: true },
    SATELLITE_VOID:     { bg: '#131824', panel: '#1D2536', recess: '#0B0F18', ink: '#F0F4FA', muted: '#96A5BF', acc: '#E8B238', acc2: '#4D9BE6', dark: true },
    MORSE_BRONZE_DARK:  { bg: '#1B1A17', panel: '#282621', recess: '#12110E', ink: '#F4EFE4', muted: '#ABA393', acc: '#D99B38', acc2: '#C8562E', dark: true },
    TURNTABLE_SL1200:   { bg: '#1E2023', panel: '#2A2D31', recess: '#131517', ink: '#F2F3F5', muted: '#9DA2AA', acc: '#E84A27', acc2: '#D0D5DC', dark: true },
    FLIPCLOCK_ESPRESSO: { bg: '#1E1D1B', panel: '#2B2926', recess: '#121110', ink: '#F5F2EA', muted: '#A8A296', acc: '#EB5E28', acc2: '#DCD7CB', dark: true },
    DAT_TITANIUM_DARK:  { bg: '#212326', panel: '#2D3035', recess: '#151719', ink: '#F2F2EE', muted: '#A0A4AB', acc: '#E85420', acc2: '#589CE0', dark: true },
    SEISMO_CHARCOAL:    { bg: '#1D201E', panel: '#292D2A', recess: '#131514', ink: '#F1F3EC', muted: '#9FA79F', acc: '#E0522D', acc2: '#C8B97E', dark: true },
    HYDRAULIC_IRON:     { bg: '#1E2326', panel: '#2B3236', recess: '#14181A', ink: '#F0F4F5', muted: '#99A6AD', acc: '#E86F24', acc2: '#4EB2D4', dark: true },
    GEAR_BLUE_DARK:     { bg: '#162436', panel: '#1F334C', recess: '#0F1A28', ink: '#F1F5FA', muted: '#98AEC7', acc: '#F09B32', acc2: '#73C6D9', dark: true },
    KEYBOARD_CARBON:    { bg: '#1D1E20', panel: '#292B2E', recess: '#131416', ink: '#F4F3EF', muted: '#9EA2A8', acc: '#FF5B22', acc2: '#4A9FD6', dark: true },
    FFT_CONSOLE:        { bg: '#14171A', panel: '#1F2428', recess: '#0C0E10', ink: '#F0F4F2', muted: '#93A09C', acc: '#47D67C', acc2: '#FF6226', dark: true },
    TOGGLE_BUNKER:      { bg: '#212420', panel: '#2E322C', recess: '#151814', ink: '#F1F2EC', muted: '#A1A89E', acc: '#E85624', acc2: '#D4B44A', dark: true },
    LEICA_BLACK_PAINT:  { bg: '#191A1C', panel: '#25272A', recess: '#101113', ink: '#F4F2EC', muted: '#9EA2A8', acc: '#D92E28', acc2: '#D4AF37', dark: true },
    PCB_MIDNIGHT_GOLD:  { bg: '#131F24', panel: '#1C2E35', recess: '#0B1418', ink: '#EEF4F6', muted: '#92ABB5', acc: '#E5B43B', acc2: '#48C299', dark: true },
  };

  // ── Precision Industrial Hardware Drawing Primitives ──────────────────────
  const MONO = 'Consolas, "SF Mono", "DejaVu Sans Mono", monospace';
  const SANS = '"Segoe UI", "Helvetica Neue", Arial, sans-serif';

  function fillChassis(ctx, pal, U, opts = {}) {
    const g = ctx.createLinearGradient(0, 0, W * 0.35, H);
    g.addColorStop(0, U.adjustHex(pal.bg, pal.dark ? 7 : 6));
    g.addColorStop(0.55, pal.bg);
    g.addColorStop(1, U.adjustHex(pal.bg, pal.dark ? -6 : -7));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    if (opts.paper) {
      U.drawPaperGrain(ctx, opts.grain ?? (pal.dark ? 0.035 : 0.042), pal.dark);
    } else {
      U.drawBrushedMetal(ctx, opts.brush ?? (pal.dark ? 0.032 : 0.036), pal.dark);
      U.drawPaperGrain(ctx, 0.02, pal.dark);
    }

    if (opts.spine !== false) {
      U.drawSpineCrease(ctx, pal.dark, 20);
    }

    // Crisp outer chassis chamfer hairline
    ctx.save();
    ctx.strokeStyle = pal.dark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10.5, 10.5, W - 21, H - 21);
    ctx.strokeStyle = pal.dark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.12)';
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 12, W - 24, H - 24);
    ctx.restore();
  }

  function drawRecessedBay(ctx, U, x, y, w, h, r, fill, dark, borderColor) {
    ctx.save();
    U.drawRoundedRect(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.clip();

    // Inner recessed top/left cast shadow
    const shT = ctx.createLinearGradient(x, y, x, y + Math.min(18, h * 0.25));
    shT.addColorStop(0, dark ? 'rgba(0,0,0,0.62)' : 'rgba(0,0,0,0.22)');
    shT.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shT;
    ctx.fillRect(x, y, w, Math.min(18, h * 0.25));

    const shL = ctx.createLinearGradient(x, y, x + Math.min(14, w * 0.15), y);
    shL.addColorStop(0, dark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.14)');
    shL.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shL;
    ctx.fillRect(x, y, Math.min(14, w * 0.15), h);
    ctx.restore();

    // Bottom/right subtle catchlight bevel
    ctx.save();
    U.drawRoundedRect(ctx, x, y, w, h, r);
    ctx.strokeStyle = borderColor || (dark ? 'rgba(255,255,255,0.11)' : 'rgba(255,255,255,0.65)');
    ctx.lineWidth = 1.5;
    ctx.stroke();
    U.drawRoundedRect(ctx, x + 0.8, y + 0.8, w - 1.6, h - 1.6, Math.max(0, r - 0.8));
    ctx.strokeStyle = dark ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.18)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function drawRaisedBlock(ctx, U, x, y, w, h, r, fill, dark, shadowDy = 5) {
    ctx.save();
    if (shadowDy > 0) {
      U.drawRoundedRect(ctx, x + shadowDy * 0.45, y + shadowDy, w, h, r);
      ctx.fillStyle = dark ? 'rgba(0,0,0,0.52)' : 'rgba(0,0,0,0.18)';
      ctx.fill();
    }
    U.drawRoundedRect(ctx, x, y, w, h, r);
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, U.adjustHex(fill, dark ? 14 : 12));
    g.addColorStop(1, U.adjustHex(fill, dark ? -10 : -10));
    ctx.fillStyle = g;
    ctx.fill();

    // Top highlight rim
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.72)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  function drawScrew(ctx, cx, cy, r, style = 'slotted', dark = false, angle = -0.6) {
    ctx.save();
    // Counterbore recess
    ctx.beginPath();
    ctx.arc(cx, cy, r + 2, 0, Math.PI * 2);
    ctx.fillStyle = dark ? 'rgba(0,0,0,0.55)' : 'rgba(0,0,0,0.18)';
    ctx.fill();

    // Machined screw head
    const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    if (dark) {
      g.addColorStop(0, '#6B7178');
      g.addColorStop(0.5, '#3E4348');
      g.addColorStop(1, '#1F2225');
    } else {
      g.addColorStop(0, '#F5F6F8');
      g.addColorStop(0.5, '#B8BEC4');
      g.addColorStop(1, '#787F86');
    }
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = dark ? 'rgba(0,0,0,0.75)' : 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.translate(cx, cy);
    ctx.rotate(angle);
    if (style === 'slotted') {
      ctx.strokeStyle = dark ? '#0D0E10' : '#363A3F';
      ctx.lineWidth = Math.max(1.6, r * 0.28);
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, 0);
      ctx.lineTo(r * 0.72, 0);
      ctx.stroke();
    } else if (style === 'phillips') {
      ctx.strokeStyle = dark ? '#0D0E10' : '#363A3F';
      ctx.lineWidth = Math.max(1.5, r * 0.24);
      ctx.beginPath();
      ctx.moveTo(-r * 0.58, 0); ctx.lineTo(r * 0.58, 0);
      ctx.moveTo(0, -r * 0.58); ctx.lineTo(0, r * 0.58);
      ctx.stroke();
    } else if (style === 'hex') {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = Math.cos(a) * r * 0.52;
        const py = Math.sin(a) * r * 0.52;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = dark ? '#0C0D0F' : '#33383D';
      ctx.fill();
    } else if (style === 'rivet') {
      ctx.beginPath();
      ctx.arc(-r * 0.25, -r * 0.25, r * 0.26, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLed(ctx, cx, cy, r, color, lit = true, dark = true) {
    ctx.save();
    // Chrome/dark mounting bezel
    ctx.beginPath();
    ctx.arc(cx, cy, r + 2.5, 0, Math.PI * 2);
    ctx.fillStyle = dark ? '#0B0C0E' : '#8A9096';
    ctx.fill();
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Lens body (crisp physical dome, NO giant blurry halo!)
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = lit ? color : (dark ? '#2A2D30' : '#A6ABA8');
    ctx.fill();

    // Crisp specular pinpoint
    ctx.beginPath();
    ctx.arc(cx - r * 0.28, cy - r * 0.28, Math.max(1.1, r * 0.26), 0, Math.PI * 2);
    ctx.fillStyle = lit ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.22)';
    ctx.fill();
    ctx.restore();
  }

  function drawLabel(ctx, text, x, y, size, color, align = 'left', bold = false, font = MONO) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `${bold ? '700 ' : '600 '}${size}px ${font}`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawKnurlBand(ctx, x, y, w, h, step, baseHex, dark, U) {
    ctx.save();
    ctx.fillStyle = baseHex;
    ctx.fillRect(x, y, w, h);
    for (let px = x + 1; px < x + w - 1; px += step) {
      ctx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.42)';
      ctx.fillRect(px, y + 1, Math.max(1, step * 0.35), h - 2);
      ctx.fillStyle = dark ? 'rgba(0,0,0,0.55)' : 'rgba(0,0,0,0.24)';
      ctx.fillRect(px + step * 0.45, y + 1, Math.max(1, step * 0.4), h - 2);
    }
    // Cylindrical vertical shading
    const cyl = ctx.createLinearGradient(x, y, x, y + h);
    cyl.addColorStop(0, 'rgba(0,0,0,0.28)');
    cyl.addColorStop(0.25, 'rgba(255,255,255,0.12)');
    cyl.addColorStop(0.75, 'rgba(0,0,0,0.05)');
    cyl.addColorStop(1, 'rgba(0,0,0,0.36)');
    ctx.fillStyle = cyl;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function drawDimArrow(ctx, x1, y1, x2, y2, text, color, offset = 0) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.2;
    const dx = x2 - x1, dy = y2 - y1;
    const ang = Math.atan2(dy, dx);
    const len = Math.hypot(dx, dy);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const ah = 7, aw = 3.2;
    const drawHead = (px, py, a) => {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - Math.cos(a) * ah + Math.sin(a) * aw, py - Math.sin(a) * ah - Math.cos(a) * aw);
      ctx.lineTo(px - Math.cos(a) * ah - Math.sin(a) * aw, py - Math.sin(a) * ah + Math.cos(a) * aw);
      ctx.closePath();
      ctx.fill();
    };
    drawHead(x1, y1, ang + Math.PI);
    drawHead(x2, y2, ang);

    if (text && len > 30) {
      const mx = (x1 + x2) * 0.5 - Math.sin(ang) * offset;
      const my = (y1 + y2) * 0.5 + Math.cos(ang) * offset;
      drawLabel(ctx, text, mx, my, 10, color, 'center', true);
    }
    ctx.restore();
  }

  // Crisp chamfered 7-segment LED/Nixie digit renderer
  const SEG_MAP = {
    '0': [1,1,1,1,1,1,0], '1': [0,1,1,0,0,0,0], '2': [1,1,0,1,1,0,1],
    '3': [1,1,1,1,0,0,1], '4': [0,1,1,0,0,1,1], '5': [1,0,1,1,0,1,1],
    '6': [1,0,1,1,1,1,1], '7': [1,1,1,0,0,0,0], '8': [1,1,1,1,1,1,1],
    '9': [1,1,1,1,0,1,1], '-': [0,0,0,0,0,0,1], ' ': [0,0,0,0,0,0,0],
  };

  function draw7Seg(ctx, x, y, w, h, ch, onColor, offColor) {
    const mask = SEG_MAP[String(ch)] || SEG_MAP[' '];
    const t = Math.max(3.5, Math.min(w, h) * 0.14);
    const g = t * 0.32;
    const midY = y + h * 0.5;
    const hSeg = (sx, sy, sw) => {
      ctx.beginPath();
      ctx.moveTo(sx + t * 0.5, sy);
      ctx.lineTo(sx + sw - t * 0.5, sy);
      ctx.lineTo(sx + sw, sy + t * 0.5);
      ctx.lineTo(sx + sw - t * 0.5, sy + t);
      ctx.lineTo(sx + t * 0.5, sy + t);
      ctx.lineTo(sx, sy + t * 0.5);
      ctx.closePath();
      ctx.fill();
    };
    const vSeg = (sx, sy, sh) => {
      ctx.beginPath();
      ctx.moveTo(sx + t * 0.5, sy);
      ctx.lineTo(sx + t, sy + t * 0.5);
      ctx.lineTo(sx + t, sy + sh - t * 0.5);
      ctx.lineTo(sx + t * 0.5, sy + sh);
      ctx.lineTo(sx, sy + sh - t * 0.5);
      ctx.lineTo(sx, sy + t * 0.5);
      ctx.closePath();
      ctx.fill();
    };

    const segs = [
      () => hSeg(x + t * 0.6 + g, y, w - t * 1.2 - g * 2),                         // a top
      () => vSeg(x + w - t, y + t * 0.6 + g, h * 0.5 - t * 0.8 - g * 2),           // b top-right
      () => vSeg(x + w - t, midY + t * 0.2 + g, h * 0.5 - t * 0.8 - g * 2),        // c bot-right
      () => hSeg(x + t * 0.6 + g, y + h - t, w - t * 1.2 - g * 2),                 // d bottom
      () => vSeg(x, midY + t * 0.2 + g, h * 0.5 - t * 0.8 - g * 2),                // e bot-left
      () => vSeg(x, y + t * 0.6 + g, h * 0.5 - t * 0.8 - g * 2),                   // f top-left
      () => hSeg(x + t * 0.6 + g, midY - t * 0.5, w - t * 1.2 - g * 2),            // g mid
    ];
    ctx.save();
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = mask[i] ? onColor : offColor;
      if (mask[i] || offColor) segs[i]();
    }
    ctx.restore();
  }

  function drawInvoluteGear(ctx, cx, cy, teeth, outerR, rootR, rot = 0) {
    ctx.beginPath();
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = rot + i * step;
      const a1 = a0 + step * 0.18;
      const a2 = a0 + step * 0.30;
      const a3 = a0 + step * 0.54;
      const a4 = a0 + step * 0.66;
      const pts = [
        [cx + Math.cos(a0) * rootR, cy + Math.sin(a0) * rootR],
        [cx + Math.cos(a1) * rootR, cy + Math.sin(a1) * rootR],
        [cx + Math.cos(a2) * outerR, cy + Math.sin(a2) * outerR],
        [cx + Math.cos(a3) * outerR, cy + Math.sin(a3) * outerR],
        [cx + Math.cos(a4) * rootR, cy + Math.sin(a4) * rootR],
      ];
      if (i === 0) ctx.moveTo(pts[0][0], pts[0][1]);
      else ctx.lineTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    }
    ctx.closePath();
  }

  // Subtle corner registration marks strictly OUTSIDE typography safe zone
  function drawSafeZoneRail(ctx, layout, pal, U, tag = '') {
    const z = U.SAFE_ZONES[layout];
    const lineCol = U.rgba(pal.ink, pal.dark ? 0.22 : 0.20);
    ctx.save();
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 1.2;
    if (layout === 'bottom' || layout === 'bottom_right') {
      const y = z.y - 12;
      ctx.beginPath();
      ctx.moveTo(z.x, y);
      ctx.lineTo(z.x + z.w, y);
      ctx.stroke();
      ctx.fillStyle = pal.acc;
      ctx.fillRect(layout === 'bottom_right' ? z.x + z.w - 28 : z.x, y - 1.5, 28, 3);
      if (tag) {
        drawLabel(ctx, tag, layout === 'bottom_right' ? z.x : z.x + z.w, y - 9, 9.5, U.rgba(pal.ink, 0.52), layout === 'bottom_right' ? 'left' : 'right');
      }
    } else if (layout === 'top' || layout === 'top_right') {
      const y = z.y + z.h + 12;
      ctx.beginPath();
      ctx.moveTo(z.x, y);
      ctx.lineTo(z.x + z.w, y);
      ctx.stroke();
      ctx.fillStyle = pal.acc;
      ctx.fillRect(layout === 'top_right' ? z.x + z.w - 28 : z.x, y - 1.5, 28, 3);
      if (tag) {
        drawLabel(ctx, tag, layout === 'top_right' ? z.x : z.x + z.w, y + 11, 9.5, U.rgba(pal.ink, 0.52), layout === 'top_right' ? 'left' : 'right');
      }
    } else if (layout === 'center') {
      const y1 = z.y - 10, y2 = z.y + z.h + 10;
      ctx.beginPath();
      ctx.moveTo(z.x - 16, y1); ctx.lineTo(z.x + z.w + 16, y1);
      ctx.moveTo(z.x - 16, y2); ctx.lineTo(z.x + z.w + 16, y2);
      ctx.stroke();
      ctx.fillStyle = pal.acc;
      ctx.fillRect(W * 0.5 - 18, y1 - 1.5, 36, 3);
      if (tag) drawLabel(ctx, tag, z.x + z.w + 14, y2 + 12, 9.5, U.rgba(pal.ink, 0.5), 'right');
    }
    ctx.restore();
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 50 BESPOKE INDUSTRIAL HARDWARE PLATES (NO CLONES, NO GLOWING ORBS!)
  // ═══════════════════════════════════════════════════════════════════════════
  const plates = [

    // ── 01 · DAT-90 / Compact Cassette Tape Deck (Dark · bottom) ────────────
    {
      id: 'ind_01', name: 'DAT-90 Cassette', family: 'cassette_deck', layout: 'bottom', pal: P.DAT_TITANIUM_DARK,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        // Main physical brushed titanium-silver DAT-90 Pro metallic shell in upper bay (y: 44..444)
        const bx = 46, by = 48, bw = 508, bh = 376;
        drawRaisedBlock(ctx, U, bx, by, bw, bh, 14, '#D2D6DA', false, 8);

        // Molded perimeter rib & 4 corner Phillips screws
        ctx.strokeStyle = 'rgba(20,24,28,0.22)';
        ctx.lineWidth = 1.4;
        U.drawRoundedRect(ctx, bx + 12, by + 12, bw - 24, bh - 24, 8);
        ctx.stroke();
        for (const [sx, sy] of [[bx + 26, by + 26], [bx + bw - 26, by + 26], [bx + 26, by + bh - 26], [bx + bw - 26, by + bh - 26]]) {
          drawScrew(ctx, sx, sy, 8, 'phillips', false, 0.5);
        }

        // Top silkscreened label strip (warm ivory + international orange accent bar)
        drawRaisedBlock(ctx, U, bx + 44, by + 32, bw - 88, 72, 4, '#F5F2E9', false, 2);
        ctx.fillStyle = pal.acc;
        ctx.fillRect(bx + 44, by + 32, 118, 72);
        drawLabel(ctx, 'DAT-90', bx + 103, by + 60, 22, '#FAF7F0', 'center', true, SANS);
        drawLabel(ctx, 'METAL PARTICLE', bx + 103, by + 84, 8.5, '#FAF7F0', 'center', true);
        drawLabel(ctx, 'DIGITAL AUDIO TAPE · 48kHz PCM', bx + 178, by + 54, 11, '#1A1C1E', 'left', true);
        drawLabel(ctx, 'INDEX A / SIDE 1 · BIAS TYPE IV · 180 MIN', bx + 178, by + 78, 9.5, '#555A60', 'left', false);
        ctx.strokeStyle = 'rgba(20,22,25,0.22)';
        ctx.beginPath(); ctx.moveTo(bx + 178, by + 66); ctx.lineTo(bx + bw - 56, by + 66); ctx.stroke();

        // Translucent dark recessed tape viewport window
        const wx = bx + 54, wy = by + 126, ww = bw - 108, wh = 152;
        drawRecessedBay(ctx, U, wx, wy, ww, wh, 12, '#111316', true, 'rgba(255,255,255,0.16)');

        // Clipped magnetic tape packs & serrated white hubs
        ctx.save();
        U.drawRoundedRect(ctx, wx + 2, wy + 2, ww - 4, wh - 4, 10);
        ctx.clip();
        const lx = wx + 108, rx = wx + ww - 108, ry = wy + wh * 0.5;

        // Tape reels (left fuller, right thinner)
        const drawPack = (cx, rOuter, rInner) => {
          ctx.beginPath(); ctx.arc(cx, ry, rOuter, 0, Math.PI * 2);
          ctx.fillStyle = '#241B17'; ctx.fill();
          for (let r = rInner + 5; r < rOuter; r += 4.5) {
            ctx.beginPath(); ctx.arc(cx, ry, r, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255,215,180,0.06)'; ctx.lineWidth = 1; ctx.stroke();
          }
          // White spool flange
          ctx.beginPath(); ctx.arc(cx, ry, rInner, 0, Math.PI * 2);
          ctx.fillStyle = '#E8E5DC'; ctx.fill();
          ctx.strokeStyle = '#99958B'; ctx.lineWidth = 2; ctx.stroke();
          // Center spindle hole + 6 serrated sprocket teeth
          ctx.beginPath(); ctx.arc(cx, ry, 24, 0, Math.PI * 2);
          ctx.fillStyle = '#141618'; ctx.fill();
          ctx.fillStyle = '#E8E5DC';
          for (let t = 0; t < 6; t++) {
            const a = (t * Math.PI) / 3 + 0.25;
            ctx.save();
            ctx.translate(cx + Math.cos(a) * 20, ry + Math.sin(a) * 20);
            ctx.rotate(a);
            ctx.fillRect(-5, -3.5, 9, 7);
            ctx.restore();
          }
        };
        drawPack(lx, 74, 37);
        drawPack(rx, 54, 37);

        // Center clear tape bridge scale window
        ctx.fillStyle = 'rgba(220,232,240,0.06)';
        ctx.fillRect(wx + ww * 0.5 - 50, wy + 24, 100, wh - 48);
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 10; i++) {
          const tx = wx + ww * 0.5 - 45 + i * 9;
          ctx.beginPath();
          ctx.moveTo(tx, wy + wh - 34);
          ctx.lineTo(tx, wy + wh - (i % 5 === 0 ? 48 : 40));
          ctx.stroke();
        }
        drawLabel(ctx, '100   50   0', wx + ww * 0.5, wy + 40, 9.5, 'rgba(255,255,255,0.48)', 'center');

        // Subtle diagonal glass specular reflection
        ctx.fillStyle = 'rgba(255,255,255,0.04)';
        ctx.beginPath();
        ctx.moveTo(wx + 20, wy); ctx.lineTo(wx + 95, wy);
        ctx.lineTo(wx + 45, wy + wh); ctx.lineTo(wx - 20, wy + wh);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        // Bottom trapezoid mechanical head-access bridge & pinch-roller ports
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(bx + 86, by + bh);
        ctx.lineTo(bx + 108, by + bh - 76);
        ctx.lineTo(bx + bw - 108, by + bh - 76);
        ctx.lineTo(bx + bw - 86, by + bh);
        ctx.closePath();
        ctx.fillStyle = '#202226'; ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.5; ctx.stroke();
        // Alignment guide holes & capstan cutouts
        for (const [hx, hy, hr] of [[bx + 150, by + bh - 34, 11], [bx + bw - 150, by + bh - 34, 11], [bx + 210, by + bh - 26, 7], [bx + bw - 210, by + bh - 26, 7]]) {
          ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2);
          ctx.fillStyle = '#0D0E10'; ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.2; ctx.stroke();
        }
        drawScrew(ctx, bx + bw * 0.5, by + bh - 50, 6.5, 'phillips', true, 0.2);
        // Micro barcode on left shoulder
        U.drawMicroBarcode(ctx, bx + 20, by + bh - 68, 54, 24, 'rgba(242,242,238,0.45)', 101);
        ctx.restore();

        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-01 // MAGNETIC TRANSPORT');
      }
    },

    // ── 02 · 3.5" HD 1.44MB Floppy Disk (Light · top) ───────────────────────
    {
      id: 'ind_02', name: '3.5" HD Floppy', family: 'floppy_disk', layout: 'top', pal: P.BONE_PLASTIC,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U, { paper: true });
        drawSafeZoneRail(ctx, 'top', pal, U, 'MOD-02 // 1.44MB MICRO-DISKETTE');

        // Physical 3.5" Floppy Disk Shell occupying lower 64% (y: 284..726)
        const dx = 66, dy = 290, dw = 468, dh = 434;
        const cut = 34;
        // Shadow
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(dx + 10 + 6, dy + 8);
        ctx.lineTo(dx + dw - cut + 6, dy + 8);
        ctx.lineTo(dx + dw + 6, dy + cut + 8);
        ctx.lineTo(dx + dw + 6, dy + dh - 10 + 8);
        ctx.arcTo(dx + dw + 6, dy + dh + 8, dx + dw - 10 + 6, dy + dh + 8, 10);
        ctx.lineTo(dx + 10 + 6, dy + dh + 8);
        ctx.arcTo(dx + 6, dy + dh + 8, dx + 6, dy + dh - 10 + 8, 10);
        ctx.lineTo(dx + 6, dy + 10 + 8);
        ctx.arcTo(dx + 6, dy + 8, dx + 10 + 6, dy + 8, 10);
        ctx.closePath();
        ctx.fillStyle = 'rgba(0,0,0,0.16)';
        ctx.fill();

        // Main dark slate-teal molded ABS diskette body
        ctx.beginPath();
        ctx.moveTo(dx + 10, dy);
        ctx.lineTo(dx + dw - cut, dy);
        ctx.lineTo(dx + dw, dy + cut);
        ctx.lineTo(dx + dw, dy + dh - 10);
        ctx.arcTo(dx + dw, dy + dh, dx + dw - 10, dy + dh, 10);
        ctx.lineTo(dx + 10, dy + dh);
        ctx.arcTo(dx, dy + dh, dx, dy + dh - 10, 10);
        ctx.lineTo(dx, dy + 10);
        ctx.arcTo(dx, dy, dx + 10, dy, 10);
        ctx.closePath();
        const bodyG = ctx.createLinearGradient(dx, dy, dx + dw, dy + dh);
        bodyG.addColorStop(0, '#2B3A3D');
        bodyG.addColorStop(1, '#1C2729');
        ctx.fillStyle = bodyG;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        // Top recessed shutter track
        drawRecessedBay(ctx, U, dx + 86, dy + 2, 276, 152, 6, '#141C1E', true);

        // Brushed stainless sliding metal shutter (offset left inside track)
        const sx = dx + 114, sy = dy + 2, sw = 212, sh = 150;
        ctx.save();
        U.drawRoundedRect(ctx, sx, sy, sw, sh, 5);
        const metG = ctx.createLinearGradient(sx, sy, sx + sw, sy);
        metG.addColorStop(0, '#B5BDC2');
        metG.addColorStop(0.28, '#E4E9EC');
        metG.addColorStop(0.55, '#C4CCD1');
        metG.addColorStop(0.82, '#E9EEF0');
        metG.addColorStop(1, '#A9B2B8');
        ctx.fillStyle = metG;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.35)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        // Vertical brushed grain on shutter
        for (let vx = sx + 3; vx < sx + sw - 3; vx += 3) {
          ctx.fillStyle = (vx % 6 === 0) ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.05)';
          ctx.fillRect(vx, sy + 2, 1, sh - 4);
        }
        // Rectangular read/write head window cutout inside metal shutter
        drawRecessedBay(ctx, U, sx + 126, sy + 20, 56, 112, 4, '#182123', true);
        // Subtle directional insert triangle embossed left of shutter
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.beginPath();
        ctx.moveTo(dx + 44, dy + 42); ctx.lineTo(dx + 58, dy + 64); ctx.lineTo(dx + 30, dy + 64);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        // Side grip ridges
        for (let i = 0; i < 6; i++) {
          const gy = dy + 178 + i * 11;
          ctx.fillStyle = 'rgba(0,0,0,0.35)';
          ctx.fillRect(dx + 14, gy, 24, 3);
          ctx.fillStyle = 'rgba(255,255,255,0.1)';
          ctx.fillRect(dx + 14, gy + 3, 24, 1.5);
        }

        // Write-protect & HD density square punch notches at lower corners
        for (const nx of [dx + 22, dx + dw - 48]) {
          drawRecessedBay(ctx, U, nx, dy + dh - 52, 26, 26, 3, pal.bg, false);
        }
        // HD embossed badge right side
        drawLabel(ctx, 'HD', dx + dw - 36, dy + 116, 18, 'rgba(255,255,255,0.32)', 'center', true, SANS);

        // Recessed cream/mint paper label bay in lower center of diskette
        const lx = dx + 68, ly = dy + 190, lw = dw - 136, lh = 228;
        drawRecessedBay(ctx, U, lx - 4, ly - 4, lw + 8, lh + 8, 8, '#131B1C', true);
        drawRaisedBlock(ctx, U, lx, ly, lw, lh, 5, '#F4EFE3', false, 0);
        // Header stripe on disk label
        ctx.fillStyle = pal.acc;
        ctx.fillRect(lx, ly, lw, 42);
        ctx.fillStyle = pal.acc2;
        ctx.fillRect(lx + lw - 76, ly, 76, 42);
        drawLabel(ctx, 'DS · HD 1.44MB', lx + 16, ly + 21, 13, '#FBF9F2', 'left', true);
        drawLabel(ctx, 'ISO-9529', lx + lw - 38, ly + 21, 10, '#FBF9F2', 'center', true);

        // Ruled archival index lines + micro barcode
        ctx.strokeStyle = 'rgba(28,36,38,0.22)';
        ctx.lineWidth = 1.2;
        for (let r = 0; r < 5; r++) {
          const ry = ly + 74 + r * 26;
          ctx.beginPath(); ctx.moveTo(lx + 18, ry); ctx.lineTo(lx + lw - 18, ry); ctx.stroke();
        }
        drawLabel(ctx, 'VOL // SYSTEM_BOOT_02', lx + 18, ly + 64, 10.5, '#1D2527', 'left', true);
        drawLabel(ctx, 'TRACKS: 80   SECTORS: 18   512B', lx + 18, ly + 90, 9.5, '#576063', 'left');
        U.drawMicroBarcode(ctx, lx + 18, ly + 188, 128, 22, '#22282A', 202);
        drawLabel(ctx, 'MF2-HD', lx + lw - 18, ly + 199, 11, '#576063', 'right', true);
      }
    },

    // ── 03 · Analog VU Needle Meter (Light · bottom) ────────────────────────
    {
      id: 'ind_03', name: 'Analog VU Meter', family: 'vu_meter', layout: 'bottom', pal: P.BRAUN_CERAMIC,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Outer machined meter bezel in upper bay
        const mx = 46, my = 50, mw = 508, mh = 368;
        drawRaisedBlock(ctx, U, mx, my, mw, mh, 12, '#2A2C2E', true, 7);
        for (const [sx, sy] of [[mx + 22, my + 22], [mx + mw - 22, my + 22], [mx + 22, my + mh - 22], [mx + mw - 22, my + mh - 22]]) {
          drawScrew(ctx, sx, sy, 8.5, 'slotted', true, -0.5);
        }

        // Recessed warm cream illuminated dial face
        const wx = mx + 38, wy = my + 34, ww = mw - 76, wh = mh - 102;
        drawRecessedBay(ctx, U, wx, wy, ww, wh, 8, '#F5EBD0', false, '#181A1C');

        // Subtle warm paper gradient across dial window (NO bright circular blob!)
        const dg = ctx.createLinearGradient(wx, wy, wx, wy + wh);
        dg.addColorStop(0, '#E8DCBA');
        dg.addColorStop(0.2, '#F7EED7');
        dg.addColorStop(1, '#EFE3C2');
        ctx.save();
        U.drawRoundedRect(ctx, wx + 2, wy + 2, ww - 4, wh - 4, 6);
        ctx.clip();
        ctx.fillStyle = dg;
        ctx.fillRect(wx, wy, ww, wh);

        // Meter pivot center below window bottom edge
        const pcx = wx + ww * 0.5;
        const pcy = wy + wh + 74;
        const rMain = 236;
        const rInner = 208;
        const angStart = -Math.PI * 0.77;
        const angZero = -Math.PI * 0.36;
        const angEnd = -Math.PI * 0.23;

        // Black negative dB scale arc
        ctx.beginPath();
        ctx.arc(pcx, pcy, rMain, angStart, angZero);
        ctx.strokeStyle = '#1B1D1F';
        ctx.lineWidth = 3.2;
        ctx.stroke();

        // Bold crimson-orange overload arc (0 to +3 dB)
        ctx.beginPath();
        ctx.arc(pcx, pcy, rMain, angZero, angEnd);
        ctx.strokeStyle = pal.acc;
        ctx.lineWidth = 7;
        ctx.stroke();

        // Lower secondary % modulation arc
        ctx.beginPath();
        ctx.arc(pcx, pcy, rInner, angStart, angZero);
        ctx.strokeStyle = 'rgba(27,29,31,0.45)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Calibrated VU dB scale ticks & labels
        const marks = [
          { t: 0.00, lbl: '-20', major: true }, { t: 0.14, lbl: '-10', major: true },
          { t: 0.26, lbl: '-7', major: true },  { t: 0.38, lbl: '-5', major: true },
          { t: 0.52, lbl: '-3', major: true },  { t: 0.60, lbl: '-2', major: false },
          { t: 0.68, lbl: '-1', major: false }, { t: 0.76, lbl: '0', major: true, red: true },
          { t: 0.84, lbl: '+1', major: false, red: true }, { t: 0.92, lbl: '+2', major: false, red: true },
          { t: 1.00, lbl: '+3', major: true, red: true },
        ];
        marks.forEach((m) => {
          const a = angStart + m.t * (angEnd - angStart);
          const r0 = m.major ? rMain - 20 : rMain - 12;
          const r1 = rMain + (m.red ? 4 : 1);
          ctx.beginPath();
          ctx.moveTo(pcx + Math.cos(a) * r0, pcy + Math.sin(a) * r0);
          ctx.lineTo(pcx + Math.cos(a) * r1, pcy + Math.sin(a) * r1);
          ctx.strokeStyle = m.red ? pal.acc : '#1B1D1F';
          ctx.lineWidth = m.major ? 2.4 : 1.4;
          ctx.stroke();

          if (m.lbl && (m.major || m.t === 0.84 || m.t === 0.92)) {
            const rl = rMain + 18;
            ctx.save();
            ctx.translate(pcx + Math.cos(a) * rl, pcy + Math.sin(a) * rl);
            ctx.rotate(a + Math.PI * 0.5);
            drawLabel(ctx, m.lbl, 0, 0, m.major ? 14 : 10.5, m.red ? pal.acc : '#1B1D1F', 'center', true, SANS);
            ctx.restore();
          }
        });

        // Bold central VU typography mark
        drawLabel(ctx, 'VU', pcx, wy + wh - 66, 38, '#1B1D1F', 'center', true, SANS);
        drawLabel(ctx, 'BRAUN STUDIO · dBm 600Ω', pcx, wy + wh - 34, 9.5, '#595449', 'center', true);

        // Pivoted physical tapered needle at -1.2 dB with cast drop shadow
        const nAng = angStart + 0.71 * (angEnd - angStart);
        const tipX = pcx + Math.cos(nAng) * (rMain + 8);
        const tipY = pcy + Math.sin(nAng) * (rMain + 8);
        // Cast shadow
        ctx.strokeStyle = 'rgba(0,0,0,0.22)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(pcx + 7, pcy + 4);
        ctx.lineTo(tipX + 7, tipY + 4);
        ctx.stroke();
        // Crisp needle shaft
        ctx.strokeStyle = '#141517';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(pcx, pcy);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();
        // Bright orange tip marker
        ctx.strokeStyle = pal.acc;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(pcx + Math.cos(nAng) * (rMain - 24), pcy + Math.sin(nAng) * (rMain - 24));
        ctx.lineTo(tipX, tipY);
        ctx.stroke();

        // Pivot shield semicircle at bottom of window
        ctx.beginPath();
        ctx.arc(pcx, wy + wh + 6, 32, Math.PI, 0);
        ctx.fillStyle = '#222426';
        ctx.fill();
        ctx.restore();

        // Lower dark bezel instrument tray: zero-adjust screw & channel badge
        drawScrew(ctx, mx + mw * 0.5, my + mh - 34, 11, 'slotted', true, 0.35);
        drawLabel(ctx, 'ZERO ADJ', mx + mw * 0.5 + 24, my + mh - 34, 9.5, '#9BA0A6', 'left', true);
        drawLed(ctx, mx + 64, my + mh - 34, 5.5, pal.acc, true, true);
        drawLabel(ctx, 'PEAK +3dB', mx + 78, my + mh - 34, 9.5, '#C8C6BE', 'left', true);
        drawLabel(ctx, 'CH-01 L', mx + mw - 52, my + mh - 34, 10, '#C8C6BE', 'right', true);

        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-03 // BALLISTIC LEVEL METER');
      }
    },

    // ── 04 · Teenage Engineering OP-1 Synth Console (Light · center) ────────
    {
      id: 'ind_04', name: 'OP-1 Synth Console', family: 'te_synth', layout: 'center', pal: P.TE_CHALK,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // TOP HARDWARE DECK (y: 30..240): Speaker dot grille + OLED strip + 4 TE Color Encoders!
        drawRecessedBay(ctx, U, 34, 34, 532, 200, 12, '#DDE0DA', false);

        // Left drilled acoustic speaker circle matrix
        const spCx = 94, spCy = 128;
        for (let gy = -42; gy <= 42; gy += 11) {
          for (let gx = -42; gx <= 42; gx += 11) {
            if (Math.hypot(gx, gy) <= 44) {
              ctx.beginPath();
              ctx.arc(spCx + gx, spCy + gy, 2.3, 0, Math.PI * 2);
              ctx.fillStyle = '#33363A';
              ctx.fill();
            }
          }
        }
        drawLabel(ctx, 'OP-1 // FIELD', 54, 198, 9.5, '#53585E', 'left', true);

        // Miniature crisp dark OLED display window with geometric stepped waveform
        const ox = 160, oy = 56, ow = 152, oh = 94;
        drawRecessedBay(ctx, U, ox, oy, ow, oh, 6, '#121518', true);
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 1;
        for (let x = ox + 19; x < ox + ow; x += 19) {
          ctx.beginPath(); ctx.moveTo(x, oy + 6); ctx.lineTo(x, oy + oh - 6); ctx.stroke();
        }
        // Multi-colored crisp synth graphic lines (cyan, green, orange)
        ctx.strokeStyle = '#3CC7F4'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i <= 30; i++) {
          const px = ox + 10 + (i / 30) * (ow - 20);
          const py = oy + 46 + Math.sin(i * 0.45) * 20 * (i > 6 && i < 24 ? 1 : 0.35);
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.strokeStyle = '#FF5C26'; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(ox + 12, oy + 76); ctx.lineTo(ox + 48, oy + 76);
        ctx.lineTo(ox + 68, oy + 32); ctx.lineTo(ox + 104, oy + 58); ctx.lineTo(ox + 140, oy + 58);
        ctx.stroke();
        drawLabel(ctx, 'SYNTH · PULSE', ox + 10, oy + 16, 8.5, '#A0F0B8', 'left', true);
        drawLabel(ctx, '124 BPM', ox + ow - 10, oy + 16, 8.5, '#F2F3EE', 'right', true);
        ctx.restore();

        // 4 iconic color-coded TE rotary encoders (blue, sage-green, warm white, bright orange)
        const encColors = ['#2988D1', '#389668', '#EAEAE4', '#F25019'];
        const encTags = ['FREQ', 'MOD', 'ENV', 'DRIVE'];
        encColors.forEach((col, i) => {
          const ex = 348 + i * 56, ey = 104;
          // Recessed socket ring
          ctx.beginPath(); ctx.arc(ex, ey, 23, 0, Math.PI * 2);
          ctx.fillStyle = '#C4C7C1'; ctx.fill();
          // Shadow
          ctx.beginPath(); ctx.arc(ex + 2, ey + 4, 19, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fill();
          // Colored shaft cylinder
          ctx.beginPath(); ctx.arc(ex, ey, 19, 0, Math.PI * 2);
          ctx.fillStyle = col; ctx.fill();
          ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 1.2; ctx.stroke();
          // Top cap bevel + index notch
          ctx.beginPath(); ctx.arc(ex, ey, 12, 0, Math.PI * 2);
          ctx.fillStyle = U.adjustHex(col, 14); ctx.fill();
          const ang = -2.1 + i * 0.9;
          ctx.strokeStyle = i === 2 ? '#1A1C1E' : '#FFFFFF';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(ex + Math.cos(ang) * 4, ey + Math.sin(ang) * 4);
          ctx.lineTo(ex + Math.cos(ang) * 14, ey + Math.sin(ang) * 14);
          ctx.stroke();
          drawLabel(ctx, encTags[i], ex, ey + 34, 8.5, '#4A4F55', 'center', true);
        });

        // 4 tiny tactile mode buttons under OLED
        for (let b = 0; b < 4; b++) {
          const bx = 160 + b * 39;
          drawRaisedBlock(ctx, U, bx, 168, 32, 32, 6, b === 0 ? '#F25019' : '#F3F4EF', false, 3);
          ctx.beginPath(); ctx.arc(bx + 16, 184, 5, 0, Math.PI * 2);
          ctx.strokeStyle = b === 0 ? '#FFF' : '#33363A'; ctx.lineWidth = 1.5; ctx.stroke();
        }
        // Mini LED meter strip under encoders
        for (let m = 0; m < 5; m++) {
          drawLed(ctx, 354 + m * 36, 184, 4.5, m === 4 ? '#F25019' : '#389668', m < 4, false);
        }

        // BOTTOM HARDWARE DECK (y: 516..724): Sculpted Chiclet Keyboard Matrix!
        drawRecessedBay(ctx, U, 34, 514, 532, 206, 12, '#CFD2CC', false);
        // Upper black-key row (shifted tactile chiclet caps)
        const blackIdx = [0, 1, 3, 4, 5, 7, 8];
        for (let k = 0; k < 10; k++) {
          const kx = 54 + k * 50;
          if (blackIdx.includes(k)) {
            drawRaisedBlock(ctx, U, kx + 18, 532, 38, 68, 7, '#2A2D31', true, 4);
            ctx.fillStyle = 'rgba(255,255,255,0.18)';
            ctx.fillRect(kx + 28, 540, 18, 2.5);
          }
        }
        // Lower white-key chiclet row (10 crisp ivory keys)
        for (let k = 0; k < 10; k++) {
          const kx = 48 + k * 51;
          const isAcc = k === 0;
          drawRaisedBlock(ctx, U, kx, 614, 44, 88, 7, isAcc ? '#EAEBE6' : '#F8F8F4', false, 4);
          if (isAcc) {
            ctx.beginPath(); ctx.arc(kx + 22, 682, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = '#F25019'; ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(24,26,28,0.18)';
            ctx.fillRect(kx + 16, 686, 12, 2);
          }
        }

        drawSafeZoneRail(ctx, 'center', pal, U, 'MOD-04 // PORTABLE SYNTHESIZER');
      }
    },

    // ── 05 · LED Dot-Matrix Display Panel (Dark · top_right) ────────────────
    {
      id: 'ind_05', name: 'LED Dot-Matrix', family: 'led_matrix', layout: 'top_right', pal: P.ANODIZED_BLACK,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top_right', pal, U, 'MOD-05 // 16x8 MATRIX BUS');

        // Left full-height machined satin-aluminum control bus rail (x: 24..106)
        drawRaisedBlock(ctx, U, 24, 34, 82, 688, 8, '#D5D9DD', false, 5);
        drawScrew(ctx, 65, 56, 7.5, 'hex', false);
        drawScrew(ctx, 65, 700, 7.5, 'hex', false);
        for (let i = 0; i < 6; i++) {
          const ly = 112 + i * 38;
          drawLed(ctx, 48, ly, 4.8, i === 0 ? pal.acc : (i < 4 ? pal.acc2 : '#E5B842'), i < 5, false);
          drawLabel(ctx, `B0${i + 1}`, 62, ly, 9, '#22262A', 'left', true);
        }
        // Vertical recessed ventilation slots on lower-left aluminum rail
        for (let sy = 368; sy <= 640; sy += 16) {
          drawRecessedBay(ctx, U, 38, sy, 54, 7, 3, '#1B1E22', true);
        }

        // Main Lower CNC Brushed-Aluminum Bezel + Smoked-Glass 16x8 LED Dot-Matrix Module (x: 128..568, y: 282..722)
        const mx = 128, my = 282, mw = 440, mh = 440;
        drawRaisedBlock(ctx, U, mx, my, mw, mh, 10, '#C8CDD2', false, 6);
        for (const [sx, sy] of [[mx + 18, my + 18], [mx + mw - 18, my + 18], [mx + 18, my + mh - 18], [mx + mw - 18, my + mh - 18]]) {
          drawScrew(ctx, sx, sy, 6.5, 'hex', false);
        }
        drawLabel(ctx, 'MATRIX ARRAY · 128-CH TELEMETRY', mx + 38, my + 20, 9.5, '#1D2126', 'left', true);
        drawLabel(ctx, 'SYNC 60Hz', mx + mw - 38, my + 20, 9.5, '#D44214', 'right', true);

        // Smoked dark inner display bay (upper 16x8 matrix + lower secondary 16x4 readout)
        const gx = mx + 22, gy = my + 42, gw = mw - 44, gh = 232;
        drawRecessedBay(ctx, U, gx, gy, gw, gh, 6, '#0B0D0F', true);

        const cols = 16, rows = 8;
        const dx = (gw - 28) / cols, dy = (gh - 24) / rows;
        const barH = [3, 5, 7, 6, 4, 8, 7, 5, 3, 6, 8, 6, 4, 5, 7, 3];
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            const cx = gx + 14 + (c + 0.5) * dx;
            const cy = gy + 12 + (r + 0.5) * dy;
            const fromBot = rows - 1 - r;
            const lit = fromBot < barH[c];
            const isPeak = fromBot === barH[c] - 1;
            const col = isPeak && barH[c] >= 7 ? '#FF5A24' : (fromBot >= 5 ? '#F29F24' : '#4FB3A5');
            ctx.beginPath();
            ctx.arc(cx, cy, 7.6, 0, Math.PI * 2);
            ctx.fillStyle = lit ? col : '#1C2024';
            ctx.fill();
            ctx.strokeStyle = 'rgba(0,0,0,0.65)';
            ctx.lineWidth = 1.2;
            ctx.stroke();
            if (lit) {
              ctx.beginPath();
              ctx.arc(cx - 2.2, cy - 2.2, 2.1, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(255,255,255,0.65)';
              ctx.fill();
            }
          }
        }

        // Lower crisp matrix status strip (16x4 binary register block)
        const sx = mx + 22, sy = my + 292, sw = mw - 44, sh = 104;
        drawRecessedBay(ctx, U, sx, sy, sw, sh, 6, '#0D0F12', true);
        for (let c = 0; c < 16; c++) {
          for (let r = 0; r < 4; r++) {
            const px = sx + 14 + c * ((sw - 28) / 16);
            const py = sy + 14 + r * 20;
            const on = ((c * 7 + r * 13) % 5 === 0) || (r === 1 && c < 10);
            ctx.fillStyle = on ? (r === 0 ? pal.acc : '#E5C158') : '#1E2226';
            U.drawRoundedRect(ctx, px + 2, py, 16, 12, 2);
            ctx.fill();
          }
        }
        drawLabel(ctx, 'REG 0x4F · CRC OK · 5.00V DC', mx + 36, my + mh - 20, 9.5, '#8F969E', 'left');
      }
    },

    // ── 06 · IBM 80-Column Vintage Punch Card (Light · top_right) ───────────
    {
      id: 'ind_06', name: 'IBM 80-Col Punch', family: 'ibm_punch_card', layout: 'top_right', pal: P.IBM_MANILA,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U, { paper: true });

        // Authentic upper-left diagonal corner index cut! (dark reveal behind cut corner)
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(118, 0); ctx.lineTo(0, 118); ctx.closePath();
        ctx.fillStyle = '#25221C';
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.28)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(118, 0); ctx.lineTo(0, 118); ctx.stroke();
        ctx.restore();

        // Left vertical field column & IBM card registration mark
        drawLabel(ctx, 'IBM 5081', 36, 152, 11, pal.acc, 'left', true);
        drawLabel(ctx, '80-COL', 36, 172, 10, pal.muted, 'left', true);
        U.drawMicroBarcode(ctx, 36, 194, 64, 34, U.rgba(pal.ink, 0.72), 606);

        drawSafeZoneRail(ctx, 'top_right', pal, U, 'MOD-06 // FORTRAN DATA CARD');

        // Main Precision Punched 80-Column Matrix Area (y: 280..722)
        const mx = 34, my = 282, mw = 532, mh = 438;
        ctx.strokeStyle = U.rgba(pal.ink, 0.35);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(mx, my, mw, mh);

        // Top column header band with column numbers 01..40 (2x macro clarity)
        ctx.fillStyle = U.rgba(pal.acc2, 0.12);
        ctx.fillRect(mx + 1, my + 1, mw - 2, 28);
        ctx.strokeStyle = U.rgba(pal.ink, 0.28);
        ctx.beginPath(); ctx.moveTo(mx, my + 29); ctx.lineTo(mx + mw, my + 29); ctx.stroke();

        const cols = 32, rows = 12;
        const padL = 32, padR = 14, padT = 40, padB = 34;
        const cw = (mw - padL - padR) / cols;
        const rh = (mh - padT - padB) / rows;
        const rowLabels = ['Y', 'X', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

        // Field vertical dividers (authentic IBM program fields)
        ctx.strokeStyle = U.rgba(pal.acc, 0.42);
        ctx.lineWidth = 1.2;
        for (const fc of [6, 14, 24]) {
          const fx = mx + padL + fc * cw;
          ctx.beginPath(); ctx.moveTo(fx, my); ctx.lineTo(fx, my + mh - 24); ctx.stroke();
        }
        drawLabel(ctx, 'STMT NO.', mx + padL + 3 * cw, my + 15, 8.5, pal.acc2, 'center', true);
        drawLabel(ctx, 'OPCODE', mx + padL + 10 * cw, my + 15, 8.5, pal.acc2, 'center', true);
        drawLabel(ctx, 'OPERAND / DATA FIELD', mx + padL + 19 * cw, my + 15, 8.5, pal.acc2, 'center', true);
        drawLabel(ctx, 'SEQ ID', mx + padL + 28 * cw, my + 15, 8.5, pal.acc2, 'center', true);

        // Row labels & precision punched rectangular holes
        for (let r = 0; r < rows; r++) {
          const ry = my + padT + (r + 0.5) * rh;
          drawLabel(ctx, rowLabels[r], mx + 16, ry, 10, U.rgba(pal.ink, 0.55), 'center', true);
        }

        // Deterministic realistic Hollerith code punch pattern (1-2 punches per column!)
        for (let c = 0; c < cols; c++) {
          const cx = mx + padL + c * cw;
          // Column digit ticks at bottom
          if ((c + 1) % 4 === 0 || c === 0) {
            drawLabel(ctx, String(c + 1).padStart(2, '0'), cx + cw * 0.5, my + mh - 14, 8.5, U.rgba(pal.ink, 0.5), 'center');
          }
          const primaryRow = 2 + Math.floor(rng() * 10);
          const zoneRow = rng() < 0.62 ? Math.floor(rng() * 3) : -1;
          for (let r = 0; r < rows; r++) {
            const py = my + padT + r * rh;
            if (r === primaryRow || r === zoneRow) {
              // Real clean punched rectangular aperture with crisp recessed bevel!
              ctx.fillStyle = '#201D18';
              ctx.fillRect(cx + 2.5, py + 4, cw - 5, rh - 8);
              ctx.strokeStyle = 'rgba(255,255,255,0.4)';
              ctx.lineWidth = 0.8;
              ctx.strokeRect(cx + 2.5, py + 4, cw - 5, rh - 8);
            } else {
              // Printed tiny faint row digit printed on uncut card stock
              drawLabel(ctx, rowLabels[r], cx + cw * 0.5, py + rh * 0.5, 8, U.rgba(pal.ink, 0.25), 'center');
            }
          }
        }
      }
    },

    // ── 07 · Green Phosphor CRT Oscilloscope (Dark · bottom) ────────────────
    {
      id: 'ind_07', name: 'CRT Oscilloscope', family: 'oscilloscope', layout: 'bottom', pal: P.CRT_PHOSPHOR,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Tektronix-465 / HP classic brushed-aluminum upper instrument faceplate (y: 44..456)
        const bx = 38, by = 44, bw = 524, bh = 408;
        drawRaisedBlock(ctx, U, bx, by, bw, bh, 12, '#CED5D0', false, 7);

        // Left main CRT Viewport (w: 364, h: 332)
        const vx = bx + 22, vy = by + 28, vw = 360, vh = 324;
        drawRecessedBay(ctx, U, vx, vy, vw, vh, 24, '#07120C', true, '#18241D');

        ctx.save();
        U.drawRoundedRect(ctx, vx + 3, vy + 3, vw - 6, vh - 6, 21);
        ctx.clip();

        // Subtle CRT deep dark emerald screen tint (flat & crisp, NO giant glowing orb!)
        const bg = ctx.createLinearGradient(vx, vy, vx, vy + vh);
        bg.addColorStop(0, '#0A1C13');
        bg.addColorStop(0.5, '#07140D');
        bg.addColorStop(1, '#050F0A');
        ctx.fillStyle = bg;
        ctx.fillRect(vx, vy, vw, vh);

        // Precision 10x8 etched graticule grid
        const cols = 10, rows = 8;
        const gw = vw / cols, gh = vh / rows;
        ctx.strokeStyle = 'rgba(92,214,140,0.22)';
        ctx.lineWidth = 1;
        for (let c = 1; c < cols; c++) {
          ctx.beginPath(); ctx.moveTo(vx + c * gw, vy); ctx.lineTo(vx + c * gw, vy + vh); ctx.stroke();
        }
        for (let r = 1; r < rows; r++) {
          ctx.beginPath(); ctx.moveTo(vx, vy + r * gh); ctx.lineTo(vx + vw, vy + r * gh); ctx.stroke();
        }
        // Center hairline calibration sub-ticks (5 per division)
        ctx.strokeStyle = 'rgba(92,214,140,0.48)';
        ctx.lineWidth = 1.2;
        const mcx = vx + vw * 0.5, mcy = vy + vh * 0.5;
        ctx.beginPath(); ctx.moveTo(vx, mcy); ctx.lineTo(vx + vw, mcy); ctx.moveTo(mcx, vy); ctx.lineTo(mcx, vy + vh); ctx.stroke();
        for (let x = vx; x <= vx + vw; x += gw / 5) {
          ctx.beginPath(); ctx.moveTo(x, mcy - 4); ctx.lineTo(x, mcy + 4); ctx.stroke();
        }
        for (let y = vy; y <= vy + vh; y += gh / 5) {
          ctx.beginPath(); ctx.moveTo(mcx - 4, y); ctx.lineTo(mcx + 4, y); ctx.stroke();
        }

        // Trace 1: Ultra-crisp Lissajous 3:2 harmonic figure
        const drawTrace = (fn, col, w1, w2) => {
          ctx.strokeStyle = U.rgba(col, 0.26);
          ctx.lineWidth = w2;
          ctx.beginPath(); fn(); ctx.stroke();
          ctx.strokeStyle = col;
          ctx.lineWidth = w1;
          ctx.beginPath(); fn(); ctx.stroke();
        };
        drawTrace(() => {
          for (let i = 0; i <= 320; i++) {
            const t = (i / 320) * Math.PI * 2;
            const px = mcx + Math.sin(3 * t + 0.42) * (vw * 0.37);
            const py = mcy + Math.sin(2 * t) * (vh * 0.34);
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
        }, '#5BFF99', 2.4, 7);

        // Trace 2: Secondary crisp phase-reference damped carrier along lower half
        drawTrace(() => {
          for (let i = 0; i <= 180; i++) {
            const u = i / 180;
            const px = vx + 16 + u * (vw - 32);
            const py = vy + vh * 0.78 + Math.sin(u * Math.PI * 10) * 24 * Math.exp(-Math.abs(u - 0.5) * 2.4);
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
        }, '#D9C852', 1.6, 4.5);

        // Crisp on-screen measurement telemetry
        drawLabel(ctx, 'CH1 2.00V/DIV', vx + 14, vy + 18, 9.5, '#73F2A5', 'left', true);
        drawLabel(ctx, 'XY · 1.50kHz', vx + vw - 14, vy + 18, 9.5, '#73F2A5', 'right', true);
        ctx.restore();

        // Right Control Column: Rotary Timebase + Volts/Div + Twin BNC Connectors on silver faceplate!
        const cx = bx + 452;
        drawLabel(ctx, 'TIME/DIV', cx, by + 42, 9.5, '#1D2C23', 'center', true);
        // Step rotary knob 1
        const drawMiniKnob = (kx, ky, kr, ang, accDot) => {
          ctx.beginPath(); ctx.arc(kx, ky, kr + 9, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(20,34,26,0.28)'; ctx.lineWidth = 1; ctx.stroke();
          for (let t = 0; t < 10; t++) {
            const a = -Math.PI * 1.2 + (t / 9) * Math.PI * 1.4;
            ctx.beginPath();
            ctx.moveTo(kx + Math.cos(a) * (kr + 5), ky + Math.sin(a) * (kr + 5));
            ctx.lineTo(kx + Math.cos(a) * (kr + 11), ky + Math.sin(a) * (kr + 11));
            ctx.strokeStyle = 'rgba(20,34,26,0.62)'; ctx.stroke();
          }
          ctx.beginPath(); ctx.arc(kx + 2, ky + 4, kr, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0,0,0,0.26)'; ctx.fill();
          ctx.beginPath(); ctx.arc(kx, ky, kr, 0, Math.PI * 2);
          ctx.fillStyle = '#24352C'; ctx.fill();
          ctx.strokeStyle = '#6B8B77'; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.beginPath(); ctx.arc(kx, ky, kr * 0.62, 0, Math.PI * 2);
          ctx.fillStyle = '#15201A'; ctx.fill();
          ctx.strokeStyle = accDot; ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(kx, ky);
          ctx.lineTo(kx + Math.cos(ang) * (kr - 3), ky + Math.sin(ang) * (kr - 3));
          ctx.stroke();
        };
        drawMiniKnob(cx, by + 92, 26, -0.8, '#38E07B');
        drawLabel(ctx, 'VOLTS/DIV', cx, by + 150, 9.5, '#1D2C23', 'center', true);
        drawMiniKnob(cx, by + 198, 26, -2.1, '#D9A738');

        // Twin metallic BNC input jacks
        const drawBnc = (jx, jy, tag) => {
          ctx.beginPath(); ctx.arc(jx, jy, 17, 0, Math.PI * 2);
          ctx.fillStyle = '#EEF2EF'; ctx.fill();
          ctx.strokeStyle = '#243029'; ctx.lineWidth = 1.5; ctx.stroke();
          // Locking bayonet lugs
          ctx.fillRect(jx - 21, jy - 2.5, 42, 5);
          ctx.beginPath(); ctx.arc(jx, jy, 11, 0, Math.PI * 2);
          ctx.fillStyle = '#141B17'; ctx.fill();
          ctx.beginPath(); ctx.arc(jx, jy, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = '#E5B84B'; ctx.fill();
          drawLabel(ctx, tag, jx, jy + 26, 9, '#1D2C23', 'center', true);
        };
        drawBnc(cx, by + 276, 'CH-1 IN');
        drawBnc(cx, by + 340, 'CH-2 IN');

        // Bottom bezel strip under CRT
        drawLabel(ctx, 'TEK-465B · 100MHz DUAL TRACE', vx + 6, by + bh - 24, 10, '#1D2C23', 'left', true);
        drawLed(ctx, vx + vw - 14, by + bh - 24, 4.5, '#25B860', true, false);
        drawLabel(ctx, 'TRIG', vx + vw - 28, by + bh - 24, 9.5, '#1D2C23', 'right', true);

        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-07 // CATHODE RAY TRACE');
      }
    },

    // ── 08 · Modular Eurorack Patch Bay (Dark · top) ────────────────────────
    {
      id: 'ind_08', name: 'Eurorack Patch', family: 'eurorack_patch', layout: 'top', pal: P.EURORACK_MIDNIGHT,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top', pal, U, 'MOD-08 // 3U EURORACK MATRIX');

        // Main 3U Brushed Raw-Silver Aluminum Eurorack Module Faceplate (Doepfer / Intellijel style!) (y: 280..726)
        const px = 38, py = 282, pw = 524, ph = 442;
        drawRaisedBlock(ctx, U, px, py, pw, ph, 8, '#D8DDE2', false, 6);

        // Top & bottom brushed steel Eurorack mounting rails + M3 screws
        ctx.fillStyle = '#A6AEB6';
        ctx.fillRect(px, py, pw, 22);
        ctx.fillRect(px, py + ph - 22, pw, 22);
        for (const sx of [px + 28, px + pw * 0.5, px + pw - 28]) {
          drawScrew(ctx, sx, py + 11, 6, 'phillips', false, 0.3);
          drawScrew(ctx, sx, py + ph - 11, 6, 'phillips', false, -0.4);
        }

        // Section dividers (VCO / VCF / ENV)
        const secW = pw / 3;
        ctx.strokeStyle = 'rgba(20,24,28,0.28)';
        ctx.lineWidth = 1.4;
        for (let s = 1; s < 3; s++) {
          ctx.beginPath(); ctx.moveTo(px + s * secW, py + 28); ctx.lineTo(px + s * secW, py + ph - 28); ctx.stroke();
        }
        const titles = ['01 · VCO', '02 · VCF', '03 · ENV/LFO'];
        titles.forEach((t, i) => {
          const tx = px + i * secW + secW * 0.5;
          drawLabel(ctx, t, tx, py + 44, 11, '#181C20', 'center', true);
          // 1 rotary attenuverter knob per section
          const ky = py + 100;
          ctx.beginPath(); ctx.arc(tx, ky, 28, 0, Math.PI * 2);
          ctx.fillStyle = '#181B20'; ctx.fill();
          ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1.5; ctx.stroke();
          // Matte black fluted pointer knob
          ctx.beginPath(); ctx.arc(tx, ky, 20, 0, Math.PI * 2);
          ctx.fillStyle = '#2B3038'; ctx.fill();
          const a = -2.2 + i * 1.1;
          ctx.strokeStyle = i === 0 ? pal.acc : (i === 1 ? pal.acc2 : '#E8C14F');
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(tx + Math.cos(a) * 4, ky + Math.sin(a) * 4);
          ctx.lineTo(tx + Math.cos(a) * 18, ky + Math.sin(a) * 18);
          ctx.stroke();
        });

        // 18 Precision Hex-Nut 3.5mm Patch Jack Sockets (6 cols x 3 rows)
        const jackLabels = [
          '1V/O', 'FM', 'PWM', 'CUT', 'RES', 'IN',
          'SIN', 'SAW', 'SQR', 'LPF', 'BPF', 'HPF',
          'GATE', 'TRIG', 'CLK', 'ENV', 'LFO', 'OUT'
        ];
        const jacks = [];
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 6; c++) {
            const jx = px + 54 + c * 83;
            const jy = py + 186 + r * 80;
            const idx = r * 6 + c;
            jacks.push({ x: jx, y: jy });
            // High-contrast inverted black silkscreen badge for outputs (authentic Eurorack convention!)
            const isOut = r === 1 || (r === 2 && c >= 3);
            if (isOut) {
              ctx.fillStyle = '#1B1F24';
              U.drawRoundedRect(ctx, jx - 22, jy + 22, 44, 15, 3);
              ctx.fill();
            }
            drawLabel(ctx, jackLabels[idx], jx, jy + 29.5, 8.5, isOut ? '#F2F4F7' : '#22262C', 'center', true);

            // Machined silver hex-nut jack socket
            ctx.beginPath();
            for (let k = 0; k < 6; k++) {
              const a = (k * Math.PI) / 3 + Math.PI / 6;
              const hx = jx + Math.cos(a) * 16.5;
              const hy = jy + Math.sin(a) * 16.5;
              if (k === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
            ctx.fillStyle = '#B8C0C8'; ctx.fill();
            ctx.strokeStyle = '#101215'; ctx.lineWidth = 1.4; ctx.stroke();

            // Inner chrome washer + dark 3.5mm jack bore
            ctx.beginPath(); ctx.arc(jx, jy, 11, 0, Math.PI * 2);
            ctx.fillStyle = '#D5DCE2'; ctx.fill();
            ctx.beginPath(); ctx.arc(jx, jy, 6.5, 0, Math.PI * 2);
            ctx.fillStyle = '#090B0D'; ctx.fill();
          }
        }

        // 5 Crisp Curved Colored Modular Patch Cables connecting jacks!
        const cables = [
          { from: 7,  to: 5,  col: '#FF5C28', sag: 92 },  // SAW -> VCF IN
          { from: 15, to: 3,  col: '#3CB8E8', sag: 118 }, // ENV -> CUT
          { from: 16, to: 2,  col: '#EFC242', sag: 132 }, // LFO -> PWM
          { from: 9,  to: 17, col: '#ECEBE3', sag: 78 },  // LPF -> OUT
          { from: 14, to: 12, col: '#52CC8A', sag: 56 },  // CLK -> GATE
        ];
        cables.forEach((cb) => {
          const p1 = jacks[cb.from], p2 = jacks[cb.to];
          const mx = (p1.x + p2.x) * 0.5;
          const my = Math.max(p1.y, p2.y) + cb.sag;
          // Cable cast shadow
          ctx.save();
          ctx.strokeStyle = 'rgba(0,0,0,0.45)';
          ctx.lineWidth = 9.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p1.x + 5, p1.y + 8);
          ctx.quadraticCurveTo(mx + 6, my + 12, p2.x + 5, p2.y + 8);
          ctx.stroke();
          // Cable main body
          ctx.strokeStyle = cb.col;
          ctx.lineWidth = 7.5;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.quadraticCurveTo(mx, my, p2.x, p2.y);
          ctx.stroke();
          // Specular highlight thread along cord
          ctx.strokeStyle = 'rgba(255,255,255,0.34)';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y - 1.5);
          ctx.quadraticCurveTo(mx, my - 2, p2.x, p2.y - 1.5);
          ctx.stroke();
          // Knurled plug boots at both endpoints
          for (const pt of [p1, p2]) {
            ctx.beginPath(); ctx.arc(pt.x, pt.y, 11, 0, Math.PI * 2);
            ctx.fillStyle = '#181B1F'; ctx.fill();
            ctx.strokeStyle = cb.col; ctx.lineWidth = 2.6; ctx.stroke();
            ctx.beginPath(); ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = cb.col; ctx.fill();
          }
          ctx.restore();
        });
      }
    },

    // ── 09 · Braun / Rams Speaker Grille Perforation Matrix (Light · bottom_right)
    {
      id: 'ind_09', name: 'Rams Grille', family: 'rams_grille', layout: 'bottom_right', pal: P.WARM_PLATINUM,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Stepped aluminum recessed acoustic speaker grille spanning upper-left & top 58%
        const gx = 36, gy = 38, gw = 528, gh = 420;
        drawRecessedBay(ctx, U, gx, gy, gw, gh, 10, '#D7D2C8', false);

        // Ultra-clean Dieter Rams precision drilled perforation matrix (22 x 17)
        const cols = 22, rows = 16;
        const padX = 28, padY = 26;
        const dx = (gw - padX * 2) / (cols - 1);
        const dy = (gh - padY * 2) / (rows - 1);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            // Subtle architectural acoustic gap framing a crisp upper-right emblem zone
            if (r < 3 && c > 16) continue;
            const px = gx + padX + c * dx;
            const py = gy + padY + r * dy;
            // Subtle bottom rim catchlight
            ctx.beginPath();
            ctx.arc(px, py + 0.9, 5.2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,0.55)';
            ctx.fill();
            // Deep acoustic drilled hole
            ctx.beginPath();
            ctx.arc(px, py, 5.1, 0, Math.PI * 2);
            ctx.fillStyle = '#242321';
            ctx.fill();
          }
        }

        // Minimalist Braun-style top-right acoustic badge inside reserved corner
        drawLed(ctx, gx + gw - 36, gy + 36, 5.5, pal.acc, true, false);
        drawLabel(ctx, 'L-450', gx + gw - 52, gy + 36, 12, '#22211F', 'right', true, SANS);
        drawLabel(ctx, '8Ω · HI-FI', gx + gw - 32, gy + 56, 8.5, '#5A554E', 'right', true);

        // Left vertical minimalist linear volume & tone slider column (x: 36..110, y: 486..712)
        drawRecessedBay(ctx, U, 36, 486, 74, 226, 8, '#D5D0C6', false);
        // Slotted fader track
        drawRecessedBay(ctx, U, 69, 514, 8, 166, 4, '#242321', true);
        for (let t = 0; t <= 8; t++) {
          const ty = 520 + t * 19.2;
          ctx.strokeStyle = 'rgba(27,25,23,0.45)';
          ctx.lineWidth = (t % 4 === 0) ? 1.8 : 1;
          ctx.beginPath();
          ctx.moveTo(50, ty); ctx.lineTo(62, ty);
          ctx.moveTo(84, ty); ctx.lineTo(96, ty);
          ctx.stroke();
        }
        // Iconic Rams matte charcoal rectangular thumb slider with bright orange index line
        drawRaisedBlock(ctx, U, 52, 566, 42, 24, 4, '#292A2C', true, 4);
        ctx.fillStyle = pal.acc;
        ctx.fillRect(54, 577, 38, 2.5);
        drawLabel(ctx, 'GAIN', 73, 697, 8.5, '#4A4640', 'center', true);

        drawSafeZoneRail(ctx, 'bottom_right', pal, U, 'MOD-09 // ACOUSTIC MATRIX');
      }
    },

    // ── 10 · Graphic Equalizer 8-Band Vertical Fader Bank (Dark · top) ──────
    {
      id: 'ind_10', name: '8-Band Graphic EQ', family: 'graphic_eq', layout: 'top', pal: P.CARBON_ORANGE,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top', pal, U, 'MOD-10 // OCTAVE EQUALIZER');

        // Main Dual-Zone Studio Equalizer Chassis Panel (Left 4 Low-Mid bands on Brushed Silver, Right 4 High bands on Matte Carbon!)
        const bx = 36, by = 282, bw = 528, bh = 442;
        drawRaisedBlock(ctx, U, bx, by, bw, bh, 10, '#222428', true, 6);
        // Left half bright machined silver aluminum bass/low-mid section (x: 46..300, y: 334..712)
        drawRaisedBlock(ctx, U, bx + 10, by + 50, bw * 0.5 - 14, bh - 62, 6, '#DCE0E4', false, 2);

        // Top dB calibration header & bypass indicator
        drawLabel(ctx, 'LOW / MID · +12dB', bx + 26, by + 26, 9.5, '#F0EFE8', 'left', true);
        drawLabel(ctx, 'EQ-80 DUAL ZONE', bx + bw - 48, by + 26, 9.5, pal.acc, 'right', true);
        drawLed(ctx, bx + bw - 26, by + 26, 4.8, pal.acc, true, true);

        // 0dB Center detent reference line spanning all 8 bands
        const topY = by + 74, botY = by + 372, midY = (topY + botY) * 0.5;
        ctx.strokeStyle = pal.acc;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(bx + 22, midY); ctx.lineTo(bx + bw - 22, midY); ctx.stroke();

        const freqs = ['63', '125', '250', '500', '1K', '2K', '4K', '16K'];
        const levels = [0.68, 0.78, 0.54, 0.36, 0.44, 0.64, 0.82, 0.58]; // 0 = -12dB, 1 = +12dB
        const colW = (bw - 56) / 8;

        freqs.forEach((fq, i) => {
          const cx = bx + 28 + (i + 0.5) * colW;
          const onSilver = i < 4;
          // Stepped calibration tick marks on both sides of slot
          for (let s = 0; s <= 12; s++) {
            const ty = topY + (s / 12) * (botY - topY);
            const maj = s % 3 === 0;
            ctx.strokeStyle = s === 6 ? pal.acc : (onSilver ? (maj ? '#181A1D' : 'rgba(24,26,29,0.38)') : (maj ? 'rgba(244,243,238,0.58)' : 'rgba(244,243,238,0.22)'));
            ctx.lineWidth = maj ? 1.5 : 1;
            ctx.beginPath();
            ctx.moveTo(cx - 18, ty); ctx.lineTo(cx - (maj ? 9 : 12), ty);
            ctx.moveTo(cx + (maj ? 9 : 12), ty); ctx.lineTo(cx + 18, ty);
            ctx.stroke();
          }

          // Deep recessed fader rail slot
          drawRecessedBay(ctx, U, cx - 5, topY - 4, 10, botY - topY + 8, 5, '#09090B', true);

          // Tactile machined slider cap positioned at level
          const capY = botY - levels[i] * (botY - topY);
          const isAccent = i === 1 || i === 6;
          // Cast shadow
          ctx.fillStyle = 'rgba(0,0,0,0.52)';
          U.drawRoundedRect(ctx, cx - 16, capY - 14 + 6, 36, 34, 4);
          ctx.fill();
          // Cap outer body
          drawRaisedBlock(ctx, U, cx - 18, capY - 16, 36, 32, 4, isAccent ? pal.acc : (onSilver ? '#26292E' : '#3C4048'), true, 0);
          // Concave sculpted finger groove
          ctx.fillStyle = isAccent ? '#C9440D' : '#181A1E';
          ctx.fillRect(cx - 16, capY - 6, 32, 12);
          // Razor crisp center white index line
          ctx.fillStyle = '#F5F4EE';
          ctx.fillRect(cx - 15, capY - 1.5, 30, 3);

          // Frequency label below rail
          drawLabel(ctx, fq, cx, by + bh - 34, 11, onSilver ? '#14171A' : '#E8E7E1', 'center', true);
          drawLabel(ctx, 'Hz', cx, by + bh - 18, 8, onSilver ? '#4E545C' : '#8A8D96', 'center');
        });
      }
    },

    // ── 11 · Vernier Caliper & Metric Ruler Scale (Light · center) ───────────
    {
      id: 'ind_11', name: 'Vernier Caliper', family: 'vernier_caliper', layout: 'center', pal: P.STEEL_MILL,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // TOP ASSEMBLY (y: 28..244): Machined Stainless Main Beam + Sliding Vernier Jaw!
        // Fixed left external jaw silhouette
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(36, 36); ctx.lineTo(106, 36); ctx.lineTo(106, 168);
        ctx.lineTo(74, 232); ctx.lineTo(36, 232); ctx.closePath();
        const jawG = ctx.createLinearGradient(36, 36, 110, 232);
        jawG.addColorStop(0, '#EDF0F2'); jawG.addColorStop(1, '#B3BCC2');
        ctx.fillStyle = jawG; ctx.fill();
        ctx.strokeStyle = '#3B444C'; ctx.lineWidth = 1.6; ctx.stroke();

        // Main horizontal metric beam running right across cover
        drawRaisedBlock(ctx, U, 92, 62, 480, 96, 3, '#DCE1E5', false, 5);
        // Engraved millimeter & centimeter ticks along lower edge of beam
        for (let mm = 0; mm <= 92; mm++) {
          const tx = 108 + mm * 4.9;
          const isCm = mm % 10 === 0;
          const isHalf = mm % 5 === 0;
          const th = isCm ? 28 : (isHalf ? 20 : 12);
          ctx.strokeStyle = '#181E24';
          ctx.lineWidth = isCm ? 1.8 : 1.1;
          ctx.beginPath(); ctx.moveTo(tx, 158); ctx.lineTo(tx, 158 - th); ctx.stroke();
          if (isCm) {
            drawLabel(ctx, String(mm), tx, 118, 11, '#181E24', 'center', true);
          }
        }
        // Upper imperial fractional inch rule
        for (let i = 0; i <= 48; i++) {
          const tx = 108 + i * 9.4;
          const maj = i % 8 === 0;
          ctx.strokeStyle = 'rgba(24,30,36,0.55)';
          ctx.lineWidth = maj ? 1.5 : 1;
          ctx.beginPath(); ctx.moveTo(tx, 62); ctx.lineTo(tx, 62 + (maj ? 20 : 10)); ctx.stroke();
        }

        // Sliding Vernier Carriage positioned at 36.4mm!
        const vx = 266;
        // Carriage lower clamping jaw
        ctx.beginPath();
        ctx.moveTo(vx, 158); ctx.lineTo(vx + 56, 158); ctx.lineTo(vx + 30, 232); ctx.lineTo(vx, 232); ctx.closePath();
        ctx.fillStyle = '#C7CFD5'; ctx.fill();
        ctx.strokeStyle = '#2B333A'; ctx.lineWidth = 1.5; ctx.stroke();

        // Carriage frame with beveled vernier reading window
        drawRaisedBlock(ctx, U, vx - 6, 48, 174, 128, 5, '#C0C8CE', false, 6);
        drawRecessedBay(ctx, U, vx + 10, 82, 142, 48, 3, '#E8ECEF', false);
        // Vernier 0.02mm scale ticks along beveled bottom edge of window
        for (let k = 0; k <= 20; k++) {
          const tx = vx + 18 + k * 6.2;
          const maj = k % 5 === 0;
          ctx.strokeStyle = k === 10 ? pal.acc : '#14191D';
          ctx.lineWidth = maj ? 1.7 : 1;
          ctx.beginPath(); ctx.moveTo(tx, 130); ctx.lineTo(tx, 130 - (maj ? 16 : 9)); ctx.stroke();
          if (maj) drawLabel(ctx, String(k / 2), tx, 102, 9.5, k === 10 ? pal.acc : '#14191D', 'center', true);
        }
        // Knurled locking thumb-screw atop carriage
        drawKnurlBand(ctx, vx + 68, 28, 34, 20, 4, '#9AA3AA', false, U);
        // Machined orange measurement callout between jaws
        drawDimArrow(ctx, 108, 208, vx - 2, 208, '36.40 mm', pal.acc, -12);
        ctx.restore();

        // BOTTOM ASSEMBLY (y: 518..724): Precision Stainless Depth-Rule & Tolerance Spec Plate!
        drawRaisedBlock(ctx, U, 36, 526, 528, 92, 4, '#DCE1E5', false, 5);
        // Recessed stainless engraved metric bar
        for (let m = 0; m <= 100; m++) {
          const tx = 54 + m * 4.9;
          const maj = m % 10 === 0;
          const mid = m % 5 === 0;
          ctx.strokeStyle = '#181E24';
          ctx.lineWidth = maj ? 1.8 : 1;
          ctx.beginPath(); ctx.moveTo(tx, 526); ctx.lineTo(tx, 526 + (maj ? 26 : (mid ? 18 : 10))); ctx.stroke();
          if (maj) drawLabel(ctx, String(m * 2), tx, 566, 10, '#181E24', 'center', true);
        }
        // Precision machined datum groove + orange reference cursor
        ctx.fillStyle = '#284E6B';
        ctx.fillRect(54, 588, 492, 12);
        ctx.fillStyle = pal.acc;
        ctx.fillRect(298, 526, 3, 92);

        // Lower calibration certificate strip
        drawRecessedBay(ctx, U, 36, 636, 528, 78, 6, '#C4CCD2', false);
        drawLabel(ctx, 'MITUTOYO-CLASS STAINLESS HARDENED · DIN 862', 56, 662, 10.5, '#14191D', 'left', true);
        drawLabel(ctx, 'GRADUATION: 0.02 mm · TEMP REF: 20°C · ±0.03 mm', 56, 688, 9.5, '#46515A', 'left');
        drawScrew(ctx, 540, 675, 9, 'slotted', false, -0.4);

        drawSafeZoneRail(ctx, 'center', pal, U, 'MOD-11 // METROLOGY GAUGE');
      }
    },

    // ── 12 · PCB Gold-Finger Edge Connector & Copper Trace Routing (Dark · bottom_right)
    {
      id: 'ind_12', name: 'PCB Gold-Finger', family: 'pcb_traces', layout: 'bottom_right', pal: P.PCB_EMERALD,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Top ENIG Gold-Finger Edge Connector Row (20 gleaming gold pads along y: 20..108)
        const padCount = 20;
        const px0 = 36, pw = 528;
        const step = pw / padCount;
        ctx.fillStyle = '#0B1D16';
        ctx.fillRect(px0 - 6, 18, pw + 12, 96);
        for (let i = 0; i < padCount; i++) {
          if (i === 13) continue; // Authentic keying notch cutout!
          const x = px0 + i * step + 2.5;
          const g = ctx.createLinearGradient(x, 22, x, 108);
          g.addColorStop(0, '#FCE49A'); g.addColorStop(0.5, '#E2B23C'); g.addColorStop(1, '#F8D978');
          ctx.fillStyle = g;
          U.drawRoundedRect(ctx, x, 22, step - 5, 86, 3);
          ctx.fill();
        }
        // Keying notch border
        ctx.fillStyle = '#07120E';
        ctx.fillRect(px0 + 13 * step + 1, 18, step - 2, 96);

        // Brushed Nickel-Silver RF EMI Shield Can mounted on upper-right PCB bay!
        drawRaisedBlock(ctx, U, 344, 140, 198, 174, 8, '#CFD8D6', false, 6);
        drawRecessedBay(ctx, U, 360, 156, 166, 142, 4, '#BCC7C4', false);
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 4; c++) {
            ctx.beginPath(); ctx.arc(386 + c * 38, 188 + r * 38, 6.5, 0, Math.PI * 2);
            ctx.fillStyle = '#1B2D26'; ctx.fill();
          }
        }
        drawLabel(ctx, 'RF SHIELD · CAN-01', 443, 286, 8.5, '#14241E', 'center', true);

        // Precision 45° Manhattan Copper Trace Bus Routing across upper zone (y: 102..474) & left rail (x: 24..116, y: 102..724)
        const drawVia = (vx, vy, r = 5.5) => {
          ctx.beginPath(); ctx.arc(vx, vy, r, 0, Math.PI * 2);
          ctx.fillStyle = '#E6B545'; ctx.fill();
          ctx.beginPath(); ctx.arc(vx, vy, r * 0.48, 0, Math.PI * 2);
          ctx.fillStyle = '#081410'; ctx.fill();
        };

        const tracePaths = [
          [[52, 96], [52, 686]],
          [[78, 96], [78, 410], [100, 432], [100, 686]],
          [[104, 96], [104, 210], [164, 270], [320, 270], [356, 234], [520, 234]],
          [[130, 96], [130, 194], [180, 244], [308, 244], [344, 208], [520, 208]],
          [[156, 96], [156, 178], [196, 218], [296, 218], [332, 182], [460, 182]],
          [[182, 96], [182, 152], [220, 190], [280, 190]],
          [[234, 96], [234, 146], [278, 146], [312, 112], [312, 156]],
          [[286, 96], [286, 158], [340, 158], [392, 106], [492, 106], [534, 148], [534, 412]],
          [[338, 96], [338, 134], [378, 134], [412, 168], [412, 342], [468, 398], [512, 398]],
          [[416, 96], [416, 142], [462, 142], [508, 188], [508, 362]],
          [[468, 96], [468, 124], [546, 124], [546, 444]],
          [[132, 314], [248, 314], [296, 362], [386, 362], [434, 410], [434, 456]],
          [[132, 336], [238, 336], [286, 384], [374, 384], [412, 422], [412, 456]],
          [[132, 358], [228, 358], [276, 406], [358, 406], [388, 436], [388, 456]],
          [[132, 380], [218, 380], [266, 428], [340, 428]],
        ];

        tracePaths.forEach((pts, idx) => {
          ctx.strokeStyle = idx % 3 === 0 ? '#E6B545' : '#3EB37E';
          ctx.lineWidth = idx < 2 ? 3.2 : 2.6;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          pts.forEach(([x, y], k) => (k === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
          ctx.stroke();
          drawVia(pts[pts.length - 1][0], pts[pts.length - 1][1], 5.5);
          if (pts.length > 2) drawVia(pts[1][0], pts[1][1], 4.2);
        });

        // Surface-mount ceramic white-top QFP chip silkscreen & pads in upper-mid left
        const qx = 152, qy = 248, qs = 126;
        drawRaisedBlock(ctx, U, qx, qy, qs, qs, 5, '#E4EAE6', false, 5);
        ctx.strokeStyle = '#E6B545'; ctx.lineWidth = 1.4;
        ctx.strokeRect(qx - 9, qy - 9, qs + 18, qs + 18);
        // Pin-1 circle & gold-plated SMD leads
        ctx.fillStyle = '#D94B1E';
        ctx.beginPath(); ctx.arc(qx + 18, qy + 18, 5, 0, Math.PI * 2); ctx.fill();
        for (let p = 0; p < 8; p++) {
          const off = 16 + p * 13.5;
          ctx.fillStyle = '#F2C95D';
          ctx.fillRect(qx + off, qy - 14, 5.5, 14);
          ctx.fillRect(qx + off, qy + qs, 5.5, 14);
          ctx.fillRect(qx - 14, qy + off, 14, 5.5);
          ctx.fillRect(qx + qs, qy + off, 14, 5.5);
        }
        drawLabel(ctx, 'U104', qx + qs * 0.5, qy + 54, 15, '#13261E', 'center', true);
        drawLabel(ctx, 'CERAMIC RISC-64', qx + qs * 0.5, qy + 76, 9, '#3D5C4E', 'center', true);

        // Silkscreen component footprints along left rail
        for (let r = 0; r < 5; r++) {
          const ry = 468 + r * 42;
          ctx.strokeStyle = 'rgba(238,245,238,0.45)'; ctx.lineWidth = 1.2;
          ctx.strokeRect(38, ry, 28, 16);
          ctx.fillStyle = '#E6B545';
          ctx.fillRect(36, ry + 3, 6, 10);
          ctx.fillRect(62, ry + 3, 6, 10);
          drawLabel(ctx, `R${10 + r}`, 78, ry + 8, 8.5, '#91B4A4', 'left');
        }
        // Mounting corner copper pad
        drawVia(52, 706, 11);

        drawSafeZoneRail(ctx, 'bottom_right', pal, U, 'MOD-12 // FR-4 REV.6 PCB');
      }
    },

    // ── 13 · Aviation Artificial Horizon / Attitude Indicator (Dark · bottom)
    {
      id: 'ind_13', name: 'Attitude Horizon', family: 'attitude_horizon', layout: 'bottom', pal: P.AVIATION_NAVY,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Square-chamfered brushed titanium-aluminum aircraft panel housing (y: 44..456)
        const bx = 94, by = 46, bs = 412;
        drawRaisedBlock(ctx, U, bx, by, bs, bs, 26, '#CBD3DC', false, 8);
        for (const [sx, sy] of [[bx + 28, by + 28], [bx + bs - 28, by + 28], [bx + 28, by + bs - 28], [bx + bs - 28, by + bs - 28]]) {
          drawScrew(ctx, sx, sy, 9, 'hex', false);
        }

        // Precision recessed square-rounded glass attitude display (NOT a glowing orb!)
        const vx = bx + 44, vy = by + 44, vs = bs - 88;
        const cx = vx + vs * 0.5, cy = vy + vs * 0.5;
        drawRecessedBay(ctx, U, vx, vy, vs, vs, 38, '#0D1520', true, '#182230');

        ctx.save();
        U.drawRoundedRect(ctx, vx + 3, vy + 3, vs - 6, vs - 6, 35);
        ctx.clip();

        // Rolled + pitched artificial horizon sky/ground split (14° bank, +4° nose-up)
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.24);
        ctx.translate(0, 16);
        // Bright aviation sky cerulean (flat matte, crisp!)
        ctx.fillStyle = '#4B9EDB';
        ctx.fillRect(-260, -260, 520, 260);
        // Aviation earth warm terracotta-sandstone
        ctx.fillStyle = '#9C6B43';
        ctx.fillRect(-260, 0, 520, 260);
        // Horizon white hairline
        ctx.strokeStyle = '#F5F7FA';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(260, 0); ctx.stroke();

        // Graduated pitch ladder bars (+20, +10, +5, -5, -10, -20)
        const pitches = [-20, -15, -10, -5, 5, 10, 15, 20];
        pitches.forEach((deg) => {
          const py = -deg * 5.2;
          const major = deg % 10 === 0;
          const hw = major ? 54 : 26;
          ctx.strokeStyle = '#F0F4F8';
          ctx.lineWidth = major ? 2.2 : 1.5;
          if (deg < 0) ctx.setLineDash([7, 5]); else ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(-hw, py); ctx.lineTo(-14, py);
          ctx.moveTo(14, py); ctx.lineTo(hw, py);
          ctx.stroke();
          ctx.setLineDash([]);
          if (major) {
            // End-hooks pointing toward horizon
            const hk = deg > 0 ? 7 : -7;
            ctx.beginPath();
            ctx.moveTo(-hw, py); ctx.lineTo(-hw, py + hk);
            ctx.moveTo(hw, py); ctx.lineTo(hw, py + hk);
            ctx.stroke();
            drawLabel(ctx, String(Math.abs(deg)), -hw - 16, py, 10, '#F0F4F8', 'center', true);
            drawLabel(ctx, String(Math.abs(deg)), hw + 16, py, 10, '#F0F4F8', 'center', true);
          }
        });
        ctx.restore();

        // Top fixed bank-angle degree scale (-60°..+60°)
        const bankAngles = [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60];
        bankAngles.forEach((deg) => {
          const a = -Math.PI * 0.5 + (deg * Math.PI) / 180;
          const r1 = vs * 0.455;
          const r0 = r1 - (deg % 30 === 0 ? 15 : 9);
          ctx.strokeStyle = deg === 0 ? pal.acc : '#F0F4F8';
          ctx.lineWidth = deg % 30 === 0 ? 2.4 : 1.4;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
          ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
          ctx.stroke();
        });
        // Orange sky-pointer triangle at current -14° bank
        const pa = -Math.PI * 0.5 - 0.24;
        ctx.save();
        ctx.translate(cx + Math.cos(pa) * (vs * 0.39), cy + Math.sin(pa) * (vs * 0.39));
        ctx.rotate(pa + Math.PI * 0.5);
        ctx.fillStyle = pal.acc;
        ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(8, 5); ctx.lineTo(-8, 5); ctx.closePath(); ctx.fill();
        ctx.restore();

        // Fixed crisp orange aircraft datum wings & center chevron
        ctx.fillStyle = pal.acc;
        ctx.strokeStyle = '#0D1520';
        ctx.lineWidth = 1.6;
        // Left & right wing bars
        ctx.fillRect(cx - 88, cy - 3.5, 56, 7); ctx.strokeRect(cx - 88, cy - 3.5, 56, 7);
        ctx.fillRect(cx - 39, cy - 3.5, 7, 16);
        ctx.fillRect(cx + 32, cy - 3.5, 56, 7); ctx.strokeRect(cx + 32, cy - 3.5, 56, 7);
        ctx.fillRect(cx + 32, cy - 3.5, 7, 16);
        // Center datum square
        ctx.fillRect(cx - 5, cy - 5, 10, 10); ctx.strokeRect(cx - 5, cy - 5, 10, 10);

        // Digital heading & pitch corner callouts inside bezel
        ctx.fillStyle = 'rgba(13,21,32,0.72)';
        ctx.fillRect(vx + 12, vy + vs - 34, 86, 22);
        ctx.fillRect(vx + vs - 98, vy + vs - 34, 86, 22);
        drawLabel(ctx, 'HDG 274°', vx + 55, vy + vs - 23, 10, '#64C2E8', 'center', true);
        drawLabel(ctx, 'ALT 18.4K', vx + vs - 55, vy + vs - 23, 10, '#F57B20', 'center', true);
        ctx.restore();

        // Bottom cage/pull knob on lower bevel of instrument casing
        drawLabel(ctx, 'PULL TO CAGE', bx + bs * 0.5, by + bs - 18, 9.5, '#1D2836', 'center', true);
        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-13 // GYRO HORIZON');
      }
    },

    // ── 14 · Vintage Rangefinder Camera Top Plate (Light · top) ─────────────
    {
      id: 'ind_14', name: 'Rangefinder Top', family: 'rangefinder_camera', layout: 'top', pal: P.LEICA_CHROME,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top', pal, U, 'MOD-14 // M-MOUNT RANGEFINDER');

        // Architectural Overhead Elevation of Classic Leica M Top Plate (y: 332..694)
        // Protruding front lens barrel silhouette at top of camera deck
        drawRaisedBlock(ctx, U, 206, 294, 188, 66, 6, '#232528', true, 0);
        drawKnurlBand(ctx, 214, 304, 172, 22, 5, '#303338', true, U);
        // Red bayonet mount alignment pip + distance scale strip
        ctx.fillStyle = pal.acc;
        ctx.beginPath(); ctx.arc(300, 344, 4.5, 0, Math.PI * 2); ctx.fill();
        drawLabel(ctx, '50mm  1:1.4  SUMMILUX', 300, 332, 8.5, '#D4D6D2', 'center', true);

        // Main rounded-end machined satin-chrome camera top plate
        const cx = 42, cy = 354, cw = 516, ch = 224;
        drawRaisedBlock(ctx, U, cx, cy, cw, ch, 108, '#E6E7E3', false, 10);
        // Crisp inner machined top deck bevel
        ctx.strokeStyle = 'rgba(20,22,24,0.22)';
        ctx.lineWidth = 1.6;
        U.drawRoundedRect(ctx, cx + 10, cy + 10, cw - 20, ch - 20, 98);
        ctx.stroke();

        // Left: Machined Film Rewind Crank Assembly
        const rx = 128, ry = 466;
        ctx.beginPath(); ctx.arc(rx, ry, 46, 0, Math.PI * 2);
        ctx.fillStyle = '#D0D2CE'; ctx.fill();
        ctx.strokeStyle = '#5A5D61'; ctx.lineWidth = 1.5; ctx.stroke();
        // Knurled rewind knob
        ctx.beginPath(); ctx.arc(rx, ry, 34, 0, Math.PI * 2);
        ctx.fillStyle = '#E8E9E6'; ctx.fill();
        ctx.strokeStyle = '#33363A'; ctx.lineWidth = 1.4; ctx.stroke();
        // Folding lever arm
        drawRaisedBlock(ctx, U, rx - 8, ry - 48, 16, 52, 8, '#B8BBB7', false, 3);
        ctx.beginPath(); ctx.arc(rx, ry - 38, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = '#25272A'; ctx.fill();

        // Center: Precision Recessed Accessory Cold/Hot Shoe
        const hx = 244, hy = 408, hw = 112, hh = 116;
        drawRecessedBay(ctx, U, hx, hy, hw, hh, 6, '#C2C4C0', false);
        // Steel spring rails left & right
        drawRaisedBlock(ctx, U, hx + 8, hy + 8, 22, hh - 16, 3, '#E8E9E6', false, 2);
        drawRaisedBlock(ctx, U, hx + hw - 30, hy + 8, 22, hh - 16, 3, '#E8E9E6', false, 2);
        // Center flash sync brass contact
        ctx.beginPath(); ctx.arc(hx + hw * 0.5, hy + hh * 0.5, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#D2AA48'; ctx.fill();
        ctx.strokeStyle = '#383A3E'; ctx.lineWidth = 1.2; ctx.stroke();

        // Right-mid: Engraved Shutter Speed Dial (1000..B)
        const sx = 414, sy = 446;
        ctx.beginPath(); ctx.arc(sx, sy, 48, 0, Math.PI * 2);
        ctx.fillStyle = '#25272A'; ctx.fill();
        ctx.strokeStyle = '#75787C'; ctx.lineWidth = 2; ctx.stroke();
        const speeds = ['1000', '500', '250', '125', '60', '30', '15', 'B'];
        speeds.forEach((sp, i) => {
          const a = (i / speeds.length) * Math.PI * 2 - Math.PI * 0.5;
          drawLabel(ctx, sp, sx + Math.cos(a) * 32, sy + Math.sin(a) * 32, 9, sp === '60' ? pal.acc : '#F0F1EE', 'center', true);
        });
        ctx.beginPath(); ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fillStyle = '#3B3E42'; ctx.fill();
        // Fixed red index dot on top plate
        ctx.fillStyle = pal.acc;
        ctx.beginPath(); ctx.arc(sx, sy - 56, 3.8, 0, Math.PI * 2); ctx.fill();

        // Far-Right: Iconic Curved Film Advance Lever + Shutter Release Collar + Frame Counter!
        const ax = 486, ay = 492;
        ctx.save();
        ctx.strokeStyle = '#222427'; ctx.lineWidth = 18; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 44, ay + 46, ax - 18, ay + 82); ctx.stroke();
        ctx.strokeStyle = '#3A3D42'; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 44, ay + 46, ax - 18, ay + 82); ctx.stroke();
        ctx.restore();
        // Chrome shutter button & threaded cable-release hole
        ctx.beginPath(); ctx.arc(ax, ay, 24, 0, Math.PI * 2);
        ctx.fillStyle = '#D5D7D4'; ctx.fill();
        ctx.strokeStyle = '#33363A'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(ax, ay, 13, 0, Math.PI * 2);
        ctx.fillStyle = '#F2F3F0'; ctx.fill();
        ctx.beginPath(); ctx.arc(ax, ay, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#181A1C'; ctx.fill();
        // Tiny recessed frame counter window showing '24'
        drawRecessedBay(ctx, U, 444, 524, 34, 24, 4, '#181A1C', true);
        drawLabel(ctx, '24', 461, 536, 11, '#F2F0EA', 'center', true);

        // Signature iconic red Leica dot & serial engraving below camera silhouette
        ctx.beginPath(); ctx.arc(82, 656, 14, 0, Math.PI * 2);
        ctx.fillStyle = pal.acc; ctx.fill();
        drawLabel(ctx, 'M6', 82, 656.5, 10, '#FAF8F5', 'center', true, SANS);
        drawLabel(ctx, 'WETZLAR · NR. 1748290 · 1/1000s FOCAL PLANE', 110, 650, 10.5, '#1D1F21', 'left', true);
        drawLabel(ctx, 'OPTICAL RANGEFINDER BASELINE 69.25mm · 0.72x', 110, 670, 9.5, '#585C60', 'left');
        // Bottom vulcanite leatherette subtle texture bar
        ctx.fillStyle = '#25272A';
        ctx.fillRect(42, 696, 516, 18);
      }
    },

    // ── 15 · Nixie Tube / 7-Segment Frequency Counter (Dark · center) ───────
    {
      id: 'ind_15', name: 'Nixie Freq Counter', family: 'nixie_counter', layout: 'center', pal: P.NIXIE_OBSIDIAN,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // TOP DISPLAY BAY (y: 36..244): Brushed Champagne-Silver Surround Bezel + 6-Digit Warm Orange Nixie Window!
        drawRaisedBlock(ctx, U, 36, 38, 528, 202, 10, '#D8D1C5', false, 6);
        drawRecessedBay(ctx, U, 52, 56, 496, 140, 8, '#0D0B0A', true, '#241F1C');

        // Fine hexagonal/crosshatched anode wire mesh texture behind the 6 glass tubes
        ctx.save();
        U.drawRoundedRect(ctx, 54, 58, 492, 136, 6);
        ctx.clip();
        ctx.strokeStyle = 'rgba(255,180,120,0.06)';
        ctx.lineWidth = 1;
        for (let x = 54; x < 546; x += 10) {
          ctx.beginPath(); ctx.moveTo(x, 58); ctx.lineTo(x + 40, 194); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x + 40, 58); ctx.lineTo(x, 194); ctx.stroke();
        }
        // Individual vertical tube glass dividers + crisp 7-segment warm neon numerals: 04.820
        const digits = ['0', '4', '8', '2', '0', '5'];
        digits.forEach((d, i) => {
          const tx = 66 + i * 74;
          // Glass tube capsule subtle frame
          ctx.strokeStyle = 'rgba(255,215,180,0.12)';
          ctx.lineWidth = 1.2;
          U.drawRoundedRect(ctx, tx, 68, 62, 114, 14);
          ctx.stroke();
          // Subtle glass specular highlight strip
          ctx.fillStyle = 'rgba(255,245,230,0.04)';
          ctx.fillRect(tx + 7, 74, 6, 102);

          // Crisp 7-segment digit (NO blurry orb — clean warm amber-orange segments!)
          draw7Seg(ctx, tx + 11, 82, 40, 86, d, '#FF7E2B', 'rgba(255,126,43,0.09)');
        });
        // Crisp decimal point after 2nd digit
        ctx.beginPath(); ctx.arc(206, 166, 5.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FF8A38'; ctx.fill();

        // Unit badges along right edge of window
        drawLabel(ctx, 'MHz', 524, 96, 14, '#FF8A38', 'center', true, SANS);
        drawLabel(ctx, 'kHz', 524, 128, 11, 'rgba(255,180,130,0.25)', 'center', true, SANS);
        drawLabel(ctx, 'GATE', 524, 162, 9.5, '#E8B84B', 'center', true);
        ctx.restore();

        // Under-display calibration strip on brushed champagne surround
        drawLabel(ctx, 'HP-5326A · 50MHz UNIVERSAL COUNTER', 60, 218, 9.5, '#1F1B18', 'left', true);
        drawLed(ctx, 496, 218, 4.5, '#FF7A29', true, false);
        drawLabel(ctx, 'OVEN', 540, 218, 9, '#9C4810', 'right', true);

        // BOTTOM CONTROL MODULE (y: 514..724): Brushed Champagne Aluminum Deck + Dark Pushbuttons + BNC!
        drawRaisedBlock(ctx, U, 36, 514, 528, 206, 10, '#D8D1C5', false, 6);

        // Left: 5 push-button range selectors (0.01s .. 10s)
        const gates = ['10ms', '0.1s', '1.0s', '10s', 'HOLD'];
        gates.forEach((gt, i) => {
          const bx = 56 + i * 54, by = 560;
          const active = i === 2;
          drawRaisedBlock(ctx, U, bx, by, 44, 52, 5, active ? pal.acc : '#282421', true, active ? 1 : 4);
          drawLabel(ctx, gt, bx + 22, by + 26, 9.5, active ? '#151210' : '#F2EBE2', 'center', true);
          drawLabel(ctx, `S${i + 1}`, bx + 22, by - 14, 8.5, '#3E3832', 'center', true);
        });

        // Lower-left micro timing scale bar
        drawRecessedBay(ctx, U, 56, 642, 260, 48, 5, '#1A1614', true);
        for (let t = 0; t <= 20; t++) {
          const tx = 70 + t * 11.6;
          ctx.strokeStyle = t === 12 ? pal.acc : 'rgba(246,239,230,0.42)';
          ctx.lineWidth = t % 5 === 0 ? 1.8 : 1;
          ctx.beginPath(); ctx.moveTo(tx, 678); ctx.lineTo(tx, 678 - (t % 5 === 0 ? 20 : 11)); ctx.stroke();
        }
        drawLabel(ctx, 'TRIGGER LEVEL · ±2.5V', 186, 653, 8.5, '#D4C5B6', 'center', true);

        // Right: Precision Rotary Attenuator + Brass/Steel BNC Jack
        const kx = 394, ky = 616;
        ctx.beginPath(); ctx.arc(kx, ky, 44, 0, Math.PI * 2);
        ctx.fillStyle = '#221E1B'; ctx.fill();
        ctx.strokeStyle = '#6E6359'; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.arc(kx, ky, 30, 0, Math.PI * 2);
        ctx.fillStyle = '#3A3430'; ctx.fill();
        ctx.strokeStyle = '#FF7A29'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + 18, ky - 20); ctx.stroke();
        drawLabel(ctx, 'ATTEN ×10', kx, ky + 62, 9, '#24201C', 'center', true);

        // BNC coaxial input port on far right
        const bx = 502, by = 616;
        ctx.beginPath(); ctx.arc(bx, by, 26, 0, Math.PI * 2);
        ctx.fillStyle = '#EFECE5'; ctx.fill();
        ctx.strokeStyle = '#3A3430'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = '#B8AEA4';
        ctx.fillRect(bx - 31, by - 3.5, 62, 7);
        ctx.beginPath(); ctx.arc(bx, by, 17, 0, Math.PI * 2);
        ctx.fillStyle = '#171412'; ctx.fill();
        ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#E8B84B'; ctx.fill();
        drawLabel(ctx, 'INPUT A 1MΩ', bx, by + 62, 9, '#24201C', 'center', true);

        drawSafeZoneRail(ctx, 'center', pal, U, 'MOD-15 // NIXIE CHRONOMETER');
      }
    },

    // ── 16 · Reel-to-Reel Tape Recorder Twin Aluminum Spools (Light · bottom)
    {
      id: 'ind_16', name: 'Reel-to-Reel Twin', family: 'reel_to_reel', layout: 'bottom', pal: P.ANODIZED_CHAMPAGNE,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Recessed upper brushed deck housing twin 10.5" NAB aluminum reels (y: 38..466)
        drawRecessedBay(ctx, U, 32, 38, 536, 424, 10, '#CFC6B3', false);

        const drawNabReel = (cx, cy, outerR, tapeR, rot) => {
          ctx.save();
          // Reel drop shadow
          ctx.beginPath(); ctx.arc(cx + 4, cy + 7, outerR, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fill();

          // Magnetic tape pack visible behind spoke cutouts
          ctx.beginPath(); ctx.arc(cx, cy, tapeR, 0, Math.PI * 2);
          ctx.fillStyle = '#2B221D'; ctx.fill();

          // Machined anodized aluminum outer flange with 3 classic NAB radial cutouts
          ctx.beginPath();
          ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
          const rg = ctx.createLinearGradient(cx - outerR, cy - outerR, cx + outerR, cy + outerR);
          rg.addColorStop(0, '#F0ECE2'); rg.addColorStop(0.5, '#CBC4B6'); rg.addColorStop(1, '#E6E0D3');
          ctx.fillStyle = rg;
          ctx.fill();
          ctx.strokeStyle = '#6E6659'; ctx.lineWidth = 2; ctx.stroke();

          // 3 bold trapezoidal/sector spoke cutouts revealing coiled tape underneath
          for (let s = 0; s < 3; s++) {
            const a1 = rot + s * ((Math.PI * 2) / 3) + 0.16;
            const a2 = rot + (s + 1) * ((Math.PI * 2) / 3) - 0.16;
            ctx.beginPath();
            ctx.arc(cx, cy, outerR - 14, a1, a2);
            ctx.arc(cx, cy, 46, a2, a1, true);
            ctx.closePath();
            ctx.fillStyle = '#261E19'; ctx.fill();
            // Tape spool ring highlights inside cutout
            ctx.save();
            ctx.clip();
            ctx.beginPath(); ctx.arc(cx, cy, tapeR, 0, Math.PI * 2);
            ctx.fillStyle = '#332822'; ctx.fill();
            ctx.beginPath(); ctx.arc(cx, cy, outerR - 12, 0, Math.PI * 2);
            ctx.strokeStyle = '#CFC6B3'; ctx.lineWidth = Math.max(1, (outerR - tapeR) * 2); ctx.stroke();
            ctx.restore();
            ctx.strokeStyle = '#6E6659'; ctx.lineWidth = 1.4; ctx.stroke();
          }

          // Center NAB 3-prong precision machined hub lock
          ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2);
          ctx.fillStyle = '#222324'; ctx.fill();
          ctx.strokeStyle = '#B83D1B'; ctx.lineWidth = 2.4; ctx.stroke();
          ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2);
          ctx.fillStyle = '#E6E1D6'; ctx.fill();
          for (let p = 0; p < 3; p++) {
            const pa = rot + p * ((Math.PI * 2) / 3);
            ctx.fillStyle = '#222324';
            ctx.save();
            ctx.translate(cx + Math.cos(pa) * 14, cy + Math.sin(pa) * 14);
            ctx.rotate(pa);
            ctx.fillRect(-4, -3, 11, 6);
            ctx.restore();
          }
          ctx.restore();
        };

        const rY = 186;
        drawNabReel(170, rY, 122, 108, 0.35);
        drawNabReel(430, rY, 122, 82, 1.15);

        // Dark magnetic tape ribbon path running from left reel around tension rollers & head block to right reel!
        ctx.save();
        ctx.strokeStyle = '#241B16';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(68, 224);
        ctx.lineTo(94, 386);
        ctx.lineTo(222, 404);
        ctx.lineTo(378, 404);
        ctx.lineTo(506, 386);
        ctx.lineTo(510, 222);
        ctx.stroke();

        // Precision machined chrome tape guide rollers & pinch roller
        for (const [rx, ry, rr] of [[96, 382, 16], [164, 398, 12], [436, 398, 12], [504, 382, 16]]) {
          ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2);
          ctx.fillStyle = '#E8ECEE'; ctx.fill();
          ctx.strokeStyle = '#4A463E'; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.beginPath(); ctx.arc(rx, ry, rr * 0.38, 0, Math.PI * 2);
          ctx.fillStyle = '#2A2927'; ctx.fill();
        }
        // Rubber pinch roller on right side of head block
        ctx.beginPath(); ctx.arc(402, 412, 19, 0, Math.PI * 2);
        ctx.fillStyle = '#1E1F21'; ctx.fill();
        ctx.beginPath(); ctx.arc(402, 412, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#D5D8DA'; ctx.fill();

        // Center machined aluminum Magnetic Head Cover Block
        drawRaisedBlock(ctx, U, 224, 336, 152, 92, 6, '#333436', true, 5);
        ctx.fillStyle = pal.acc;
        ctx.fillRect(224, 336, 152, 6);
        drawLabel(ctx, 'REVOX A77', 300, 366, 13, '#F2EFE6', 'center', true, SANS);
        drawLabel(ctx, '15 IPS · 2-TRACK MASTER', 300, 388, 9, '#B5B0A4', 'center', true);
        drawScrew(ctx, 240, 410, 5.5, 'slotted', true);
        drawScrew(ctx, 360, 410, 5.5, 'slotted', true);
        ctx.restore();

        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-16 // 1/4-INCH ANALOG DECK');
      }
    },

    // ── 17 · Mechanical Toggle Switch Bank (Dark · top_right) ───────────────
    {
      id: 'ind_17', name: 'Toggle Switch Bank', family: 'toggle_bank', layout: 'top_right', pal: P.TOGGLE_BUNKER,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top_right', pal, U, 'MOD-17 // TACTICAL BUS PANEL');

        // Left vertical circuit breaker & bus strip (x: 24..108, y: 34..722)
        drawRecessedBay(ctx, U, 24, 34, 84, 688, 8, '#161915', true);
        drawLabel(ctx, '28V DC', 66, 62, 10, pal.acc2, 'center', true);
        for (let b = 0; b < 5; b++) {
          const by = 112 + b * 116;
          // Recessed circular circuit breaker button
          ctx.beginPath(); ctx.arc(66, by, 22, 0, Math.PI * 2);
          ctx.fillStyle = '#2A2E28'; ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.5; ctx.stroke();
          ctx.beginPath(); ctx.arc(66, by, 14, 0, Math.PI * 2);
          ctx.fillStyle = b === 2 ? pal.acc : '#141713'; ctx.fill();
          drawLabel(ctx, `${(b + 1) * 5}A`, 66, by, 9, '#F1F2EC', 'center', true);
          drawLabel(ctx, `CB-0${b + 1}`, 66, by + 34, 8.5, '#8F968C', 'center', true);
        }

        // Main Lower Satin-Silver Tactical Steel 6-Toggle Guarded Switch Bank (x: 132..568, y: 286..722)
        const sx = 132, sy = 286, sw = 436, sh = 436;
        drawRaisedBlock(ctx, U, sx, sy, sw, sh, 10, '#CDD2C9', false, 6);
        for (const [rx, ry] of [[sx + 18, sy + 18], [sx + sw - 18, sy + 18], [sx + 18, sy + sh - 18], [sx + sw - 18, sy + sh - 18]]) {
          drawScrew(ctx, rx, ry, 7, 'slotted', false, 0.4);
        }

        const swNames = ['MAIN', 'AUX-1', 'HYD-A', 'COMMS', 'GYRO', 'ARM'];
        const swState = [true, true, false, true, false, true]; // true = UP/ON

        // 2 rows x 3 heavy-duty bat-handle toggle switches in U-guard rails
        for (let i = 0; i < 6; i++) {
          const col = i % 3, row = Math.floor(i / 3);
          const cx = sx + 84 + col * 134;
          const cy = sy + 122 + row * 194;
          const isOn = swState[i];
          const isArm = i === 5;

          // Recessed dark charcoal switch guard bay contrasting sharply on satin-silver plate!
          drawRecessedBay(ctx, U, cx - 50, cy - 72, 100, 144, 6, '#1E221D', true);
          // Raised steel U-guard rails flanking left & right of bat switch
          drawRaisedBlock(ctx, U, cx - 44, cy - 58, 9, 116, 4, '#DFE4DC', false, 3);
          drawRaisedBlock(ctx, U, cx + 35, cy - 58, 9, 116, 4, '#DFE4DC', false, 3);

          // Silkscreen ON / OFF + status LED
          drawLabel(ctx, 'ON', cx, cy - 58, 9, isOn ? '#F1F2EC' : '#6A7068', 'center', true);
          drawLabel(ctx, 'OFF', cx, cy + 58, 9, !isOn ? '#F1F2EC' : '#6A7068', 'center', true);
          drawLed(ctx, cx, cy - 82, 4.5, isArm ? pal.acc : '#34B85A', isOn, false);
          drawLabel(ctx, swNames[i], cx, cy + 84, 10.5, isArm ? '#C83B12' : '#1B1F19', 'center', true);

          if (isArm) {
            // Iconic red flip-up missile/arming safety cover!
            drawRaisedBlock(ctx, U, cx - 26, cy - 42, 52, 84, 5, '#D43F1C', true, 5);
            ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1.4;
            ctx.strokeRect(cx - 20, cy - 36, 40, 72);
            // Yellow hazard micro-stripes on cover tip
            ctx.fillStyle = '#F0C038';
            ctx.fillRect(cx - 20, cy + 20, 40, 10);
            drawLabel(ctx, 'SAFE', cx, cy - 6, 10, '#FAF7F0', 'center', true);
          } else {
            // Threaded hex mounting nut collar
            ctx.beginPath();
            for (let k = 0; k < 6; k++) {
              const a = (k * Math.PI) / 3;
              const px = cx + Math.cos(a) * 18, py = cy + Math.sin(a) * 18;
              if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fillStyle = '#BCC2BA'; ctx.fill();
            ctx.strokeStyle = '#141714'; ctx.lineWidth = 1.4; ctx.stroke();
            ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2);
            ctx.fillStyle = '#121512'; ctx.fill();

            // Cast shadow & tapered metallic chrome bat-handle lever
            const tipY = isOn ? cy - 36 : cy + 36;
            ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 12; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(cx + 5, cy + 4); ctx.lineTo(cx + 7, tipY + 6); ctx.stroke();

            const lg = ctx.createLinearGradient(cx - 8, cy, cx + 8, cy);
            lg.addColorStop(0, '#8A918A'); lg.addColorStop(0.45, '#F2F5F0'); lg.addColorStop(1, '#686F68');
            ctx.strokeStyle = lg; ctx.lineWidth = 10;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, tipY); ctx.stroke();
            // Rounded bat tip
            ctx.beginPath(); ctx.arc(cx, tipY, 7.5, 0, Math.PI * 2);
            ctx.fillStyle = '#E8ECE6'; ctx.fill();
            ctx.strokeStyle = '#4C524C'; ctx.lineWidth = 1; ctx.stroke();
          }
        }
      }
    },
  ];

  // Temporary store while appending plates 18..50
  window.__IND_PART = { P, W, H, MONO, SANS, fillChassis, drawRecessedBay, drawRaisedBlock, drawScrew, drawLed, drawLabel, drawKnurlBand, drawDimArrow, draw7Seg, drawInvoluteGear, drawSafeZoneRail, plates };
})();

(() => {
  'use strict';
  const { P, W, H, MONO, SANS, fillChassis, drawRecessedBay, drawRaisedBlock, drawScrew, drawLed, drawLabel, drawKnurlBand, drawDimArrow, draw7Seg, drawInvoluteGear, drawSafeZoneRail, plates } = window.__IND_PART;

  plates.push(

    // ── 18 · CAD Isometric Architectural Axonometric Blueprint (Dark · bottom_right)
    {
      id: 'ind_18', name: 'CAD Axonometric', family: 'cad_blueprint', layout: 'bottom_right', pal: P.PRUSSIAN_BLUEPRINT,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U, { paper: true, grain: 0.04 });

        // Fine cyanotype engineering drafting grid across whole plate (very subtle in bottom_right safe zone)
        ctx.save();
        ctx.strokeStyle = 'rgba(240,245,250,0.065)';
        ctx.lineWidth = 1;
        for (let x = 24; x < W - 20; x += 24) {
          ctx.beginPath(); ctx.moveTo(x, 24); ctx.lineTo(x, H - 24); ctx.stroke();
        }
        for (let y = 24; y < H - 20; y += 24) {
          ctx.beginPath(); ctx.moveTo(24, y); ctx.lineTo(W - 24, y); ctx.stroke();
        }
        // Formal ANSI/ISO blueprint border with coordinate grid zone markers (A-F / 1-6)
        ctx.strokeStyle = 'rgba(240,245,250,0.48)';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(22, 22, W - 44, H - 44);
        ctx.strokeStyle = 'rgba(240,245,250,0.22)';
        ctx.lineWidth = 1;
        ctx.strokeRect(28, 28, W - 56, H - 56);

        // Left vertical blueprint revision & projection strip (crisp pale-cyan engineering index bay!)
        ctx.fillStyle = '#DCE8F5';
        ctx.fillRect(28, 28, 80, H - 56);
        ctx.strokeStyle = '#F0F5FA'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(108, 28); ctx.lineTo(108, H - 28); ctx.stroke();
        drawLabel(ctx, 'PROJ', 68, 52, 9, '#23466E', 'center', true);
        drawLabel(ctx, 'ISO-30°', 68, 68, 10, '#0F2540', 'center', true);
        // Third-angle orthographic projection symbol
        ctx.strokeStyle = '#0F2540'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(46, 98); ctx.lineTo(66, 92); ctx.lineTo(66, 114); ctx.lineTo(46, 108); ctx.closePath();
        ctx.stroke();
        ctx.beginPath(); ctx.arc(84, 103, 10, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(84, 103, 5, 0, Math.PI * 2); ctx.stroke();

        // Revision table cells running down left column
        for (let r = 0; r < 5; r++) {
          const ry = 468 + r * 48;
          ctx.strokeStyle = 'rgba(15,37,64,0.32)';
          ctx.beginPath(); ctx.moveTo(28, ry); ctx.lineTo(108, ry); ctx.stroke();
          drawLabel(ctx, `R0${r + 1}`, 44, ry + 16, 9, '#C44A18', 'left', true);
          drawLabel(ctx, ['SCALE', '1:25', 'UNIT', 'MM', 'CHK'][r], 44, ry + 32, 8.5, '#132B47', 'left', true);
        }

        // Isometric 30° projection helper centered at (345, 250)
        const ox = 345, oy = 258;
        const iso = (x, y, z) => [
          ox + (x - y) * 0.866,
          oy + (x + y) * 0.5 - z
        ];
        const drawIsoBox = (x0, y0, z0, dx, dy, dz, shade = true, dashedBack = false) => {
          const p000 = iso(x0, y0, z0);
          const p100 = iso(x0 + dx, y0, z0);
          const p010 = iso(x0, y0 + dy, z0);
          const p110 = iso(x0 + dx, y0 + dy, z0);
          const p001 = iso(x0, y0, z0 + dz);
          const p101 = iso(x0 + dx, y0, z0 + dz);
          const p011 = iso(x0, y0 + dy, z0 + dz);
          const p111 = iso(x0 + dx, y0 + dy, z0 + dz);

          if (shade) {
            // Subtle architectural cyanotype tonal planes
            const poly = (pts, fill) => {
              ctx.beginPath();
              pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
              ctx.closePath();
              ctx.fillStyle = fill;
              ctx.fill();
            };
            poly([p001, p101, p111, p011], 'rgba(235,245,255,0.72)'); // crisp bright sunlit architectural top plane
            poly([p100, p110, p111, p101], 'rgba(130,185,232,0.44)'); // mid-lit right cyanotype elevation
            poly([p010, p110, p111, p011], 'rgba(20,56,96,0.65)');    // shaded deep blueprint left elevation
          }

          if (dashedBack) {
            ctx.setLineDash([5, 5]);
            ctx.strokeStyle = 'rgba(240,245,250,0.32)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p000[0], p000[1]); ctx.lineTo(p100[0], p100[1]);
            ctx.moveTo(p000[0], p000[1]); ctx.lineTo(p010[0], p010[1]);
            ctx.moveTo(p000[0], p000[1]); ctx.lineTo(p001[0], p001[1]);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          // Crisp visible outer architectural edges
          ctx.strokeStyle = '#F0F5FA';
          ctx.lineWidth = 1.7;
          const edges = [
            [p001, p101], [p101, p111], [p111, p011], [p011, p001],
            [p100, p110], [p110, p010],
            [p100, p101], [p110, p111], [p010, p011],
          ];
          ctx.beginPath();
          edges.forEach(([a, b]) => { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); });
          ctx.stroke();
        };

        // Multi-tiered Cantilevered Industrial Pavilion / Machine Chassis Assembly
        drawIsoBox(-120, -90, -70, 240, 180, 34, true, true);   // Heavy base plinth
        drawIsoBox(-95, -75, -36, 130, 150, 96, true, true);    // Main core housing
        drawIsoBox(35, -55, -36, 75, 110, 56, true, false);     // Right cantilevered bay
        drawIsoBox(-70, -50, 60, 145, 72, 48, true, true);      // Upper bridge deck
        drawIsoBox(-42, -32, 108, 48, 36, 36, true, false);     // Penthouse optical cupola

        // Structural cooling ribs on right face of main core
        ctx.strokeStyle = '#64C2E8';
        ctx.lineWidth = 1.2;
        for (let k = 0; k < 5; k++) {
          const a = iso(-95, -55 + k * 28, -28);
          const b = iso(-95, -55 + k * 28, 52);
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        }
        // Cutaway interior diagonal hatch on front-left stepped face
        const ha = iso(-65, 22, 66), hb = iso(68, 22, 66), hc = iso(68, 22, 102), hd = iso(-65, 22, 102);
        ctx.strokeStyle = 'rgba(242,164,58,0.85)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ha[0], ha[1]); ctx.lineTo(hb[0], hb[1]); ctx.lineTo(hc[0], hc[1]); ctx.lineTo(hd[0], hd[1]); ctx.closePath();
        ctx.stroke();

        // Witness extension lines & crisp CAD dimension arrows
        const d1 = iso(-120, 90, -70), d2 = iso(120, 90, -70);
        const d1o = [d1[0] - 18, d1[1] + 24], d2o = [d2[0] - 18, d2[1] + 24];
        ctx.strokeStyle = 'rgba(242,164,58,0.65)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(d1[0], d1[1]); ctx.lineTo(d1o[0], d1o[1]); ctx.moveTo(d2[0], d2[1]); ctx.lineTo(d2o[0], d2o[1]); ctx.stroke();
        drawDimArrow(ctx, d1o[0], d1o[1], d2o[0], d2o[1], '240.0 ±0.1', pal.acc, 14);

        const h1 = iso(120, -90, -70), h2 = iso(120, -90, 144);
        drawDimArrow(ctx, h1[0] + 26, h1[1], h2[0] + 26, h2[1], '214.0', pal.acc2, -24);

        // Leader callout pointing to cupola
        const tip = iso(-18, -14, 144);
        ctx.strokeStyle = '#F0F5FA'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.lineTo(tip[0] + 46, tip[1] - 28); ctx.lineTo(tip[0] + 132, tip[1] - 28); ctx.stroke();
        drawLabel(ctx, 'SECT A-A · AL-6061', tip[0] + 50, tip[1] - 38, 9.5, '#F2A43A', 'left', true);

        ctx.restore();
        drawSafeZoneRail(ctx, 'bottom_right', pal, U, 'MOD-18 // DWG NO. 409-CAD');
      }
    },

    // ── 19 · Thermal Receipt / Lab Strip-Chart Plotter Paper (Light · top_right)
    {
      id: 'ind_19', name: 'Strip-Chart Plotter', family: 'strip_chart', layout: 'top_right', pal: P.LAB_GRAPH_PAPER,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U, { paper: true, grain: 0.05 });

        // Left vertical dark machined aluminum tractor-feed platen rail + perforated paper sprocket strip (x: 0..88)
        ctx.fillStyle = '#242C31';
        ctx.fillRect(0, 0, 86, H);
        ctx.fillStyle = '#E6E2D5';
        ctx.fillRect(58, 0, 28, H);
        // Tear-off vertical micro-perforation seam at x=86
        ctx.strokeStyle = 'rgba(24,32,38,0.42)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(86, 0); ctx.lineTo(86, H); ctx.stroke();
        ctx.setLineDash([]);

        // Authentic punched circular tractor-feed sprocket holes + stainless guide roller pins
        for (let y = 26; y < H; y += 42) {
          ctx.beginPath(); ctx.arc(72, y, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = '#1E2429'; ctx.fill();
          ctx.beginPath(); ctx.arc(28, y, 5, 0, Math.PI * 2);
          ctx.fillStyle = '#8F9AA1'; ctx.fill();
        }
        drawLabel(ctx, 'HP-7100', 28, 378, 9, '#C83E2B', 'center', true);
        // Top-left dark pen carriage bar clamping chart feed above graph paper
        drawRaisedBlock(ctx, U, 102, 278, 466, 36, 4, '#242C31', true, 4);
        drawLabel(ctx, '3-CH THERMAL PEN CARRIAGE · 25 mm/min', 120, 296, 9, '#E8ECF0', 'left', true);
        drawLed(ctx, 548, 296, 4.5, '#C83E2B', true, true);
        drawSafeZoneRail(ctx, 'top_right', pal, U, 'MOD-19 // 3-PEN CHART RECORDER');

        // Lower Strip-Chart Recording Field (x: 102..570, y: 318..726)
        const cx = 104, cy = 318, cw = 462, ch = 402;
        ctx.fillStyle = '#FAF8F1';
        ctx.fillRect(cx, cy, cw, ch);
        ctx.strokeStyle = 'rgba(30,107,123,0.45)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(cx, cy, cw, ch);

        // Precision millimeter logarithmic/linear laboratory graph grid (subtle teal-cyan ink)
        const minor = 11, major = 55;
        for (let x = cx + minor; x < cx + cw; x += minor) {
          const isMaj = ((x - cx) % major) < 1;
          ctx.strokeStyle = isMaj ? 'rgba(30,107,123,0.30)' : 'rgba(30,107,123,0.11)';
          ctx.lineWidth = isMaj ? 1.2 : 0.7;
          ctx.beginPath(); ctx.moveTo(x, cy); ctx.lineTo(x, cy + ch); ctx.stroke();
        }
        for (let y = cy + minor; y < cy + ch; y += minor) {
          const isMaj = ((y - cy) % major) < 1;
          ctx.strokeStyle = isMaj ? 'rgba(30,107,123,0.30)' : 'rgba(30,107,123,0.11)';
          ctx.lineWidth = isMaj ? 1.2 : 0.7;
          ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx + cw, y); ctx.stroke();
        }

        // Calibration axis scale ticks on top & left of chart
        const scaleVals = ['0.0', '2.0', '4.0', '6.0', '8.0', '10.0'];
        scaleVals.forEach((v, i) => {
          const sy = cy + 28 + i * 76;
          drawLabel(ctx, v, cx + 8, sy, 8.5, '#1E6B7B', 'left', true);
        });

        // 3 Precision Multi-Channel Capillary Ink Pen Traces (vermilion, cobalt-teal, charcoal)
        const drawPen = (col, width, yBase, amp, freq, phase, spikeX) => {
          ctx.save();
          ctx.strokeStyle = col;
          ctx.lineWidth = width;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          for (let i = 0; i <= 180; i++) {
            const u = i / 180;
            const px = cx + 28 + u * (cw - 44);
            const spike = Math.exp(-Math.pow((u - spikeX) * 14, 2)) * (amp * 2.1);
            const noise = Math.sin(u * 67 + phase) * (amp * 0.25) + Math.cos(u * 131 + phase) * (amp * 0.14);
            const py = yBase - Math.sin(u * Math.PI * freq + phase) * amp - spike + noise;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.restore();
        };

        drawPen('#C83E2B', 2.4, cy + 124, 28, 3.2, 0.3, 0.38);  // CH-1 Thermal Sensor (Vermilion)
        drawPen('#1E6B7B', 2.2, cy + 258, 22, 5.0, 1.4, 0.66);  // CH-2 Pressure Transducer (Teal)
        drawPen('#1D242B', 1.9, cy + 368, 16, 7.5, 2.2, 0.24);  // CH-3 Reference Strain (Charcoal)

        // Pen legend badges & time-stamp stamp along chart bottom
        ctx.fillStyle = '#F2EFE7';
        ctx.fillRect(cx + 2, cy + ch - 30, cw - 4, 28);
        ctx.strokeStyle = 'rgba(24,32,38,0.22)';
        ctx.beginPath(); ctx.moveTo(cx, cy + ch - 30); ctx.lineTo(cx + cw, cy + ch - 30); ctx.stroke();
        drawLabel(ctx, '■ CH1: TEMP', cx + 14, cy + ch - 16, 9, '#C83E2B', 'left', true);
        drawLabel(ctx, '■ CH2: BAR', cx + 114, cy + ch - 16, 9, '#1E6B7B', 'left', true);
        drawLabel(ctx, '■ CH3: REF', cx + 210, cy + ch - 16, 9, '#1D242B', 'left', true);
        drawLabel(ctx, 'FEED 25mm/min · T+04:12', cx + cw - 12, cy + ch - 16, 8.5, '#505F6A', 'right', true);
      }
    },

    // ── 20 · Hard Drive Platter & Actuator Arm Assembly (Dark · bottom) ─────
    {
      id: 'ind_20', name: 'HDD Platter & Arm', family: 'hdd_assembly', layout: 'bottom', pal: P.ANODIZED_BLACK,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Opened Enterprise Bead-Blasted Cast-Aluminum Hard Drive Enclosure (y: 34..468)
        const bx = 42, by = 36, bw = 516, bh = 428;
        drawRaisedBlock(ctx, U, bx, by, bw, bh, 14, '#CBD1D7', false, 7);
        drawRecessedBay(ctx, U, bx + 18, by + 18, bw - 36, bh - 36, 10, '#121417', true);

        // Perimeter Torx/Hex lid bolts
        for (const [sx, sy] of [
          [bx + 28, by + 28], [bx + bw * 0.5, by + 26], [bx + bw - 28, by + 28],
          [bx + 28, by + bh - 28], [bx + bw - 28, by + bh - 28]
        ]) {
          drawScrew(ctx, sx, sy, 6.5, 'hex', false);
        }

        // Precision Machined Mirror-Silver Magnetic Platter (centered upper-left of chamber)
        const pcx = 248, pcy = 238, pR = 166;
        ctx.save();
        // Outer recessed chamber wall around platter
        ctx.beginPath(); ctx.arc(pcx, pcy, pR + 10, 0, Math.PI * 2);
        ctx.fillStyle = '#090B0D'; ctx.fill();

        // Conic/anisotropic metallic platter gradient (crisp geometric metallic wedges, NOT a glowing orb!)
        const pg = ctx.createLinearGradient(pcx - pR, pcy - pR, pcx + pR, pcy + pR);
        pg.addColorStop(0, '#D4D9DF');
        pg.addColorStop(0.26, '#8F969E');
        pg.addColorStop(0.5, '#EDF1F5');
        pg.addColorStop(0.76, '#7E858D');
        pg.addColorStop(1, '#C4CBD2');
        ctx.beginPath(); ctx.arc(pcx, pcy, pR, 0, Math.PI * 2);
        ctx.fillStyle = pg; ctx.fill();
        ctx.strokeStyle = '#F2F5F8'; ctx.lineWidth = 1.6; ctx.stroke();

        // Concentric etched servo tracks & landing zone boundary
        for (let r = 64; r < pR - 6; r += 12) {
          ctx.beginPath(); ctx.arc(pcx, pcy, r, 0, Math.PI * 2);
          ctx.strokeStyle = r === 76 ? U.rgba(pal.acc, 0.55) : 'rgba(20,24,28,0.16)';
          ctx.lineWidth = r === 76 ? 1.5 : 1;
          ctx.stroke();
        }

        // Center 6-screw CNC aluminum clamping hub & spindle motor shaft
        ctx.beginPath(); ctx.arc(pcx, pcy, 52, 0, Math.PI * 2);
        ctx.fillStyle = '#30343A'; ctx.fill();
        ctx.strokeStyle = '#9EA5AD'; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.arc(pcx, pcy, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#C4CBD2'; ctx.fill();
        ctx.beginPath(); ctx.arc(pcx, pcy, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#14171A'; ctx.fill();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3;
          drawScrew(ctx, pcx + Math.cos(a) * 37, pcy + Math.sin(a) * 37, 4.8, 'hex', true);
        }
        ctx.restore();

        // Voice-Coil Magnet Yoke & Pivoting Brushed Aluminum Actuator Arm Assembly (right side)
        const ax = 456, ay = 354;
        // Copper voice coil wedge rear section
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(-0.42);
        // Rear voice-coil neodymium housing plate
        drawRaisedBlock(ctx, U, -22, -46, 86, 92, 16, '#363A40', true, 4);
        ctx.strokeStyle = '#D98236'; ctx.lineWidth = 5;
        ctx.strokeRect(18, -28, 34, 56);

        // Tapered machined E-block actuator arm reaching onto platter surface!
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.moveTo(0, -24); ctx.lineTo(-164, -7); ctx.lineTo(-222, -3);
        ctx.lineTo(-222, 11); ctx.lineTo(-164, 15); ctx.lineTo(0, 32);
        ctx.closePath(); ctx.fill();

        const armG = ctx.createLinearGradient(0, -26, 0, 26);
        armG.addColorStop(0, '#E4E8EC'); armG.addColorStop(0.5, '#A9B0B8'); armG.addColorStop(1, '#7D848C');
        ctx.fillStyle = armG;
        ctx.beginPath();
        ctx.moveTo(0, -26); ctx.lineTo(-152, -11); ctx.lineTo(-152, 11); ctx.lineTo(0, 26);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#1A1C1E'; ctx.lineWidth = 1.4; ctx.stroke();

        // Weight-reduction triangular pocket milled into actuator arm
        ctx.fillStyle = '#181A1D';
        ctx.beginPath();
        ctx.moveTo(-44, -10); ctx.lineTo(-114, -5); ctx.lineTo(-114, 5); ctx.lineTo(-44, 10);
        ctx.closePath(); ctx.fill();

        // Stainless gimbal flexure & magnetic read/write head wedge tip
        ctx.fillStyle = '#D8DEE4';
        ctx.beginPath();
        ctx.moveTo(-152, -7); ctx.lineTo(-218, -2); ctx.lineTo(-218, 2); ctx.lineTo(-152, 7);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = pal.acc;
        ctx.fillRect(-222, -4, 9, 8);
        ctx.restore();

        // Precision pivot bearing cap over actuator axis
        ctx.beginPath(); ctx.arc(ax, ay, 24, 0, Math.PI * 2);
        ctx.fillStyle = '#C8CFD6'; ctx.fill();
        ctx.strokeStyle = '#141618'; ctx.lineWidth = 2; ctx.stroke();
        drawScrew(ctx, ax, ay, 11, 'hex', true);

        // Flexible orange Kapton ribbon cable routing from actuator to corner PCB connector
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(ax - 18, ay + 24); ctx.quadraticCurveTo(382, 424, 486, 426); ctx.stroke();
        ctx.strokeStyle = '#1A1C1E'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(ax - 18, ay + 24); ctx.quadraticCurveTo(382, 424, 486, 426); ctx.stroke();

        drawLabel(ctx, '15,000 RPM · 7.2µm FLY HEIGHT', 68, 434, 9.5, '#9BA0A6', 'left', true);
        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-20 // SERVO ACTUATOR');
      }
    },

    // ── 21 · Seismograph Drum & Stylus Arm (Dark · top) ─────────────────────
    {
      id: 'ind_21', name: 'Seismograph Drum', family: 'seismograph', layout: 'top', pal: P.SEISMO_CHARCOAL,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top', pal, U, 'MOD-21 // HELICORDER DRUM');

        // Heavy cast-iron laboratory seismograph base frame (y: 282..724)
        const fx = 34, fy = 284, fw = 532, fh = 436;
        drawRaisedBlock(ctx, U, fx, fy, fw, fh, 10, '#262A27', true, 6);

        // Left & right machined steel bearing pillow blocks supporting rotating drum shaft
        drawRaisedBlock(ctx, U, fx + 14, fy + 112, 34, 188, 6, '#3A403B', true, 4);
        drawRaisedBlock(ctx, U, fx + fw - 48, fy + 112, 34, 188, 6, '#3A403B', true, 4);
        drawScrew(ctx, fx + 31, fy + 132, 6, 'hex', true);
        drawScrew(ctx, fx + 31, fy + 280, 6, 'hex', true);
        drawScrew(ctx, fx + fw - 31, fy + 132, 6, 'hex', true);
        drawScrew(ctx, fx + fw - 31, fy + 280, 6, 'hex', true);

        // Brass drive gear & threaded leadscrew bar spanning top above cylinder
        ctx.fillStyle = '#9EA49D';
        ctx.fillRect(fx + 48, fy + 38, fw - 96, 12);
        for (let tx = fx + 52; tx < fx + fw - 52; tx += 5) {
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.fillRect(tx, fy + 38, 2, 12);
        }
        // Moving carriage collar on leadscrew holding stylus pivot
        drawRaisedBlock(ctx, U, 348, fy + 24, 58, 40, 5, '#C8B97E', false, 3);
        drawScrew(ctx, 377, fy + 44, 6.5, 'slotted', false);

        // Horizontal Rotating Cylindrical Chart Drum (x: 92..508, y: 374..606)
        const dx = 92, dy = 374, dw = 416, dh = 232;
        // Aluminum end flanges
        ctx.fillStyle = '#8A918B';
        ctx.fillRect(dx - 12, dy - 6, 14, dh + 12);
        ctx.fillRect(dx + dw - 2, dy - 6, 14, dh + 12);
        // Cylindrical shaded warm cream paper roll wrapped around drum
        const cylG = ctx.createLinearGradient(dx, dy, dx, dy + dh);
        cylG.addColorStop(0, '#B9B4A4');
        cylG.addColorStop(0.18, '#F0EBDC');
        cylG.addColorStop(0.45, '#F9F5E8');
        cylG.addColorStop(0.82, '#DDD6C3');
        cylG.addColorStop(1, '#9E998A');
        ctx.fillStyle = cylG;
        ctx.fillRect(dx, dy, dw, dh);
        ctx.strokeStyle = '#181B19'; ctx.lineWidth = 1.6;
        ctx.strokeRect(dx, dy, dw, dh);

        // Vertical time-minute baseline tick grid on drum paper
        ctx.strokeStyle = 'rgba(30,36,32,0.16)';
        ctx.lineWidth = 1;
        for (let x = dx + 26; x < dx + dw; x += 26) {
          ctx.beginPath(); ctx.moveTo(x, dy); ctx.lineTo(x, dy + dh); ctx.stroke();
        }

        // 6 Crisp Parallel Seismic Ink Trace Lines wrapping drum (with high-amplitude P/S-wave burst on line 4!)
        for (let row = 0; row < 6; row++) {
          const baseY = dy + 24 + row * 36;
          const isQuake = row === 3 || row === 4;
          ctx.strokeStyle = row === 3 ? '#D63D1F' : '#1E2421';
          ctx.lineWidth = row === 3 ? 2.1 : 1.3;
          ctx.beginPath();
          for (let i = 0; i <= 200; i++) {
            const u = i / 200;
            const px = dx + 4 + u * (dw - 8);
            let amp = 1.6 + Math.sin(u * 43 + row * 2) * 1.2;
            if (row === 3 && u > 0.34 && u < 0.78) {
              const env = Math.sin(((u - 0.34) / 0.44) * Math.PI);
              amp = 26 * env * Math.sin(u * 210);
            } else if (row === 4 && u > 0.16 && u < 0.46) {
              const env = Math.sin(((u - 0.16) / 0.30) * Math.PI);
              amp = 15 * env * Math.sin(u * 185);
            }
            const py = baseY + amp;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }

        // Fine balanced aluminum Stylus Arm reaching from top carriage down onto active seismic trace!
        ctx.save();
        ctx.strokeStyle = 'rgba(0,0,0,0.34)'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(382, fy + 64); ctx.lineTo(354, dy + 136); ctx.stroke();
        ctx.strokeStyle = '#D9DCD6'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(377, fy + 60); ctx.lineTo(349, dy + 132); ctx.stroke();
        // Vermilion ink nib tip resting on line 4
        ctx.beginPath(); ctx.arc(349, dy + 132, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = pal.acc; ctx.fill();
        ctx.restore();

        // Lower console readout bar under drum
        drawRecessedBay(ctx, U, fx + 24, fy + 346, fw - 48, 66, 6, '#141715', true);
        drawLabel(ctx, 'STN-KMT · Z-AXIS VERTICAL', fx + 44, fy + 368, 10.5, '#F1F3EC', 'left', true);
        drawLabel(ctx, 'GAIN ×1000 · 60mm/min · M5.4 EVENT', fx + 44, fy + 392, 9.5, '#C8B97E', 'left');
        drawLed(ctx, fx + fw - 48, fy + 379, 5.5, pal.acc, true, true);
      }
    },

    // ── 22 · Laboratory Decade Resistance Dial Box (Light · center) ─────────
    {
      id: 'ind_22', name: 'Decade Resistance', family: 'decade_box', layout: 'center', pal: P.PUTTY_BEIGE,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // TOP BAY (y: 34..248): 3 Precision Notched Bezel Rotary Decade Selector Dials (×1000Ω, ×100Ω, ×10Ω)
        drawRecessedBay(ctx, U, 34, 34, 532, 212, 10, '#C7BFA9', false);
        const decades = [
          { tag: '×1000 Ω', val: 4, col: '#1D1A16' },
          { tag: '×100 Ω',  val: 7, col: '#1D1A16' },
          { tag: '×10 Ω',   val: 2, col: pal.acc },
        ];
        decades.forEach((d, idx) => {
          const cx = 128 + idx * 172, cy = 134, R = 64;
          // 10 indexed detent scale positions around dial (0..9)
          for (let n = 0; n < 10; n++) {
            const a = -Math.PI * 0.5 + (n / 10) * Math.PI * 2;
            const r0 = R + 4, r1 = R + 12;
            ctx.strokeStyle = n === d.val ? pal.acc : '#3A342C';
            ctx.lineWidth = n === d.val ? 2.4 : 1.3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
            drawLabel(ctx, String(n), cx + Math.cos(a) * (R + 22), cy + Math.sin(a) * (R + 22), 10, n === d.val ? pal.acc : '#3A342C', 'center', true);
          }

          // Scalloped/notched fluted black Bakelite rotary selector wheel
          ctx.save();
          ctx.beginPath();
          for (let k = 0; k <= 60; k++) {
            const a = (k / 60) * Math.PI * 2;
            const rr = R - 10 + Math.cos(a * 10) * 5.5;
            const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = '#25221E'; ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.4; ctx.stroke();

          // Brushed aluminum center cap + engraved pointer bar aligned to d.val
          ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 2);
          ctx.fillStyle = '#DDD6C7'; ctx.fill();
          ctx.strokeStyle = '#4A443B'; ctx.lineWidth = 1.5; ctx.stroke();

          const pa = -Math.PI * 0.5 + (d.val / 10) * Math.PI * 2;
          ctx.strokeStyle = d.col === pal.acc ? pal.acc : '#1D1A16';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(cx - Math.cos(pa) * 14, cy - Math.sin(pa) * 14);
          ctx.lineTo(cx + Math.cos(pa) * 48, cy + Math.sin(pa) * 48);
          ctx.stroke();
          ctx.restore();

          drawLabel(ctx, d.tag, cx, 226, 10.5, '#1D1A16', 'center', true);
        });

        // BOTTOM BAY (y: 514..724): 3 Knurled Laboratory Binding Posts (+, -, GND) & Calibration Table!
        drawRecessedBay(ctx, U, 34, 514, 532, 208, 10, '#C7BFA9', false);
        const posts = [
          { lbl: 'HI (+)', col: '#C83B24', x: 118 },
          { lbl: 'LO (−)', col: '#22201D', x: 244 },
          { lbl: 'GUARD',  col: '#2B6E53', x: 370 },
        ];
        posts.forEach((p) => {
          const py = 594;
          // Insulated hex flange
          ctx.beginPath(); ctx.arc(p.x, py, 34, 0, Math.PI * 2);
          ctx.fillStyle = '#E8E2D4'; ctx.fill();
          ctx.strokeStyle = '#6A6357'; ctx.lineWidth = 1.5; ctx.stroke();
          // Shadow
          ctx.beginPath(); ctx.arc(p.x + 3, py + 5, 25, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0,0,0,0.24)'; ctx.fill();
          // Color-coded knurled binding post cap
          ctx.beginPath(); ctx.arc(p.x, py, 25, 0, Math.PI * 2);
          ctx.fillStyle = p.col; ctx.fill();
          // Fluted grip ticks around cap perimeter
          for (let g = 0; g < 16; g++) {
            const a = (g / 16) * Math.PI * 2;
            ctx.strokeStyle = 'rgba(255,255,255,0.24)'; ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(p.x + Math.cos(a) * 18, py + Math.sin(a) * 18);
            ctx.lineTo(p.x + Math.cos(a) * 24, py + Math.sin(a) * 24);
            ctx.stroke();
          }
          // Banana socket center brass sleeve
          ctx.beginPath(); ctx.arc(p.x, py, 9, 0, Math.PI * 2);
          ctx.fillStyle = '#D9B14C'; ctx.fill();
          ctx.beginPath(); ctx.arc(p.x, py, 5, 0, Math.PI * 2);
          ctx.fillStyle = '#151310'; ctx.fill();
          drawLabel(ctx, p.lbl, p.x, py + 52, 10.5, '#1D1A16', 'center', true);
        });

        // Right-side metal riveted resistance readout spec plaque
        drawRaisedBlock(ctx, U, 434, 540, 112, 152, 5, '#25221E', true, 3);
        drawLabel(ctx, 'SET VAL', 490, 566, 9, '#A89F90', 'center', true);
        drawLabel(ctx, '4,720', 490, 598, 22, '#F4EFE3', 'center', true);
        drawLabel(ctx, 'OHMS ±0.1%', 490, 624, 9, pal.acc, 'center', true);
        drawLabel(ctx, 'MAX 250V', 490, 656, 8.5, '#A89F90', 'center');
        drawScrew(ctx, 448, 552, 4.5, 'slotted', true);
        drawScrew(ctx, 532, 678, 4.5, 'slotted', true);

        drawSafeZoneRail(ctx, 'center', pal, U, 'MOD-22 // GENERAL RADIO 1433');
      }
    },

    // ── 23 · Industrial Shipping Container Corrugation & Stencil (Light · bottom_right)
    {
      id: 'ind_23', name: 'ISO Container Spec', family: 'shipping_container', layout: 'bottom_right', pal: P.SAFETY_SAND,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Bold Vertical Corrugated Steel Channels across top 60% (y: 26..464) & left steel frame (x: 22..114, y: 26..730)
        const drawRibZone = (x, y, w, h) => {
          ctx.save();
          ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
          const pitch = 38;
          for (let rx = x; rx < x + w; rx += pitch) {
            // Left bevel catchlight
            ctx.fillStyle = '#F2ECDB';
            ctx.fillRect(rx, y, 7, h);
            // Outer ridge flat
            ctx.fillStyle = '#DDD5BE';
            ctx.fillRect(rx + 7, y, 12, h);
            // Deep cast trough shadow
            ctx.fillStyle = '#A89E86';
            ctx.fillRect(rx + 19, y, 9, h);
            // Recessed valley flat
            ctx.fillStyle = '#C4BAA1';
            ctx.fillRect(rx + 28, y, 10, h);
          }
          // Subtle top & bottom welded rail shadow
          ctx.fillStyle = 'rgba(0,0,0,0.16)';
          ctx.fillRect(x, y, w, 8);
          ctx.fillRect(x, y + h - 8, w, 8);
          ctx.restore();
          ctx.strokeStyle = '#474338';
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, w, h);
        };

        drawRibZone(28, 30, 544, 428);

        // Heavy welded steel corner castings top-left & top-right with twist-lock aperture
        for (const cx of [28, 514]) {
          drawRaisedBlock(ctx, U, cx, 30, 58, 58, 3, '#C7BEA6', false, 3);
          drawRecessedBay(ctx, U, cx + 14, 48, 30, 22, 8, '#23211C', true);
        }

        // Vertical heavy steel door locking-bar rod down left side (x: 56..98, y: 30..726)
        ctx.fillStyle = '#2B2924';
        ctx.fillRect(36, 476, 76, 246);
        drawRaisedBlock(ctx, U, 64, 96, 16, 620, 4, '#B5B8B4', false, 3);
        // Orange padlock cam latch handle on lower-left locking rod
        drawRaisedBlock(ctx, U, 44, 542, 56, 36, 4, pal.acc, false, 4);
        drawLabel(ctx, 'LOCK', 72, 560, 9.5, '#FAF7EE', 'center', true);
        drawScrew(ctx, 50, 492, 5.5, 'hex', true);
        drawScrew(ctx, 98, 492, 5.5, 'hex', true);
        drawScrew(ctx, 50, 706, 5.5, 'hex', true);
        drawScrew(ctx, 98, 706, 5.5, 'hex', true);

        // Crisp Stenciled ISO-6346 Freight Identification & Weight Table stamped onto corrugated panel!
        drawRaisedBlock(ctx, U, 126, 74, 412, 344, 3, '#EFE8D5', false, 4);
        ctx.fillStyle = '#1D1C18';
        ctx.fillRect(126, 74, 412, 56);
        ctx.fillStyle = pal.acc;
        ctx.fillRect(436, 74, 102, 56);
        drawLabel(ctx, 'MSCU  482910  7', 146, 102, 22, '#F4EFE1', 'left', true);
        drawLabel(ctx, '45G1', 487, 102, 22, '#FAF7EE', 'center', true);

        // Spec data rows
        const specs = [
          ['MAX. GROSS', '30,480 KG', '67,200 LB'],
          ['TARE WT.',   ' 2,240 KG', ' 4,940 LB'],
          ['NET PAYLOAD','28,240 KG', '62,260 LB'],
          ['CU. CAP.',   '  76.4 M³', ' 2,700 FT³'],
        ];
        specs.forEach(([k, m, imp], i) => {
          const ry = 162 + i * 44;
          ctx.strokeStyle = 'rgba(24,23,19,0.22)'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(144, ry + 22); ctx.lineTo(520, ry + 22); ctx.stroke();
          drawLabel(ctx, k, 146, ry, 11, '#545044', 'left', true);
          drawLabel(ctx, m, 336, ry, 13, '#181713', 'right', true);
          drawLabel(ctx, imp, 518, ry, 13, '#181713', 'right', true);
        });

        // High-cube caution height triangle badge + micro barcode
        ctx.fillStyle = '#F2C12E';
        ctx.fillRect(146, 354, 116, 44);
        ctx.strokeStyle = '#181713'; ctx.lineWidth = 2.4;
        ctx.strokeRect(146, 354, 116, 44);
        drawLabel(ctx, '9\'6" HIGH', 204, 376, 13, '#181713', 'center', true, SANS);
        U.drawMicroBarcode(ctx, 290, 354, 228, 44, '#181713', 2323);

        drawSafeZoneRail(ctx, 'bottom_right', pal, U, 'MOD-23 // ISO-6346 FREIGHT');
      }
    },

    // ── 24 · Logic Gate & IC DIP-16 Microchip Pinout Schematic (Dark · top) ─
    {
      id: 'ind_24', name: 'DIP-16 IC Pinout', family: 'dip16_schematic', layout: 'top', pal: P.PCB_EMERALD,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top', pal, U, 'MOD-24 // 74HC00 QUAD LOGIC');

        // Bright Silkscreened Datasheet Carrier Card mounted on lower Emerald PCB (y: 282..724)
        ctx.save();
        drawRaisedBlock(ctx, U, 30, 282, 540, 442, 8, '#E6EEE8', false, 6);
        ctx.strokeStyle = 'rgba(15,38,30,0.12)';
        ctx.lineWidth = 1;
        for (let x = 58; x < W - 30; x += 28) {
          ctx.beginPath(); ctx.moveTo(x, 282); ctx.lineTo(x, 724); ctx.stroke();
        }
        for (let y = 310; y < 724; y += 28) {
          ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(W - 30, y); ctx.stroke();
        }

        // Centered Matte Black Ceramic DIP-16 Package (x: 112..488, y: 428..576)
        const ix = 112, iy = 428, iw = 376, ih = 148;
        const pinLabelsTop = ['VCC', '4B', '4A', '4Y', '3B', '3A', '3Y', 'NC'];
        const pinLabelsBot = ['1A', '1B', '1Y', '2A', '2B', '2Y', 'CLK', 'GND'];

        // Fanning Schematic Circuit Traces & Logic Gate Symbols above (y: 294..404) & below (y: 600..714)
        for (let p = 0; p < 8; p++) {
          const px = ix + 28 + p * 45.7;
          // Top silver gull-wing IC pin (16 down to 9)
          drawRaisedBlock(ctx, U, px - 8, iy - 28, 16, 30, 2, '#B5C0C6', false, 0);
          ctx.fillStyle = '#D19A24';
          ctx.fillRect(px - 6, iy - 34, 12, 8);

          // Bottom silver IC pin (1 to 8)
          drawRaisedBlock(ctx, U, px - 8, iy + ih - 2, 16, 30, 2, '#B5C0C6', false, 0);
          ctx.fillStyle = '#D19A24';
          ctx.fillRect(px - 6, iy + ih + 26, 12, 8);

          // Schematic copper bus routing outward to terminal test pads
          const isPower = p === 0 || p === 7;
          ctx.strokeStyle = isPower ? '#B87C14' : '#186B49';
          ctx.lineWidth = isPower ? 2.6 : 1.9;
          // Top trace
          const ty = 312 + (p % 3) * 18;
          ctx.beginPath(); ctx.moveTo(px, iy - 34); ctx.lineTo(px, ty);
          ctx.lineTo(px + (p < 4 ? -18 : 18), ty); ctx.stroke();
          ctx.beginPath(); ctx.arc(px + (p < 4 ? -18 : 18), ty, 4, 0, Math.PI * 2);
          ctx.fillStyle = isPower ? '#B87C14' : '#186B49'; ctx.fill();
          drawLabel(ctx, pinLabelsTop[p], px, iy - 46, 9, '#123326', 'center', true);

          // Bottom trace
          const by = 688 - (p % 3) * 18;
          ctx.beginPath(); ctx.moveTo(px, iy + ih + 34); ctx.lineTo(px, by);
          ctx.lineTo(px + (p < 4 ? -18 : 18), by); ctx.stroke();
          ctx.beginPath(); ctx.arc(px + (p < 4 ? -18 : 18), by, 4, 0, Math.PI * 2);
          ctx.fillStyle = isPower ? '#B87C14' : '#186B49'; ctx.fill();
          drawLabel(ctx, pinLabelsBot[p], px, iy + ih + 48, 9, '#123326', 'center', true);
        }

        // Main Black Ceramic DIP-16 Body drawn over pin roots
        drawRaisedBlock(ctx, U, ix, iy, iw, ih, 8, '#171A1A', true, 8);
        ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.4;
        ctx.strokeRect(ix + 10, iy + 10, iw - 20, ih - 20);

        // Classic Pin-1 Semicircular Orientation Notch on left edge!
        ctx.beginPath();
        ctx.arc(ix, iy + ih * 0.5, 22, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.fillStyle = '#0A1914'; ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.4; ctx.stroke();
        // Pin-1 laser-etched gold index dot
        ctx.beginPath(); ctx.arc(ix + 32, iy + ih - 28, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#E6B545'; ctx.fill();

        // Pin numbers silkscreened inside ceramic body
        for (let p = 0; p < 8; p++) {
          const px = ix + 28 + p * 45.7;
          drawLabel(ctx, String(16 - p), px, iy + 24, 9.5, '#8FA89C', 'center', true);
          drawLabel(ctx, String(p + 1), px, iy + ih - 22, 9.5, '#8FA89C', 'center', true);
        }

        // Crisp internal IEEE NAND logic gate symbol laser-etched on ceramic lid!
        const gx = ix + 150, gy = iy + 54;
        ctx.strokeStyle = '#EEF5EE'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(gx, gy); ctx.lineTo(gx + 26, gy);
        ctx.arc(gx + 26, gy + 20, 20, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.lineTo(gx, gy + 40); ctx.closePath();
        ctx.stroke();
        // Output inversion bubble
        ctx.beginPath(); ctx.arc(gx + 52, gy + 20, 5.5, 0, Math.PI * 2); ctx.stroke();
        // Inputs & output stems
        ctx.beginPath();
        ctx.moveTo(gx - 18, gy + 11); ctx.lineTo(gx, gy + 11);
        ctx.moveTo(gx - 18, gy + 29); ctx.lineTo(gx, gy + 29);
        ctx.moveTo(gx + 58, gy + 20); ctx.lineTo(gx + 78, gy + 20);
        ctx.stroke();
        drawLabel(ctx, 'SN74HC00N', ix + 284, iy + 64, 15, '#EEF5EE', 'center', true);
        drawLabel(ctx, 'JAPAN · 8642', ix + 284, iy + 86, 10, '#E6B545', 'center', true);

        // Bottom truth table micro bar
        drawLabel(ctx, 'A·B=Y  |  0·0=1  0·1=1  1·0=1  1·1=0  |  VCC +5.0V', W * 0.5, 712, 9.5, '#1B4736', 'center', true);
        ctx.restore();
      }
    },

    // ── 25 · Mechanical Keyboard Ortholinear Keycap Matrix (Dark · bottom) ──
    {
      id: 'ind_25', name: 'Ortho Mech Keys', family: 'mech_keyboard', layout: 'bottom', pal: P.KEYBOARD_CARBON,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Recessed CNC anodized aluminum 40% ortholinear keyboard chassis (y: 46..456)
        const kx = 36, ky = 48, kw = 528, kh = 404;
        // Top USB-C braided port recess
        drawRecessedBay(ctx, U, W * 0.5 - 26, 26, 52, 24, 5, '#0F1012', true);
        ctx.fillStyle = '#8A9098';
        U.drawRoundedRect(ctx, W * 0.5 - 14, 34, 28, 10, 4);
        ctx.fill();

        // Outer beveled CNC brushed-aluminum case frame
        drawRaisedBlock(ctx, U, kx, ky, kw, kh, 14, '#D5D8DC', false, 8);
        drawRecessedBay(ctx, U, kx + 18, ky + 18, kw - 36, kh - 36, 8, '#141618', true);

        // 6 cols x 4 rows sculpted DSA/MT3 PBT ortholinear keycap grid (Iconic Braun / Dolch colorway!)
        const cols = 6, rows = 4;
        const gx0 = kx + 28, gy0 = ky + 28;
        const cellW = (kw - 56) / cols, cellH = (kh - 56) / rows;
        const legends = [
          ['ESC', 'Q', 'W', 'E', 'R', 'T'],
          ['TAB', 'A', 'S', 'D', 'F', 'G'],
          ['SHF', 'Z', 'X', 'C', 'V', 'B'],
          ['FN1', 'CTL', 'ALT', 'SPACE', '', 'ENT'],
        ];

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (r === 3 && c === 4) continue; // 2u spacebar occupies cols 3+4!
            const is2u = (r === 3 && c === 3);
            const x = gx0 + c * cellW + 4;
            const y = gy0 + r * cellH + 4;
            const w = (is2u ? cellW * 2 : cellW) - 8;
            const h = cellH - 8;
            const lbl = legends[r][c];
            const isEsc = (r === 0 && c === 0);
            const isEnt = (r === 3 && c === 5);
            const isMod = c === 0 || (r === 3 && !is2u);
            const isAlpha = !isEsc && !isEnt && !isMod;

            const baseCol = isEsc ? pal.acc : (isEnt ? pal.acc2 : (isMod ? '#383C42' : '#EAE8E0'));
            const topCol = isAlpha ? '#F4F2EA' : U.adjustHex(baseCol, 10);

            // Keycap skirt outer base
            drawRaisedBlock(ctx, U, x, y, w, h, 8, baseCol, !isAlpha, 3);
            // Sculpted dish top surface (offset slightly upward for realistic keycap profile)
            drawRecessedBay(ctx, U, x + 7, y + 5, w - 14, h - 15, 6, topCol, !isAlpha && !isEsc && !isEnt, isAlpha ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.16)');

            // Legend silkscreen
            const txtCol = isAlpha ? '#1D1F22' : (isEsc ? '#171310' : '#F4F3EE');
            drawLabel(ctx, lbl, x + w * 0.5, y + (h - 10) * 0.5 + 3, lbl.length > 2 ? 12 : 16, txtCol, 'center', true, SANS);

            // Tactile homing bar ridge on 'F' & 'SPACE' key
            if (lbl === 'F' || lbl === 'SPACE') {
              ctx.fillStyle = isAlpha ? 'rgba(29,31,34,0.55)' : 'rgba(244,243,239,0.58)';
              ctx.fillRect(x + w * 0.5 - 10, y + h - 20, 20, 2.5);
            }
          }
        }

        // Tiny status LEDs inlaid on top bezel right corner
        drawLed(ctx, kx + kw - 62, ky + 9, 3, pal.acc, true, true);
        drawLed(ctx, kx + kw - 46, ky + 9, 3, pal.acc2, false, true);
        drawLed(ctx, kx + kw - 30, ky + 9, 3, '#5CE08C', true, true);

        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-25 // PLANCK 40% ORTHO');
      }
    },

    // ── 26 · Audio Spectrum Waterfall / FFT Bar Analyzer (Dark · top_right) ─
    {
      id: 'ind_26', name: 'FFT Bar Analyzer', family: 'fft_analyzer', layout: 'top_right', pal: P.FFT_CONSOLE,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top_right', pal, U, 'MOD-26 // 14-BAND RTA ANALYZER');

        // Left vertical satin-aluminum calibrated dB ruler strip & studio switches (x: 24..108, y: 34..724)
        drawRaisedBlock(ctx, U, 24, 34, 84, 688, 8, '#D2D8D6', false, 4);
        drawLabel(ctx, 'RTA-14', 66, 62, 11, '#141A18', 'center', true);
        drawLabel(ctx, 'PK HOLD', 66, 86, 8.5, '#46524E', 'center', true);
        // 3 illuminated studio monitor switches on upper-left rail
        const sws = [['A-WT', true], ['FAST', true], ['PINK', false]];
        sws.forEach(([nm, on], i) => {
          const sy = 114 + i * 44;
          drawRaisedBlock(ctx, U, 38, sy, 56, 30, 4, on ? '#1D2623' : '#B5BEB9', on, 2);
          ctx.fillStyle = on ? pal.acc : '#6C7672';
          ctx.fillRect(42, sy + 4, 6, 22);
          drawLabel(ctx, nm, 72, sy + 15, 9, on ? '#F0F4F2' : '#2D3532', 'center', true);
        });

        // Calibrated vertical dB scale aligned to LED analyzer rows below (y: 312..668)
        const dbs = ['+6', '0', '-6', '-12', '-18', '-24', '-36', '-48', '-60'];
        dbs.forEach((db, i) => {
          const ty = 324 + i * 42;
          drawLabel(ctx, db, 84, ty, 9.5, db === '+6' ? '#D63D12' : (db === '0' ? '#A67A0A' : '#1E2724'), 'right', true);
          ctx.strokeStyle = 'rgba(20,28,24,0.45)';
          ctx.beginPath(); ctx.moveTo(90, ty); ctx.lineTo(106, ty); ctx.stroke();
        });

        // Main Lower Recessed Matte-Black 14-Band Segmented LED Bar Analyzer (x: 126..568, y: 282..722)
        const ax = 126, ay = 282, aw = 442, ah = 440;
        drawRaisedBlock(ctx, U, ax, ay, aw, ah, 10, '#22282C', true, 6);
        const gx = ax + 18, gy = ay + 24, gw = aw - 36, gh = ah - 68;
        drawRecessedBay(ctx, U, gx, gy, gw, gh, 6, '#090B0C', true);

        const bands = 14, segs = 18;
        const levels = [11, 14, 16, 15, 13, 10, 12, 14, 17, 15, 11, 9, 13, 8];
        const peaks  = [14, 16, 17, 17, 15, 13, 14, 16, 17, 16, 14, 12, 15, 10];
        const freqs  = ['32', '63', '125', '250', '500', '1K', '2K', '3K', '4K', '6K', '8K', '10', '12', '16'];
        const colW = (gw - 24) / bands;
        const segH = (gh - 28) / segs;

        for (let b = 0; b < bands; b++) {
          const bx = gx + 12 + b * colW;
          for (let s = 0; s < segs; s++) {
            const fromBot = segs - 1 - s;
            const sy = gy + 14 + s * segH;
            const isPeak = fromBot === peaks[b];
            const isLit = fromBot < levels[b];

            let col = '#171C1E';
            if (isPeak) col = '#FF6B35';
            else if (isLit) {
              col = fromBot >= 14 ? '#FF6B35' : (fromBot >= 10 ? '#FFD84D' : '#5CF294');
            }
            ctx.fillStyle = col;
            ctx.fillRect(bx + 2.5, sy + 1.8, colW - 5, segH - 3.8);
          }
          drawLabel(ctx, freqs[b], bx + colW * 0.5, ay + ah - 22, 8.5, '#C4D0CC', 'center', true);
        }
      }
    },

    // ── 27 · Hydraulic Pressure Manifold / Pipe Schematic (Dark · center) ───
    {
      id: 'ind_27', name: 'Hydraulic Manifold', family: 'hydraulic_pipe', layout: 'center', pal: P.HYDRAULIC_IRON,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // TOP SCHEMATIC BAY (y: 30..248): Industrial High-Pressure Fluid Piping Diagram!
        drawRecessedBay(ctx, U, 32, 32, 536, 214, 8, '#14191C', true);
        // Subtle schematic grid
        ctx.strokeStyle = 'rgba(240,244,245,0.06)'; ctx.lineWidth = 1;
        for (let x = 56; x < 560; x += 28) { ctx.beginPath(); ctx.moveTo(x, 32); ctx.lineTo(x, 246); ctx.stroke(); }
        for (let y = 56; y < 246; y += 28) { ctx.beginPath(); ctx.moveTo(32, y); ctx.lineTo(568, y); ctx.stroke(); }

        // Double-walled pressurized supply conduit (orange) & return line (coolant cyan)
        const drawPipe = (pts, col, w = 8) => {
          ctx.save();
          ctx.lineJoin = 'miter';
          ctx.strokeStyle = col; ctx.lineWidth = w;
          ctx.beginPath();
          pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
          ctx.stroke();
          ctx.strokeStyle = '#14191C'; ctx.lineWidth = w - 4;
          ctx.beginPath();
          pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
          ctx.stroke();
          ctx.restore();
        };

        drawPipe([[52, 88], [218, 88], [218, 146], [420, 146], [420, 88], [548, 88]], pal.acc, 9);
        drawPipe([[52, 198], [164, 198], [164, 146], [218, 146]], pal.acc2, 7);
        drawPipe([[420, 146], [478, 146], [478, 198], [548, 198]], pal.acc2, 7);
        // Bypass line across top
        drawPipe([[218, 88], [420, 88]], '#8B9BA3', 6);

        // Bowtie ISO Gate Valve symbols + Flow Direction Chevrons
        const drawValve = (vx, vy, col, tag) => {
          ctx.save();
          ctx.fillStyle = '#14191C';
          ctx.strokeStyle = col; ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(vx - 18, vy - 12); ctx.lineTo(vx + 18, vy + 12);
          ctx.lineTo(vx + 18, vy - 12); ctx.lineTo(vx - 18, vy + 12);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
          // Valve handwheel T-stem
          ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx, vy - 22);
          ctx.moveTo(vx - 12, vy - 22); ctx.lineTo(vx + 12, vy - 22); ctx.stroke();
          drawLabel(ctx, tag, vx, vy + 24, 9, '#D4DFE3', 'center', true);
          ctx.restore();
        };
        drawValve(134, 88, pal.acc, 'V-101');
        drawValve(318, 146, pal.acc, 'V-102');
        drawValve(484, 88, pal.acc2, 'V-103');

        // Pressure transducer circle gauge symbol on bypass line
        ctx.beginPath(); ctx.arc(318, 88, 16, 0, Math.PI * 2);
        ctx.fillStyle = '#14191C'; ctx.fill();
        ctx.strokeStyle = '#F0F4F5'; ctx.lineWidth = 2; ctx.stroke();
        drawLabel(ctx, 'PI', 318, 88.5, 11, '#F0F4F5', 'center', true);
        drawLabel(ctx, '3,200 PSI MAX · ISO 1219', 548, 228, 9, '#8EA0A8', 'right', true);

        // BOTTOM MANIFOLD BLOCK (y: 514..724): Bright CNC Machined Stainless Steel Valve Block with 4 Hex Hydraulic Ports!
        drawRaisedBlock(ctx, U, 34, 516, 532, 204, 8, '#D2DADF', false, 6);
        const ports = ['P-IN', 'A-OUT', 'B-OUT', 'T-RET'];
        ports.forEach((pt, i) => {
          const px = 104 + i * 130, py = 604;
          // Recessed threaded counterbore
          ctx.beginPath(); ctx.arc(px, py, 40, 0, Math.PI * 2);
          ctx.fillStyle = '#181F23'; ctx.fill();
          ctx.strokeStyle = i === 0 ? pal.acc : (i === 3 ? pal.acc2 : '#52616A');
          ctx.lineWidth = 3; ctx.stroke();
          // Machined steel hex hydraulic fitting nut
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (k * Math.PI) / 3 + Math.PI / 6;
            const hx = px + Math.cos(a) * 28, hy = py + Math.sin(a) * 28;
            if (k === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.fillStyle = '#B8C3C9'; ctx.fill();
          ctx.strokeStyle = '#15191C'; ctx.lineWidth = 1.6; ctx.stroke();
          // Inner Allen socket plug
          ctx.beginPath(); ctx.arc(px, py, 13, 0, Math.PI * 2);
          ctx.fillStyle = '#252B2F'; ctx.fill();
          drawScrew(ctx, px, py, 11, 'hex', true);
          drawLabel(ctx, pt, px, py + 58, 11, '#141A1E', 'center', true);
          drawLabel(ctx, `SAE-${8 - (i % 2) * 2}`, px, py - 54, 9, '#3B4952', 'center', true);
        });

        drawSafeZoneRail(ctx, 'center', pal, U, 'MOD-27 // HYDRAULIC MANIFOLD');
      }
    },

    // ── 28 · Apollo Guidance Computer DSKY Keypad (Dark · bottom) ───────────
    {
      id: 'ind_28', name: 'Apollo DSKY Pad', family: 'apollo_dsky', layout: 'bottom', pal: P.APOLLO_CHARCOAL,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Iconic NASA MIT Instrumentation Lab AGC DSKY Faceplate (y: 36..466)
        const bx = 38, by = 38, bw = 524, bh = 424;
        drawRaisedBlock(ctx, U, bx, by, bw, bh, 10, '#2C3135', true, 7);
        for (const [sx, sy] of [[bx + 18, by + 18], [bx + bw - 18, by + 18], [bx + 18, by + bh - 18], [bx + bw - 18, by + bh - 18]]) {
          drawScrew(ctx, sx, sy, 6.5, 'hex', true);
        }

        // UPPER-LEFT: Authentic NASA Light-Gray Anodized Status Annunciator Lamp Matrix (2 cols x 5 rows)
        const annX = bx + 28, annY = by + 34, annW = 212, annH = 228;
        drawRecessedBay(ctx, U, annX, annY, annW, annH, 6, '#DCE0DA', false, '#1B1F22');
        const lamps = [
          ['UPLINK ACTY', false], ['TEMP', false],
          ['NO ATT', false],      ['GIMBAL LOCK', false],
          ['STBY', false],        ['PROG', true, '#F4B426'],
          ['KEY REL', true, '#FFFFFF'], ['RESTART', false],
          ['OPR ERR', false],     ['TRACKER', false],
        ];
        lamps.forEach(([txt, lit, col], i) => {
          const c = i % 2, r = Math.floor(i / 2);
          const lx = annX + 10 + c * 98, ly = annY + 10 + r * 42;
          ctx.fillStyle = lit ? col : '#CFD4CD';
          U.drawRoundedRect(ctx, lx, ly, 90, 34, 3);
          ctx.fill();
          ctx.strokeStyle = lit ? '#16181A' : 'rgba(22,24,26,0.34)'; ctx.lineWidth = lit ? 1.6 : 1; ctx.stroke();
          drawLabel(ctx, txt, lx + 45, ly + 17, 8.5, lit ? '#141618' : '#4E554F', 'center', true);
        });

        // UPPER-RIGHT: Iconic Green Electroluminescent Numeric Display Bay (PROG / VERB / NOUN + R1)
        const elX = bx + 258, elY = by + 34, elW = 238, elH = 228;
        drawRecessedBay(ctx, U, elX, elY, elW, elH, 6, '#0E1211', true, 'rgba(106,227,104,0.28)');

        // Top row: COMP ACTY lamp + PROG 64
        ctx.fillStyle = '#6AE368';
        U.drawRoundedRect(ctx, elX + 14, elY + 16, 74, 48, 3);
        ctx.fill();
        drawLabel(ctx, 'COMP', elX + 51, elY + 32, 10, '#0C120E', 'center', true);
        drawLabel(ctx, 'ACTY', elX + 51, elY + 48, 10, '#0C120E', 'center', true);

        drawLabel(ctx, 'PROG', elX + 168, elY + 18, 9, '#8FB592', 'center', true);
        draw7Seg(ctx, elX + 132, elY + 28, 28, 42, '6', '#6AE368', 'rgba(106,227,104,0.12)');
        draw7Seg(ctx, elX + 168, elY + 28, 28, 42, '4', '#6AE368', 'rgba(106,227,104,0.12)');

        // Second row: VERB 06 | NOUN 68
        drawLabel(ctx, 'VERB', elX + 56, elY + 86, 9, '#8FB592', 'center', true);
        draw7Seg(ctx, elX + 20, elY + 96, 28, 42, '0', '#6AE368', 'rgba(106,227,104,0.12)');
        draw7Seg(ctx, elX + 56, elY + 96, 28, 42, '6', '#6AE368', 'rgba(106,227,104,0.12)');

        drawLabel(ctx, 'NOUN', elX + 168, elY + 86, 9, '#8FB592', 'center', true);
        draw7Seg(ctx, elX + 132, elY + 96, 28, 42, '6', '#6AE368', 'rgba(106,227,104,0.12)');
        draw7Seg(ctx, elX + 168, elY + 96, 28, 42, '8', '#6AE368', 'rgba(106,227,104,0.12)');

        // Register R1 5-digit signed EL readout (+00412)
        ctx.strokeStyle = 'rgba(106,227,104,0.3)';
        ctx.beginPath(); ctx.moveTo(elX + 14, elY + 154); ctx.lineTo(elX + elW - 14, elY + 154); ctx.stroke();
        drawLabel(ctx, '+', elX + 26, elY + 188, 22, '#6AE368', 'center', true);
        const r1 = ['0', '0', '4', '1', '2'];
        r1.forEach((d, i) => {
          draw7Seg(ctx, elX + 46 + i * 35, elY + 168, 26, 40, d, '#6AE368', 'rgba(106,227,104,0.1)');
        });

        // LOWER HALF OF DSKY (y: 316..442): Iconic Square Black Tactile Command Keypad!
        const keys = [
          ['VERB', 'NOUN', '7', '8', '9', 'CLR', 'PRO'],
          ['KEY',  'RSET', '4', '5', '6', 'ENTR', '+'],
        ];
        keys.forEach((row, r) => {
          row.forEach((k, c) => {
            const kx = bx + 32 + c * 66.5, ky = by + 286 + r * 62;
            const isCmd = k === 'VERB' || k === 'NOUN' || k === 'PRO' || k === 'ENTR';
            drawRaisedBlock(ctx, U, kx, ky, 56, 52, 5, isCmd ? '#1C2023' : '#15181A', true, 4);
            ctx.strokeStyle = isCmd ? 'rgba(106,227,104,0.42)' : 'rgba(255,255,255,0.18)';
            ctx.lineWidth = 1.2;
            U.drawRoundedRect(ctx, kx + 4, ky + 4, 48, 44, 3);
            ctx.stroke();
            drawLabel(ctx, k, kx + 28, ky + 26, k.length > 2 ? 10 : 16, '#EFF1EE', 'center', true, SANS);
          });
        });

        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-28 // NASA AGC BLOCK II');
      }
    },

    // ── 29 · Sliding Mechanical Slide-Rule (Logarithmic C/D Scales) (Light · top_right)
    {
      id: 'ind_29', name: 'Log Slide-Rule', family: 'slide_rule', layout: 'top_right', pal: P.METRIC_IVORY,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U, { paper: true });
        drawSafeZoneRail(ctx, 'top_right', pal, U, 'MOD-29 // LOGARITHMIC RULE');

        // Left vertical brass end-clamp & trigonometric constant conversion column (x: 24..108, y: 34..724)
        drawRaisedBlock(ctx, U, 26, 36, 80, 686, 6, '#C8AE6B', false, 4);
        drawScrew(ctx, 66, 62, 8.5, 'slotted', false, -0.3);
        drawScrew(ctx, 66, 696, 8.5, 'slotted', false, 0.5);
        const consts = [['π', '3.1416'], ['e', '2.7183'], ['√2', '1.4142'], ['ln10', '2.3026'], ['RAD', '57.296']];
        consts.forEach(([k, v], i) => {
          const cy = 128 + i * 56;
          drawLabel(ctx, k, 66, cy, 13, '#171715', 'center', true);
          drawLabel(ctx, v, 66, cy + 16, 9, '#463E2A', 'center', true);
        });
        drawLabel(ctx, 'K&E', 66, 482, 16, '#171715', 'center', true, SANS);
        drawLabel(ctx, '4081-3', 66, 504, 9.5, '#463E2A', 'center', true);

        // Main Horizontal Duplex Slide-Rule Body (x: 120..576, y: 296..704)
        const rx = 120, ry = 304, rw = 456, rh = 388;
        // Upper fixed stator bar (K & A scales)
        drawRaisedBlock(ctx, U, rx, ry, rw, 118, 4, '#F8F5EC', false, 5);
        // Sliding center tongue (shifted right by +34px to demonstrate live computation!)
        drawRaisedBlock(ctx, U, rx + 26, ry + 124, rw - 20, 140, 3, '#ECE7D7', false, 4);
        // Lower fixed stator bar (D & L scales)
        drawRaisedBlock(ctx, U, rx, ry + 270, rw, 118, 4, '#F8F5EC', false, 5);

        // Helper: True nonlinear logarithmic tick renderer (log10(x) from 1 to 10)
        const drawLogScale = (sx, sy, sw, dir, tag, color, decades = 1) => {
          drawLabel(ctx, tag, sx - 12, sy + dir * 18, 12, color, 'center', true, SANS);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + sw, sy); ctx.stroke();

          for (let d = 0; d < decades; d++) {
            const xBase = sx + (d / decades) * sw;
            const dW = sw / decades;
            for (let n = 1; n <= 10; n++) {
              const u = Math.log10(n);
              const px = xBase + u * dW;
              ctx.strokeStyle = color; ctx.lineWidth = 1.7;
              ctx.beginPath(); ctx.moveTo(px, sy); ctx.lineTo(px, sy + dir * 24); ctx.stroke();
              if (n < 10 || d === decades - 1) {
                drawLabel(ctx, String(n === 10 ? 1 : n), px, sy + dir * 34, 11, color, 'center', true);
              }
              if (n < 10) {
                const sub = n < 2 ? 10 : (n < 4 ? 5 : 2);
                for (let s = 1; s < sub; s++) {
                  const su = Math.log10(n + s / sub);
                  const spx = xBase + su * dW;
                  const len = (s === sub / 2) ? 16 : 10;
                  ctx.lineWidth = 1;
                  ctx.beginPath(); ctx.moveTo(spx, sy); ctx.lineTo(spx, sy + dir * len); ctx.stroke();
                }
              }
            }
          }
        };

        const scX = rx + 28, scW = rw - 52;
        drawLogScale(scX, ry + 54, scW, -1, 'K', '#1D4D61', 2);
        drawLogScale(scX, ry + 114, scW, -1, 'A', '#171715', 2);
        drawLogScale(scX + 26, ry + 128, scW - 22, 1, 'B', '#171715', 2);
        drawLogScale(scX + 26, ry + 260, scW - 22, -1, 'C', '#B83B1D', 1);
        drawLogScale(scX, ry + 274, scW, 1, 'D', '#171715', 1);

        // Linear mantissa scale (L) along bottom edge
        ctx.strokeStyle = '#20596E'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(scX, ry + 372); ctx.lineTo(scX + scW, ry + 372); ctx.stroke();
        for (let t = 0; t <= 40; t++) {
          const px = scX + (t / 40) * scW;
          const maj = t % 4 === 0;
          ctx.beginPath(); ctx.moveTo(px, ry + 372); ctx.lineTo(px, ry + 372 - (maj ? 18 : 9)); ctx.stroke();
        }
        drawLabel(ctx, 'L', scX - 12, ry + 358, 12, '#20596E', 'center', true, SANS);

        // Translucent Glass/Acrylic Sliding Hairline Cursor Window crossing ALL scales!
        const curX = 336, curW = 104;
        ctx.save();
        // Top & bottom aluminum cursor runner bars
        drawRaisedBlock(ctx, U, curX, ry - 16, curW, 18, 3, '#25272A', true, 2);
        drawRaisedBlock(ctx, U, curX, ry + rh - 2, curW, 18, 3, '#25272A', true, 3);
        drawScrew(ctx, curX + 16, ry - 7, 4, 'slotted', true);
        drawScrew(ctx, curX + curW - 16, ry - 7, 4, 'slotted', true);
        drawScrew(ctx, curX + 16, ry + rh + 7, 4, 'slotted', true);
        drawScrew(ctx, curX + curW - 16, ry + rh + 7, 4, 'slotted', true);

        // Translucent optical glass pane
        ctx.fillStyle = 'rgba(220,238,245,0.22)';
        ctx.fillRect(curX + 4, ry + 2, curW - 8, rh - 4);
        ctx.strokeStyle = 'rgba(23,23,21,0.45)';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(curX + 4, ry + 2, curW - 8, rh - 4);
        // Razor-crisp vermilion cursor hairline wire
        ctx.strokeStyle = '#C9281A';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(curX + curW * 0.5, ry + 2);
        ctx.lineTo(curX + curW * 0.5, ry + rh - 2);
        ctx.stroke();
        ctx.restore();
      }
    },

    // ── 30 · Leica Aperture Blade & Depth-of-Field Lens Barrel Scale (Dark · bottom_right)
    {
      id: 'ind_30', name: 'Leica Lens Barrel', family: 'leica_lens', layout: 'bottom_right', pal: P.LEICA_BLACK_PAINT,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Upper Full-Width Horizontal Orthographic Elevation of a Classic Summilux 50mm f/1.4 Barrel (y: 44..394)
        const bx = 34, by = 52, bw = 532, bh = 316;
        // Left silver stainless M-bayonet mount flange
        drawRaisedBlock(ctx, U, bx, by + 24, 38, bh - 48, 4, '#CFD4DA', false, 0);
        ctx.fillStyle = pal.acc;
        ctx.beginPath(); ctx.arc(bx + 19, by + bh * 0.5, 5.5, 0, Math.PI * 2); ctx.fill();

        // Main Satin-Chrome / Black "Zebra" Summicron 50mm Cylindrical Barrel Segments!
        const chromeG = ctx.createLinearGradient(0, by, 0, by + bh);
        chromeG.addColorStop(0, '#A8AEB4');
        chromeG.addColorStop(0.24, '#F0F3F6');
        chromeG.addColorStop(0.52, '#CFD4DA');
        chromeG.addColorStop(0.80, '#E3E7EC');
        chromeG.addColorStop(1, '#8A9096');
        ctx.fillStyle = chromeG;
        ctx.fillRect(bx + 38, by, bw - 38, bh);
        ctx.strokeStyle = '#181A1C'; ctx.lineWidth = 1.6;
        ctx.strokeRect(bx + 38, by, bw - 38, bh);

        // Ring 1 (x: 74..146): Matte-Black Vertical Knurled Aperture Grip
        drawKnurlBand(ctx, 74, by + 4, 72, bh - 8, 7, '#222428', true, U);

        // Ring 2 (x: 152..264): Engraved Aperture Scale on Satin Chrome (f/1.4 .. f/16)
        const fStops = ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16'];
        fStops.forEach((f, i) => {
          const fy = by + 26 + i * 38;
          drawLabel(ctx, f, 206, fy, 15, f === '2.8' ? pal.acc : '#16181A', 'center', true, SANS);
          ctx.strokeStyle = f === '2.8' ? pal.acc : '#282C30';
          ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(238, fy); ctx.lineTo(256, fy); ctx.stroke();
        });

        // Ring 3 (x: 266..356): Matte-Black Center Depth-of-Field Fork Band & Red Index Diamond!
        ctx.fillStyle = '#1D1F23';
        ctx.fillRect(266, by + 2, 88, bh - 4);
        const midY = by + bh * 0.5;
        // Red center focus diamond
        ctx.fillStyle = pal.acc;
        ctx.beginPath();
        ctx.moveTo(310, midY - 9); ctx.lineTo(320, midY); ctx.lineTo(310, midY + 9); ctx.lineTo(300, midY);
        ctx.closePath(); ctx.fill();
        // Symmetric curved depth-of-field fork lines (4, 8, 16)
        const forks = [[32, '4'], [66, '8'], [104, '16']];
        forks.forEach(([dy, lbl]) => {
          ctx.strokeStyle = '#E5C046'; ctx.lineWidth = 1.7;
          ctx.beginPath(); ctx.moveTo(272, midY - dy); ctx.lineTo(348, midY - dy * 0.72); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(272, midY + dy); ctx.lineTo(348, midY + dy * 0.72); ctx.stroke();
          drawLabel(ctx, lbl, 290, midY - dy - 10, 9.5, '#E5C046', 'center', true);
          drawLabel(ctx, lbl, 290, midY + dy + 10, 9.5, '#E5C046', 'center', true);
        });

        // Ring 4 (x: 358..466): Dual Metric (m) & Feet (ft) Focus Scale on Satin Chrome!
        const dists = [['∞', '∞'], ['10', '30'], ['5', '15'], ['3', '10'], ['2', '7'], ['1.5', '5'], ['1', '3.5'], ['0.7', '2.3']];
        dists.forEach(([m, ft], i) => {
          const dy = by + 26 + i * 38;
          drawLabel(ctx, m, 392, dy, 13, '#16181A', 'center', true, SANS);
          drawLabel(ctx, ft, 438, dy, 11.5, '#C92424', 'center', true, SANS);
        });

        // Ring 5 (x: 470..564): Heavy Black Knurled Focus Grip & Brass Front Filter Thread Ring
        drawKnurlBand(ctx, 470, by + 6, 78, bh - 12, 8, '#1E2024', true, U);
        ctx.fillStyle = '#D4AF37';
        ctx.fillRect(550, by + 10, 12, bh - 20);

        // LOWER-LEFT (x: 34..116, y: 406..712): Satin-Silver Housing with 9-Blade Mechanical Iris Schematic!
        drawRaisedBlock(ctx, U, 30, 412, 86, 300, 8, '#CFD4DA', false, 4);
        const ix = 73, iy = 516, iR = 34;
        ctx.save();
        ctx.beginPath(); ctx.arc(ix, iy, iR, 0, Math.PI * 2);
        ctx.fillStyle = '#25272B'; ctx.fill(); ctx.clip();
        // 9 overlapping precision matte-steel aperture blades forming nonagon opening!
        for (let b = 0; b < 9; b++) {
          const a = (b / 9) * Math.PI * 2;
          const x1 = ix + Math.cos(a) * iR, y1 = iy + Math.sin(a) * iR;
          const x2 = ix + Math.cos(a + 1.1) * 14, y2 = iy + Math.sin(a + 1.1) * 14;
          ctx.strokeStyle = '#BCC2CA'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
        // Center open nonagon lens aperture
        ctx.beginPath();
        for (let b = 0; b < 9; b++) {
          const a = (b / 9) * Math.PI * 2 + 0.3;
          const px = ix + Math.cos(a) * 14, py = iy + Math.sin(a) * 14;
          if (b === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = '#090B0E'; ctx.fill();
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.restore();
        drawLabel(ctx, '9-BLADE', 73, 574, 8.5, '#1A1C1E', 'center', true);
        drawLabel(ctx, 'f/2.8', 73, 594, 12, pal.acc, 'center', true);
        drawLabel(ctx, 'E46', 73, 686, 10, '#363A40', 'center', true);

        // Engineering witness dimension below lens barrel
        drawDimArrow(ctx, 74, 404, 562, 404, 'Ø53.5 × 47.0 mm · ASPH', '#9EA2A8', 14);
        drawSafeZoneRail(ctx, 'bottom_right', pal, U, 'MOD-30 // OPTIK WETZLAR');
      }
    },

    // ── 31 · Industrial Caution / Safety Telemetry Bezel (Light · top) ──────
    {
      id: 'ind_31', name: 'Safety Telemetry', family: 'safety_telemetry', layout: 'top', pal: P.CONCRETE_SLAB,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top', pal, U, 'MOD-31 // INTERLOCK TELEMETRY');

        // Crisp Bold Diagonal Black-and-Orange Industrial Hazard Band (y: 280..326)
        const hx = 28, hy = 282, hw = 544, hh = 42;
        ctx.save();
        ctx.beginPath(); ctx.rect(hx, hy, hw, hh); ctx.clip();
        ctx.fillStyle = pal.acc;
        ctx.fillRect(hx, hy, hw, hh);
        ctx.fillStyle = '#181A19';
        for (let sx = hx - 60; sx < hx + hw + 60; sx += 44) {
          ctx.beginPath();
          ctx.moveTo(sx, hy + hh); ctx.lineTo(sx + 22, hy + hh);
          ctx.lineTo(sx + 48, hy); ctx.lineTo(sx + 26, hy);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        ctx.strokeStyle = '#181A19'; ctx.lineWidth = 2;
        ctx.strokeRect(hx, hy, hw, hh);

        // Lower Riveted Heavy-Gauge Stainless Telemetry Inspection Panel (y: 344..724)
        const px = 34, py = 346, pw = 532, ph = 376;
        drawRaisedBlock(ctx, U, px, py, pw, ph, 10, '#C8CAC4', false, 6);

        // 8 Stainless Dome Rivets framing perimeter
        for (const [rx, ry] of [
          [px + 20, py + 20], [px + pw * 0.5, py + 20], [px + pw - 20, py + 20],
          [px + 20, py + ph * 0.5], [px + pw - 20, py + ph * 0.5],
          [px + 20, py + ph - 20], [px + pw * 0.5, py + ph - 20], [px + pw - 20, py + ph - 20]
        ]) {
          drawScrew(ctx, rx, ry, 7.5, 'rivet', false);
        }

        // 4 Industrial Mechanical Status Telemetry Pill Modules (2 x 2 grid)
        const pills = [
          { lbl: 'PRIMARY BUS', state: 'NOMINAL', col: '#247A59', val: '28.4V', on: true },
          { lbl: 'INTERLOCK',   state: 'ARMED',   col: pal.acc,   val: 'CH-02', on: true },
          { lbl: 'PRESSURE',    state: 'LOCKED',  col: '#285B75', val: '4.80B', on: true },
          { lbl: 'AUX RELAY',   state: 'STANDBY', col: '#696E6A', val: '0.00A', on: false },
        ];
        pills.forEach((pl, i) => {
          const c = i % 2, r = Math.floor(i / 2);
          const bx = px + 42 + c * 232, by = py + 52 + r * 116;
          drawRecessedBay(ctx, U, bx, by, 216, 98, 8, '#222524', true);
          // Colored mechanical indicator bar
          ctx.fillStyle = pl.col;
          U.drawRoundedRect(ctx, bx + 12, by + 14, 10, 70, 4);
          ctx.fill();
          drawLabel(ctx, pl.lbl, bx + 34, by + 28, 9.5, '#9DA39E', 'left', true);
          drawLabel(ctx, pl.state, bx + 34, by + 56, 17, '#F0F2ED', 'left', true, SANS);
          drawLabel(ctx, pl.val, bx + 202, by + 56, 11, pl.on ? '#F0F2ED' : '#7D827E', 'right', true);
          drawLed(ctx, bx + 196, by + 26, 4.5, pl.col, pl.on, true);
          // Bottom status progress ticks
          for (let t = 0; t < 10; t++) {
            ctx.fillStyle = (pl.on && t < 7) ? pl.col : '#353938';
            ctx.fillRect(bx + 34 + t * 16.5, by + 76, 12, 6);
          }
        });

        // Bottom recessed quarter-turn stainless Camloc inspection latch & serial barcode
        drawRecessedBay(ctx, U, px + 42, py + 290, 448, 58, 6, '#B8BBB4', false);
        drawLabel(ctx, 'INSPECTION ACCESS · TORQUE 14 N·m', px + 60, py + 312, 10, '#181A19', 'left', true);
        drawLabel(ctx, 'SERIAL #IND-31-904 · CLASS IP67', px + 60, py + 332, 9, '#4A4E4B', 'left');
        // Quarter-turn latch lock cylinder
        ctx.beginPath(); ctx.arc(px + 452, py + 319, 19, 0, Math.PI * 2);
        ctx.fillStyle = '#E6E8E3'; ctx.fill();
        ctx.strokeStyle = '#2B2E2C'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = '#2B2E2C';
        ctx.fillRect(px + 441, py + 316, 22, 6);
      }
    },

    // ── 32 · Vacuum Tube Amplifier Chassis Top View (Dark · bottom_right) ───
    {
      id: 'ind_32', name: 'Tube Amp Chassis', family: 'tube_amp', layout: 'bottom_right', pal: P.AMP_WALNUT_DARK,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Mirror-Chrome & Brushed-Champagne Hi-Fi Top Chassis Deck spanning upper 56% (McIntosh / Marantz tribute!)
        drawRaisedBlock(ctx, U, 28, 30, 544, 418, 10, '#D4CBBF', false, 6);

        // Heavy Ribbed Cast-Iron Output & Power Transformer Blocks along upper-left (x: 34..304, y: 38..218)
        const drawTransformer = (x, y, w, h, tag) => {
          drawRaisedBlock(ctx, U, x, y, w, h, 6, '#1B1817', true, 6);
          // Machined parallel cooling laminations
          for (let ry = y + 12; ry < y + h - 10; ry += 10) {
            ctx.fillStyle = '#0D0B0A';
            ctx.fillRect(x + 8, ry, w - 16, 4);
            ctx.fillStyle = 'rgba(255,240,220,0.08)';
            ctx.fillRect(x + 8, ry + 4, w - 16, 1.5);
          }
          // Brass riveted nameplate centered on transformer top
          drawRaisedBlock(ctx, U, x + w * 0.5 - 42, y + h * 0.5 - 18, 84, 36, 3, '#E0D2B2', false, 2);
          drawLabel(ctx, tag, x + w * 0.5, y + h * 0.5, 10, '#1D1917', 'center', true);
          for (const [sx, sy] of [[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]]) {
            drawScrew(ctx, sx, sy, 5, 'hex', true);
          }
        };
        drawTransformer(42, 44, 140, 160, 'PT-450V');
        drawTransformer(196, 44, 118, 160, 'OT-L 8Ω');

        // Upper-right Machined Aluminum Heat-Sink Fin Array (x: 330..558, y: 44..204)
        drawRecessedBay(ctx, U, 330, 44, 228, 160, 6, '#181412', true);
        for (let fx = 342; fx < 548; fx += 14) {
          ctx.fillStyle = '#8C8277';
          ctx.fillRect(fx, 52, 5, 144);
          ctx.fillStyle = '#ECE4D8';
          ctx.fillRect(fx, 52, 2, 144);
        }
        drawLabel(ctx, 'CLASS-A BIAS DISSIPATOR', 444, 218, 8.5, '#3E362E', 'center', true);

        // 4 Precision Ceramic Octal Vacuum Tube Sockets in middle upper deck (y: 256..438)
        const drawTubeTop = (cx, cy, R, tag, large = true) => {
          // Brushed brass deck retaining ring + 2 mounting screws
          ctx.beginPath(); ctx.arc(cx, cy, R + 12, 0, Math.PI * 2);
          ctx.fillStyle = '#B8A98E'; ctx.fill();
          ctx.strokeStyle = '#3E362E'; ctx.lineWidth = 2; ctx.stroke();
          drawScrew(ctx, cx - R - 8, cy, 4.5, 'slotted', false);
          drawScrew(ctx, cx + R + 8, cy, 4.5, 'slotted', false);

          // Dark glass envelope rim (crisp technical concentric top-view, NO blurry orb!)
          ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
          ctx.fillStyle = '#171311'; ctx.fill();
          ctx.strokeStyle = 'rgba(245,239,232,0.58)'; ctx.lineWidth = 2.2; ctx.stroke();

          // Internal silver anode plate octagon + mica spacer silhouette
          ctx.strokeStyle = 'rgba(220,210,195,0.62)'; ctx.lineWidth = 1.5;
          ctx.strokeRect(cx - R * 0.56, cy - R * 0.42, R * 1.12, R * 0.84);
          // 8 octal socket pin dots arranged cleanly around inner ring
          for (let p = 0; p < 8; p++) {
            const a = (p / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * (R * 0.72), cy + Math.sin(a) * (R * 0.72), 2.8, 0, Math.PI * 2);
            ctx.fillStyle = '#E0D2B2'; ctx.fill();
          }
          // Crisp dual orange tungsten heater cathode pinpoints (sharp 3.5px dots!)
          ctx.beginPath(); ctx.arc(cx - 7, cy, 3.6, 0, Math.PI * 2);
          ctx.arc(cx + 7, cy, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = '#FF9436'; ctx.fill();
          // Glass evacuation tip pip at dead center
          ctx.beginPath(); ctx.arc(cx, cy, 2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();

          drawLabel(ctx, tag, cx, cy + R + 24, 10, '#1D1917', 'center', true);
        };

        drawTubeTop(114, 326, 48, 'V1 · EL34', true);
        drawTubeTop(262, 326, 48, 'V2 · EL34', true);
        drawTubeTop(402, 326, 36, 'V3 · 12AX7', false);
        drawTubeTop(510, 326, 36, 'V4 · 12AU7', false);

        // Left vertical walnut-trim chassis side rail & brass rotary selector (x: 34..108, y: 438..716)
        drawRaisedBlock(ctx, U, 34, 444, 74, 272, 6, '#3B281E', true, 4);
        drawLabel(ctx, 'BIAS', 71, 470, 9.5, '#C4B89B', 'center', true);
        drawLed(ctx, 71, 496, 5, pal.acc, true, true);
        // Brass input selector knob
        ctx.beginPath(); ctx.arc(71, 566, 24, 0, Math.PI * 2);
        ctx.fillStyle = '#C9A86A'; ctx.fill();
        ctx.strokeStyle = '#1A1512'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.strokeStyle = '#1A1512'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(71, 566); ctx.lineTo(71 + 14, 566 - 14); ctx.stroke();
        drawLabel(ctx, '42mA', 71, 614, 9.5, '#E68A35', 'center', true);
        drawLabel(ctx, '30W', 71, 686, 11, '#F5EFE8', 'center', true);

        drawSafeZoneRail(ctx, 'bottom_right', pal, U, 'MOD-32 // PUSH-PULL TRIODE');
      }
    },

    // ── 33 · Stepper Motor / Precision Involute Gear Train Blueprint (Dark · top)
    {
      id: 'ind_33', name: 'Involute Gear Train', family: 'gear_train', layout: 'top', pal: P.GEAR_BLUE_DARK,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U, { paper: true });
        drawSafeZoneRail(ctx, 'top', pal, U, 'MOD-33 // MODULE 2.5 GEARING');

        // Technical drafting border around lower engineering blueprint (y: 280..726)
        const bx = 30, by = 282, bw = 540, bh = 442;
        ctx.save();
        ctx.strokeStyle = 'rgba(241,245,250,0.35)'; ctx.lineWidth = 1.4;
        ctx.strokeRect(bx, by, bw, bh);
        // Subtle technical cross grid
        ctx.strokeStyle = 'rgba(241,245,250,0.06)'; ctx.lineWidth = 1;
        for (let x = bx + 30; x < bx + bw; x += 30) { ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(x, by + bh); ctx.stroke(); }
        for (let y = by + 30; y < by + bh; y += 30) { ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke(); }

        // 3 Accurately Meshed Involute Gears shifted nicely upward to balance the blueprint + crisp white CAD Spec Table below!
        const gears = [
          { cx: 194, cy: 454, z: 24, rp: 108, ro: 120, rr: 96,  rot: 0.04, col: '#F1F5FA', acc: pal.acc,  spokes: 6, lbl: 'Z1 = 24T' },
          { cx: 348, cy: 372, z: 14, rp: 63,  ro: 74,  rr: 52,  rot: 0.25, col: '#73C6D9', acc: pal.acc2, spokes: 4, lbl: 'Z2 = 14T' },
          { cx: 406, cy: 470, z: 10, rp: 45,  ro: 56,  rr: 35,  rot: 0.14, col: '#F09B32', acc: pal.acc,  spokes: 0, lbl: 'Z3 = 10T' },
        ];

        gears.forEach((g, gi) => {
          // Outer machined gear profile solid technical fill + crisp CAD outline!
          drawInvoluteGear(ctx, g.cx, g.cy, g.z, g.ro, g.rr, g.rot);
          ctx.fillStyle = gi === 0 ? '#DCE6F0' : (gi === 1 ? '#8ED4E4' : '#F4B650');
          ctx.fill();
          ctx.strokeStyle = '#0F1A28';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Pitch circle (dashed engineering datum)
          ctx.setLineDash([7, 5]);
          ctx.strokeStyle = gi === 0 ? '#D9531E' : '#122236';
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(g.cx, g.cy, g.rp, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);

          // Web / lightening cutouts for larger wheels
          if (g.spokes > 0) {
            const innerWeb = g.rr - 14;
            ctx.strokeStyle = '#182A3E'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.arc(g.cx, g.cy, innerWeb, 0, Math.PI * 2); ctx.stroke();
            for (let s = 0; s < g.spokes; s++) {
              const a = g.rot + (s / g.spokes) * Math.PI * 2;
              const holeR = g.spokes === 6 ? 20 : 12;
              ctx.beginPath();
              ctx.arc(g.cx + Math.cos(a) * (innerWeb * 0.56), g.cy + Math.sin(a) * (innerWeb * 0.56), holeR, 0, Math.PI * 2);
              ctx.fillStyle = pal.bg; ctx.fill();
              ctx.stroke();
            }
          }

          // Shaft bore & square keyway notch
          const boreR = g.z === 24 ? 22 : (g.z === 14 ? 14 : 11);
          ctx.beginPath(); ctx.arc(g.cx, g.cy, boreR, 0, Math.PI * 2);
          ctx.fillStyle = pal.recess; ctx.fill();
          ctx.strokeStyle = '#0F1A28'; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillRect(g.cx - 4, g.cy - boreR - 5, 8, 7);
          ctx.strokeRect(g.cx - 4, g.cy - boreR - 5, 8, 7);

          // Engineering axis crosshairs
          ctx.strokeStyle = 'rgba(241,245,250,0.45)'; ctx.lineWidth = 1;
          ctx.setLineDash([12, 4, 3, 4]);
          ctx.beginPath();
          ctx.moveTo(g.cx - g.ro - 14, g.cy); ctx.lineTo(g.cx + g.ro + 14, g.cy);
          ctx.moveTo(g.cx, g.cy - g.ro - 14); ctx.lineTo(g.cx, g.cy + g.ro + 14);
          ctx.stroke();
          ctx.setLineDash([]);
        });

        // Engineering center-distance dimension arrow & bright crisp CAD Gear Specification Title Block!
        drawDimArrow(ctx, 194, 594, 406, 594, 'CD 212.0 ±0.02mm', '#F09B32', -12);
        drawLabel(ctx, 'Z1=24T · Ø216', 48, 304, 10, '#F1F5FA', 'left', true);
        drawLabel(ctx, 'Z2=14T · IDLER', 440, 336, 9.5, '#73C6D9', 'left', true);
        drawLabel(ctx, 'Z3=10T · DRIVE', 474, 488, 9.5, '#F09B32', 'left', true);

        // Crisp high-contrast bright vellum Engineering Gear Spec Title Block along bottom (y: 620..712)
        drawRaisedBlock(ctx, U, 44, 620, 512, 92, 4, '#E8EFF5', false, 3);
        ctx.strokeStyle = '#162436'; ctx.lineWidth = 1.4;
        ctx.strokeRect(52, 628, 496, 76);
        ctx.beginPath();
        ctx.moveTo(52, 666); ctx.lineTo(548, 666);
        ctx.moveTo(216, 628); ctx.lineTo(216, 704);
        ctx.moveTo(388, 628); ctx.lineTo(388, 704);
        ctx.stroke();
        drawLabel(ctx, 'MODULE: m = 2.50', 64, 647, 10, '#162436', 'left', true);
        drawLabel(ctx, 'PRESSURE ANG: 20°', 228, 647, 10, '#162436', 'left', true);
        drawLabel(ctx, 'RATIO: 2.40 : 1', 400, 647, 10, '#D4551A', 'left', true);
        drawLabel(ctx, 'MATL: 4140 STEEL', 64, 685, 9.5, '#3E556E', 'left', true);
        drawLabel(ctx, 'TOL: ISO 1328-6', 228, 685, 9.5, '#3E556E', 'left', true);
        drawLabel(ctx, 'DWG: GR-33-B', 400, 685, 9.5, '#162436', 'left', true);
        ctx.restore();
      }
    },

    // ── 34 · Air Traffic Control Sector Map Grid (Dark · bottom) ────────────
    {
      id: 'ind_34', name: 'ATC Sector Grid', family: 'atc_sector', layout: 'bottom', pal: P.RADAR_SLATE,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Left Authentic Paper Flight Progress Strip Rack (w: 168) + Right Recessed ATC Vector Scope (w: 360)!
        const rx = 30, ry = 38, rw = 168, rh = 422;
        drawRaisedBlock(ctx, U, rx, ry, rw, rh, 8, '#C8D3D8', false, 5);
        drawLabel(ctx, 'FLIGHT STRIPS', rx + rw * 0.5, ry + 18, 9, '#16242B', 'center', true);
        const strips = [
          { call: 'CA-842', rwy: '09L', fl: 'FL310', col: '#F5EFE2', tag: '#D9531E' },
          { call: 'MU-209', rwy: '27R', fl: 'FL240', col: '#EBF4F8', tag: '#1D7496' },
          { call: 'NH-614', rwy: '09L', fl: 'FL350', col: '#F5EFE2', tag: '#D9531E' },
          { call: 'LH-721', rwy: '09R', fl: 'FL280', col: '#EBF4F8', tag: '#1D7496' },
          { call: 'SQ-802', rwy: '27R', fl: 'FL190', col: '#F2EFE6', tag: '#287A5C' },
        ];
        strips.forEach((st, i) => {
          const sy = ry + 34 + i * 74;
          drawRaisedBlock(ctx, U, rx + 8, sy, rw - 16, 64, 4, st.col, false, 2);
          ctx.fillStyle = st.tag;
          ctx.fillRect(rx + 8, sy, 8, 64);
          drawLabel(ctx, st.call, rx + 24, sy + 20, 12, '#141E24', 'left', true);
          drawLabel(ctx, st.rwy, rx + rw - 16, sy + 20, 10, st.tag, 'right', true);
          ctx.strokeStyle = 'rgba(20,30,36,0.22)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(rx + 22, sy + 34); ctx.lineTo(rx + rw - 14, sy + 34); ctx.stroke();
          drawLabel(ctx, `${st.fl} · A-0${i + 1}`, rx + 24, sy + 49, 9, '#485A64', 'left', true);
        });

        // Right Recessed ATC Vector Scope (x: 210..570)
        const vx = 210, vy = 38, vw = 360, vh = 422;
        drawRecessedBay(ctx, U, vx, vy, vw, vh, 8, '#0B1317', true, 'rgba(76,212,176,0.45)');

        ctx.save();
        U.drawRoundedRect(ctx, vx + 2, vy + 2, vw - 4, vh - 4, 6);
        ctx.clip();

        // Precision Lat/Lon Vector Graticule & Sector Boundary Polygon
        ctx.strokeStyle = 'rgba(76,212,176,0.18)'; ctx.lineWidth = 1;
        for (let x = vx + 40; x < vx + vw; x += 45) {
          ctx.beginPath(); ctx.moveTo(x, vy); ctx.lineTo(x, vy + vh); ctx.stroke();
        }
        for (let y = vy + 42; y < vy + vh; y += 45) {
          ctx.beginPath(); ctx.moveTo(vx, y); ctx.lineTo(vx + vw, y); ctx.stroke();
        }

        // Polygonal controlled airspace sector boundary (sharp architectural polygon, NOT a circle!)
        const sxOff = 180;
        const sector = [[68 + sxOff, 92], [254 + sxOff, 78], [362 + sxOff, 168], [344 + sxOff, 376], [164 + sxOff, 418], [54 + sxOff, 294]];
        ctx.strokeStyle = 'rgba(76,212,176,0.68)'; ctx.lineWidth = 1.8;
        ctx.setLineDash([10, 6]);
        ctx.beginPath();
        sector.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);

        // Dashed Airway Corridors connecting geometric triangular waypoints
        const wps = [
          { x: 102 + sxOff, y: 142, id: 'ALPHA',  alt: 'FL320' },
          { x: 304 + sxOff, y: 144, id: 'BRAVO',  alt: 'FL280' },
          { x: 112 + sxOff, y: 344, id: 'DELTA',  alt: 'FL190' },
          { x: 308 + sxOff, y: 342, id: 'ECHO',   alt: 'FL240' },
          { x: 210 + sxOff, y: 244, id: 'CTR-09', alt: 'ILS' },
        ];
        ctx.strokeStyle = 'rgba(234,244,247,0.42)'; ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 5]);
        const links = [[0, 4], [1, 4], [2, 4], [3, 4], [0, 1], [2, 3]];
        ctx.beginPath();
        links.forEach(([a, b]) => { ctx.moveTo(wps[a].x, wps[a].y); ctx.lineTo(wps[b].x, wps[b].y); });
        ctx.stroke();
        ctx.setLineDash([]);

        // Double-Parallel Crisp Airport Runway Vector Bars (RWY 09L / 27R at center)
        ctx.save();
        ctx.translate(210 + sxOff, 244);
        ctx.rotate(-0.22);
        ctx.fillStyle = '#EAF4F7';
        ctx.fillRect(-62, -14, 124, 6);
        ctx.fillRect(-62, 8, 124, 6);
        // Extended localizer centerline ticks
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-104, -11); ctx.lineTo(-68, -11); ctx.moveTo(68, 11); ctx.lineTo(104, 11); ctx.stroke();
        drawLabel(ctx, '09L', -78, -24, 9, '#EAF4F7', 'center', true);
        drawLabel(ctx, '27R', 78, 26, 9, '#EAF4F7', 'center', true);
        ctx.restore();

        // Geometric Triangular Navigational Waypoint Symbols
        wps.slice(0, 4).forEach((w) => {
          ctx.beginPath();
          ctx.moveTo(w.x, w.y - 9); ctx.lineTo(w.x + 8, w.y + 6); ctx.lineTo(w.x - 8, w.y + 6); ctx.closePath();
          ctx.fillStyle = '#0B1317'; ctx.fill();
          ctx.strokeStyle = pal.acc; ctx.lineWidth = 1.8; ctx.stroke();
          drawLabel(ctx, w.id, w.x + 12, w.y - 4, 9, '#EAF4F7', 'left', true);
          drawLabel(ctx, w.alt, w.x + 12, w.y + 10, 8, '#4CD4B0', 'left');
        });

        // 3 Live Aircraft Vector Target Blocks with Leader Lines & Flight Data Tags (Orange)
        const targets = [
          { x: 158 + sxOff, y: 186, vx: 26, vy: 16, call: 'CA-842', fl: '310↓ 440K' },
          { x: 264 + sxOff, y: 294, vx: -24, vy: -14, call: 'MU-209', fl: '240↑ 390K' },
          { x: 222 + sxOff, y: 122, vx: -20, vy: 16, call: 'NH-614', fl: '350= 485K' },
        ];
        targets.forEach((t) => {
          // Target diamond icon + velocity vector stem
          ctx.strokeStyle = pal.acc2; ctx.lineWidth = 2;
          ctx.strokeRect(t.x - 5, t.y - 5, 10, 10);
          ctx.beginPath(); ctx.moveTo(t.x, t.y); ctx.lineTo(t.x + t.vx, t.y + t.vy); ctx.stroke();
          // Crisp data tag leader
          ctx.strokeStyle = 'rgba(242,140,40,0.75)'; ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.moveTo(t.x + 6, t.y - 6); ctx.lineTo(t.x + 20, t.y - 20); ctx.stroke();
          ctx.fillStyle = 'rgba(11,19,23,0.92)';
          ctx.fillRect(t.x + 20, t.y - 36, 78, 28);
          ctx.strokeStyle = pal.acc2; ctx.lineWidth = 1.2;
          ctx.strokeRect(t.x + 20, t.y - 36, 78, 28);
          drawLabel(ctx, t.call, t.x + 26, t.y - 28, 8.5, pal.acc2, 'left', true);
          drawLabel(ctx, t.fl, t.x + 26, t.y - 16, 7.8, '#EAF4F7', 'left');
        });

        // Top & Bottom Telemetry Brackets inside ATC scope
        ctx.fillStyle = 'rgba(18,28,34,0.92)';
        ctx.fillRect(vx, vy, vw, 28);
        ctx.fillRect(vx, vy + vh - 26, vw, 26);
        drawLabel(ctx, 'SECTOR N-04 · QNH 1013', vx + 12, vy + 14, 9, '#4CD4B0', 'left', true);
        drawLabel(ctx, '40 NM', vx + vw - 12, vy + 14, 9, '#EAF4F7', 'right', true);
        drawLabel(ctx, '39°54\'N  116°23\'E', vx + 12, vy + vh - 13, 8.5, '#8BA8B5', 'left');
        drawLabel(ctx, 'SSR MODE-S', vx + vw - 12, vy + vh - 13, 8.5, pal.acc2, 'right', true);
        ctx.restore();

        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-34 // AIRSPACE VECTOR GRID');
      }
    }
  );
})();

(() => {
  'use strict';
  const { P, W, H, MONO, SANS, fillChassis, drawRecessedBay, drawRaisedBlock, drawScrew, drawLed, drawLabel, drawKnurlBand, drawDimArrow, draw7Seg, drawInvoluteGear, drawSafeZoneRail, plates } = window.__IND_PART;

  plates.push(

    // ── 35 · Microfiche / Film Aperture Data Card (Light · center) ──────────
    {
      id: 'ind_35', name: 'Microfiche Card', family: 'microfiche', layout: 'center', pal: P.TITANIUM_SAND,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U, { paper: true });

        // TOP ARCHIVAL INDEX HEADER STRIP (y: 34..246): Punched Index Metadata & Filing Slots
        drawRaisedBlock(ctx, U, 34, 34, 532, 210, 6, '#EFE9DC', false, 4);
        ctx.fillStyle = pal.acc2;
        ctx.fillRect(34, 34, 532, 34);
        drawLabel(ctx, 'MICROFICHE APERTURE DATA CARD · ISO 3272', 52, 51, 10.5, '#F7F3EA', 'left', true);
        drawLabel(ctx, 'REDUCTION 24X', 548, 51, 10, '#F7F3EA', 'right', true);

        // 14 Rectangular Index Hollerith Punch Slots along upper header
        for (let i = 0; i < 14; i++) {
          const sx = 54 + i * 35.5;
          const punched = (i % 3 !== 1) || i === 4 || i === 10;
          ctx.fillStyle = punched ? '#26231D' : '#D9D2C2';
          ctx.fillRect(sx, 86, 20, 38);
          drawLabel(ctx, String(i + 1).padStart(2, '0'), sx + 10, 138, 8.5, '#6A6356', 'center', true);
        }

        // Typed archival catalog metadata grid
        ctx.strokeStyle = 'rgba(28,26,22,0.22)'; ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(48, 156); ctx.lineTo(552, 156);
        ctx.moveTo(48, 198); ctx.lineTo(552, 198);
        ctx.moveTo(298, 156); ctx.lineTo(298, 238);
        ctx.stroke();
        drawLabel(ctx, 'DRAWING ARCHIVE: STRUCTURAL SERIES IV', 54, 177, 10, '#1C1A16', 'left', true);
        drawLabel(ctx, 'REEL: MF-035-B', 312, 177, 10, pal.acc, 'left', true);
        drawLabel(ctx, 'CLASSIFICATION: UNRESTRICTED', 54, 218, 9.5, '#595348', 'left');
        drawLabel(ctx, 'FRAMES: 18 POSITIVE', 312, 218, 9.5, '#595348', 'left');

        // BOTTOM DIE-CUT MICRO-FILM APERTURE WINDOW (y: 514..724): 6x3 Micro-Document Negative Grid!
        drawRecessedBay(ctx, U, 34, 514, 532, 208, 8, '#191D1D', true);
        // Inner film carrier frame bezel (tape-mounted acetate border)
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.4;
        ctx.strokeRect(48, 528, 504, 180);

        const cols = 6, rows = 3;
        const fw = 74, fh = 48;
        const gx0 = 58, gy0 = 538;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const fx = gx0 + c * 82, fy = gy0 + r * 56;
            // Translucent cyanotype-silver microfiche film cell
            ctx.fillStyle = (r === 1 && c === 3) ? '#2C4946' : '#223333';
            ctx.fillRect(fx, fy, fw, fh);
            ctx.strokeStyle = 'rgba(210,235,230,0.34)'; ctx.lineWidth = 1;
            ctx.strokeRect(fx, fy, fw, fh);

            // Crisp miniature engineering blueprint diagram inside each micro-frame!
            ctx.strokeStyle = 'rgba(235,248,244,0.68)'; ctx.lineWidth = 0.9;
            if ((r + c) % 3 === 0) {
              // Mini elevation drawing
              ctx.strokeRect(fx + 10, fy + 10, 32, 24);
              ctx.beginPath(); ctx.moveTo(fx + 48, fy + 12); ctx.lineTo(fx + 64, fy + 12);
              ctx.moveTo(fx + 48, fy + 20); ctx.lineTo(fx + 62, fy + 20);
              ctx.moveTo(fx + 48, fy + 28); ctx.lineTo(fx + 60, fy + 28); ctx.stroke();
            } else if ((r + c) % 3 === 1) {
              // Mini concentric orthographic flange
              ctx.beginPath(); ctx.arc(fx + 26, fy + 24, 12, 0, Math.PI * 2); ctx.stroke();
              ctx.beginPath(); ctx.arc(fx + 26, fy + 24, 5, 0, Math.PI * 2); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(fx + 46, fy + 14); ctx.lineTo(fx + 64, fy + 34); ctx.stroke();
            } else {
              // Mini schematic table lines
              for (let l = 0; l < 4; l++) {
                ctx.beginPath(); ctx.moveTo(fx + 8, fy + 10 + l * 8); ctx.lineTo(fx + 64 - (l % 2) * 14, fy + 10 + l * 8); ctx.stroke();
              }
            }
            drawLabel(ctx, `${String.fromCharCode(65 + r)}${c + 1}`, fx + fw - 4, fy + fh - 7, 7, '#A4CFC6', 'right');
          }
        }
        drawSafeZoneRail(ctx, 'center', pal, U, 'MOD-35 // KODAK RECORDK');
      }
    },

    // ── 36 · Industrial Rackmount 19-Inch Server Faceplate (Light · center) ─
    {
      id: 'ind_36', name: '19" Server Faceplate', family: 'rack_faceplate', layout: 'center', pal: P.RACK_ALUMINUM,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Helper: 1U Brushed Aluminum 19-Inch Rack Ear Pair with 3 Oblong Mounting Slots + Knurled Pull Handles
        const drawRackUnit = (y, h, innerFn) => {
          // Outer steel chassis faceplate
          drawRaisedBlock(ctx, U, 18, y, 564, h, 5, '#CFD4D8', false, 6);
          // Left & right rack-mount ear vertical divider grooves
          ctx.strokeStyle = 'rgba(21,24,27,0.28)'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(64, y); ctx.lineTo(64, y + h); ctx.moveTo(536, y); ctx.lineTo(536, y + h); ctx.stroke();

          // Oblong rack mounting holes (3 per ear)
          for (const ex of [32, 548]) {
            for (let k = 0; k < 3; k++) {
              const hy = y + 26 + k * ((h - 52) / 2);
              drawRecessedBay(ctx, U, ex, hy - 8, 20, 16, 7, '#2A2E32', true);
            }
          }
          // Machined matte-black anodized U-pull handles inside ears
          drawRaisedBlock(ctx, U, 74, y + 22, 16, h - 44, 5, '#25282C', true, 3);
          drawRaisedBlock(ctx, U, 510, y + 22, 16, h - 44, 5, '#25282C', true, 3);

          innerFn(104, y + 14, 392, h - 28);
        };

        // TOP 1U UNIT (y: 38..240): High-Flow Ventilation Louver Slots + Power/Fault Telemetry LEDs
        drawRackUnit(40, 198, (ix, iy, iw, ih) => {
          // Recessed dark intake plenum behind precision horizontal ventilation louver slots
          drawRecessedBay(ctx, U, ix, iy + 18, iw - 92, ih - 32, 6, '#B9C0C6', false);
          for (let row = 0; row < 6; row++) {
            for (let col = 0; col < 3; col++) {
              const lx = ix + 12 + col * 94;
              const ly = iy + 30 + row * 21;
              drawRecessedBay(ctx, U, lx, ly, 82, 11, 5, '#191C20', true);
            }
          }
          drawLabel(ctx, 'AIRFLOW FRONT-TO-REAR · 19" EIA-310', ix, iy + 6, 8.5, '#4A5259', 'left', true);

          // Right-side LED diagnostic status column inside top 1U
          const lx = ix + iw - 78;
          drawRecessedBay(ctx, U, lx, iy + 18, 76, ih - 32, 6, '#22262A', true);
          const leds = [
            ['PWR', '#39C878', true],
            ['ACT', '#39C878', true],
            ['NET', '#4EB2D4', true],
            ['TMP', pal.acc,   false],
            ['FLT', pal.acc,   true],
          ];
          leds.forEach(([nm, col, on], i) => {
            const py = iy + 36 + i * 24;
            drawLed(ctx, lx + 20, py, 4.2, col, on, true);
            drawLabel(ctx, nm, lx + 34, py, 8.5, '#D4D9DE', 'left', true);
          });
        });

        // BOTTOM 1U UNIT (y: 518..718): Dual RJ45 Ports, DB-9 Serial Console, Rocker Power Switch & Asset Tag
        drawRackUnit(518, 198, (ix, iy, iw, ih) => {
          // Left: Twin Shielded Metallic RJ45 Ethernet Jacks
          for (let p = 0; p < 2; p++) {
            const jx = ix + 8 + p * 74, jy = iy + 34;
            drawRecessedBay(ctx, U, jx, jy, 58, 56, 4, '#202428', true);
            // Stepped RJ45 clip cutout
            ctx.fillStyle = '#0D0F12';
            ctx.fillRect(jx + 10, jy + 10, 38, 30);
            ctx.fillRect(jx + 20, jy + 40, 18, 9);
            // 8 tiny gold contact pins inside top of jack
            for (let g = 0; g < 8; g++) {
              ctx.fillStyle = '#E0B548';
              ctx.fillRect(jx + 13 + g * 4.2, jy + 12, 2, 10);
            }
            drawLed(ctx, jx + 12, jy - 10, 3.2, '#39C878', true, false);
            drawLed(ctx, jx + 46, jy - 10, 3.2, '#E5A832', p === 0, false);
            drawLabel(ctx, `ETH-0${p + 1}`, jx + 29, jy + 72, 9, '#1A1E22', 'center', true);
          }

          // Mid: Trapezoidal DB-9 RS-232 Console Serial Port with Twin Hex Standoffs
          const dx = ix + 164, dy = iy + 38;
          ctx.beginPath();
          ctx.moveTo(dx + 8, dy); ctx.lineTo(dx + 96, dy);
          ctx.lineTo(dx + 86, dy + 46); ctx.lineTo(dx + 18, dy + 46); ctx.closePath();
          ctx.fillStyle = '#24282C'; ctx.fill();
          ctx.strokeStyle = '#6C747C'; ctx.lineWidth = 3; ctx.stroke();
          // 5 top pins + 4 bottom pins
          for (let p = 0; p < 5; p++) {
            ctx.beginPath(); ctx.arc(dx + 24 + p * 14, dy + 16, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = '#E0B548'; ctx.fill();
          }
          for (let p = 0; p < 4; p++) {
            ctx.beginPath(); ctx.arc(dx + 31 + p * 14, dy + 31, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = '#E0B548'; ctx.fill();
          }
          drawScrew(ctx, dx - 6, dy + 23, 6, 'hex', false);
          drawScrew(ctx, dx + 110, dy + 23, 6, 'hex', false);
          drawLabel(ctx, 'RS-232 CONSOLE', dx + 52, dy + 68, 9, '#1A1E22', 'center', true);

          // Right: Heavy Orange-Red Illuminated Mains Rocker Switch (I / O)
          const rx = ix + 310, ry = iy + 26;
          drawRecessedBay(ctx, U, rx, ry, 72, 66, 5, '#1A1D20', true);
          drawRaisedBlock(ctx, U, rx + 8, ry + 8, 56, 50, 4, pal.acc, false, 3);
          ctx.strokeStyle = '#FFF6EE'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(rx + 36, ry + 16); ctx.lineTo(rx + 36, ry + 28); ctx.stroke();
          ctx.beginPath(); ctx.arc(rx + 36, ry + 44, 5.5, 0, Math.PI * 2); ctx.stroke();
          drawLabel(ctx, 'MAINS', rx + 36, ry + 80, 9, '#1A1E22', 'center', true);

          // Bottom serial micro-barcode strip
          U.drawMicroBarcode(ctx, ix + 8, iy + 132, 168, 22, '#22262A', 3636);
          drawLabel(ctx, 'NODE-19U · 115/230VAC · 50/60Hz', ix + iw - 4, iy + 143, 9, '#4A5259', 'right', true);
        });

        drawSafeZoneRail(ctx, 'center', pal, U, 'MOD-36 // 19-INCH STUDIO RACK');
      }
    },

    // ── 37 · Function Generator Wave-Shape Selector Panel (Light · top) ─────
    {
      id: 'ind_37', name: 'Wave-Shape Panel', family: 'func_generator', layout: 'top', pal: P.BRAUN_CERAMIC,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top', pal, U, 'MOD-37 // FUNCTION GENERATOR');

        // Lower Vintage Bruel & Kjaer / Braun Precision Signal Generator Module (y: 282..724)
        const bx = 36, by = 282, bw = 528, bh = 440;
        drawRaisedBlock(ctx, U, bx, by, bw, bh, 10, '#E4E1D7', false, 6);

        // Top Horizontal Precision Vernier Frequency Scale Window (10Hz .. 100kHz)
        const wx = bx + 26, wy = by + 28, ww = bw - 52, wh = 104;
        drawRecessedBay(ctx, U, wx, wy, ww, wh, 6, '#1E2022', true);
        // Fine calibrated ruler ticks inside recessed dark dial window
        const freqs = ['10', '20', '50', '100', '200', '500', '1K', '2K', '5K', '10K', '50K', '100K'];
        for (let i = 0; i <= 55; i++) {
          const tx = wx + 22 + (i / 55) * (ww - 44);
          const maj = i % 5 === 0;
          ctx.strokeStyle = maj ? '#F4F2EA' : 'rgba(244,242,234,0.34)';
          ctx.lineWidth = maj ? 1.8 : 1;
          ctx.beginPath(); ctx.moveTo(tx, wy + 72); ctx.lineTo(tx, wy + (maj ? 40 : 54)); ctx.stroke();
          if (maj && freqs[i / 5]) {
            drawLabel(ctx, freqs[i / 5], tx, wy + 24, 9.5, '#F4F2EA', 'center', true);
          }
        }
        // Bright international orange vertical tuning hairline needle at 1.4kHz
        const curX = wx + 22 + (32.5 / 55) * (ww - 44);
        ctx.fillStyle = pal.acc;
        ctx.fillRect(curX - 1.8, wy + 8, 3.6, wh - 16);
        drawLabel(ctx, 'FREQ · Hz', wx + 22, wy + 88, 9, '#9BA0A6', 'left', true);
        drawLabel(ctx, '1.42 kHz LOCKED', wx + ww - 22, wy + 88, 9.5, pal.acc, 'right', true);

        // Middle Row: 4 Tactile Silkscreened Waveform Selector Buttons (SINE, SQUARE, TRIANGLE, SAW)
        const waves = ['SINE', 'SQUARE', 'TRIANGLE', 'SAW'];
        waves.forEach((wv, i) => {
          const sx = bx + 30 + i * 120, sy = by + 162, sw = 106, sh = 128;
          const active = i === 1;
          drawRaisedBlock(ctx, U, sx, sy, sw, sh, 8, active ? '#282A2D' : '#F2F0E8', active, active ? 2 : 5);
          // Crisp geometric waveform vector symbol silkscreened in upper half of button
          const icx = sx + sw * 0.5, icy = sy + 46;
          ctx.save();
          ctx.strokeStyle = active ? pal.acc : '#1D1F21';
          ctx.lineWidth = 2.8;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          if (wv === 'SINE') {
            for (let k = 0; k <= 40; k++) {
              const u = k / 40;
              const px = sx + 22 + u * (sw - 44);
              const py = icy - Math.sin(u * Math.PI * 2) * 18;
              if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
          } else if (wv === 'SQUARE') {
            ctx.moveTo(sx + 22, icy); ctx.lineTo(sx + 22, icy - 18); ctx.lineTo(icx, icy - 18);
            ctx.lineTo(icx, icy + 18); ctx.lineTo(sx + sw - 22, icy + 18); ctx.lineTo(sx + sw - 22, icy);
          } else if (wv === 'TRIANGLE') {
            ctx.moveTo(sx + 22, icy); ctx.lineTo(sx + 38, icy - 18); ctx.lineTo(sx + sw - 38, icy + 18); ctx.lineTo(sx + sw - 22, icy);
          } else {
            ctx.moveTo(sx + 22, icy + 16); ctx.lineTo(icx + 4, icy - 18); ctx.lineTo(icx + 4, icy + 16); ctx.lineTo(sx + sw - 22, icy - 18);
          }
          ctx.stroke();
          ctx.restore();

          // Button status bar & silkscreen label
          ctx.fillStyle = active ? pal.acc : '#C5C1B6';
          ctx.fillRect(sx + 24, sy + 82, sw - 48, 4);
          drawLabel(ctx, wv, sx + sw * 0.5, sy + 104, 10, active ? '#F4F2EA' : '#252729', 'center', true);
        });

        // Bottom Row: Fine Vernier Tuning Wheel + Amplitude Attenuator + Dual Output Terminals
        const ky = by + 362;
        // Large precision fluted frequency tuning wheel left
        ctx.beginPath(); ctx.arc(bx + 114, ky, 48, 0, Math.PI * 2);
        ctx.fillStyle = '#25272A'; ctx.fill();
        ctx.strokeStyle = '#8C8980'; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.arc(bx + 114, ky, 34, 0, Math.PI * 2);
        ctx.fillStyle = '#D5D2C8'; ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 132, ky - 14, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#25272A'; ctx.fill(); // Finger spinner dimple!
        drawLabel(ctx, 'FINE TUNE', bx + 114, ky + 62, 9.5, '#4A4D50', 'center', true);

        // Step attenuator rocker switches mid
        const attens = ['0dB', '-20dB', '-40dB'];
        attens.forEach((a, i) => {
          const ax = bx + 206 + i * 58;
          drawRaisedBlock(ctx, U, ax, ky - 22, 46, 44, 5, i === 0 ? pal.acc2 : '#CFCBC0', i === 0, 3);
          drawLabel(ctx, a, ax + 23, ky, 9.5, i === 0 ? '#FAF8F2' : '#1E2022', 'center', true);
        });
        drawLabel(ctx, 'OUTPUT ATTENUATION', bx + 286, ky + 42, 9, '#565A60', 'center', true);

        // Dual BNC output jacks right (50Ω MAIN & TTL SYNC)
        for (const [jx, tag] of [[bx + 426, '50Ω OUT'], [bx + 486, 'SYNC']]) {
          ctx.beginPath(); ctx.arc(jx, ky, 19, 0, Math.PI * 2);
          ctx.fillStyle = '#B8BDC2'; ctx.fill();
          ctx.strokeStyle = '#363A3E'; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.beginPath(); ctx.arc(jx, ky, 11, 0, Math.PI * 2);
          ctx.fillStyle = '#1E2022'; ctx.fill();
          ctx.beginPath(); ctx.arc(jx, ky, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = '#D8AE48'; ctx.fill();
          drawLabel(ctx, tag, jx, ky + 34, 8.5, '#1E2022', 'center', true);
        }
      }
    },

    // ── 38 · Precision Mechanical Vernier Micrometer Technical Drawing (Light · bottom_right)
    {
      id: 'ind_38', name: 'Vernier Micrometer', family: 'micrometer_dwg', layout: 'bottom_right', pal: P.DRAFTING_VELLUM,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U, { paper: true, grain: 0.048 });

        // Orthographic technical vellum drafting frame & crosshairs
        ctx.save();
        ctx.strokeStyle = 'rgba(23,30,36,0.38)'; ctx.lineWidth = 1.6;
        ctx.strokeRect(22, 22, W - 44, H - 44);
        ctx.strokeStyle = 'rgba(23,30,36,0.14)'; ctx.lineWidth = 1;
        ctx.strokeRect(28, 28, W - 56, H - 56);

        // Left vertical orthographic projection spec & callout table (x: 28..112)
        ctx.strokeStyle = 'rgba(23,30,36,0.28)';
        ctx.beginPath(); ctx.moveTo(112, 464); ctx.lineTo(112, H - 28); ctx.stroke();
        drawLabel(ctx, 'FIG. 38', 70, 492, 10, pal.acc, 'center', true);
        drawLabel(ctx, '0–25mm', 70, 514, 11, '#171E24', 'center', true);
        drawLabel(ctx, '0.01mm', 70, 534, 9.5, '#4D5963', 'center', true);
        // Cross-section detail diagram in lower-left box
        ctx.strokeStyle = '#171E24'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(70, 616, 26, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(70, 616, 15, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([5, 3]);
        ctx.beginPath(); ctx.moveTo(38, 616); ctx.lineTo(102, 616); ctx.moveTo(70, 584); ctx.lineTo(70, 648); ctx.stroke();
        ctx.setLineDash([]);
        drawLabel(ctx, 'Ø6.5 SPINDLE', 70, 666, 8, '#4D5963', 'center', true);

        // MAIN ORTHOGRAPHIC SIDE ELEVATION OF OUTSIDE MICROMETER (y: 66..440)
        const axY = 178; // Centerline of anvil-spindle-sleeve-thimble-ratchet!
        // Center datum axis dashed line
        ctx.strokeStyle = U.rgba(pal.acc, 0.55); ctx.lineWidth = 1.2;
        ctx.setLineDash([14, 5, 3, 5]);
        ctx.beginPath(); ctx.moveTo(46, axY); ctx.lineTo(562, axY); ctx.stroke();
        ctx.setLineDash([]);

        // 1) Classic Dark Hammertone-Enameled Cast-Iron C-Frame Bow (authentic Mitutoyo / Starrett finish!)
        ctx.beginPath();
        // Outer curved C-bow profile
        ctx.moveTo(74, 152);
        ctx.lineTo(106, 152);
        ctx.lineTo(106, 212);
        ctx.bezierCurveTo(104, 294, 134, 326, 174, 326);
        ctx.bezierCurveTo(214, 326, 232, 286, 232, 214);
        ctx.lineTo(232, 148);
        ctx.lineTo(268, 148);
        ctx.lineTo(268, 224);
        ctx.bezierCurveTo(268, 336, 234, 392, 168, 392);
        ctx.bezierCurveTo(96, 392, 58, 322, 58, 214);
        ctx.lineTo(58, 168);
        ctx.closePath();
        ctx.fillStyle = '#253340';
        ctx.fill();
        ctx.strokeStyle = '#121920'; ctx.lineWidth = 2.4;
        ctx.stroke();

        // Recessed forged rib contour line inside enameled C-frame
        ctx.beginPath();
        ctx.moveTo(82, 218);
        ctx.bezierCurveTo(82, 314, 114, 366, 168, 366);
        ctx.bezierCurveTo(222, 366, 248, 316, 248, 220);
        ctx.strokeStyle = 'rgba(235,242,248,0.45)'; ctx.lineWidth = 1.6; ctx.stroke();
        drawLabel(ctx, '0–25mm  0.01', 166, 348, 9.5, '#EDF2F6', 'center', true);

        // 2) Carbide Anvil (left) & Hardened Spindle Rod (right) with precision 14.32mm measurement gap!
        ctx.fillStyle = '#171E24';
        ctx.fillRect(106, axY - 12, 20, 24); // Anvil
        ctx.fillStyle = '#C7CDD2';
        ctx.fillRect(184, axY - 11, 48, 22); // Measuring spindle rod
        ctx.strokeStyle = '#171E24'; ctx.lineWidth = 1.8;
        ctx.strokeRect(184, axY - 11, 48, 22);

        // Spindle locking nut collar
        ctx.fillStyle = '#E0DDD4';
        ctx.fillRect(268, axY - 26, 26, 52);
        ctx.strokeRect(268, axY - 26, 26, 52);

        // 3) Graduated Main Sleeve Barrel (x: 294..404)
        ctx.fillStyle = '#F5F3EC';
        ctx.fillRect(294, axY - 22, 110, 44);
        ctx.strokeRect(294, axY - 22, 110, 44);
        // Sleeve datum line + 1mm upper ticks + 0.5mm lower ticks
        ctx.beginPath(); ctx.moveTo(298, axY); ctx.lineTo(404, axY); ctx.stroke();
        for (let m = 0; m <= 14; m++) {
          const mx = 304 + m * 7;
          ctx.beginPath();
          ctx.moveTo(mx, axY); ctx.lineTo(mx, axY - (m % 5 === 0 ? 15 : 9));
          ctx.moveTo(mx + 3.5, axY); ctx.lineTo(mx + 3.5, axY + 9);
          ctx.stroke();
          if (m % 5 === 0) drawLabel(ctx, String(m), mx, axY - 19, 8, '#171E24', 'center', true);
        }

        // 4) Beveled Rotating Thimble + Fine Knurled Barrel (x: 404..526)
        ctx.beginPath();
        ctx.moveTo(404, axY - 23); ctx.lineTo(436, axY - 32);
        ctx.lineTo(526, axY - 32); ctx.lineTo(526, axY + 32);
        ctx.lineTo(436, axY + 32); ctx.lineTo(404, axY + 23); ctx.closePath();
        ctx.fillStyle = '#E5E2D9'; ctx.fill();
        ctx.strokeStyle = '#171E24'; ctx.lineWidth = 2; ctx.stroke();
        // Thimble graduated circular ticks on beveled cone
        for (let t = -3; t <= 3; t++) {
          const ty = axY + t * 8.5;
          ctx.beginPath(); ctx.moveTo(406, ty); ctx.lineTo(426, ty); ctx.stroke();
          if (t === 0 || t === -2 || t === 2) {
            drawLabel(ctx, String(30 + t * 5), 434, ty, 8, pal.acc2, 'left', true);
          }
        }
        // Fine cross-hatched diamond knurling on thimble grip (x: 454..520)
        ctx.save();
        ctx.beginPath(); ctx.rect(456, axY - 29, 64, 58); ctx.clip();
        ctx.strokeStyle = 'rgba(23,30,36,0.36)'; ctx.lineWidth = 1;
        for (let d = -60; d < 120; d += 7) {
          ctx.beginPath(); ctx.moveTo(456 + d, axY - 30); ctx.lineTo(456 + d + 58, axY + 30); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(456 + d, axY + 30); ctx.lineTo(456 + d + 58, axY - 30); ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = '#171E24'; ctx.lineWidth = 1.4;
        ctx.strokeRect(456, axY - 29, 64, 58);

        // 5) Ratchet Friction Stop Knob (x: 526..556)
        ctx.fillStyle = '#D5D2C8';
        ctx.fillRect(526, axY - 16, 28, 32);
        ctx.strokeRect(526, axY - 16, 28, 32);

        // Crisp Architectural Witness Lines & Dimension Callouts (Prussian Ink + Vermilion Reading!)
        ctx.strokeStyle = U.rgba(pal.acc, 0.72); ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(126, axY - 16); ctx.lineTo(126, 98);
        ctx.moveTo(184, axY - 16); ctx.lineTo(184, 98);
        ctx.moveTo(58, 152); ctx.lineTo(58, 66);
        ctx.moveTo(554, axY - 20); ctx.lineTo(554, 66);
        ctx.stroke();
        drawDimArrow(ctx, 126, 108, 184, 108, '14.32', pal.acc2, -13);
        drawDimArrow(ctx, 58, 76, 554, 76, 'L = 136.0 mm OVERALL', pal.acc, -12);
        drawDimArrow(ctx, 294, 424, 526, 424, 'SLEEVE + THIMBLE ASSEMBLY', '#171E24', -13);

        ctx.restore();
        drawSafeZoneRail(ctx, 'bottom_right', pal, U, 'MOD-38 // ISO 3611 ELEVATION');
      }
    },

    // ── 39 · MiniDisc (MD) Cartridge Shell (Light · top_right) ──────────────
    {
      id: 'ind_39', name: 'MiniDisc Cartridge', family: 'minidisc', layout: 'top_right', pal: P.SILVER_MIST,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top_right', pal, U, 'MOD-39 // ATRAC OPTICAL DISC');

        // Left Vertical Cartridge Spine Grip Detail & MD-74 Serial Index (x: 24..108, y: 34..724)
        drawRaisedBlock(ctx, U, 24, 34, 82, 688, 8, '#C8D2D8', false, 4);
        // Embossed vertical spine label window
        drawRecessedBay(ctx, U, 38, 52, 54, 206, 4, '#202A30', true);
        ctx.save();
        ctx.translate(65, 155);
        ctx.rotate(-Math.PI * 0.5);
        drawLabel(ctx, 'MDW-74 · DIGITAL', 0, -8, 11, '#F2F5F7', 'center', true);
        drawLabel(ctx, 'RECORDABLE 74MIN', 0, 10, 8.5, '#8CC4D8', 'center', true);
        ctx.restore();
        // Tactile cartridge ejection grip grooves down lower-left spine
        for (let g = 0; g < 18; g++) {
          const gy = 294 + g * 22;
          ctx.fillStyle = '#9AA7B0';
          ctx.fillRect(38, gy, 54, 7);
          ctx.fillStyle = 'rgba(255,255,255,0.65)';
          ctx.fillRect(38, gy + 7, 54, 2);
        }

        // MAIN ICONIC SONY MINIDISC SQUARE CARTRIDGE SHELL (x: 132..566, y: 286..720)
        const mx = 132, my = 286, ms = 434;
        // Shadow + Translucent Smoked-Cyan/Slate Polycarbonate Outer Shell
        drawRaisedBlock(ctx, U, mx, my, ms, ms, 18, '#B7C8D2', false, 8);

        // Internal Structural Translucent Ribs & Optical Disc Silhouette visible subtly inside shell!
        ctx.save();
        U.drawRoundedRect(ctx, mx + 6, my + 6, ms - 12, ms - 12, 14);
        ctx.clip();
        // Faint internal concentric magneto-optical disc hint inside translucent shell
        const dcx = mx + ms * 0.46, dcy = my + ms * 0.52;
        ctx.beginPath(); ctx.arc(dcx, dcy, 178, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(26,56,74,0.14)'; ctx.fill();
        ctx.strokeStyle = 'rgba(26,56,74,0.28)'; ctx.lineWidth = 1.6; ctx.stroke();
        // Clamping stainless steel center hub visible through smoky plastic
        ctx.beginPath(); ctx.arc(dcx, dcy, 44, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(220,232,238,0.45)'; ctx.fill();
        ctx.strokeStyle = 'rgba(26,56,74,0.34)'; ctx.stroke();
        // Molded internal X-frame stiffening ribs
        ctx.strokeStyle = 'rgba(255,255,255,0.38)'; ctx.lineWidth = 2;
        ctx.strokeRect(mx + 22, my + 22, ms - 44, ms - 44);
        ctx.restore();

        // Bold Directional Insertion Triangle Arrow molded at top-center edge!
        ctx.fillStyle = pal.acc;
        ctx.beginPath();
        ctx.moveTo(mx + 148, my + 16); ctx.lineTo(mx + 168, my + 42); ctx.lineTo(mx + 128, my + 42);
        ctx.closePath(); ctx.fill();
        drawLabel(ctx, 'INSERT', mx + 148, my + 56, 8.5, '#1D2930', 'center', true);

        // ASYMMETRICAL BRUSHED-STEEL SLIDING SHUTTER ON RIGHT SIDE (Iconic MD signature!)
        const shX = mx + ms - 142, shY = my + 2, shW = 140, shH = ms - 64;
        ctx.save();
        U.drawRoundedRect(ctx, shX, shY, shW, shH, 10);
        const sg = ctx.createLinearGradient(shX, shY, shX + shW, shY);
        sg.addColorStop(0, '#AEB7BE'); sg.addColorStop(0.35, '#EDF2F5');
        sg.addColorStop(0.68, '#C3CCD2'); sg.addColorStop(1, '#9AA4AC');
        ctx.fillStyle = sg; ctx.fill();
        ctx.strokeStyle = '#38464F'; ctx.lineWidth = 1.8; ctx.stroke();
        // Horizontal fine brushed metal lines on shutter
        for (let y = shY + 6; y < shY + shH - 6; y += 4) {
          ctx.fillStyle = (y % 8 === 0) ? 'rgba(255,255,255,0.26)' : 'rgba(0,0,0,0.05)';
          ctx.fillRect(shX + 4, y, shW - 8, 1);
        }
        // Shutter detent latch recess + MD monogram stamped in metallic ink
        drawRecessedBay(ctx, U, shX + 18, shY + 26, 26, 48, 4, '#7E8A92', false);
        drawLabel(ctx, 'MD', shX + shW * 0.54, shY + 186, 42, '#1A242B', 'center', true, SANS);
        drawLabel(ctx, '74', shX + shW * 0.54, shY + 234, 34, pal.acc, 'center', true, SANS);
        drawLabel(ctx, 'DIGITAL', shX + shW * 0.54, shY + 272, 10, '#36444D', 'center', true);
        ctx.restore();

        // Recessed Matte Ivory Title Sticker Bay on Left Half of MiniDisc Shell
        const lx = mx + 26, ly = my + 74, lw = 242, lh = 328;
        drawRaisedBlock(ctx, U, lx, ly, lw, lh, 6, '#F4F3EE', false, 3);
        ctx.fillStyle = '#1E607A';
        ctx.fillRect(lx, ly, lw, 46);
        drawLabel(ctx, 'NEIGE · MD-74', lx + 16, ly + 23, 13, '#F4F7F9', 'left', true);
        // Clean ruled index lines on sticker
        ctx.strokeStyle = 'rgba(20,26,31,0.22)'; ctx.lineWidth = 1.2;
        for (let r = 0; r < 6; r++) {
          const ry = ly + 84 + r * 32;
          ctx.beginPath(); ctx.moveTo(lx + 16, ry); ctx.lineTo(lx + lw - 16, ry); ctx.stroke();
        }
        drawLabel(ctx, '01 // FIELD RECORDING', lx + 16, ly + 72, 9.5, '#141A1F', 'left', true);
        drawLabel(ctx, '02 // STEREO 44.1kHz', lx + 16, ly + 104, 9.5, '#485560', 'left');
        U.drawMicroBarcode(ctx, lx + 16, ly + 274, 152, 34, '#182026', 3939);
      }
    },

    // ── 40 · Industrial Barcode Logistics Asset Tag Plate (Light · center) ──
    {
      id: 'ind_40', name: 'Asset Tag Plate', family: 'asset_tag', layout: 'center', pal: P.GALVANIZED_ZINC,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Heavy Riveted Anodized Aluminum Serial Nameplate Outer Perimeter
        ctx.strokeStyle = '#2B333A'; ctx.lineWidth = 3;
        U.drawRoundedRect(ctx, 24, 24, W - 48, H - 48, 12);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 1.2;
        U.drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 10);
        ctx.stroke();

        // 4 Heavy Domed Stainless Rivets at Plate Corners
        for (const [rx, ry] of [[50, 50], [W - 50, 50], [50, H - 50], [W - 50, H - 50]]) {
          drawScrew(ctx, rx, ry, 13, 'rivet', false);
        }

        // TOP ASSET HEADER BAND (y: 44..248): High-Density Industrial Barcode + Serial Matrix
        drawRaisedBlock(ctx, U, 78, 42, 444, 52, 4, '#1E2428', true, 3);
        ctx.fillStyle = pal.acc;
        ctx.fillRect(78, 42, 114, 52);
        drawLabel(ctx, 'ASSET TAG', 135, 68, 13, '#FAF7F0', 'center', true, SANS);
        drawLabel(ctx, 'SN-8492-IND-V6 // REV.04', 208, 68, 13, '#EFF3F5', 'left', true);

        // High-contrast crisp machine barcode block
        drawRecessedBay(ctx, U, 48, 112, 504, 126, 6, '#F2F4F5', false);
        U.drawMicroBarcode(ctx, 68, 124, 344, 72, '#14191D', 4040);
        drawLabel(ctx, '* 8 4 9 2 - 0 0 4 0 - X 9 *', 240, 214, 12, '#14191D', 'center', true);

        // Data-matrix 2D industrial QR-grid square on right side of barcode bay
        const qx = 434, qy = 124, qCell = 8.5;
        ctx.fillStyle = '#14191D';
        ctx.fillRect(qx, qy, qCell * 11, qCell);
        ctx.fillRect(qx, qy, qCell, qCell * 11);
        for (let r = 1; r < 11; r++) {
          for (let c = 1; c < 11; c++) {
            if (((r * 7 + c * 13 + r * c) % 3) === 0 || (r === 10 && c % 2 === 0) || (c === 10 && r % 2 === 0)) {
              ctx.fillRect(qx + c * qCell, qy + r * qCell, qCell - 1, qCell - 1);
            }
          }
        }

        // BOTTOM ELECTRICAL & COMPLIANCE SPEC TABLE (y: 514..714)
        drawRecessedBay(ctx, U, 48, 514, 504, 198, 6, '#E7EBEE', false);
        // Ruled technical spec grid (3 cols x 3 rows)
        ctx.strokeStyle = '#2B333A'; ctx.lineWidth = 1.4;
        ctx.strokeRect(62, 528, 476, 116);
        ctx.beginPath();
        ctx.moveTo(62, 566); ctx.lineTo(538, 566);
        ctx.moveTo(62, 604); ctx.lineTo(538, 604);
        ctx.moveTo(220, 528); ctx.lineTo(220, 644);
        ctx.moveTo(380, 528); ctx.lineTo(380, 644);
        ctx.stroke();

        const cells = [
          ['INPUT VOLTS', '100–240 VAC', '50 / 60 Hz'],
          ['RATED LOAD',  '18.5 KG NET', 'IP65 SEALED'],
          ['INSPECTED',   'ISO-9001 QA', 'LOT #26-K9'],
        ];
        cells.forEach((row, r) => {
          const cy = 547 + r * 38;
          drawLabel(ctx, row[0], 74, cy, 10, '#4B545A', 'left', true);
          drawLabel(ctx, row[1], 232, cy, 11.5, '#151A1D', 'left', true);
          drawLabel(ctx, row[2], 392, cy, 11.5, r === 2 ? pal.acc : '#151A1D', 'left', true);
        });

        // Bottom compliance emblems: Earth Ground Symbol + CE + Double-Insulated Square + Registration Mark
        const ey = 678;
        // Protective earth ground symbol
        ctx.strokeStyle = '#151A1D'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(92, ey, 16, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(92, ey - 10); ctx.lineTo(92, ey + 2);
        ctx.moveTo(81, ey + 2); ctx.lineTo(103, ey + 2);
        ctx.moveTo(85, ey + 6); ctx.lineTo(99, ey + 6);
        ctx.moveTo(89, ey + 10); ctx.lineTo(95, ey + 10);
        ctx.stroke();
        // Double insulation square-in-square
        ctx.strokeRect(132, ey - 14, 28, 28);
        ctx.strokeRect(139, ey - 7, 14, 14);
        drawLabel(ctx, 'CE', 202, ey, 22, '#151A1D', 'center', true, SANS);
        drawLabel(ctx, 'PROPERTY OF INDUSTRIAL LABS · DO NOT REMOVE', 524, ey, 9.5, '#4B545A', 'right', true);

        drawSafeZoneRail(ctx, 'center', pal, U, 'MOD-40 // PROPERTY REGISTRY');
      }
    },

    // ── 41 · Analog Multimeter Selector Panel (Dark · bottom) ───────────────
    {
      id: 'ind_41', name: 'Analog Multimeter', family: 'multimeter', layout: 'bottom', pal: P.FLUKE_GRAPHITE,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Rugged Yellow-Trimmed Fluke/Simpson Protective Holster Bezel in upper 60% (y: 34..466)
        const mx = 38, my = 36, mw = 524, mh = 428;
        drawRaisedBlock(ctx, U, mx, my, mw, mh, 16, '#E8B322', false, 6);
        drawRaisedBlock(ctx, U, mx + 12, my + 12, mw - 24, mh - 24, 10, '#24292E', true, 0);

        // Upper Recessed Cream Multi-Scale Analog Meter Window (Ω / DC V / AC V)
        const wx = mx + 34, wy = my + 30, ww = mw - 68, wh = 246;
        drawRecessedBay(ctx, U, wx, wy, ww, wh, 8, '#F4EFE0', false, '#14171A');

        ctx.save();
        U.drawRoundedRect(ctx, wx + 2, wy + 2, ww - 4, wh - 4, 6);
        ctx.clip();
        const pcx = wx + ww * 0.5, pcy = wy + wh + 62;
        const a0 = -Math.PI * 0.78, a1 = -Math.PI * 0.22;

        // 3 Concentric Precision Calibrated Arcs: Outer OHMS (Green), Mid DC-V (Black), Inner AC-V (Red)
        const arcs = [
          { r: 238, col: '#1F7A52', w: 2.6, lbl: 'Ω',   vals: ['∞', '2K', '500', '100', '50', '20', '10', '5', '0'] },
          { r: 204, col: '#181C20', w: 2.2, lbl: 'DCV', vals: ['0', '2', '4', '6', '8', '10', '12', '14', '16'] },
          { r: 170, col: '#D63C24', w: 2.0, lbl: 'ACV', vals: ['0', '50', '100', '150', '200', '250'] },
        ];
        // Mirrored parallax anti-glare silver arc strip between DC and AC scales!
        ctx.beginPath(); ctx.arc(pcx, pcy, 187, a0, a1);
        ctx.strokeStyle = 'rgba(150,165,176,0.52)'; ctx.lineWidth = 10; ctx.stroke();

        arcs.forEach((ar, ai) => {
          ctx.beginPath(); ctx.arc(pcx, pcy, ar.r, a0, a1);
          ctx.strokeStyle = ar.col; ctx.lineWidth = ar.w; ctx.stroke();
          const n = ar.vals.length - 1;
          for (let i = 0; i <= n * 2; i++) {
            const u = i / (n * 2);
            const a = a0 + u * (a1 - a0);
            const maj = i % 2 === 0;
            const rIn = ar.r - (maj ? 12 : 6);
            ctx.strokeStyle = ar.col; ctx.lineWidth = maj ? 1.8 : 1;
            ctx.beginPath();
            ctx.moveTo(pcx + Math.cos(a) * rIn, pcy + Math.sin(a) * rIn);
            ctx.lineTo(pcx + Math.cos(a) * ar.r, pcy + Math.sin(a) * ar.r);
            ctx.stroke();
            if (maj) {
              const rTxt = ar.r + (ai === 0 ? 15 : -20);
              drawLabel(ctx, ar.vals[i / 2], pcx + Math.cos(a) * rTxt, pcy + Math.sin(a) * rTxt, ai === 0 ? 9.5 : 8.5, ar.col, 'center', true);
            }
          }
          drawLabel(ctx, ar.lbl, wx + 24, wy + 52 + ai * 30, 10.5, ar.col, 'left', true);
        });

        // Precision Pivoted Red-Tipped Galvanometer Needle positioned at 62% deflection
        const na = a0 + 0.62 * (a1 - a0);
        ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(pcx + 5, pcy + 3); ctx.lineTo(pcx + 5 + Math.cos(na) * 244, pcy + 3 + Math.sin(na) * 244); ctx.stroke();
        ctx.strokeStyle = '#D63C24'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(pcx, pcy); ctx.lineTo(pcx + Math.cos(na) * 244, pcy + Math.sin(na) * 244); ctx.stroke();

        // Lower-center multimeter model emblem inside meter face
        drawLabel(ctx, 'SIMPSON 260 · SERIES 8', pcx, wy + wh - 24, 10, '#444A50', 'center', true);
        ctx.restore();

        // Bottom Row of 4 Shrouded 4mm Test Probe Banana Jacks (10A, mA, COM, VΩ)
        const jacks = [
          { lbl: '10A FUSED', col: '#D9432B', x: mx + 92 },
          { lbl: '400mA',     col: '#E8B322', x: mx + 206 },
          { lbl: 'COM (−)',   col: '#15181B', x: mx + 320 },
          { lbl: 'V · Ω · Hz',col: '#D9432B', x: mx + 434 },
        ];
        jacks.forEach((jk) => {
          const jy = my + 344;
          // Recessed protective shroud ring
          ctx.beginPath(); ctx.arc(jk.x, jy, 32, 0, Math.PI * 2);
          ctx.fillStyle = '#121518'; ctx.fill();
          ctx.strokeStyle = jk.col; ctx.lineWidth = 5; ctx.stroke();
          // Brass internal socket ring & bore
          ctx.beginPath(); ctx.arc(jk.x, jy, 14, 0, Math.PI * 2);
          ctx.fillStyle = '#D6AC46'; ctx.fill();
          ctx.beginPath(); ctx.arc(jk.x, jy, 9, 0, Math.PI * 2);
          ctx.fillStyle = '#090B0D'; ctx.fill();
          drawLabel(ctx, jk.lbl, jk.x, jy + 48, 9.5, '#E4E7EA', 'center', true);
        });

        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-41 // CAT III 1000V VOM');
      }
    },

    // ── 42 · Mechanical Flip-Clock Split-Flap Display Module (Dark · top_right)
    {
      id: 'ind_42', name: 'Split-Flap Clock', family: 'split_flap', layout: 'top_right', pal: P.FLIPCLOCK_ESPRESSO,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top_right', pal, U, 'MOD-42 // SOLARI SPLIT-FLAP');

        // Left Vertical Mechanical Time-Set Gear Wheel & AM/PM Flag Strip (x: 24..108, y: 34..724)
        drawRecessedBay(ctx, U, 24, 34, 84, 688, 8, '#141311', true);
        drawLabel(ctx, 'SYNC', 66, 62, 9.5, '#A8A296', 'center', true);
        drawLed(ctx, 66, 86, 4.5, pal.acc, true, true);
        // Mechanical AM / PM stacked flap indicator badge
        drawRaisedBlock(ctx, U, 40, 122, 52, 46, 4, '#2C2926', true, 3);
        drawLabel(ctx, 'AM', 66, 145, 13, '#F5F2EA', 'center', true, SANS);
        drawRaisedBlock(ctx, U, 40, 178, 52, 46, 4, '#1B1A18', true, 2);
        drawLabel(ctx, 'PM', 66, 201, 13, '#686259', 'center', true, SANS);

        // Exposed knurled side time-setting thumbwheel protruding inside lower-left cutout
        drawRecessedBay(ctx, U, 44, 346, 44, 248, 6, '#0D0C0B', true);
        for (let wy = 356; wy < 584; wy += 11) {
          ctx.fillStyle = '#B8B1A4';
          ctx.fillRect(50, wy, 32, 5);
          ctx.fillStyle = '#4A453E';
          ctx.fillRect(50, wy + 5, 32, 2);
        }
        drawLabel(ctx, 'SET', 66, 616, 9.5, '#A8A296', 'center', true);
        drawLabel(ctx, '50Hz', 66, 686, 9, '#7A746A', 'center');

        // MAIN LOWER MECHANICAL SPLIT-FLAP CLOCK MODULE (x: 128..568, y: 286..722)
        const mx = 128, my = 286, mw = 440, mh = 436;
        drawRaisedBlock(ctx, U, mx, my, mw, mh, 14, '#2A2724', true, 7);
        drawRecessedBay(ctx, U, mx + 18, my + 24, mw - 36, 276, 10, '#100F0E', true);

        // Two Large Hinged Double-Digit Warm Ivory Solari Split-Flap Cards: [ 11 ] : [ 42 ]
        const drawFlapCard = (cx, cy, cw, ch, text, isOrange = false) => {
          // Top ivory card flap
          drawRaisedBlock(ctx, U, cx, cy, cw, ch * 0.5 - 3, 8, isOrange ? '#C9491B' : '#F4F1E7', false, 0);
          // Bottom ivory card flap (slightly warmer tone to show authentic directional studio light)
          drawRaisedBlock(ctx, U, cx, cy + ch * 0.5 + 3, cw, ch * 0.5 - 3, 8, isOrange ? '#B33D14' : '#E6E2D5', false, 3);

          // Bold architectural jet-black condensed flip numerals clipped cleanly across the split hinge gap!
          ctx.save();
          ctx.font = `700 108px ${SANS}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          // Upper half text
          ctx.save();
          ctx.beginPath(); ctx.rect(cx, cy, cw, ch * 0.5 - 3); ctx.clip();
          ctx.fillStyle = '#191816';
          ctx.fillText(text, cx + cw * 0.5, cy + ch * 0.5 + 4);
          ctx.restore();
          // Lower half text (with subtle top hinge shadow cast onto lower card)
          ctx.save();
          ctx.beginPath(); ctx.rect(cx, cy + ch * 0.5 + 3, cw, ch * 0.5 - 3); ctx.clip();
          ctx.fillStyle = '#24221F';
          ctx.fillText(text, cx + cw * 0.5, cy + ch * 0.5 + 4);
          const sh = ctx.createLinearGradient(0, cy + ch * 0.5 + 3, 0, cy + ch * 0.5 + 24);
          sh.addColorStop(0, 'rgba(0,0,0,0.22)'); sh.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = sh; ctx.fillRect(cx, cy + ch * 0.5 + 3, cw, 22);
          ctx.restore();
          ctx.restore();

          // Mechanical black split bar & polished stainless chrome hinge pins on left & right!
          ctx.fillStyle = '#090808';
          ctx.fillRect(cx - 2, cy + ch * 0.5 - 3, cw + 4, 6);
          drawRaisedBlock(ctx, U, cx - 5, cy + ch * 0.5 - 12, 10, 24, 3, '#A6A094', false, 0);
          drawRaisedBlock(ctx, U, cx + cw - 5, cy + ch * 0.5 - 12, 10, 24, 3, '#A6A094', false, 0);
        };

        drawFlapCard(mx + 34, my + 48, 174, 224, '11', false);
        drawFlapCard(mx + 232, my + 48, 174, 224, '42', false);

        // Mechanical square separator colon bars between Hour & Minute modules
        ctx.fillStyle = pal.acc;
        ctx.fillRect(mx + 216, my + 122, 8, 18);
        ctx.fillRect(mx + 216, my + 182, 8, 18);

        // Lower mechanical day/date mini split-flap strip (THU · 01 · DEC · 26)
        const miniFlaps = [
          { x: mx + 26,  w: 112, t: 'THU', acc: true },
          { x: mx + 150, w: 72,  t: '01',  acc: false },
          { x: mx + 234, w: 102, t: 'DEC', acc: false },
          { x: mx + 348, w: 66,  t: '26',  acc: false },
        ];
        miniFlaps.forEach((mf) => {
          drawRaisedBlock(ctx, U, mf.x, my + 324, mf.w, 72, 6, mf.acc ? pal.acc : '#EFECE1', false, 3);
          drawLabel(ctx, mf.t, mf.x + mf.w * 0.5, my + 360, 24, mf.acc ? '#F5F2EA' : '#191816', 'center', true, SANS);
          ctx.fillStyle = '#0B0A09';
          ctx.fillRect(mf.x, my + 358, mf.w, 3);
        });
      }
    },

    // ── 43 · Submarine Depth Gauge & Pressure Hatch Wheel (Dark · bottom_right)
    {
      id: 'ind_43', name: 'Submarine Depth', family: 'submarine_gauge', layout: 'bottom_right', pal: P.SUBMARINE_GUNMETAL,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Left Full-Height Illuminated Cream Hydrostatic Depth Column (0m to -400m) (x: 24..112, y: 30..726)
        drawRecessedBay(ctx, U, 24, 30, 88, 696, 8, '#DCE6E8', false, '#141D21');
        drawLabel(ctx, 'DEPTH m', 68, 54, 9, '#1A282E', 'center', true);

        // Crush-depth danger zone red-orange bar below -300m
        ctx.fillStyle = U.rgba(pal.acc, 0.24);
        ctx.fillRect(28, 548, 80, 168);
        ctx.fillStyle = pal.acc;
        ctx.fillRect(28, 548, 8, 168);

        // Graduated depth ruler scale ticks (0 .. 400m)
        for (let m = 0; m <= 400; m += 10) {
          const ty = 86 + (m / 400) * 616;
          const maj = m % 50 === 0;
          const danger = m >= 300;
          ctx.strokeStyle = danger ? '#C84414' : (maj ? '#162226' : 'rgba(22,34,38,0.42)');
          ctx.lineWidth = maj ? 2 : 1;
          ctx.beginPath(); ctx.moveTo(110, ty); ctx.lineTo(110 - (maj ? 26 : 13), ty); ctx.stroke();
          if (maj) {
            drawLabel(ctx, String(m), 76, ty, 10, danger ? '#C84414' : '#162226', 'right', true);
          }
        }
        // Brass sliding depth index pointer arrow at -240m!
        const curY = 86 + (240 / 400) * 616;
        ctx.fillStyle = '#C84414';
        ctx.beginPath();
        ctx.moveTo(112, curY); ctx.lineTo(90, curY - 9); ctx.lineTo(90, curY + 9); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#C84414'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(30, curY); ctx.lineTo(92, curY); ctx.stroke();

        // UPPER-RIGHT ZONE (x: 132..570, y: 30..464): Brushed Naval Steel Pressure Bulkhead & 6-Spoke Hatch Wheel!
        drawRaisedBlock(ctx, U, 134, 32, 434, 432, 10, '#BAC9CF', false, 6);
        const hcx = 351, hcy = 248;

        // Outer heavy machined dark steel flange collar contrasting boldly on naval steel bulkhead!
        ctx.beginPath(); ctx.arc(hcx, hcy, 178, 0, Math.PI * 2);
        ctx.fillStyle = '#24333A'; ctx.fill();
        ctx.strokeStyle = '#11181C'; ctx.lineWidth = 2.5; ctx.stroke();

        ctx.beginPath(); ctx.arc(hcx, hcy, 136, 0, Math.PI * 2);
        ctx.fillStyle = '#182328'; ctx.fill();
        ctx.strokeStyle = '#5AC2C9'; ctx.lineWidth = 1.6; ctx.stroke();

        // 12 Heavy Perimeter Hex Flange Bolts around pressure bulkhead ring
        for (let b = 0; b < 12; b++) {
          const a = (b / 12) * Math.PI * 2;
          const bx = hcx + Math.cos(a) * 157, by = hcy + Math.sin(a) * 157;
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const ha = (k * Math.PI) / 3 + a;
            const px = bx + Math.cos(ha) * 11, py = by + Math.sin(ha) * 11;
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = '#9CB1BA'; ctx.fill();
          ctx.strokeStyle = '#0D1417'; ctx.lineWidth = 1.4; ctx.stroke();
        }

        // Bold 6-Spoke Cast Steel Hatch Locking Handwheel
        ctx.save();
        // Wheel outer rim shadow & solid metallic torus ring
        ctx.beginPath(); ctx.arc(hcx + 4, hcy + 6, 108, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 18; ctx.stroke();

        // 6 radial spokes
        for (let s = 0; s < 6; s++) {
          const a = (s / 6) * Math.PI * 2 + 0.25;
          ctx.strokeStyle = '#B8C8D0'; ctx.lineWidth = 11; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(hcx, hcy); ctx.lineTo(hcx + Math.cos(a) * 106, hcy + Math.sin(a) * 106);
          ctx.stroke();
          ctx.strokeStyle = '#2B3B42'; ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(hcx + Math.cos(a) * 32, hcy + Math.sin(a) * 32);
          ctx.lineTo(hcx + Math.cos(a) * 96, hcy + Math.sin(a) * 96);
          ctx.stroke();
        }
        // Outer tubular wheel ring
        ctx.beginPath(); ctx.arc(hcx, hcy, 106, 0, Math.PI * 2);
        ctx.strokeStyle = '#DCE6EB'; ctx.lineWidth = 16; ctx.stroke();
        ctx.beginPath(); ctx.arc(hcx, hcy, 106, 0, Math.PI * 2);
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 2.4; ctx.setLineDash([18, 12]); ctx.stroke();
        ctx.setLineDash([]);

        // Center machined locking boss & engraved pressure rating
        ctx.beginPath(); ctx.arc(hcx, hcy, 34, 0, Math.PI * 2);
        ctx.fillStyle = '#2E4047'; ctx.fill();
        ctx.strokeStyle = '#DCE6EB'; ctx.lineWidth = 2.4; ctx.stroke();
        drawLabel(ctx, '40 BAR', hcx, hcy, 10, '#ECF3F5', 'center', true);
        ctx.restore();

        // Technical corner datum labels inside hatch bay
        drawLabel(ctx, 'HATCH SEC-04 · DOGGED', 150, 52, 9.5, '#162328', 'left', true);
        drawLabel(ctx, 'TEST: 420m', 552, 52, 9.5, '#C84414', 'right', true);
        drawLabel(ctx, 'OPEN ↺  /  DOG ↻', 351, 448, 9.5, '#162328', 'center', true);

        drawSafeZoneRail(ctx, 'bottom_right', pal, U, 'MOD-43 // HYDROSTATIC HULL');
      }
    },

    // ── 44 · Braun ET66 Calculator Button Grid (Light · top) ────────────────
    {
      id: 'ind_44', name: 'Braun ET66 Calc', family: 'braun_et66', layout: 'top', pal: P.STUDIO_ASH,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top', pal, U, 'MOD-44 // DIETER RAMS ET66');

        // Iconic 1987 Dieter Rams / Dietrich Lubs Braun ET66 Matte-Black Calculator Body (y: 280..726)
        const cx = 104, cy = 282, cw = 392, ch = 444;
        drawRaisedBlock(ctx, U, cx, cy, cw, ch, 14, '#242628', true, 9);

        // Top bezel brand strip & green-gray recessed 8-digit LCD window
        drawLabel(ctx, 'BRAUN', cx + 28, cy + 28, 14, '#E8E7E2', 'left', true, SANS);
        drawLabel(ctx, 'ET 66', cx + cw - 28, cy + 28, 11, '#8A8F94', 'right', true);

        const lx = cx + 24, ly = cy + 48, lw = cw - 48, lh = 64;
        drawRecessedBay(ctx, U, lx, ly, lw, lh, 5, '#8F9B87', false, '#141618');
        // Crisp dark LCD digits '0.00482' inside recessed olive-sage display
        const lcd = ['0', '0', '4', '8', '2'];
        lcd.forEach((d, i) => {
          draw7Seg(ctx, lx + 136 + i * 38, ly + 12, 26, 40, d, '#1B2219', 'rgba(27,34,25,0.08)');
        });
        ctx.fillStyle = '#1B2219';
        ctx.fillRect(lx + 166, ly + 46, 5, 5); // Decimal point
        drawLabel(ctx, 'M', lx + 16, ly + 22, 11, '#1B2219', 'left', true);

        // Iconic 5 cols x 5 rows Color-Coded Rounded-Dome Circular Key Matrix!
        // Faithful Braun ET66 colorway:
        // Black numerics (#1B1D1F), Olive-brown operators (#6E6552), Vivid Green ON/M+ (#2D8A56), Crimson C (#C9382B), Iconic Bright Yellow = (#E8B924)!
        const grid = [
          [['M+', '#2D8A56'], ['M−', '#6E6552'], ['MR', '#6E6552'], ['MC', '#6E6552'], ['CE', '#C9382B']],
          [['7',  '#1A1C1E'], ['8',  '#1A1C1E'], ['9',  '#1A1C1E'], ['÷',  '#6E6552'], ['√',  '#6E6552']],
          [['4',  '#1A1C1E'], ['5',  '#1A1C1E'], ['6',  '#1A1C1E'], ['×',  '#6E6552'], ['%',  '#6E6552']],
          [['1',  '#1A1C1E'], ['2',  '#1A1C1E'], ['3',  '#1A1C1E'], ['−',  '#6E6552'], ['±',  '#6E6552']],
          [['0',  '#1A1C1E'], ['.',  '#1A1C1E'], ['=',  '#E8B924'], ['+',  '#6E6552'], ['ON', '#2D8A56']],
        ];
        const gx0 = cx + 26, gy0 = cy + 136;
        const stepX = (cw - 52) / 5, stepY = 58;

        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 5; c++) {
            const [lbl, col] = grid[r][c];
            const bx = gx0 + c * stepX + 4;
            const by = gy0 + r * stepY + 4;
            const bw = stepX - 8, bh = 44;
            const isYellow = col === '#E8B924';

            // Deep circular-pill socket shadow
            U.drawRoundedRect(ctx, bx + 1, by + 4, bw, bh, 22);
            ctx.fillStyle = 'rgba(0,0,0,0.65)';
            ctx.fill();

            // Iconic convex Braun dome button
            U.drawRoundedRect(ctx, bx, by, bw, bh, 22);
            const bg = ctx.createLinearGradient(bx, by, bx, by + bh);
            bg.addColorStop(0, U.adjustHex(col, 16));
            bg.addColorStop(1, U.adjustHex(col, -12));
            ctx.fillStyle = bg;
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.16)';
            ctx.lineWidth = 1.1;
            ctx.stroke();

            // Crisp silkscreen key symbol
            drawLabel(ctx, lbl, bx + bw * 0.5, by + bh * 0.5 + 0.5, lbl.length > 1 ? 12 : 16, isYellow ? '#181A1C' : '#F4F3EE', 'center', true, SANS);
          }
        }
      }
    },

    // ── 45 · Optical Bench / Laser Interferometer Diagram (Dark · center) ───
    {
      id: 'ind_45', name: 'Laser Optical Bench', family: 'optical_bench', layout: 'center', pal: P.OPTICAL_INDIGO,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Helper: Precision Optical Table Breadboard (light stainless steel top deck vs dark optical darkroom bottom!)
        const drawOpticalTable = (y, h, lightSteel = false) => {
          if (lightSteel) {
            drawRaisedBlock(ctx, U, 30, y, 540, h, 8, '#D5DCE8', false, 5);
            ctx.fillStyle = 'rgba(20,28,46,0.34)';
          } else {
            drawRecessedBay(ctx, U, 30, y, 540, h, 8, '#0D111D', true);
            ctx.fillStyle = 'rgba(150,160,189,0.22)';
          }
          // Crisp precision 24mm optical breadboard tapped-hole grid
          for (let gx = 52; gx < 556; gx += 24) {
            for (let gy = y + 20; gy < y + h - 14; gy += 24) {
              ctx.beginPath(); ctx.arc(gx, gy, 1.8, 0, Math.PI * 2); ctx.fill();
            }
          }
        };

        // Helper: 45° Optical Glass Beam-Splitter Cube / Dielectric Mirror Mount
        const drawMirror = (cx, cy, ang, len, isSplitter = false) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(ang);
          if (isSplitter) {
            ctx.fillStyle = 'rgba(26,120,170,0.24)';
            ctx.strokeStyle = '#156A99'; ctx.lineWidth = 2;
            ctx.fillRect(-18, -18, 36, 36);
            ctx.strokeRect(-18, -18, 36, 36);
            ctx.beginPath(); ctx.moveTo(-18, -18); ctx.lineTo(18, 18); ctx.stroke();
          } else {
            // Anodized kinematic mirror mount backing + reflective front surface
            ctx.fillStyle = '#1E2538';
            ctx.fillRect(-len * 0.5, -9, len, 7);
            ctx.fillStyle = '#4FBCE6';
            ctx.fillRect(-len * 0.5, -2, len, 3.5);
          }
          ctx.restore();
        };

        // TOP OPTICAL BENCH (y: 30..248): Stainless Steel Breadboard Michelson Laser Interferometer Path!
        drawOpticalTable(32, 214, true);
        // HeNe Ruby Laser Source Housing on far-left
        drawRaisedBlock(ctx, U, 48, 114, 72, 48, 4, '#1C2336', true, 3);
        drawLabel(ctx, 'HeNe', 84, 130, 10, '#F0F2F8', 'center', true);
        drawLabel(ctx, '632.8nm', 84, 146, 8.5, '#FF5C5C', 'center', true);

        // Razor-sharp optical ruby-red laser beam paths (NO blurry glowing blobs!)
        const drawBeam = (pts, col) => {
          ctx.save();
          ctx.strokeStyle = U.rgba(col, 0.28); ctx.lineWidth = 5.5;
          ctx.beginPath(); pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); ctx.stroke();
          ctx.strokeStyle = col; ctx.lineWidth = 2.2;
          ctx.beginPath(); pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); ctx.stroke();
          ctx.restore();
        };

        drawBeam([[120, 138], [462, 138]], '#E02828');              // Main horizontal arm to Mirror M2
        drawBeam([[264, 138], [264, 62]], '#E02828');               // Upper reference arm to Mirror M1
        drawBeam([[264, 138], [264, 212], [508, 212]], '#1285B5');  // Interference cyan readout beam to Detector!

        // Biconvex collimating lens on main path
        ctx.save();
        ctx.strokeStyle = '#1285B5'; ctx.lineWidth = 2;
        ctx.fillStyle = 'rgba(18,133,181,0.22)';
        ctx.beginPath();
        ctx.ellipse(184, 138, 7, 26, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.restore();

        drawMirror(264, 138, 0, 36, true);                 // 50/50 Beam Splitter Cube
        drawMirror(264, 58, 0, 46, false);                 // Reference Mirror M1 (top)
        drawMirror(466, 138, Math.PI * 0.5, 46, false);    // Moving Mirror M2 (right)
        drawMirror(264, 212, Math.PI * 0.25, 42, false);   // 45° Fold Mirror
        // Photodiode detector housing bottom-right
        drawRaisedBlock(ctx, U, 496, 192, 54, 40, 4, '#1C2336', true, 3);
        drawLabel(ctx, 'PD-1', 523, 212, 9.5, '#64D2F2', 'center', true);

        drawLabel(ctx, 'M1 REF', 302, 58, 8.5, '#1D253A', 'left', true);
        drawLabel(ctx, 'BS 50:50', 292, 122, 8.5, '#12658A', 'left', true);
        drawLabel(ctx, 'M2 ΔL', 494, 138, 8.5, '#1D253A', 'left', true);

        // BOTTOM OPTICAL BENCH (y: 514..724): Equilateral Dispersion Prism & Fringe Interference Pattern!
        drawOpticalTable(514, 208);
        // Incoming white collimated beam -> Prism -> Dispersed red/gold/cyan spectral rays!
        drawBeam([[56, 636], [202, 610]], '#F0F2F8');
        drawBeam([[256, 602], [412, 558]], '#FF4D4D');
        drawBeam([[258, 612], [412, 618]], '#F0B840');
        drawBeam([[254, 622], [412, 676]], '#4FC4E8');

        // Equilateral optical crown-glass prism triangle
        ctx.beginPath();
        ctx.moveTo(230, 548); ctx.lineTo(290, 658); ctx.lineTo(170, 658); ctx.closePath();
        ctx.fillStyle = 'rgba(122,212,240,0.16)'; ctx.fill();
        ctx.strokeStyle = '#9CDDF2'; ctx.lineWidth = 2.2; ctx.stroke();
        drawLabel(ctx, 'BK7 · 60°', 230, 680, 9, '#96A0BD', 'center', true);

        // Right-side Interferometer Fringe Sensor Screen (vertical crisp alternating dark/bright bands!)
        drawRecessedBay(ctx, U, 424, 538, 122, 160, 6, '#080B14', true, '#4FC4E8');
        for (let f = 0; f < 13; f++) {
          const fx = 434 + f * 8.4;
          const intensity = 0.5 + 0.5 * Math.cos(f * 1.15);
          ctx.fillStyle = U.rgba('#FF4D4D', 0.15 + intensity * 0.72);
          ctx.fillRect(fx, 548, 4.5, 118);
        }
        drawLabel(ctx, 'Δφ = 2π·ΔL/λ', 485, 684, 8.5, '#96A0BD', 'center', true);

        drawSafeZoneRail(ctx, 'center', pal, U, 'MOD-45 // OPTICAL INTERFEROMETRY');
      }
    },

    // ── 46 · Industrial Ventilation Louver & Heat-Sink Fin Array (Light · bottom_right)
    {
      id: 'ind_46', name: 'Heat-Sink Fin Array', family: 'heatsink_fins', layout: 'bottom_right', pal: P.BRUSHED_SILVER,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Bold Sculptural Extruded 6063 Aluminum Heat-Sink Fin Array spanning upper 60% & left third!
        const drawFinBank = (x, y, w, h, pitch) => {
          // Deep recessed black-anodized channel plenum
          drawRecessedBay(ctx, U, x, y, w, h, 4, '#24292E', true);
          for (let fx = x + 10; fx < x + w - 12; fx += pitch) {
            // Fin cast directional shadow into trough
            ctx.fillStyle = 'rgba(0,0,0,0.52)';
            ctx.fillRect(fx + 8, y + 6, 7, h - 12);
            // Machined aluminum vertical fin face
            const fg = ctx.createLinearGradient(fx, y, fx + 9, y);
            fg.addColorStop(0, '#F4F7FA');
            fg.addColorStop(0.55, '#CED4DA');
            fg.addColorStop(1, '#8C949C');
            ctx.fillStyle = fg;
            ctx.fillRect(fx, y + 4, 9, h - 8);
            // Crisp top specular edge
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(fx, y + 4, 9, 2);
          }
        };

        // Upper Primary Extrusion Block (y: 36..452)
        drawFinBank(34, 38, 532, 412, 22);

        // Two Machined Horizontal Stainless Thermal Clamp Cross-Bars cutting cleanly across the fins!
        for (const barY of [146, 326]) {
          drawRaisedBlock(ctx, U, 26, barY, 548, 34, 3, '#CFD5DB', false, 5);
          ctx.fillStyle = pal.acc;
          ctx.fillRect(26, barY, 10, 34);
          for (const sx of [56, 204, 396, 544]) {
            drawScrew(ctx, sx, barY + 17, 7.5, 'hex', false);
          }
          drawLabel(ctx, barY < 200 ? 'THERMAL RESISTANCE 0.42 °C/W · 6063-T5' : 'EXTRUSION PROFILE #HS-46 · PASSIVE CONVECTION', 300, barY + 17, 9, '#1A2026', 'center', true);
        }

        // Left Vertical Secondary Cooling Louver Rail down lower-left side (x: 34..112, y: 472..720)
        drawRecessedBay(ctx, U, 34, 474, 78, 246, 6, '#B8C0C7', false);
        for (let ly = 492; ly < 696; ly += 18) {
          // Angled stamped sheet-metal ventilation louver slot
          ctx.fillStyle = '#1E2328';
          ctx.fillRect(46, ly, 54, 7);
          ctx.fillStyle = '#EFF3F6';
          ctx.fillRect(46, ly + 7, 54, 4);
        }
        drawLabel(ctx, 'MAX 85°C', 73, 706, 8.5, pal.acc, 'center', true);

        drawSafeZoneRail(ctx, 'bottom_right', pal, U, 'MOD-46 // EXTRUDED THERMAL');
      }
    },

    // ── 47 · Vintage Morse Telegraph Key & Signal Timing Tape (Dark · center) ─
    {
      id: 'ind_47', name: 'Morse Telegraph Key', family: 'morse_telegraph', layout: 'center', pal: P.MORSE_BRONZE_DARK,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // TOP SIGNAL TIMING TAPE DECK (y: 34..246): Perforated Cream Paper Tape Ribbon with Crisp Morse Code!
        drawRecessedBay(ctx, U, 32, 36, 536, 206, 8, '#13120F', true);
        // Chrome tape-guide rollers left & right
        for (const gx of [62, 538]) {
          ctx.beginPath(); ctx.arc(gx, 138, 18, 0, Math.PI * 2);
          ctx.fillStyle = '#C8B072'; ctx.fill();
          ctx.strokeStyle = '#181612'; ctx.lineWidth = 2; ctx.stroke();
          ctx.beginPath(); ctx.arc(gx, 138, 7, 0, Math.PI * 2);
          ctx.fillStyle = '#181612'; ctx.fill();
        }

        // Two Parallel Crisp Cream Paper Signal Tapes running horizontally across deck!
        const drawTape = (ty, seq, label) => {
          ctx.fillStyle = '#EFE9D8';
          ctx.fillRect(42, ty, 516, 54);
          ctx.strokeStyle = '#9C9482'; ctx.lineWidth = 1.2;
          ctx.strokeRect(42, ty, 516, 54);
          // Fine sprocket feed dots along upper/lower edges of tape
          for (let px = 52; px < 550; px += 16) {
            ctx.beginPath(); ctx.arc(px, ty + 7, 1.8, 0, Math.PI * 2);
            ctx.arc(px, ty + 47, 1.8, 0, Math.PI * 2);
            ctx.fillStyle = '#38342C'; ctx.fill();
          }
          // Bold crisp ink Morse dots (●) & dashes (▬) printed down tape center!
          let cx = 74;
          for (const sym of seq) {
            if (sym === '.') {
              ctx.fillStyle = '#1D1B17';
              ctx.fillRect(cx, ty + 22, 12, 10);
              cx += 20;
            } else if (sym === '-') {
              ctx.fillStyle = '#C8562E';
              ctx.fillRect(cx, ty + 22, 34, 10);
              cx += 42;
            } else {
              cx += 22;
            }
          }
          drawLabel(ctx, label, 544, ty + 27, 8.5, '#5C564A', 'right', true);
        };

        drawTape(68,  ['-', '.', '-', '.', ' ', '.', '-', '.', '.', ' ', '.', '.', '.', ' ', '-', '-', '-'], 'TX-01');
        drawTape(152, ['.', '.', '.', ' ', '-', '-', '-', ' ', '.', '.', '.', ' ', '-', '.', '-', ' ', '-'], 'RX-02');
        drawLabel(ctx, 'ITU MORSE SYPHON RECORDER · 24 WPM', 300, 49, 9, '#ABA393', 'center', true);

        // BOTTOM STRAIGHT BRASS TELEGRAPH KEY ORTHOGRAPHIC ELEVATION (y: 514..724)
        drawRecessedBay(ctx, U, 32, 514, 536, 208, 8, '#151411', true);
        // Heavy cast-iron insulated base plinth
        drawRaisedBlock(ctx, U, 74, 658, 452, 34, 4, '#2C2A25', true, 4);
        drawScrew(ctx, 102, 675, 6, 'slotted', true);
        drawScrew(ctx, 498, 675, 6, 'slotted', true);

        // Machined Brass Fulcrum Trunnion Post (center-right)
        drawRaisedBlock(ctx, U, 336, 588, 34, 70, 3, '#D99B38', false, 2);
        // Rear tension adjustment knurled brass thumbscrew & coiled steel return spring
        drawRaisedBlock(ctx, U, 434, 566, 18, 92, 2, '#C28A2E', false, 0);
        drawKnurlBand(ctx, 422, 550, 42, 16, 4, '#D99B38', false, U);
        // Coiled spring zig-zag under rear lever
        ctx.strokeStyle = '#C9C4B8'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let s = 0; s < 6; s++) {
          ctx.lineTo(392 + (s % 2 === 0 ? -9 : 9), 618 + s * 7);
        }
        ctx.stroke();

        // Front contact anvil post & binding terminal screw (left-mid)
        drawRaisedBlock(ctx, U, 196, 628, 32, 30, 3, '#D99B38', false, 2);
        ctx.fillStyle = '#F0ECE0';
        ctx.fillRect(204, 622, 16, 6); // Platinum contact point!

        // Pivoting Solid Brass Telegraph Key Lever Bar (tilted slightly ready to strike!)
        ctx.save();
        ctx.translate(353, 608);
        ctx.rotate(-0.045);
        drawRaisedBlock(ctx, U, -206, -10, 312, 20, 3, '#DFAA46', false, 4);
        // Center pivot axle screw
        drawScrew(ctx, 0, 0, 8, 'slotted', false);
        // Front Bakelite circular finger-knob & skirt mounted on left end of brass lever!
        ctx.fillStyle = '#2B2824';
        ctx.fillRect(-206, -34, 72, 12); // Wide flat skirt
        drawRaisedBlock(ctx, U, -192, -52, 44, 22, 10, '#1C1A18', true, 0);
        ctx.fillStyle = '#D99B38';
        ctx.fillRect(-176, -22, 12, 14); // Brass knob stem
        ctx.restore();

        drawLabel(ctx, 'J-38 STRAIGHT KEY · BRASS / BAKELITE', 300, 536, 9.5, '#D99B38', 'center', true);
        drawSafeZoneRail(ctx, 'center', pal, U, 'MOD-47 // TELEGRAPH STATION');
      }
    },

    // ── 48 · Turntable Tonearm & Strobe Platter Rim (Dark · bottom_right) ───
    {
      id: 'ind_48', name: 'Turntable Tonearm', family: 'turntable_arm', layout: 'bottom_right', pal: P.TURNTABLE_SL1200,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Iconic Technics SL-1200MK2 Brushed Silver-Aluminum Top Deck Plinth across upper 60% (y: 22..466)
        drawRaisedBlock(ctx, U, 22, 22, 556, 444, 10, '#CFD5DB', false, 6);

        // UPPER-LEFT: Curved Machined Aluminum Stroboscope Platter Rim (Technics SL-1200 tribute!)
        const pcx = -12, pcy = 186;
        ctx.save();
        ctx.beginPath(); ctx.rect(22, 22, 556, 444); ctx.clip();

        // Dark cast platter edge recess
        ctx.beginPath(); ctx.arc(pcx, pcy, 336, 0, Math.PI * 2);
        ctx.fillStyle = '#121417'; ctx.fill();
        // Machined sloping silver platter rim
        ctx.beginPath(); ctx.arc(pcx, pcy, 326, 0, Math.PI * 2);
        ctx.fillStyle = '#2A2E33'; ctx.fill();
        ctx.strokeStyle = '#9EA5AD'; ctx.lineWidth = 2.2; ctx.stroke();

        // Precision 4-Row Stroboscope Pitch Dots around platter bevel (3.3%, 0%, +3.3%, +6%)!
        const strobeRows = [
          { r: 314, size: 2.3, step: 0.036 },
          { r: 303, size: 3.6, step: 0.044 },
          { r: 291, size: 2.3, step: 0.038 },
          { r: 281, size: 1.8, step: 0.032 },
        ];
        strobeRows.forEach((sr) => {
          for (let a = -0.8; a <= 1.25; a += sr.step) {
            ctx.beginPath();
            ctx.arc(pcx + Math.cos(a) * sr.r, pcy + Math.sin(a) * sr.r, sr.size, 0, Math.PI * 2);
            ctx.fillStyle = '#E0E5EB'; ctx.fill();
          }
        });

        // Inner dark rubber slipmat & vinyl microgrooves
        ctx.beginPath(); ctx.arc(pcx, pcy, 264, 0, Math.PI * 2);
        ctx.fillStyle = '#15171A'; ctx.fill();
        for (let r = 110; r < 258; r += 10) {
          ctx.beginPath(); ctx.arc(pcx, pcy, r, -0.7, 1.15);
          ctx.strokeStyle = 'rgba(255,255,255,0.065)'; ctx.lineWidth = 1; ctx.stroke();
        }
        // Crisp orange-red vinyl record center label segment
        ctx.beginPath(); ctx.arc(pcx, pcy, 96, 0, Math.PI * 2);
        ctx.fillStyle = pal.acc; ctx.fill();
        ctx.beginPath(); ctx.arc(pcx, pcy, 12, 0, Math.PI * 2);
        ctx.fillStyle = '#DFE4E8'; ctx.fill();
        ctx.restore();

        // Left Vertical Silver-Brushed Pitch Control Fader (+/-8% Quartz Lock) (x: 24..112, y: 472..724)
        drawRaisedBlock(ctx, U, 26, 474, 84, 248, 8, '#CFD5DB', false, 4);
        drawLabel(ctx, 'PITCH ±8%', 68, 496, 8.5, '#1D2024', 'center', true);
        // Pitch slot + center green quartz lock LED
        drawRecessedBay(ctx, U, 64, 518, 8, 174, 4, '#090A0C', true);
        drawLed(ctx, 94, 605, 3.8, '#28B860', true, false);
        for (let t = 0; t <= 8; t++) {
          const ty = 524 + t * 20.2;
          ctx.strokeStyle = t === 4 ? '#1E964C' : 'rgba(20,24,28,0.48)';
          ctx.beginPath(); ctx.moveTo(42, ty); ctx.lineTo(58, ty); ctx.stroke();
        }
        drawRaisedBlock(ctx, U, 44, 592, 48, 26, 4, '#24272B', true, 4);
        ctx.fillStyle = '#F2F3F5'; ctx.fillRect(46, 604, 44, 2.5);
        drawLabel(ctx, '33 / 45', 68, 708, 9, '#C93818', 'center', true);

        // UPPER-RIGHT: Gimbal Bearing Ring, Counterweight Dial, Anti-Skate & S-Shaped Brushed-Chrome Tonearm!
        const gcx = 468, gcy = 148;
        // Circular recessed tonearm mounting base plate + calibrated VTA height lock ring
        ctx.beginPath(); ctx.arc(gcx, gcy, 88, 0, Math.PI * 2);
        ctx.fillStyle = '#15171A'; ctx.fill();
        ctx.strokeStyle = '#6A717A'; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.beginPath(); ctx.arc(gcx, gcy, 72, 0, Math.PI * 2);
        ctx.fillStyle = '#25282D'; ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.4; ctx.stroke();

        // Anti-skate calibration dial next to gimbal
        ctx.beginPath(); ctx.arc(gcx - 56, gcy + 62, 18, 0, Math.PI * 2);
        ctx.fillStyle = '#32363C'; ctx.fill();
        ctx.strokeStyle = '#D0D5DC'; ctx.lineWidth = 1.4; ctx.stroke();
        drawLabel(ctx, '2.0', gcx - 56, gcy + 62, 8.5, '#F2F3F5', 'center', true);

        // Calibrated rear Counterweight Cylinder behind gimbal
        ctx.save();
        ctx.translate(gcx, gcy);
        ctx.rotate(-0.35);
        drawRaisedBlock(ctx, U, -16, -98, 32, 54, 4, '#444950', true, 3);
        ctx.fillStyle = '#E84A27';
        ctx.fillRect(-16, -54, 32, 5); // Tracking force scale ring
        ctx.restore();

        // Sleek Brushed-Chrome S-Shaped Tonearm Tube curving gracefully toward platter grooves!
        ctx.save();
        ctx.lineCap = 'round';
        // Cast shadow
        ctx.strokeStyle = 'rgba(0,0,0,0.48)'; ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.moveTo(gcx + 6, gcy + 8);
        ctx.bezierCurveTo(446, 246, 488, 322, 344, 396);
        ctx.stroke();
        // Outer chrome tube
        ctx.strokeStyle = '#D5DCE2'; ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(gcx, gcy);
        ctx.bezierCurveTo(440, 238, 482, 314, 338, 388);
        ctx.stroke();
        // Specular highlight thread
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(gcx - 1, gcy);
        ctx.bezierCurveTo(439, 238, 481, 314, 337, 388);
        ctx.stroke();
        ctx.restore();

        // Gimbal bearing housing bridge over pivot
        drawRaisedBlock(ctx, U, gcx - 28, gcy - 24, 56, 48, 8, '#34383E', true, 4);
        drawScrew(ctx, gcx, gcy, 10, 'slotted', true, 0.2);

        // Angled Slotted Headshell & Cartridge at end of tonearm!
        ctx.save();
        ctx.translate(334, 390);
        ctx.rotate(0.56);
        drawRaisedBlock(ctx, U, -56, -15, 58, 30, 4, '#181A1D', true, 4);
        ctx.fillStyle = pal.acc;
        ctx.fillRect(-48, -9, 18, 18); // Red audiophile cartridge body
        // Curved silver finger lift wire
        ctx.strokeStyle = '#E0E5EB'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(-22, -15); ctx.lineTo(-10, -30); ctx.stroke();
        ctx.restore();

        drawLabel(ctx, 'QUARTZ DIRECT DRIVE · 0.025% W&F', 558, 452, 9, '#22262B', 'right', true);
        drawSafeZoneRail(ctx, 'bottom_right', pal, U, 'MOD-48 // SL-1200 PRECISION');
      }
    },

    // ── 49 · Satellite Solar Array Panel Grid (Dark · top_right) ────────────
    {
      id: 'ind_49', name: 'Solar Array Panel', family: 'solar_array', layout: 'top_right', pal: P.SATELLITE_VOID,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);
        drawSafeZoneRail(ctx, 'top_right', pal, U, 'MOD-49 // GA-AS PHOTOVOLTAIC');

        // Left Full-Height Deep-Space Obsidian Deployment Mast with Bright Kapton-Gold Cross-Braces (x: 24..104, y: 32..724)
        drawRecessedBay(ctx, U, 24, 32, 80, 692, 8, '#0A0E17', true);
        // Diagonal Kapton-gold aerospace truss struts
        ctx.strokeStyle = '#E8B238'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(40, 52); ctx.lineTo(40, 704);
        ctx.moveTo(88, 52); ctx.lineTo(88, 704);
        for (let y = 52; y < 680; y += 64) {
          ctx.moveTo(40, y); ctx.lineTo(88, y + 64);
          ctx.moveTo(88, y); ctx.lineTo(40, y + 64);
        }
        ctx.stroke();
        // Titanium hinge knuckles & telemetry beacon pips
        for (const hy of [116, 372, 628]) {
          drawRaisedBlock(ctx, U, 30, hy - 14, 68, 28, 4, '#2A354A', true, 2);
          drawScrew(ctx, 64, hy, 6.5, 'hex', true);
        }

        // Main Lower Twin-Fold Spacecraft Photovoltaic Wing Assembly separated by Bright Kapton-Gold Bus Spine!
        const drawWing = (wx, wy, ww, wh, cols, rows) => {
          drawRaisedBlock(ctx, U, wx, wy, ww, wh, 6, '#1E2A40', true, 6);
          ctx.strokeStyle = '#F0C048'; ctx.lineWidth = 2;
          ctx.strokeRect(wx + 6, wy + 6, ww - 12, wh - 12);
          const pad = 12, gap = 6;
          const cw = (ww - pad * 2 - gap * (cols - 1)) / cols;
          const ch = (wh - pad * 2 - gap * (rows - 1)) / rows;
          const cut = 8;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const x = wx + pad + c * (cw + gap);
              const y = wy + pad + r * (ch + gap);
              ctx.beginPath();
              ctx.moveTo(x + cut, y); ctx.lineTo(x + cw - cut, y);
              ctx.lineTo(x + cw, y + cut); ctx.lineTo(x + cw, y + ch - cut);
              ctx.lineTo(x + cw - cut, y + ch); ctx.lineTo(x + cut, y + ch);
              ctx.lineTo(x, y + ch - cut); ctx.lineTo(x, y + cut);
              ctx.closePath();
              const diagBoost = Math.max(0, 1 - Math.abs((r + c) - 2.4) * 0.36);
              const cg = ctx.createLinearGradient(x, y, x + cw, y + ch);
              cg.addColorStop(0, U.mixHex('#264E86', '#84BEFA', diagBoost));
              cg.addColorStop(1, U.mixHex('#18345E', '#4F92D6', diagBoost));
              ctx.fillStyle = cg; ctx.fill();
              ctx.strokeStyle = 'rgba(215,235,255,0.72)'; ctx.lineWidth = 1.2; ctx.stroke();
              // Micro-collector fingers & twin silver busbars
              ctx.strokeStyle = 'rgba(220,235,250,0.24)'; ctx.lineWidth = 0.8;
              for (let fy = y + 9; fy < y + ch - 5; fy += 8) {
                ctx.beginPath(); ctx.moveTo(x + 3, fy); ctx.lineTo(x + cw - 3, fy); ctx.stroke();
              }
              ctx.fillStyle = '#E0ECFA';
              ctx.fillRect(x + cw * 0.32, y + 2, 2, ch - 4);
              ctx.fillRect(x + cw * 0.68, y + 2, 2, ch - 4);
              ctx.fillStyle = pal.acc;
              ctx.fillRect(x + cw * 0.32 - 2, y - 3, 5, 4);
              ctx.fillRect(x + cw * 0.68 - 2, y - 3, 5, 4);
            }
          }
        };

        // Top-shifted Port Wing (left) + Bottom-shifted Starboard Wing (right) + Gleaming Gold Central Foil Bus!
        drawWing(122, 282, 186, 368, 2, 4);
        drawWing(382, 354, 186, 368, 2, 4);

        // Central Bright Kapton-Gold Multi-Layer Thermal Insulation (MLI) Satellite Bus Spine!
        drawRaisedBlock(ctx, U, 318, 282, 54, 440, 6, '#E8B844', false, 5);
        for (let y = 304; y < 704; y += 26) {
          ctx.strokeStyle = 'rgba(120,76,12,0.34)'; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(322, y); ctx.lineTo(368, y + 12); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(368, y); ctx.lineTo(322, y + 12); ctx.stroke();
        }
        drawLabel(ctx, 'MLI', 345, 314, 10, '#1C1608', 'center', true);
        drawLabel(ctx, 'BUS-B', 345, 696, 9, '#1C1608', 'center', true);
        // Wing yoke coupling brackets connecting spine to left & right wings
        for (const by of [380, 560]) {
          drawRaisedBlock(ctx, U, 304, by, 82, 18, 3, '#D4DCE6', false, 2);
        }
        drawLabel(ctx, 'WING-A/B · 3.4kW BOL · 28.5% EFF', 124, 678, 8.5, '#E8B238', 'left', true);
        drawLabel(ctx, 'SUN-TRACKING +14°', 566, 326, 8.5, '#96A5BF', 'right', true);
      }
    },

    // ── 50 · CNC Machined Billet Aluminum Calibration Block (Light · bottom) ─
    {
      id: 'ind_50', name: 'CNC Billet Block', family: 'cnc_billet', layout: 'bottom', pal: P.RAW_BILLET,
      render(ctx, rng, pal, U) {
        fillChassis(ctx, pal, U);

        // Orthographic Machined 7075-T6 Billet Aluminum Calibration Block (y: 42..456)
        const bx = 56, by = 46, bw = 488, bh = 398;
        const ch = 26; // 45° CNC outer chamfer!

        // Billet drop shadow
        ctx.save();
        const traceChamfer = (x, y, w, h, c) => {
          ctx.beginPath();
          ctx.moveTo(x + c, y); ctx.lineTo(x + w - c, y); ctx.lineTo(x + w, y + c);
          ctx.lineTo(x + w, y + h - c); ctx.lineTo(x + w - c, y + h); ctx.lineTo(x + c, y + h);
          ctx.lineTo(x, y + h - c); ctx.lineTo(x, y + c); ctx.closePath();
        };
        traceChamfer(bx + 7, by + 9, bw, bh, ch);
        ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fill();

        // Main CNC milled billet face with subtle specular metallic sheen
        traceChamfer(bx, by, bw, bh, ch);
        const bg = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
        bg.addColorStop(0, '#ECEFF2'); bg.addColorStop(0.45, '#CFD5DA');
        bg.addColorStop(0.75, '#E2E6EA'); bg.addColorStop(1, '#B8BFC6');
        ctx.fillStyle = bg; ctx.fill();
        ctx.strokeStyle = '#384048'; ctx.lineWidth = 2; ctx.stroke();

        // Subtle concentric CNC end-mill face-milling swirl toolpath arcs clipped to billet!
        ctx.save();
        traceChamfer(bx + 3, by + 3, bw - 6, bh - 6, ch - 2);
        ctx.clip();
        ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1.2;
        for (let r = 36; r < 520; r += 26) {
          ctx.beginPath(); ctx.arc(bx + 120, by + 110, r, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();

        // Inner beveled chamfer rim highlight
        traceChamfer(bx + 12, by + 12, bw - 24, bh - 24, ch - 6);
        ctx.strokeStyle = 'rgba(255,255,255,0.72)'; ctx.lineWidth = 1.4; ctx.stroke();

        // Stepped CNC Milled Datum Pocket 1 (upper-left rectangular stepped cavity)
        drawRecessedBay(ctx, U, bx + 44, by + 44, 212, 162, 14, '#B9C0C7', false);
        drawRecessedBay(ctx, U, bx + 68, by + 68, 164, 114, 10, '#A5AEB6', false);
        // Precision central milled datum reference boss inside pocket
        drawRaisedBlock(ctx, U, bx + 118, by + 96, 64, 58, 6, '#DCE0E4', false, 3);
        U.drawRegistrationMark(ctx, bx + 150, by + 125, 16, '#182026', 0.72);

        // Stepped CNC Milled Circular Calibration Bore Pocket (upper-right)
        const ccx = bx + 368, ccy = by + 132;
        ctx.beginPath(); ctx.arc(ccx, ccy, 76, 0, Math.PI * 2);
        ctx.fillStyle = '#AAB3BB'; ctx.fill();
        ctx.strokeStyle = '#4B5258'; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.beginPath(); ctx.arc(ccx, ccy, 52, 0, Math.PI * 2);
        ctx.fillStyle = '#8C959E'; ctx.fill();
        ctx.strokeStyle = '#2A3036'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(ccx, ccy, 24, 0, Math.PI * 2);
        ctx.fillStyle = '#22272C'; ctx.fill();
        // Engineering dashed bore crosshairs & Ø callout
        ctx.strokeStyle = pal.acc2; ctx.lineWidth = 1.2;
        ctx.setLineDash([8, 4, 2, 4]);
        ctx.beginPath(); ctx.moveTo(ccx - 88, ccy); ctx.lineTo(ccx + 88, ccy); ctx.moveTo(ccx, ccy - 88); ctx.lineTo(ccx, ccy + 88); ctx.stroke();
        ctx.setLineDash([]);
        drawLabel(ctx, 'Ø48.00 H7', ccx, ccy + 92, 10, '#14171A', 'center', true);

        // Lower Precision Machined T-Slot Track & 4 Tapped M6×1.0 Bore Crosshairs
        drawRecessedBay(ctx, U, bx + 44, by + 238, 400, 44, 6, '#9AA3AC', false);
        drawRecessedBay(ctx, U, bx + 52, by + 250, 384, 20, 4, '#24292E', true);

        // 4 Threaded M6×1.0 Tapped Bore Holes with engineering three-quarter thread arcs!
        const bores = [[bx + 76, by + 332], [bx + 196, by + 332], [bx + 316, by + 332], [bx + 412, by + 332]];
        bores.forEach(([tx, ty], i) => {
          ctx.beginPath(); ctx.arc(tx, ty, 13, 0, Math.PI * 2);
          ctx.fillStyle = '#252A2F'; ctx.fill();
          // ISO tapped-thread three-quarter outer circle
          ctx.beginPath(); ctx.arc(tx, ty, 19, -Math.PI * 0.25, Math.PI * 1.25);
          ctx.strokeStyle = '#14171A'; ctx.lineWidth = 1.4; ctx.stroke();
          // Crosshair
          ctx.strokeStyle = 'rgba(20,23,26,0.45)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(tx - 24, ty); ctx.lineTo(tx + 24, ty); ctx.moveTo(tx, ty - 24); ctx.lineTo(tx, ty + 24); ctx.stroke();
          drawLabel(ctx, `M6-${i + 1}`, tx, ty + 32, 8.5, '#4B5258', 'center', true);
        });

        // Bold Precision X / Y / Z Coordinate Datum Axes Trihedron in lower-left corner of block!
        const ox = bx + 26, oy = by + bh - 26;
        // X-Axis (Safety Orange)
        ctx.strokeStyle = pal.acc; ctx.fillStyle = pal.acc; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 72, oy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox + 76, oy); ctx.lineTo(ox + 66, oy - 5); ctx.lineTo(ox + 66, oy + 5); ctx.closePath(); ctx.fill();
        drawLabel(ctx, '+X', ox + 88, oy, 11, pal.acc, 'left', true);
        // Y-Axis (Machined Teal-Blue)
        ctx.strokeStyle = pal.acc2; ctx.fillStyle = pal.acc2; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy - 72); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox, oy - 76); ctx.lineTo(ox - 5, oy - 66); ctx.lineTo(ox + 5, oy - 66); ctx.closePath(); ctx.fill();
        drawLabel(ctx, '+Y', ox, oy - 86, 11, pal.acc2, 'center', true);
        // Z-Axis Datum Origin Circle
        ctx.beginPath(); ctx.arc(ox, oy, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#F2F4F6'; ctx.fill();
        ctx.strokeStyle = '#14171A'; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.arc(ox, oy, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = '#14171A'; ctx.fill();

        // Top Overall CNC Tolerance Dimension Line
        drawDimArrow(ctx, bx, 28, bx + bw, 28, 'DATUM A · 7075-T6 · ±0.005mm', '#14171A', 0);
        ctx.restore();

        drawSafeZoneRail(ctx, 'bottom', pal, U, 'MOD-50 // 5-AXIS CNC GAUGE');
      }
    }
  );

  // Cleanly publish all 50 bespoke industrial plates to Studio v6 registry!
  window.COVER_ARTISTS.industrial = { plates };
  delete window.__IND_PART;
})();
