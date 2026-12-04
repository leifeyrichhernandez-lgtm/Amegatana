export function drawLeg(ctx, hipA, kneeA, isFront, isGold) {
  ctx.save();
  ctx.translate(0, -26);
  ctx.rotate(hipA);
  ctx.fillStyle = isFront ? '#182228' : '#10171c';
  ctx.fillRect(-4.5, 0, 9.5, 14);
  ctx.translate(0.5, 13);
  ctx.rotate(kneeA);
  ctx.fillStyle = isFront ? '#222f38' : '#151e24';
  ctx.fillRect(-3, 0, 6, 12);
  if (isGold) {
    ctx.fillStyle = '#d4af57';
    ctx.fillRect(-3, 4, 6, 2);
  }
  ctx.fillStyle = '#d8c3ad';
  ctx.fillRect(-2, 11, 8, 3);
  ctx.restore();
}

export function drawBackArm(ctx, x, y, shA, elA, col) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(shA);
  ctx.fillStyle = col;
  ctx.fillRect(-2.5, 0, 5, 11);
  ctx.translate(0, 10);
  ctx.rotate(elA);
  ctx.fillRect(-2.2, 0, 4.4, 10);
  ctx.restore();
}

export function drawSlashTrail(ctx, p, t) {
  const alpha = Math.max(0, Math.min(0.85, (1 - Math.abs(t - 0.5) * 1.6) * 0.85));
  ctx.fillStyle = p.swordLevel === 0
    ? `rgba(225, 140, 85, ${alpha})`
    : `rgba(140, 245, 255, ${alpha})`;

  ctx.beginPath();
  if (p.attackDir === 'up') {
    ctx.moveTo(-45, -36);
    ctx.lineTo(0, -96);
    ctx.lineTo(45, -36);
    ctx.lineTo(0, -68);
  } else if (p.attackDir === 'down') {
    ctx.moveTo(-45, -20);
    ctx.lineTo(0, 40);
    ctx.lineTo(45, -20);
    ctx.lineTo(0, 12);
  } else if (p.comboStep === 0) {
    ctx.moveTo(14, -68);
    ctx.lineTo(68, -42);
    ctx.lineTo(58, -12);
    ctx.lineTo(36, -38);
  } else if (p.comboStep === 1) {
    ctx.moveTo(14, 4);
    ctx.lineTo(68, -22);
    ctx.lineTo(58, -52);
    ctx.lineTo(36, -26);
  } else {
    ctx.moveTo(22, -39);
    ctx.lineTo(86, -31);
    ctx.lineTo(22, -23);
    ctx.lineTo(36, -31);
  }
  ctx.closePath();
  ctx.fill();
}

export function drawMeditation(ctx, p, floatY) {
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(0, floatY);

  ctx.fillStyle = '#141d22';
  ctx.beginPath();
  ctx.ellipse(0, -6, 19, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = p.abilities.armor ? '#7a1c1c' : '#1c2830';
  ctx.fillRect(-8, -28, 16, 22);
  ctx.fillStyle = '#9e2a2a';
  ctx.fillRect(-8, -13, 16, 3.5);

  ctx.fillStyle = '#d4b494';
  ctx.beginPath();
  ctx.arc(0, -34, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = p.abilities.armor ? '#ffd43b' : '#74c0fc';
  ctx.fillRect(1.8, -34.5, 3, 1.5);

  ctx.fillStyle = '#3d2b16';
  ctx.beginPath();
  ctx.ellipse(0, -38, 22, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7c5d38';
  ctx.beginPath();
  ctx.moveTo(-23, -38);
  ctx.lineTo(0, -49);
  ctx.lineTo(23, -38);
  ctx.closePath();
  ctx.fill();
}

export function drawScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto) {
  const speedRatio = isWallSliding ? 0.15 : Math.min(1, Math.abs(p.vx) / 300);
  const isFalling = !p.onGround && !p.isMeditating && p.vy > 40;
  const neckX = isNaruto ? 4 : -3;
  const neckY = (p.isMeditating ? -28 : -45) + bob;
  const reachX = isDashing || isNaruto ? -62 : (isFalling ? -24 - speedRatio * 18 : -7 - speedRatio * 34);
  const reachY = isDashing || isNaruto ? neckY + 2 : (isFalling ? neckY - 26 - Math.min(22, p.vy * 0.03) : neckY + 27 - speedRatio * 24);
  const wave = Math.sin(p.animTime * 10) * (2 + speedRatio * 5);

  ctx.strokeStyle = '#c92a2a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(neckX, neckY);
  ctx.lineTo(neckX + reachX * 0.5, neckY + (reachY - neckY) * 0.5 - wave);
  ctx.lineTo(neckX + reachX, reachY + wave);
  ctx.stroke();
}
