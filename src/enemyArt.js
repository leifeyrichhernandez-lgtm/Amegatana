export function drawNinja(ctx, e, cameraX, cameraY) {
  if (e.vanishTimer > 0) return;

  const cx = e.x - cameraX + e.w / 2;
  const cy = e.y - cameraY + e.h;
  const isChasing = (e.type === 'runner' || e.type === 'smoke') && Math.abs(e.vx) > 150;
  const isMoving = Math.abs(e.vx) > 10;
  const cycle = e.anim * (isChasing ? 18 : 11);
  const bob = !e.onGround ? -3 : (isMoving ? Math.abs(Math.sin(cycle)) * -3.5 : Math.sin(e.anim * 4) * -1.5);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(e.facing, 1);

  const isHurt = e.hurtTimer > 0.12;
  const suitDark = isHurt ? '#ffffff' : '#0f131a';
  const suitMid = isHurt ? '#e0e0e0' : '#1b232e';
  const armorPlate = isHurt ? '#ffffff' : '#2a3545';
  const bandCol = e.type === 'runner' ? '#c92a2a' : (e.type === 'shuriken' ? '#862e9c' : '#1098ad');
  const eyeCol = e.type === 'runner' ? '#ff5252' : (e.type === 'shuriken' ? '#e08aff' : '#66d9e8');

  // Flowing Split Shinobi Headband
  ctx.strokeStyle = bandCol; ctx.lineWidth = 2.8;
  const wave = Math.sin(e.anim * 13) * 5;
  ctx.beginPath(); ctx.moveTo(-4, -47 + bob);
  ctx.quadraticCurveTo(-18, -51 + wave, isChasing ? -36 : -24, -44 - wave); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-4, -46 + bob);
  ctx.quadraticCurveTo(-16, -45 - wave, isChasing ? -30 : -20, -39 + wave); ctx.stroke();

  // Flowing Cloak (Smoke Ninja) or Back Ninjato Scabbard (Runner)
  if (e.type === 'smoke') {
    ctx.fillStyle = isHurt ? '#fff' : '#14222c';
    ctx.beginPath(); ctx.moveTo(-4, -42 + bob); ctx.lineTo(-22, -8); ctx.lineTo(4, -12); ctx.closePath(); ctx.fill();
  } else {
    ctx.strokeStyle = '#252d38'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(-6, -40 + bob); ctx.lineTo(-20, -14 + bob); ctx.stroke();
  }

  // Articulated Shinobi Legs + Thigh Kunai Holster
  const drawLeg = (thighA, kneeA, col, hasHolster) => {
    ctx.save(); ctx.translate(0, -23); ctx.rotate(thighA);
    ctx.fillStyle = col; ctx.fillRect(-4, 0, 8, 12);
    if (hasHolster) {
      ctx.fillStyle = '#adb5bd'; ctx.fillRect(-5, 4, 3, 5); // Kunai pouch
    }
    ctx.translate(0, 11); ctx.rotate(kneeA);
    ctx.fillStyle = suitMid; ctx.fillRect(-3.5, 0, 7, 12);
    ctx.strokeStyle = bandCol; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-3.5, 4); ctx.lineTo(3.5, 6); ctx.moveTo(-3.5, 8); ctx.lineTo(3.5, 10); ctx.stroke();
    ctx.restore();
  };

  if (!e.onGround) {
    drawLeg(-0.85, 1.15, suitDark, false); // Aerial ninja tuck!
    drawLeg(0.55, 0.65, suitMid, true);
  } else if (isMoving) {
    const s = Math.sin(cycle);
    drawLeg(-s * 0.72, Math.max(0, s * 0.9), suitDark, false);
    drawLeg(s * 0.72, Math.max(0, -s * 0.9), suitMid, true);
  } else {
    drawLeg(0.3, -0.2, suitDark, false); drawLeg(-0.34, 0.25, suitMid, true);
  }

  // Torso, Mesh Chainmail, Scarf Mask & Hood
  ctx.save(); ctx.translate(0, -23 + bob);
  ctx.rotate(isChasing ? 0.5 : (isMoving ? 0.16 : 0.08));
  ctx.fillStyle = suitMid; ctx.fillRect(-8, -21, 16, 21);
  ctx.fillStyle = armorPlate; ctx.fillRect(-7, -19, 14, 9); // Chest guard
  ctx.fillStyle = bandCol; ctx.fillRect(-8, -4, 16, 3.5);
  ctx.fillStyle = suitDark; ctx.beginPath(); ctx.arc(0, -26, 8.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9c3b0'; ctx.fillRect(1, -28, 7, 3.8);
  ctx.fillStyle = eyeCol; ctx.fillRect(3, -27, 4.2, 2);
  ctx.fillStyle = bandCol; ctx.fillRect(-8.5, -31, 17, 3.5);
  ctx.restore();

  // 3 Distinct Shinobi Attack Poses!
  const slashing = e.slashTimer > 0;
  const p = slashing ? 1 - (e.slashTimer / 0.28) : 0;
  let armA = isChasing ? 1.2 : (isMoving ? -Math.sin(cycle) * 0.4 : -0.3);
  let bladeA = isChasing ? 0.35 : -0.4;

  if (slashing) {
    if (e.attackStyle === 0) { armA = -1.5 + p * 2.6; bladeA = -1.0 + p * 2.3; }      // 1: Overhead slash
    else if (e.attackStyle === 1) { armA = 1.0 - p * 2.4; bladeA = 0.8 - p * 2.1; }  // 2: Low rising cross-cut
    else { armA = -0.1; bladeA = 0.0; }                                              // 3: Spinning/Aerial lunge
  }

  ctx.save(); ctx.translate(0, -40 + bob); ctx.rotate(armA);
  ctx.fillStyle = suitMid; ctx.fillRect(-3, 0, 6, 14);
  ctx.fillStyle = '#252e3a'; ctx.fillRect(-3, 12, 6, 5);
  if (e.type !== 'shuriken') {
    ctx.translate(0, 15); ctx.rotate(bladeA);
    ctx.fillStyle = '#181818'; ctx.fillRect(-6, -1.5, 7, 3);
    ctx.fillStyle = e.type === 'smoke' ? '#99e9f2' : '#dce6ed'; ctx.fillRect(1, -1.5, 25, 3);
  }
  ctx.restore();

  if (slashing) {
    ctx.strokeStyle = e.type === 'smoke' ? 'rgba(102, 217, 232, 0.85)' : 'rgba(255, 85, 85, 0.85)';
    ctx.lineWidth = 4.5; ctx.beginPath();
    if (e.attackStyle === 1) ctx.arc(8, -28, 36, 0.8, -0.8, true);
    else if (e.attackStyle === 2) ctx.arc(0, -30, 38, 0, Math.PI * 1.5);
    else ctx.arc(8, -28, 36, -0.8, 0.8);
    ctx.stroke();
  }
  ctx.restore();
}
