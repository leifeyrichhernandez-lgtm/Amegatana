export function drawNinja(ctx, e, cameraX, cameraY) {
  if (e.type === 'oniBoss') return _drawOniBoss(ctx, e, cameraX, cameraY);
  if (e.type === 'samuraiBoss') return _drawSamuraiBoss(ctx, e, cameraX, cameraY);
  if (e.vanishTimer > 0) return;

  const cx = e.x - cameraX + e.w / 2, cy = e.y - cameraY + e.h;
  const isChasing = (e.type === 'runner' || e.type === 'smoke') && Math.abs(e.vx) > 150;
  const isMoving = Math.abs(e.vx) > 10;
  const cycle = e.anim * (isChasing ? 18 : 11);
  const bob = isMoving ? Math.abs(Math.sin(cycle)) * -3.5 : Math.sin(e.anim * 4) * -1.5;

  ctx.save(); ctx.translate(cx, cy); ctx.scale(e.facing, 1);
  const isHurt = e.hurtTimer > 0.12;
  const suitDark = isHurt ? '#ffffff' : '#0f1318', suitMid = isHurt ? '#e0e0e0' : '#1b222c';
  const bandCol = e.type === 'runner' ? '#c92a2a' : (e.type === 'shuriken' ? '#862e9c' : '#1098ad');
  const eyeCol = e.type === 'runner' ? '#ff5252' : (e.type === 'shuriken' ? '#e08aff' : '#66d9e8');

  ctx.strokeStyle = bandCol; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-4, -47 + bob);
  const wave = Math.sin(e.anim * 13) * 5;
  ctx.quadraticCurveTo(-20, -50 + wave, isChasing ? -36 : -24, -42 - wave); ctx.stroke();

  if (e.type === 'smoke') {
    ctx.fillStyle = isHurt ? '#fff' : '#132029';
    ctx.beginPath(); ctx.moveTo(-4, -42 + bob); ctx.lineTo(-20, -8); ctx.lineTo(8, -10); ctx.closePath(); ctx.fill();
  }

  const drawLeg = (thighA, kneeA, col) => {
    ctx.save(); ctx.translate(0, -23); ctx.rotate(thighA);
    ctx.fillStyle = col; ctx.fillRect(-4, 0, 8, 12);
    ctx.translate(0, 11); ctx.rotate(kneeA);
    ctx.fillStyle = suitMid; ctx.fillRect(-3.5, 0, 7, 12);
    ctx.fillStyle = bandCol; ctx.fillRect(-3.5, 4, 7, 2); ctx.restore();
  };

  if (isMoving) { const s = Math.sin(cycle); drawLeg(-s * 0.7, Math.max(0, s * 0.85), suitDark); drawLeg(s * 0.7, Math.max(0, -s * 0.85), suitMid); }
  else { drawLeg(0.28, -0.2, suitDark); drawLeg(-0.32, 0.25, suitMid); }

  ctx.save(); ctx.translate(0, -23 + bob);
  ctx.rotate(isChasing ? 0.52 : (isMoving ? 0.16 : 0.08));
  ctx.fillStyle = suitMid; ctx.fillRect(-8, -21, 16, 21);
  ctx.fillStyle = bandCol; ctx.fillRect(-8, -4, 16, 3.5);
  ctx.fillStyle = suitDark; ctx.beginPath(); ctx.arc(0, -26, 8.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9c3b0'; ctx.fillRect(1, -28, 7, 4);
  ctx.fillStyle = eyeCol; ctx.fillRect(3, -27, 4.5, 2);
  ctx.fillStyle = bandCol; ctx.fillRect(-8.5, -31, 17, 3.5); ctx.restore();

  const slashing = e.slashTimer > 0;
  let armA = isChasing ? 1.15 : (isMoving ? -Math.sin(cycle) * 0.4 : -0.3);
  if (slashing) armA = -1.5 + (1 - e.slashTimer / 0.28) * 2.6;
  ctx.save(); ctx.translate(0, -40 + bob); ctx.rotate(armA);
  ctx.fillStyle = suitMid; ctx.fillRect(-3, 0, 6, 14);
  if (e.type !== 'shuriken') { ctx.translate(0, 15); ctx.fillStyle = '#cfdbe3'; ctx.fillRect(1, -1.5, 26, 3); }
  ctx.restore(); ctx.restore();
}

function _drawOniBoss(ctx, e, cameraX, cameraY) {
  const cx = e.x - cameraX + e.w / 2, cy = e.y - cameraY + e.h;
  const isHurt = e.hurtTimer > 0.12, swing = e.slashTimer > 0 ? Math.sin((1 - e.slashTimer / 0.35) * Math.PI) : 0;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(e.facing, 1);

  // Dark Shadow Aura
  const aura = ctx.createRadialGradient(0, -38, 6, 0, -38, 52);
  aura.addColorStop(0, 'rgba(156, 54, 181, 0.35)'); aura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, -38, 52, 0, Math.PI * 2); ctx.fill();

  // Heavy Oni Legs & Broad Pitch-Black Armor Torso
  ctx.fillStyle = isHurt ? '#fff' : '#0b0c10';
  ctx.fillRect(-13, -30, 10, 30); ctx.fillRect(3, -30, 10, 30);
  ctx.beginPath(); ctx.moveTo(-16, -28); ctx.lineTo(-19, -62); ctx.lineTo(19, -62); ctx.lineTo(16, -28); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#9c36b5'; ctx.lineWidth = 2; ctx.stroke();

  // Four Arms with Four Katanas! (Lord Garmadon inspiration)
  [[-4, -56, -0.8 + swing * 2.1], [6, -54, -0.4 + swing * 1.9], [-6, -42, 0.5 - swing * 1.8], [6, -40, 0.8 - swing * 2.0]].forEach(([ax, ay, ang]) => {
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(ang);
    ctx.fillStyle = isHurt ? '#fff' : '#14161d'; ctx.fillRect(-3, 0, 6, 18);
    ctx.fillStyle = '#d4af57'; ctx.fillRect(-5, 16, 10, 3);
    ctx.fillStyle = '#e599f7'; ctx.fillRect(-1.5, 19, 3, 38); // Purple-edged katana
    ctx.restore();
  });

  // Oni Helmet, Golden Horns & Glowing Red/Purple Eyes
  ctx.fillStyle = isHurt ? '#fff' : '#0b0c10'; ctx.beginPath(); ctx.arc(0, -70, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fcc419';
  ctx.beginPath(); ctx.moveTo(-8, -78); ctx.lineTo(-18, -94); ctx.lineTo(-3, -81); ctx.fill();
  ctx.beginPath(); ctx.moveTo(8, -78); ctx.lineTo(18, -94); ctx.lineTo(3, -81); ctx.fill();
  ctx.fillStyle = '#ff2a2a'; ctx.fillRect(2, -72, 6, 3); // Fierce glowing eye
  ctx.restore();
  _drawBossBar(ctx, cx, cy - 104, 'KAGE-ONI (4-BLADE WARLORD)', e.hp, e.maxHp, '#ae3ec9');
}

function _drawSamuraiBoss(ctx, e, cameraX, cameraY) {
  const cx = e.x - cameraX + e.w / 2, cy = e.y - cameraY + e.h;
  const isHurt = e.hurtTimer > 0.12, swing = e.slashTimer > 0 ? Math.sin((1 - e.slashTimer / 0.35) * Math.PI) : 0;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(e.facing, 1);

  // Flowing White General Mane
  ctx.strokeStyle = '#f1f3f5'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-6, -66); ctx.quadraticCurveTo(-28, -62 + Math.sin(e.anim * 8) * 6, -38, -42); ctx.stroke();

  // Classic Crimson & Gold O-Yoroi Samurai Armor
  ctx.fillStyle = isHurt ? '#fff' : '#1b2228'; ctx.fillRect(-11, -28, 9, 28); ctx.fillRect(2, -28, 9, 28);
  ctx.fillStyle = isHurt ? '#fff' : '#8c1c1c';
  ctx.beginPath(); ctx.moveTo(-14, -26); ctx.lineTo(-16, -58); ctx.lineTo(16, -58); ctx.lineTo(14, -26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#fcc419'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#fcc419'; ctx.fillRect(-13, -46, 26, 3); ctx.fillRect(-13, -38, 26, 3);

  // Classic Kabuto Samurai Helmet & Crescent Crest (Maedate)
  ctx.fillStyle = '#d4b494'; ctx.beginPath(); ctx.arc(0, -66, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#111'; ctx.fillRect(3, -68, 4, 2);
  ctx.fillStyle = isHurt ? '#fff' : '#6b1414';
  ctx.beginPath(); ctx.arc(0, -68, 12, Math.PI, 0); ctx.lineTo(15, -62); ctx.lineTo(-15, -62); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fcc419';
  ctx.beginPath(); ctx.arc(4, -77, 7, 0.3, Math.PI - 0.3); ctx.lineWidth = 3; ctx.strokeStyle = '#fcc419'; ctx.stroke();

  // Master Katana Swing
  ctx.save(); ctx.translate(2, -52); ctx.rotate(-0.9 + swing * 2.3);
  ctx.fillStyle = '#8c1c1c'; ctx.fillRect(-3, 0, 6, 16);
  ctx.fillStyle = '#fcc419'; ctx.fillRect(-5, 15, 10, 3);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-1.5, 18, 3.5, 46);
  ctx.restore(); ctx.restore();
  _drawBossBar(ctx, cx, cy - 96, 'TAKEDA (CRIMSON GENERAL)', e.hp, e.maxHp, '#e03131');
}

function _drawBossBar(ctx, cx, y, name, hp, maxHp, col) {
  ctx.fillStyle = '#e9ecef'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(name, cx, y - 6); ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(cx - 45, y, 90, 7);
  ctx.fillStyle = col; ctx.fillRect(cx - 45, y, 90 * Math.max(0, hp / maxHp), 7);
}
