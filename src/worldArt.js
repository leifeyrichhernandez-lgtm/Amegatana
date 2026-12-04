function drawBlacksmith(ctx, smX, smY, animTime) {
  ctx.save();
  // Træbygning & pagode-tag over smedjen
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

  // Sten-esse med glødende kul & skorsten
  ctx.fillStyle = '#343a40';
  ctx.beginPath();
  ctx.roundRect(smX - 48, smY - 42, 42, 42, 4);
  ctx.fill();
  ctx.fillStyle = '#212529';
  ctx.fillRect(smX - 40, smY - 98, 18, 56);

  const firePulse = 0.8 + Math.sin(animTime * 14) * 0.2;
  const fireGlow = ctx.createRadialGradient(smX - 27, smY - 24, 3, smX - 27, smY - 24, 36 * firePulse);
  fireGlow.addColorStop(0, 'rgba(255, 220, 100, 0.95)');
  fireGlow.addColorStop(0.5, 'rgba(255, 90, 20, 0.6)');
  fireGlow.addColorStop(1, 'rgba(255, 50, 0, 0)');
  ctx.fillStyle = fireGlow;
  ctx.beginPath();
  ctx.arc(smX - 27, smY - 24, 36 * firePulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ff922b';
  ctx.beginPath();
  ctx.arc(smX - 27, smY - 22, 10, Math.PI, 0);
  ctx.fill();

  // Træstub & jernambolt
  ctx.fillStyle = '#4a3222';
  ctx.fillRect(smX + 24, smY - 18, 18, 18);
  ctx.fillStyle = '#495057';
  ctx.beginPath();
  ctx.moveTo(smX + 18, smY - 24);
  ctx.lineTo(smX + 48, smY - 24);
  ctx.lineTo(smX + 42, smY - 18);
  ctx.lineTo(smX + 24, smY - 18);
  ctx.closePath();
  ctx.fill();

  // Smeden selv (i indigo samue-dragt, læderforklæde, hachimaki-pandebånd og skæg)
  const hammerCycle = (animTime * 3.2) % 1;
  const strike = hammerCycle > 0.72;
  const armAngle = strike ? 0.35 : -0.95 + Math.sin(hammerCycle * Math.PI) * 0.3;

  // Ben & træsandaler (geta)
  ctx.fillStyle = '#18222f';
  ctx.fillRect(smX + 1, smY - 24, 6, 22);
  ctx.fillRect(smX + 9, smY - 24, 6, 22);
  ctx.fillStyle = '#6f4e37';
  ctx.fillRect(smX, smY - 3, 8, 3);
  ctx.fillRect(smX + 8, smY - 3, 8, 3);

  // Overkrop + læderforklæde
  ctx.fillStyle = '#1d3557';
  ctx.beginPath();
  ctx.roundRect(smX - 2, smY - 48, 19, 26, 4);
  ctx.fill();
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(smX + 2, smY - 42, 14, 22);

  // Hoved, skæg & hvidt hachimaki-pandebånd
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
  ctx.beginPath();
  ctx.moveTo(smX + 1, smY - 59);
  ctx.lineTo(smX - 6, smY - 55);
  ctx.lineTo(smX - 4, smY - 62);
  ctx.strokeStyle = '#f8f9fa';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Smedens arm med hammer + glødende klinge på ambolten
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

  // Gnister når hammeren rammer ambolten
  if (strike) {
    ctx.fillStyle = '#ffd43b';
    for (let i = 0; i < 5; i++) {
      const spX = smX + 28 + Math.cos(i * 1.3 + animTime * 30) * 14;
      const spY = smY - 27 - Math.abs(Math.sin(i * 2.1 + animTime * 30)) * 16;
      ctx.fillRect(spX, spY, 2.5, 2.5);
    }
  }
  ctx.restore();
}

export function drawWorld(ctx, world, cameraX, cameraY, width, height, animTime) {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, '#0a111a');
  skyGrad.addColorStop(0.55, '#162432');
  skyGrad.addColorStop(1, '#263645');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Måne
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

  // Bjerge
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

  // Platforme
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

  // Bambusvægge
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

  // Buddha-statuer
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

  // Smeden & hans smedje
  drawBlacksmith(ctx, world.blacksmith.x - cameraX, world.blacksmith.y - cameraY, animTime);

  // Skriftruller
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

