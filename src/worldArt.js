let cachedSky = null;
let cachedHeight = 0;

function drawBlacksmith(ctx, smX, smY, animTime) {
  // Baggrundsvæg & træsøjler i smedjen
  ctx.fillStyle = '#1b1410';
  ctx.fillRect(smX - 54, smY - 96, 108, 96);
  ctx.fillStyle = '#2d1e16';
  ctx.fillRect(smX - 60, smY - 98, 9, 98);
  ctx.fillRect(smX + 51, smY - 98, 9, 98);
  ctx.fillRect(smX - 60, smY - 102, 120, 9);

  // Detaljeret pagode-tag med buede tagudhæng
  ctx.fillStyle = '#6b2412';
  ctx.beginPath();
  ctx.moveTo(smX - 78, smY - 98);
  ctx.quadraticCurveTo(smX - 56, smY - 104, smX - 48, smY - 118);
  ctx.lineTo(smX + 48, smY - 118);
  ctx.quadraticCurveTo(smX + 56, smY - 104, smX + 78, smY - 98);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d4af57';
  ctx.fillRect(smX - 72, smY - 101, 144, 2.5);

  // Hængende rød papirlanterne under tagudhænget
  const sway = Math.sin(animTime * 2.5) * 2;
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(smX + 64, smY - 98);
  ctx.lineTo(smX + 64 + sway, smY - 86);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255, 140, 50, 0.22)';
  ctx.beginPath();
  ctx.arc(smX + 64 + sway, smY - 78, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e03131';
  ctx.beginPath();
  ctx.roundRect(smX + 58 + sway, smY - 86, 12, 16, 4);
  ctx.fill();
  ctx.fillStyle = '#1a1412';
  ctx.fillRect(smX + 60 + sway, smY - 87, 8, 2);
  ctx.fillRect(smX + 60 + sway, smY - 71, 8, 2);

  // Våbenstativ med færdige katanas i baggrunden
  ctx.fillStyle = '#3d281c';
  ctx.fillRect(smX - 8, smY - 54, 3, 54);
  ctx.fillRect(smX + 14, smY - 54, 3, 54);
  ctx.fillStyle = '#adb5bd';
  ctx.fillRect(smX - 12, smY - 46, 30, 2);
  ctx.fillRect(smX - 12, smY - 34, 30, 2);
  ctx.fillStyle = '#d4af57';
  ctx.fillRect(smX - 6, smY - 48, 2, 6);
  ctx.fillRect(smX - 6, smY - 36, 2, 6);

  // Sten-esse & skorsten med murbånd
  ctx.fillStyle = '#343a40';
  ctx.fillRect(smX - 50, smY - 44, 42, 44);
  ctx.fillStyle = '#212529';
  ctx.fillRect(smX - 42, smY - 102, 18, 58);
  ctx.fillStyle = '#495057';
  ctx.fillRect(smX - 52, smY - 44, 46, 4);

  // Glødende kul & ild i essen
  const firePulse = Math.sin(animTime * 14) * 3;
  ctx.fillStyle = 'rgba(255, 110, 20, 0.25)';
  ctx.beginPath();
  ctx.arc(smX - 29, smY - 24, 28 + firePulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f76707';
  ctx.beginPath();
  ctx.arc(smX - 29, smY - 22, 11, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#ffd43b';
  ctx.beginPath();
  ctx.arc(smX - 29, smY - 22, 6, Math.PI, 0);
  ctx.fill();

  // Træstub & jernambolt
  ctx.fillStyle = '#4a3222';
  ctx.fillRect(smX + 26, smY - 18, 18, 18);
  ctx.fillStyle = '#495057';
  ctx.beginPath();
  ctx.moveTo(smX + 19, smY - 25);
  ctx.lineTo(smX + 51, smY - 25);
  ctx.lineTo(smX + 44, smY - 18);
  ctx.lineTo(smX + 25, smY - 18);
  ctx.closePath();
  ctx.fill();

  // Smeden (detaljeret japansk sværdsmed)
  const hammerCycle = (animTime * 3.2) % 1;
  const strike = hammerCycle > 0.72;
  const armAngle = strike ? 0.38 : -0.95 + Math.sin(hammerCycle * Math.PI) * 0.3;

  // Ben & geta-sandaler
  ctx.fillStyle = '#18222f';
  ctx.fillRect(smX + 2, smY - 24, 6, 21);
  ctx.fillRect(smX + 10, smY - 24, 6, 21);
  ctx.fillStyle = '#8c5a32';
  ctx.fillRect(smX + 1, smY - 3, 8, 3);
  ctx.fillRect(smX + 9, smY - 3, 8, 3);

  // Indigo samue-jakke + kraftigt læderforklæde & bælte
  ctx.fillStyle = '#1d3557';
  ctx.beginPath();
  ctx.roundRect(smX - 1, smY - 49, 20, 27, 4);
  ctx.fill();
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(smX + 3, smY - 43, 15, 23);
  ctx.fillStyle = '#3b2313';
  ctx.fillRect(smX - 1, smY - 31, 20, 3.5);

  // Hoved, kraftigt skæg, øjenbryn & hvidt hachimaki-pandebånd med flagrende ender
  ctx.fillStyle = '#d4a373';
  ctx.beginPath();
  ctx.arc(smX + 9, smY - 57, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#495057';
  ctx.beginPath();
  ctx.arc(smX + 10, smY - 54, 7, 0.05, Math.PI - 0.05);
  ctx.fill();
  ctx.fillStyle = '#212529';
  ctx.fillRect(smX + 11, smY - 59, 3.5, 1.5);
  ctx.fillStyle = '#f8f9fa';
  ctx.fillRect(smX + 1.5, smY - 62, 15, 3.2);
  ctx.strokeStyle = '#f8f9fa';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(smX + 2, smY - 60);
  ctx.lineTo(smX - 6, smY - 56 + Math.sin(animTime * 6) * 1.5);
  ctx.lineTo(smX - 5, smY - 63);
  ctx.stroke();

  // Rødglødende klinge på ambolten
  ctx.fillStyle = '#ff922b';
  ctx.fillRect(smX + 21, smY - 27, 20, 2.5);
  ctx.fillStyle = '#ffe066';
  ctx.fillRect(smX + 25, smY - 27, 10, 1.5);

  // Hammer-arm
  ctx.save();
  ctx.translate(smX + 13, smY - 45);
  ctx.rotate(armAngle);
  ctx.fillStyle = '#d4a373';
  ctx.fillRect(0, -2.5, 15, 5);
  ctx.fillStyle = '#5c4033';
  ctx.fillRect(13, -13, 3, 19);
  ctx.fillStyle = '#adb5bd';
  ctx.fillRect(9, -16, 11, 6);
  ctx.restore();

  // Gnister ved hammerslag
  if (strike) {
    ctx.fillStyle = '#ffd43b';
    ctx.fillRect(smX + 24, smY - 35, 3, 3);
    ctx.fillRect(smX + 35, smY - 40, 3, 3);
    ctx.fillRect(smX + 31, smY - 32, 3, 3);
    ctx.fillRect(smX + 41, smY - 34, 2.5, 2.5);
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

  // Måne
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

  // Buddha-statuer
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

  // Smeden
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
