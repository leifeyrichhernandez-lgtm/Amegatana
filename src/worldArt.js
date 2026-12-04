let cachedSky = null;
let cachedHeight = 0;

function drawBlacksmith(ctx, smX, smY, animTime) {
  ctx.fillStyle = '#261c16';
  ctx.fillRect(smX - 58, smY - 96, 8, 96);
  ctx.fillRect(smX + 50, smY - 96, 8, 96);
  ctx.fillStyle = '#3b281e';
  ctx.fillRect(smX - 56, smY - 98, 112, 8);
  ctx.fillStyle = '#5c2415';
  ctx.beginPath();
  ctx.moveTo(smX - 70, smY - 98);
  ctx.lineTo(smX - 48, smY - 114);
  ctx.lineTo(smX + 48, smY - 114);
  ctx.lineTo(smX + 70, smY - 98);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d4af57';
  ctx.fillRect(smX - 66, smY - 100, 132, 2.5);

  // Sten-esse & skorsten
  ctx.fillStyle = '#343a40';
  ctx.fillRect(smX - 48, smY - 42, 42, 42);
  ctx.fillStyle = '#212529';
  ctx.fillRect(smX - 40, smY - 98, 18, 56);

  // Letvægts ild-glød uden gradient
  const firePulse = Math.sin(animTime * 14) * 3;
  ctx.fillStyle = 'rgba(255, 110, 20, 0.22)';
  ctx.beginPath();
  ctx.arc(smX - 27, smY - 24, 28 + firePulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff922b';
  ctx.beginPath();
  ctx.arc(smX - 27, smY - 22, 10, Math.PI, 0);
  ctx.fill();

  // Ambolt
  ctx.fillStyle = '#4a3222';
  ctx.fillRect(smX + 24, smY - 18, 18, 18);
  ctx.fillStyle = '#495057';
  ctx.fillRect(smX + 18, smY - 24, 30, 6);

  // Smeden
  const hammerCycle = (animTime * 3.2) % 1;
  const strike = hammerCycle > 0.72;
  const armAngle = strike ? 0.35 : -0.95 + Math.sin(hammerCycle * Math.PI) * 0.3;

  ctx.fillStyle = '#18222f';
  ctx.fillRect(smX + 1, smY - 24, 6, 22);
  ctx.fillRect(smX + 9, smY - 24, 6, 22);
  ctx.fillStyle = '#6f4e37';
  ctx.fillRect(smX, smY - 3, 8, 3);
  ctx.fillRect(smX + 8, smY - 3, 8, 3);

  ctx.fillStyle = '#1d3557';
  ctx.fillRect(smX - 2, smY - 48, 19, 26);
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(smX + 2, smY - 42, 14, 22);

  ctx.fillStyle = '#d4a373';
  ctx.beginPath();
  ctx.arc(smX + 8, smY - 56, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#adb5bd';
  ctx.beginPath();
  ctx.arc(smX + 9, smY - 53, 6.5, 0.1, Math.PI - 0.1);
  ctx.fill();
  ctx.fillStyle = '#f8f9fa';
  ctx.fillRect(smX + 1, smY - 60, 14, 3);

  ctx.fillStyle = '#ff922b';
  ctx.fillRect(smX + 20, smY - 26, 18, 2.5);

  ctx.save();
  ctx.translate(smX + 12, smY - 44);
  ctx.rotate(armAngle);
  ctx.fillStyle = '#d4a373';
  ctx.fillRect(0, -2.5, 14, 5);
  ctx.fillStyle = '#5c4033';
  ctx.fillRect(12, -12, 3, 18);
  ctx.fillStyle = '#adb5bd';
  ctx.fillRect(8, -15, 11, 6);
  ctx.restore();

  if (strike) {
    ctx.fillStyle = '#ffd43b';
    ctx.fillRect(smX + 24, smY - 34, 3, 3);
    ctx.fillRect(smX + 34, smY - 38, 3, 3);
    ctx.fillRect(smX + 30, smY - 31, 3, 3);
  }
}

export function drawWorld(ctx, world, cameraX, cameraY, width, height, animTime) {
  if (!cachedSky || cachedHeight !== height) {
    cachedHeight = height;
    cachedSky = ctx.createLinearGradient(0, 0, 0, height);
    cachedSky.addColorStop(0, '#0a111a');
    cachedSky.addColorStop(0.55, '#162432');
    cachedSky.addColorStop(1, '#263645');
  }
  ctx.fillStyle = cachedSky;
  ctx.fillRect(0, 0, width, height);

  // Måne (uden gradient)
  const moonX = width * 0.78 - cameraX * 0.03;
  const moonY = height * 0.22 - cameraY * 0.03;
  ctx.fillStyle = 'rgba(255, 244, 214, 0.12)';
  ctx.beginPath();
  ctx.arc(moonX, moonY, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3bf';
  ctx.beginPath();
  ctx.arc(moonX, moonY, 34, 0, Math.PI * 2);
  ctx.fill();

  // Bjerge
  ctx.fillStyle = '#111b26';
  for (let i = -1; i < 6; i++) {
    const mx = i * 420 - (cameraX * 0.15) % 420;
    const my = height * 0.78 - cameraY * 0.08;
    ctx.beginPath();
    ctx.moveTo(mx - 120, height + 200);
    ctx.lineTo(mx + 140, my - 150);
    ctx.lineTo(mx + 400, height + 200);
    ctx.closePath();
    ctx.fill();
  }

  // Platforme
  for (let i = 0; i < world.platforms.length; i++) {
    const p = world.platforms[i];
    const px = p.x - cameraX;
    const py = p.y - cameraY;
    if (px + p.w < -60 || px > width + 60 || py + p.h < -60 || py > height + 60) continue;

    if (p.type === 'ground') {
      ctx.fillStyle = '#182026';
      ctx.fillRect(px, py, p.w, p.h);
      ctx.fillStyle = '#2b4c3f';
      ctx.fillRect(px, py, p.w, 10);
    } else if (p.type === 'wall') {
      ctx.fillStyle = '#252c34';
      ctx.fillRect(px, py, p.w, p.h);
    } else {
      ctx.fillStyle = '#2c1e18';
      ctx.fillRect(px + 8, py + 6, p.w - 16, p.h - 6);
      ctx.fillStyle = '#7c2d12';
      ctx.fillRect(px - 6, py, p.w + 12, 8);
      ctx.fillStyle = '#d4af57';
      ctx.fillRect(px - 6, py + 6, p.w + 12, 2);
    }
  }

  // Bambusvægge
  for (let i = 0; i < world.bambooWalls.length; i++) {
    const bw = world.bambooWalls[i];
    if (bw.hp <= 0) continue;
    const bx = bw.x - cameraX + (bw.shake > 0 ? Math.sin(animTime * 60) * 4 : 0);
    const by = bw.y - cameraY;
    if (bx < -50 || bx > width + 50) continue;
    ctx.fillStyle = '#2d6a4f';
    ctx.fillRect(bx, by, bw.w, bw.h);
    ctx.fillStyle = '#40916c';
    ctx.fillRect(bx + 9, by, 8, bw.h);
  }

  // Buddha-statuer (letvægts glød ved meditation)
  for (let i = 0; i < world.statues.length; i++) {
    const s = world.statues[i];
    const sx = s.x - cameraX;
    const sy = s.y - cameraY;
    if (sx < -80 || sx > width + 80) continue;
    if (s.glow > 0) {
      ctx.fillStyle = `rgba(255, 224, 102, ${s.glow * 0.25})`;
      ctx.beginPath();
      ctx.arc(sx, sy - 35, 52, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#495057';
    ctx.fillRect(sx - 22, sy - 12, 44, 12);
    ctx.fillStyle = '#6c757d';
    ctx.beginPath();
    ctx.arc(sx, sy - 30, 15, 0, Math.PI * 2);
    ctx.arc(sx, sy - 50, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Smeden (kun når han er på skærmen)
  const smX = world.blacksmith.x - cameraX;
  const smY = world.blacksmith.y - cameraY;
  if (smX > -120 && smX < width + 120) {
    drawBlacksmith(ctx, smX, smY, animTime);
  }

  // Skriftruller
  for (let i = 0; i < world.scrolls.length; i++) {
    const sc = world.scrolls[i];
    if (sc.collected) continue;
    const scX = sc.x - cameraX;
    const scY = sc.y - cameraY + Math.sin(animTime * 3.5) * 4;
    if (scX < -50 || scX > width + 50) continue;
    ctx.fillStyle = sc.ability === 'lore' ? 'rgba(116, 192, 252, 0.22)' : 'rgba(255, 212, 59, 0.26)';
    ctx.beginPath();
    ctx.arc(scX, scY, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = sc.ability === 'lore' ? '#a5d8ff' : '#fff3bf';
    ctx.fillRect(scX - 11, scY - 5, 22, 10);
    ctx.fillStyle = '#8c2d19';
    ctx.fillRect(scX - 13, scY - 6, 3, 12);
    ctx.fillRect(scX + 10, scY - 6, 3, 12);
  }

  // Skattekister
  for (let i = 0; i < world.chests.length; i++) {
    const c = world.chests[i];
    const cx = c.x - cameraX;
    const cy = c.y - cameraY;
    if (cx < -40 || cx > width + 40) continue;
    ctx.fillStyle = c.opened ? '#495057' : '#7f4f24';
    ctx.fillRect(cx - 14, cy - 18, 28, 18);
    ctx.strokeStyle = c.opened ? '#868e96' : '#ffd43b';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - 14, cy - 18, 28, 18);
  }
}
