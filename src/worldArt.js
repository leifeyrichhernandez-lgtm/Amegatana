export function drawWorldDecor(ctx, world, cameraX, cameraY, viewW, viewH, time, forgeAnim = 0) {
  ctx.fillStyle = '#081014'; ctx.fillRect(0, 0, viewW, viewH);

  const moonX = viewW * 0.75 - cameraX * 0.015;
  const moonY = 125 - cameraY * 0.015;
  const moonGrad = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 130);
  moonGrad.addColorStop(0, 'rgba(230, 248, 240, 0.16)'); moonGrad.addColorStop(1, 'rgba(230, 248, 240, 0)');
  ctx.fillStyle = moonGrad; ctx.beginPath(); ctx.arc(moonX, moonY, 130, 0, Math.PI * 2); ctx.fill();

  world.bambooLayers.forEach((layer) => {
    ctx.fillStyle = layer.color;
    layer.stalks.forEach((s) => {
      const sx = s.x - cameraX * layer.parallax;
      if (sx + s.w < -50 || sx > viewW + 50) return;
      ctx.fillRect(sx, 0, s.w, viewH);
      ctx.fillStyle = '#060c0f';
      for (let y = 40; y < viewH; y += 95) ctx.fillRect(sx - 2, y, s.w + 4, 4);
      ctx.fillStyle = layer.color;
    });
  });

  // Atmospheric Rain in the Storm Sanctum (Zone 9)
  if (cameraX > 13200) {
    ctx.strokeStyle = 'rgba(150, 210, 235, 0.25)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 45; i++) {
      const rx = ((i * 97 + time * 260) % viewW);
      const ry = ((i * 61 + time * 680) % viewH);
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 6, ry + 16); ctx.stroke();
    }
  }

  ctx.save();
  ctx.translate(-cameraX, -cameraY);

  world.toriiGates.forEach((g) => {
    ctx.fillStyle = '#4a1919'; ctx.fillRect(g.x - 42, g.y - 135, 10, 135); ctx.fillRect(g.x + 32, g.y - 135, 10, 135);
    ctx.fillStyle = '#632020'; ctx.fillRect(g.x - 56, g.y - 142, 112, 11); ctx.fillRect(g.x - 46, g.y - 116, 92, 8);
  });

  world.lanterns.forEach((l) => {
    const sway = Math.sin(time * 2.5 + l.x) * 2;
    ctx.strokeStyle = '#332924'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(l.x, l.y - 25); ctx.lineTo(l.x + sway, l.y); ctx.stroke();
    const glow = ctx.createRadialGradient(l.x + sway, l.y + 8, 2, l.x + sway, l.y + 8, 36);
    glow.addColorStop(0, 'rgba(255, 110, 70, 0.45)'); glow.addColorStop(1, 'rgba(255, 110, 70, 0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(l.x + sway, l.y + 8, 36, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d9483b'; ctx.beginPath(); ctx.ellipse(l.x + sway, l.y + 8, 7, 10, 0, 0, Math.PI * 2); ctx.fill();
  });

  world.statues.forEach((st) => _drawStatue(ctx, st));
  world.scrolls.forEach((sc) => _drawScroll(ctx, sc, time));
  world.chests.forEach((c) => {
    ctx.fillStyle = c.opened ? '#2a2420' : '#5c3a21'; ctx.fillRect(c.x - 14, c.y - 20, 28, 20);
    ctx.strokeStyle = c.opened ? '#495057' : '#e0a94f'; ctx.lineWidth = 2; ctx.strokeRect(c.x - 14, c.y - 20, 28, 20);
  });

  _drawMasterBlacksmith(ctx, world.blacksmith, time, forgeAnim);

  world.bambooWalls.forEach((bw) => {
    if (bw.hp <= 0) return;
    const sx = bw.shake > 0 ? (Math.random() - 0.5) * 6 : 0;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#2d6a4f' : '#40916c'; ctx.fillRect(bw.x + sx + i * 15, bw.y, 13, bw.h);
      ctx.fillStyle = '#1b4332'; ctx.fillRect(bw.x + sx + i * 15 - 1, bw.y + 45, 15, 4); ctx.fillRect(bw.x + sx + i * 15 - 1, bw.y + 105, 15, 4);
    }
  });

  world.platforms.forEach((p) => {
    if (p.sky) {
      // Floating Sky Island with rocky underside & glowing moss!
      ctx.fillStyle = '#1b262c';
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.w, p.y);
      ctx.lineTo(p.x + p.w * 0.72, p.y + 34); ctx.lineTo(p.x + p.w * 0.5, p.y + 48); ctx.lineTo(p.x + p.w * 0.25, p.y + 30);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#40c057'; ctx.fillRect(p.x, p.y, p.w, 6);
    } else {
      const isSolid = p.h > 30;
      ctx.fillStyle = isSolid ? '#10191c' : '#2a1e17'; ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = isSolid ? '#213b34' : '#4a3528'; ctx.fillRect(p.x, p.y, p.w, 6);
    }
  });

  ctx.restore();
}

function _drawMasterBlacksmith(ctx, bs, time, forgeAnim) {
  const { x, y } = bs;
  const isForging = forgeAnim > 0;
  const hammerCycle = isForging ? Math.sin(forgeAnim * 28) : Math.sin(time * 2) * 0.15;

  // Forge Roof & Glowing Furnace
  ctx.fillStyle = '#241914'; ctx.fillRect(x - 45, y - 122, 8, 122); ctx.fillRect(x + 95, y - 122, 8, 122);
  ctx.fillStyle = '#38251c'; ctx.beginPath(); ctx.moveTo(x - 62, y - 118); ctx.lineTo(x + 30, y - 150); ctx.lineTo(x + 118, y - 118); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2b2f33'; ctx.fillRect(x + 42, y - 48, 52, 48);
  const fireR = (isForging ? 22 : 15) + Math.sin(time * 18) * 3;
  ctx.fillStyle = '#ff6b35'; ctx.beginPath(); ctx.arc(x + 68, y - 50, fireR, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.arc(x + 68, y - 50, fireR * 0.5, 0, Math.PI * 2); ctx.fill();

  // Iron Anvil
  ctx.fillStyle = '#343a40'; ctx.fillRect(x + 14, y - 18, 22, 18);
  ctx.fillStyle = '#495057'; ctx.beginPath(); ctx.moveTo(x + 4, y - 26); ctx.lineTo(x + 44, y - 26); ctx.lineTo(x + 38, y - 18); ctx.lineTo(x + 10, y - 18); ctx.closePath(); ctx.fill();
  if (isForging) { ctx.fillStyle = '#ff922b'; ctx.fillRect(x + 8, y - 29, 34, 3); }

  // Detailed Blacksmith Body, Face & Long Flowing White Beard!
  ctx.fillStyle = '#1f2428'; ctx.fillRect(x - 18, y - 24, 9, 24); ctx.fillRect(x - 5, y - 24, 9, 24);
  ctx.fillStyle = '#d9b38c'; ctx.fillRect(x - 20, y - 54, 26, 30);
  ctx.fillStyle = '#4a3222'; ctx.fillRect(x - 18, y - 50, 22, 34); // Leather apron

  // Expressive Face (looking right towards anvil)
  ctx.fillStyle = '#e0be99'; ctx.beginPath(); ctx.arc(x - 6, y - 65, 11.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d49a6a'; ctx.beginPath(); ctx.moveTo(x + 3, y - 66); ctx.lineTo(x + 8, y - 63); ctx.lineTo(x + 3, y - 61); ctx.fill(); // Nose
  ctx.fillStyle = '#1a1a1a'; ctx.fillRect(x - 1, y - 68, 3, 2.5); // Eye
  ctx.fillStyle = '#f8f9fa'; ctx.fillRect(x - 3, y - 71, 6, 2); // White eyebrow
  ctx.fillStyle = '#c92a2a'; ctx.fillRect(x - 18, y - 73, 23, 4.5); // Red headband

  // Long Flowing White Mustache & Beard down to his belt!
  ctx.fillStyle = '#f1f3f5';
  ctx.beginPath(); ctx.moveTo(x - 4, y - 60); ctx.quadraticCurveTo(x + 6, y - 61, x + 9, y - 56); ctx.quadraticCurveTo(x + 2, y - 56, x - 4, y - 58); ctx.fill();
  const beardSway = Math.sin(time * 2.5) * 2;
  ctx.beginPath(); ctx.moveTo(x - 13, y - 60); ctx.lineTo(x + 5, y - 59);
  ctx.quadraticCurveTo(x + 4, y - 42, x - 3 + beardSway, y - 28);
  ctx.quadraticCurveTo(x - 12, y - 42, x - 13, y - 60); ctx.fill();

  // Hammer Arm
  ctx.save(); ctx.translate(x - 3, y - 50);
  ctx.rotate(isForging ? -0.9 + hammerCycle * 1.15 : -0.35 + hammerCycle * 0.2);
  ctx.fillStyle = '#d9b38c'; ctx.fillRect(-3, 0, 7, 19);
  ctx.fillStyle = '#5c3a21'; ctx.fillRect(0, 15, 22, 4);
  ctx.fillStyle = '#adb5bd'; ctx.fillRect(18, 10, 8, 14);
  ctx.restore();
}

function _drawStatue(ctx, st) {
  const { x, y, glow } = st;
  if (glow > 0) {
    const grad = ctx.createRadialGradient(x, y - 62, 8, x, y - 62, 125);
    grad.addColorStop(0, `rgba(250, 205, 95, ${0.55 * glow})`); grad.addColorStop(1, 'rgba(250, 205, 95, 0)');
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y - 62, 125, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#2d3634'; ctx.fillRect(x - 38, y - 14, 76, 14);
  ctx.fillStyle = '#3f4b48'; ctx.fillRect(x - 32, y - 24, 64, 10);
  ctx.fillStyle = '#485652'; ctx.beginPath(); ctx.ellipse(x, y - 31, 32, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 24, y - 30); ctx.quadraticCurveTo(x - 22, y - 72, x, y - 74);
  ctx.quadraticCurveTo(x + 22, y - 72, x + 24, y - 30); ctx.fill();
  ctx.fillStyle = '#4e5d58'; ctx.beginPath(); ctx.arc(x, y - 88, 16, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 104, 7, 0, Math.PI * 2); ctx.fill();
}

function _drawScroll(ctx, sc, time) {
  if (sc.collected && sc.ability !== 'lore') return;
  const y = sc.y - 34 + Math.sin(time * 4) * 5;
  const glowCol = sc.ability === 'lore' ? 'rgba(255, 212, 59, 0.35)' : (sc.ability === 'armor' ? 'rgba(255, 107, 107, 0.35)' : 'rgba(110, 220, 255, 0.3)');
  ctx.fillStyle = glowCol; ctx.beginPath(); ctx.arc(sc.x, y, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8d8b5'; ctx.fillRect(sc.x - 12, y - 5, 24, 10);
  ctx.fillStyle = sc.ability === 'armor' ? '#e03131' : '#8c2d2d'; ctx.fillRect(sc.x - 15, y - 6, 4, 12); ctx.fillRect(sc.x + 11, y - 6, 4, 12);
}
