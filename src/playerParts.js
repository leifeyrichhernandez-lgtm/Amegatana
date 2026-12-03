export function drawLeg(ctx, hipA, kneeA, isFront, isGold) {
  ctx.save(); ctx.translate(0, -27); ctx.rotate(hipA);
  ctx.fillStyle = isFront ? '#1c272e' : '#12191e';
  ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5.5, 0); ctx.lineTo(8, 15); ctx.lineTo(-6.5, 15); ctx.closePath(); ctx.fill();
  ctx.translate(0.5, 14); ctx.rotate(kneeA);
  ctx.fillStyle = isFront ? '#24323b' : '#182229';
  ctx.beginPath(); ctx.moveTo(-3.5, 0); ctx.lineTo(3.5, 0); ctx.lineTo(2.5, 12); ctx.lineTo(-2.5, 12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = isGold ? '#d4af57' : '#5c6b73'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-3, 3); ctx.lineTo(3, 5); ctx.moveTo(-2.8, 7); ctx.lineTo(2.8, 9); ctx.stroke();
  ctx.fillStyle = '#d8c3ad'; ctx.beginPath(); ctx.ellipse(2, 12.5, 5, 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawBackArm(ctx, x, y, shA, elA, col, isGold) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(shA);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-3, 0, 6, 12, 2.5); ctx.fill();
  ctx.translate(0, 11); ctx.rotate(elA);
  ctx.beginPath(); ctx.roundRect(-2.5, 0, 5, 10, 2); ctx.fill();
  ctx.fillStyle = isGold ? '#fcc419' : '#dfc0a0'; ctx.beginPath(); ctx.arc(0, 10, 2.8, 0, Math.PI * 2); ctx.fill();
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
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, 0, 18, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(0, floatY);
  ctx.fillStyle = '#162126'; ctx.beginPath(); ctx.ellipse(0, -6, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = p.abilities.armor ? '#7a1c1c' : '#202e36'; ctx.beginPath(); ctx.roundRect(-9, -28, 18, 22, 3); ctx.fill();
  ctx.fillStyle = '#dfc0a0'; ctx.beginPath(); ctx.arc(0, -34, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7c5d38'; ctx.beginPath(); ctx.moveTo(-25, -36); ctx.quadraticCurveTo(0, -49, 25, -36); ctx.closePath(); ctx.fill();
}

export function drawScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto) {
  const speedRatio = isWallSliding ? 0.15 : Math.min(1, Math.abs(p.vx) / 300);
  const isFalling = !p.onGround && !p.isMeditating && p.vy > 40;
  const neckX = isNaruto ? 4 : -4, neckY = (p.isMeditating ? -28 : -46) + bob;
  const reachX = isDashing || isNaruto ? -62 : (isFalling ? -24 - speedRatio * 18 : -8 - speedRatio * 34);
  const reachY = isDashing || isNaruto ? neckY + 2 : (isFalling ? neckY - 26 - Math.min(22, p.vy * 0.03) : neckY + 28 - speedRatio * 24);
  const wave1 = Math.sin(p.animTime * (5 + speedRatio * 12)) * (2 + speedRatio * 6);
  const wave2 = Math.cos(p.animTime * (5 + speedRatio * 12) - 1.1) * (2.5 + speedRatio * 7);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#c92a2a'; ctx.lineWidth = 4.2;
  ctx.beginPath(); ctx.moveTo(neckX, neckY);
  ctx.bezierCurveTo(neckX + reachX * 0.45, neckY + (reachY - neckY) * 0.45 - wave1, neckX + reachX * 0.8, reachY + wave2, neckX + reachX, reachY + wave1);
  ctx.stroke(); ctx.restore();
}
