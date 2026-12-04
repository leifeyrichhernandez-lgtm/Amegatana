export function drawLeg(ctx, hipA, kneeA, isFront, isGold) {
  ctx.save(); ctx.translate(0, -26); ctx.rotate(hipA);
  ctx.fillStyle = isFront ? '#182228' : '#10171c';
  ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(4.5, 0); ctx.lineTo(6.5, 14); ctx.lineTo(-5.5, 14); ctx.closePath(); ctx.fill();
  ctx.translate(0.5, 13); ctx.rotate(kneeA);
  ctx.fillStyle = isFront ? '#222f38' : '#151e24';
  ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(3, 0); ctx.lineTo(2, 12); ctx.lineTo(-2, 12); ctx.closePath(); ctx.fill();
  if (isGold) { ctx.strokeStyle = '#d4af57'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-2.5, 4); ctx.lineTo(2.5, 6); ctx.stroke(); }
  ctx.fillStyle = '#d8c3ad'; ctx.beginPath(); ctx.ellipse(2, 12.5, 4.5, 1.8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawBackArm(ctx, x, y, shA, elA, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(shA);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-2.5, 0, 5, 11, 2.5); ctx.fill();
  ctx.translate(0, 10); ctx.rotate(elA);
  ctx.beginPath(); ctx.roundRect(-2.2, 0, 4.4, 10, 2); ctx.fill();
  ctx.restore();
}

export function drawSlashTrail(ctx, p, t) {
  const alpha = Math.max(0, Math.min(1, 1 - Math.abs(t - 0.5) * 1.6));
  ctx.fillStyle = p.swordLevel === 0 ? `rgba(225, 140, 85, ${alpha * 0.85})` : `rgba(140, 245, 255, ${alpha * 0.9})`;
  ctx.beginPath();
  if (p.attackDir === 'up') { ctx.arc(0, -42, 58, Math.PI * 1.15, Math.PI * 1.85); ctx.arc(0, -34, 42, Math.PI * 1.85, Math.PI * 1.15, true); }
  else if (p.attackDir === 'down') { ctx.arc(0, -14, 58, Math.PI * 0.15, Math.PI * 0.85); ctx.arc(0, -22, 42, Math.PI * 0.85, Math.PI * 0.15, true); }
  else if (p.comboStep === 0) { ctx.arc(6, -36, 60, -1.25, 0.45); ctx.arc(12, -30, 44, 0.45, -1.25, true); }
  else if (p.comboStep === 1) { ctx.arc(6, -26, 60, -0.45, 1.25); ctx.arc(12, -32, 44, 1.25, -0.45, true); }
  else { ctx.moveTo(22, -39); ctx.lineTo(86, -31); ctx.lineTo(22, -23); ctx.lineTo(36, -31); }
  ctx.closePath(); ctx.fill();
}

export function drawMeditation(ctx, p, floatY) {
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 0, 18, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(0, floatY);

  // Korslagte ben & krop
  ctx.fillStyle = '#141d22';
  ctx.beginPath(); ctx.ellipse(0, -6, 19, 6.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = p.abilities.armor ? '#7a1c1c' : '#1c2830';
  ctx.beginPath(); ctx.roundRect(-8, -28, 16, 22, 4); ctx.fill();
  ctx.fillStyle = '#9e2a2a';
  ctx.fillRect(-8, -13, 16, 3.5);

  // Synligt hoved + glødende øjne under meditation
  ctx.fillStyle = '#d4b494';
  ctx.beginPath(); ctx.arc(0, -34, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(10, 15, 20, 0.45)';
  ctx.beginPath(); ctx.arc(0, -35, 6.1, Math.PI, 0); ctx.fill();
  ctx.fillStyle = p.abilities.armor ? '#ffd43b' : '#74c0fc';
  ctx.fillRect(1.8, -34.5, 3, 1.5);

  // Stråhat højere oppe så hele ansigtet ses tydeligt
  ctx.fillStyle = '#3d2b16';
  ctx.beginPath(); ctx.ellipse(0, -38, 22, 2.8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7c5d38';
  ctx.beginPath(); ctx.moveTo(-23, -38); ctx.quadraticCurveTo(0, -51, 23, -38); ctx.closePath(); ctx.fill();
}

export function drawScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto) {
  const speedRatio = isWallSliding ? 0.15 : Math.min(1, Math.abs(p.vx) / 300);
  const isFalling = !p.onGround && !p.isMeditating && p.vy > 40;
  const neckX = isNaruto ? 4 : -3, neckY = (p.isMeditating ? -28 : -45) + bob;
  const reachX = isDashing || isNaruto ? -66 : (isFalling ? -24 - speedRatio * 18 : -7 - speedRatio * 34);
  const reachY = isDashing || isNaruto ? neckY + 2 : (isFalling ? neckY - 26 - Math.min(22, p.vy * 0.03) : neckY + 27 - speedRatio * 24);
  const wave1 = Math.sin(p.animTime * (4.5 + speedRatio * 12)) * (1.8 + speedRatio * 6.5);
  const wave2 = Math.cos(p.animTime * (4.5 + speedRatio * 12) - 1.2) * (2.2 + speedRatio * 7.5);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#c92a2a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(neckX, neckY);
  ctx.bezierCurveTo(neckX + reachX * 0.45, neckY + (reachY - neckY) * 0.45 - wave1, neckX + reachX * 0.8, reachY + wave2, neckX + reachX, reachY + wave1);
  ctx.stroke(); ctx.restore();
}
