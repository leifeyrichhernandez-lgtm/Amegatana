export function drawWorld(ctx, world, cameraX, cameraY, width, height, animTime) {
  // Baggrundshimlen (skifter stemning jo højere du klatrer)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, '#0a111a');
  skyGrad.addColorStop(0.55, '#162432');
  skyGrad.addColorStop(1, '#263645');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Måne i baggrunden
  ctx.save();
  const moonX = width * 0.78 - cameraX * 0.03;
  const moonY = height * 0.22 - cameraY * 0.03;
  const moonGlow = ctx.createRadialGradient(moonX, moonY, 12, moonX, moonY, 110);
  moonGlow.addColorStop(0, 'rgba(255, 244, 214, 0.35)');
  moonGlow.addColorStop(1, 'rgba(255, 244, 214, 0)');
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 110, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3bf';
  ctx.beginPath();
  ctx.arc(moonX, moonY, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Fjerne bjerge (parallax)
  ctx.fillStyle = '#111b26';
  for (let i = -1; i < 8; i++) {
    const mx = i * 420 - (cameraX * 0.15) % 420;
    const my = height * 0.78 - cameraY * 0.08;
    ctx.beginPath();
    ctx.moveTo(mx - 120, height + 200);
    ctx.lineTo(mx + 140, my - 150);
    ctx.lineTo(mx + 400, height + 200);
    ctx.closePath();
    ctx.fill();
  }

  // Platforme (jord, pagode-tage og klatrevægge)
  for (const p of world.platforms) {
    const px = p.x - cameraX;
    const py = p.y - cameraY;
    if (px + p.w < -80 || px > width + 80 || py + p.h < -80 || py > height + 80) continue;

    if (p.type === 'ground') {
      ctx.fillStyle = '#182026';
      ctx.fillRect(px, py, p.w, p.h);
      ctx.fillStyle = '#2b4c3f';
      ctx.fillRect(px, py, p.w, 10);
    } else if (p.type === 'wall') {
      ctx.fillStyle = '#252c34';
      ctx.fillRect(px, py, p.w, p.h);
      ctx.strokeStyle = '#3b4652';
      ctx.strokeRect(px, py, p.w, p.h);
    } else {
      // Japansk pagode-tag
      ctx.fillStyle = '#2c1e18';
      ctx.fillRect(px + 8, py + 6, p.w - 16, p.h - 6);
      ctx.fillStyle = '#7c2d12';
      ctx.beginPath();
      ctx.moveTo(px - 10, py + 8);
      ctx.lineTo(px + 8, py);
      ctx.lineTo(px + p.w - 8, py);
      ctx.lineTo(px + p.w + 10, py + 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#d4af57';
      ctx.fillRect(px - 8, py + 6, p.w + 16, 2.5);
    }
  }

  // Bambusvægge der kan hugges ned
  for (const bw of world.bambooWalls) {
    if (bw.hp <= 0) continue;
    const bx = bw.x - cameraX + (bw.shake > 0 ? Math.sin(animTime * 60) * 4 : 0);
    const by = bw.y - cameraY;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#40916c' : '#2d6a4f';
      ctx.fillRect(bx + i * 9, by, 8, bw.h);
      ctx.fillStyle = '#1b4332';
      for (let y = by + 24; y < by + bw.h; y += 32) {
        ctx.fillRect(bx + i * 9, y, 8, 3);
      }
    }
  }

  // Buddha-statuer (Save & Meditation)
  for (const s of world.statues) {
    const sx = s.x - cameraX;
    const sy = s.y - cameraY;
    if (s.glow > 0) {
      const g = ctx.createRadialGradient(sx, sy - 35, 5, sx, sy - 35, 65);
      g.addColorStop(0, `rgba(255, 224, 102, ${s.glow * 0.6})`);
      g.addColorStop(1, 'rgba(255, 224, 102, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy - 35, 65, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#495057';
    ctx.fillRect(sx - 22, sy - 12, 44, 12);
    ctx.fillStyle = '#6c757d';
    ctx.beginPath();
    ctx.arc(sx, sy - 30, 15, 0, Math.PI * 2);
    ctx.arc(sx, sy - 50, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#adb5bd';
    ctx.beginPath();
    ctx.arc(sx, sy - 58, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Master Blacksmith (Smedjen)
  const smX = world.blacksmith.x - cameraX;
  const smY = world.blacksmith.y - cameraY;
  ctx.fillStyle = '#2b211b';
  ctx.fillRect(smX - 36, smY - 64, 72, 64);
  ctx.fillStyle = '#e8590c';
  ctx.beginPath();
  ctx.arc(smX - 16, smY - 16, 10 + Math.sin(animTime * 10) * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#343a40';
  ctx.fillRect(smX + 8, smY - 16, 20, 16);
  // Smeden selv
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(smX - 8, smY - 46, 16, 30);
  ctx.fillStyle = '#d4b494';
  ctx.beginPath();
  ctx.arc(smX, smY - 53, 6, 0, Math.PI * 2);
  ctx.fill();

  // Skriftruller (Scrolls)
  for (const sc of world.scrolls) {
    if (sc.collected) continue;
    const scX = sc.x - cameraX;
    const scY = sc.y - cameraY + Math.sin(animTime * 3.5) * 4;
    const glow = ctx.createRadialGradient(scX, scY, 2, scX, scY, 26);
    glow.addColorStop(0, sc.ability === 'lore' ? 'rgba(116, 192, 252, 0.5)' : 'rgba(255, 212, 59, 0.65)');
    glow.addColorStop(1, 'rgba(255, 212, 59, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(scX, scY, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = sc.ability === 'lore' ? '#a5d8ff' : '#fff3bf';
    ctx.fillRect(scX - 11, scY - 5, 22, 10);
    ctx.fillStyle = '#8c2d19';
    ctx.fillRect(scX - 13, scY - 6, 3, 12);
    ctx.fillRect(scX + 10, scY - 6, 3, 12);
  }

  // Skattekister
  for (const c of world.chests) {
    const cx = c.x - cameraX;
    const cy = c.y - cameraY;
    ctx.fillStyle = c.opened ? '#495057' : '#7f4f24';
    ctx.fillRect(cx - 14, cy - 18, 28, 18);
    ctx.strokeStyle = c.opened ? '#868e96' : '#ffd43b';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - 14, cy - 18, 28, 18);
  }
}
