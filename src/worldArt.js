let cachedSky = null;
let cachedHeight = 0;

function drawBlacksmith(ctx, smX, smY, animTime) {
  ctx.fillStyle = '#1b1410';
  ctx.fillRect(smX - 54, smY - 96, 108, 96);
  ctx.fillStyle = '#2d1e16';
  ctx.fillRect(smX - 60, smY - 98, 9, 98);
  ctx.fillRect(smX + 51, smY - 98, 9, 98);
  ctx.fillRect(smX - 60, smY - 102, 120, 9);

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

  const sway = Math.sin(animTime * 2.5) * 2;
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(smX + 64, smY - 98); ctx.lineTo(smX + 64 + sway, smY - 86); ctx.stroke();
  ctx.fillStyle = 'rgba(255, 140, 50, 0.22)';
  ctx.beginPath(); ctx.arc(smX + 64 + sway, smY - 78, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e03131';
  ctx.beginPath(); ctx.roundRect(smX + 58 + sway, smY - 86, 12, 16, 4); ctx.fill();

  ctx.fillStyle = '#343a40';
  ctx.fillRect(smX - 50, smY - 44, 42, 44);
  ctx.fillStyle = '#212529';
  ctx.fillRect(smX - 42, smY - 102, 18, 58);

  const firePulse = Math.sin(animTime * 14) * 3;
  ctx.fillStyle = 'rgba(255, 110, 20, 0.25)';
  ctx.beginPath(); ctx.arc(smX - 29, smY - 24, 28 + firePulse, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f76707';
  ctx.beginPath(); ctx.arc(smX - 29, smY - 22, 11, Math.PI, 0); ctx.fill();

  ctx.fillStyle = '#4a3222';
  ctx.fillRect(smX + 26, smY - 18, 18, 18);
  ctx.fillStyle = '#495057';
  ctx.fillRect(smX + 19, smY - 25, 32, 7);

  const hammerCycle = (animTime * 3.2) % 1;
  const strike = hammerCycle > 0.72;
  const armAngle = strike ? 0.38 : -0.95 + Math.sin(hammerCycle * Math.PI) * 0.3;

  ctx.fillStyle = '#18222f';
  ctx.fillRect(smX + 2, smY - 24, 6, 21);
  ctx.fillRect(smX + 10, smY - 24, 6, 21);
  ctx.fillStyle = '#1d3557';
  ctx.beginPath(); ctx.roundRect(smX - 1, smY - 49, 20, 27, 4); ctx.fill();
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(smX + 3, smY - 43, 15, 23);

  ctx.fillStyle = '#d4a373';
  ctx.beginPath(); ctx.arc(smX + 9, smY - 57, 7.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f8f9fa';
  ctx.fillRect(smX + 1.5, smY - 62, 15, 3.2);
  ctx.fillStyle = '#ff922b';
  ctx.fillRect(smX + 21, smY - 27, 20, 2.5);

  ctx.save();
  ctx.translate(smX + 13, smY - 45);
  ctx.rotate(armAngle);
  ctx.fillStyle = '#d4a373'; ctx.fillRect(0, -2.5, 15, 5);
  ctx.fillStyle = '#5c4033'; ctx.fillRect(13, -13, 3, 19);
  ctx.fillStyle = '#adb5bd'; ctx.fillRect(9, -16, 11, 6);
  ctx.restore();

  if (strike) {
    ctx.fillStyle = '#ffd43b';
    ctx.fillRect(smX + 24, smY - 35, 3, 3);
    ctx.fillRect(smX + 35, smY - 40, 3, 3);
  }
}

function drawTailorShop(ctx, tx, ty, animTime) {
  ctx.fillStyle = '#1e1626';
  ctx.fillRect(tx - 64, ty - 98, 128, 98);
  ctx.fillStyle = '#4c2882';
  ctx.beginPath();
  ctx.moveTo(tx - 86, ty - 100); ctx.lineTo(tx - 54, ty - 120);
  ctx.lineTo(tx + 54, ty - 120); ctx.lineTo(tx + 86, ty - 100);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd43b';
  ctx.fillRect(tx - 80, ty - 103, 160, 3);

  ctx.fillStyle = '#9e2a2a'; ctx.fillRect(tx - 45, ty - 58, 14, 28);
  ctx.fillStyle = '#1c7ed6'; ctx.fillRect(tx - 28, ty - 58, 14, 28);

  const bow = Math.sin(animTime * 2) * 1.5;
  ctx.fillStyle = '#5f3dc4'; ctx.fillRect(tx + 16, ty - 48 + bow, 20, 48 - bow);
  ctx.fillStyle = '#ffd43b'; ctx.fillRect(tx + 16, ty - 30 + bow, 20, 4);
  ctx.fillStyle = '#e0be9c'; ctx.beginPath(); ctx.arc(tx + 26, ty - 56 + bow, 7, 0, Math.PI * 2); ctx.fill();
}

function drawShogunCastle(ctx, cx, cy, w, animTime) {
  // Kæmpe stenfundament & borgmure i baggrunden
  ctx.fillStyle = '#16181d';
  ctx.fillRect(cx + 80, cy - 380, w - 120, 380);

  // Røde tronsal-søjler & guldpaneler inde i borgen
  ctx.fillStyle = '#4a0e0e';
  for (let px = cx + 260; px < cx + w - 120; px += 220) {
    ctx.fillRect(px, cy - 380, 26, 380);
    ctx.fillStyle = '#d4af57';
    ctx.fillRect(px - 3, cy - 340, 32, 6);
    ctx.fillRect(px - 3, cy - 40, 32, 6);
    ctx.fillStyle = '#4a0e0e';
  }

  // Kæmpe pagode-tårn over tronsalen
  const keepX = cx + 1050;
  ctx.fillStyle = '#121318';
  ctx.fillRect(keepX - 280, cy - 540, 560, 160);
  ctx.fillStyle = '#1c1e26';
  ctx.fillRect(keepX - 200, cy - 680, 400, 140);

  // Tre etager af massive mørke/røde borgtage med guldkanter
  [
    { y: cy - 380, hw: 880, h: 42 },
    { y: cy - 540, hw: 340, h: 36 },
    { y: cy - 680, hw: 240, h: 32 }
  ].forEach((rf) => {
    ctx.fillStyle = '#2b0b0b';
    ctx.beginPath();
    ctx.moveTo(keepX - rf.hw, rf.y);
    ctx.lineTo(keepX - rf.hw + 70, rf.y - rf.h);
    ctx.lineTo(keepX + rf.hw - 70, rf.y - rf.h);
    ctx.lineTo(keepX + rf.hw, rf.y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd43b';
    ctx.fillRect(keepX - rf.hw + 12, rf.y - 4, (rf.hw - 12) * 2, 4);
  });

  // Gyldne shachihoko-spir på toppen af borgen
  ctx.fillStyle = '#ffd43b';
  ctx.fillRect(keepX - 185, cy - 738, 12, 26);
  ctx.fillRect(keepX + 173, cy - 738, 12, 26);

  // KÆMPE BORGPORT (Otemon-porten ved indgangen cx)
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(cx - 20, cy - 310, 130, 310);
  // Åben mørk portåbning man går lige igennem!
  ctx.fillStyle = '#090a0d';
  ctx.fillRect(cx + 12, cy - 230, 68, 230);
  // Røde port-søjler, jernbeslag & tag over borgporten
  ctx.fillStyle = '#8c1d1d';
  ctx.fillRect(cx, cy - 260, 16, 260);
  ctx.fillRect(cx + 76, cy - 260, 16, 260);
  ctx.fillStyle = '#3b0d0d';
  ctx.beginPath();
  ctx.moveTo(cx - 48, cy - 305);
  ctx.lineTo(cx - 18, cy - 342);
  ctx.lineTo(cx + 110, cy - 342);
  ctx.lineTo(cx + 140, cy - 305);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd43b';
  ctx.fillRect(cx - 42, cy - 309, 176, 4);
  // Gyldent dæmon-emblem over porten
  ctx.beginPath();
  ctx.arc(cx + 46, cy - 275, 16, 0, Math.PI * 2);
  ctx.fill();

  // Brændende fakler ved porten & inde i tronsalen
  const fl = Math.sin(animTime * 16) * 3;
  [cx - 34, cx + 124, cx + 520, cx + 960, cx + 1420].forEach((fx) => {
    ctx.fillStyle = '#2b2d30';
    ctx.fillRect(fx - 4, cy - 95, 8, 95);
    ctx.fillStyle = 'rgba(255, 120, 30, 0.24)';
    ctx.beginPath(); ctx.arc(fx, cy - 106, 24 + fl, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff922b';
    ctx.beginPath(); ctx.arc(fx, cy - 104, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe066';
    ctx.beginPath(); ctx.arc(fx, cy - 104, 4.5, 0, Math.PI * 2); ctx.fill();
  });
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

  const moonX = width * 0.78 - cameraX * 0.03;
  const moonY = height * 0.22 - cameraY * 0.03;
  ctx.fillStyle = 'rgba(255, 244, 214, 0.12)';
  ctx.beginPath(); ctx.arc(moonX, moonY, 64, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3bf';
  ctx.beginPath(); ctx.arc(moonX, moonY, 34, 0, Math.PI * 2); ctx.fill();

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

  // Kæmpe borg ved slutbossen (tegnes bag platforme, fjender og spiller)
  if (world.castle) {
    const csX = world.castle.x - cameraX;
    const csY = world.castle.y - cameraY;
    if (csX + world.castle.w > -100 && csX < width + 100) {
      drawShogunCastle(ctx, csX, csY, world.castle.w, animTime);
    }
  }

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

  for (let i = 0; i < world.bambooWalls.length; i++) {
    const bw = world.bambooWalls[i];
    if (bw.hp <= 0) continue;
    const bx = bw.x - cameraX + (bw.shake > 0 ? Math.sin(animTime * 60) * 4 : 0);
    const by = bw.y - cameraY;
    if (bx < -50 || bx > width + 50 || by + bw.h < -50 || by > height + 50) continue;
    ctx.fillStyle = '#2d6a4f';
    ctx.fillRect(bx, by, bw.w, bw.h);
    ctx.fillStyle = '#40916c';
    ctx.fillRect(bx + 9, by, 8, bw.h);
  }

  for (let i = 0; i < world.statues.length; i++) {
    const s = world.statues[i];
    const sx = s.x - cameraX;
    const sy = s.y - cameraY;
    if (sx < -80 || sx > width + 80 || sy < -80 || sy > height + 80) continue;
    if (s.glow > 0) {
      ctx.fillStyle = 'rgba(255, 224, 102, ' + (s.glow * 0.25) + ')';
      ctx.beginPath(); ctx.arc(sx, sy - 35, 52, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#495057';
    ctx.fillRect(sx - 22, sy - 12, 44, 12);
    ctx.fillStyle = '#6c757d';
    ctx.beginPath(); ctx.arc(sx, sy - 30, 15, 0, Math.PI * 2); ctx.arc(sx, sy - 50, 9, 0, Math.PI * 2); ctx.fill();
  }

const smX = world.blacksmith.x - cameraX;
const smY = world.blacksmith.y - cameraY;
if (smX > -120 && smX < width + 120 && smY > -150 && smY < height + 150) {
drawBlacksmith(ctx, smX, smY, animTime);
}
if (world.tailor) {
const tlX = world.tailor.x - cameraX;
const tlY = world.tailor.y - cameraY;
if (tlX > -140 && tlX < width + 140 && tlY > -150 && tlY < height + 150) {
drawTailorShop(ctx, tlX, tlY, animTime);
}
}
for (let i = 0; i < world.scrolls.length; i++) {
const sc = world.scrolls[i];
if (sc.collected) continue;
const scX = sc.x - cameraX;
const scY = sc.y - cameraY + Math.sin(animTime * 3.5) * 4;
if (scX < -50 || scX > width + 50 || scY < -50 || scY > height + 50) continue;
ctx.fillStyle = sc.ability === 'lore' ? 'rgba(116, 192, 252, 0.22)' : 'rgba(255, 212, 59, 0.26)';
ctx.beginPath(); ctx.arc(scX, scY, 20, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = sc.ability === 'lore' ? '#a5d8ff' : '#fff3bf';
ctx.fillRect(scX - 11, scY - 5, 22, 10);
ctx.fillStyle = '#8c2d19';
ctx.fillRect(scX - 13, scY - 6, 3, 12);
ctx.fillRect(scX + 10, scY - 6, 3, 12);
}
for (let i = 0; i < world.chests.length; i++) {
const c = world.chests[i];
const cx = c.x - cameraX;
const cy = c.y - cameraY;
if (cx < -40 || cx > width + 40 || cy < -40 || cy > height + 40) continue;
ctx.fillStyle = c.opened ? '#495057' : '#7f4f24';
ctx.fillRect(cx - 14, cy - 18, 28, 18);
ctx.strokeStyle = c.opened ? '#868e96' : '#ffd43b';
ctx.lineWidth = 2;
ctx.strokeRect(cx - 14, cy - 18, 28, 18);
}
}
