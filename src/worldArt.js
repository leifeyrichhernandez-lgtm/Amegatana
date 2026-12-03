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

  ctx.save();
  ctx.translate(-cameraX, -cameraY);

  world.toriiGates.forEach((g) => {
    ctx.fillStyle = '#4a1919';
    ctx.fillRect(g.x - 42, g.y - 135, 10, 135); ctx.fillRect(g.x + 32, g.y - 135, 10, 135);
    ctx.fillStyle = '#632020';
    ctx.fillRect(g.x - 56, g.y - 142, 112, 11); ctx.fillRect(g.x - 46, g.y - 116, 92, 8);
  });

  world.statues.forEach((st) => _drawStatue(ctx, st, time));
  world.scrolls.forEach((sc) => { if (!sc.collected) _drawScroll(ctx, sc, time); });
  world.chests.forEach((c) => {
    ctx.fillStyle = c.opened ? '#2a2420' : '#5c3a21';
    ctx.fillRect(c.x - 14, c.y - 20, 28, 20);
    ctx.strokeStyle = c.opened ? '#495057' : '#e0a94f';
    ctx.lineWidth = 2; ctx.strokeRect(c.x - 14, c.y - 20, 28, 20);
  });

  _drawMasterBlacksmith(ctx, world.blacksmith, time, forgeAnim);

  world.bambooWalls.forEach((bw) => {
    if (bw.hp <= 0) return;
    const sx = bw.shake > 0 ? (Math.random() - 0.5) * 6 : 0;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#2d6a4f' : '#40916c';
      ctx.fillRect(bw.x + sx + i * 15, bw.y, 13, bw.h);
      ctx.fillStyle = '#1b4332';
      ctx.fillRect(bw.x + sx + i * 15 - 1, bw.y + 45, 15, 4);
      ctx.fillRect(bw.x + sx + i * 15 - 1, bw.y + 105, 15, 4);
    }
  });

  world.platforms.forEach((p) => {
    const isSolid = p.h > 30;
    ctx.fillStyle = isSolid ? '#10191c' : '#2a1e17';
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = isSolid ? '#213b34' : '#4a3528';
    ctx.fillRect(p.x, p.y, p.w, 6);
  });

  ctx.restore();
}

function _drawMasterBlacksmith(ctx, bs, time, forgeAnim) {
  const { x, y } = bs;
  const isForging = forgeAnim > 0;
  const hammerCycle = isForging ? Math.sin(forgeAnim * 28) : Math.sin(time * 2) * 0.15;

  // Wooden Forge Shelter Roof & Pillars
  ctx.fillStyle = '#241914';
  ctx.fillRect(x - 45, y - 115, 8, 115); ctx.fillRect(x + 95, y - 115, 8, 115);
  ctx.fillStyle = '#38251c';
  ctx.beginPath(); ctx.moveTo(x - 60, y - 112); ctx.lineTo(x + 30, y - 142); ctx.lineTo(x + 115, y - 112); ctx.closePath(); ctx.fill();

  // Stone Furnace & Glowing Coals
  ctx.fillStyle = '#2b2f33'; ctx.fillRect(x + 42, y - 48, 52, 48);
  const fireR = (isForging ? 22 : 15) + Math.sin(time * 18) * 3;
  ctx.fillStyle = 'rgba(255, 107, 53, 0.35)'; ctx.beginPath(); ctx.arc(x + 68, y - 50, fireR * 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff6b35'; ctx.beginPath(); ctx.arc(x + 68, y - 50, fireR, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.arc(x + 68, y - 50, fireR * 0.5, 0, Math.PI * 2); ctx.fill();

  // Heavy Iron Anvil + Glowing Blade Being Forged
  ctx.fillStyle = '#343a40'; ctx.fillRect(x + 12, y - 18, 22, 18);
  ctx.fillStyle = '#495057';
  ctx.beginPath(); ctx.moveTo(x + 2, y - 26); ctx.lineTo(x + 42, y - 26); ctx.lineTo(x + 36, y - 18); ctx.lineTo(x + 8, y - 18); ctx.closePath(); ctx.fill();
  if (isForging) {
    ctx.fillStyle = '#ff922b'; ctx.fillRect(x + 6, y - 29, 34, 3); // Red-hot Amegatana on anvil!
    for (let i = 0; i < 8; i++) {
      const sx = x + 22 + Math.cos(forgeAnim * 19 + i) * (15 + (i * 5));
      const sy = y - 30 - Math.abs(Math.sin(forgeAnim * 23 + i * 2)) * 28;
      ctx.fillStyle = i % 2 === 0 ? '#ffd43b' : '#ff922b';
      ctx.fillRect(sx, sy, 3, 3);
    }
  }

  // Detailed Master Blacksmith Body, Apron, Beard & Hammer Arm
  ctx.fillStyle = '#1f2428'; ctx.fillRect(x - 16, y - 24, 9, 24); ctx.fillRect(x - 4, y - 24, 9, 24); // Legs
  ctx.fillStyle = '#d9b38c'; ctx.fillRect(x - 18, y - 52, 24, 28); // Broad muscular torso
  ctx.fillStyle = '#4a3222'; ctx.fillRect(x - 16, y - 48, 20, 32); // Heavy leather smith apron
  ctx.fillStyle = '#8c2d2d'; ctx.fillRect(x - 18, y - 32, 24, 4); // Belt

  // Head, White Beard & Headband
  ctx.fillStyle = '#d9b38c'; ctx.beginPath(); ctx.arc(x - 5, y - 61, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f1f3f5';
  ctx.beginPath(); ctx.moveTo(x - 12, y - 58); ctx.lineTo(x + 4, y - 58); ctx.lineTo(x - 2, y - 44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c92a2a'; ctx.fillRect(x - 15, y - 68, 20, 4); // Red headband

  // Hammering Arm
  ctx.save();
  ctx.translate(x - 2, y - 48);
  ctx.rotate(isForging ? -0.9 + hammerCycle * 1.15 : -0.35 + hammerCycle * 0.2);
  ctx.fillStyle = '#d9b38c'; ctx.fillRect(-3, 0, 7, 18); // Muscular arm
  ctx.fillStyle = '#5c3a21'; ctx.fillRect(0, 14, 22, 4); // Hammer handle
  ctx.fillStyle = '#adb5bd'; ctx.fillRect(18, 9, 8, 14); // Iron hammer head
  ctx.restore();
}

function _drawStatue(ctx, st, time) {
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
  const y = sc.y - 34 + Math.sin(time * 4) * 5;
  ctx.fillStyle = 'rgba(110, 220, 255, 0.25)'; ctx.beginPath(); ctx.arc(sc.x, y, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8d8b5'; ctx.fillRect(sc.x - 12, y - 5, 24, 10);
  ctx.fillStyle = '#8c2d2d'; ctx.fillRect(sc.x - 15, y - 6, 4, 12); ctx.fillRect(sc.x + 11, y - 6, 4, 12);
}
