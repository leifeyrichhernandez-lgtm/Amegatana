export function drawNinja(ctx, e, cameraX, cameraY) {
  if (e.vanishTimer > 0) return; // Hidden inside smoke teleport!

  const cx = e.x - cameraX + e.w / 2;
  const cy = e.y - cameraY + e.h;
  const isChasing = (e.type === 'runner' || e.type === 'smoke') && Math.abs(e.vx) > 150;
  const isMoving = Math.abs(e.vx) > 10;
  const cycle = e.anim * (isChasing ? 18 : 11);
  const bob = isMoving ? Math.abs(Math.sin(cycle)) * -3.5 : Math.sin(e.anim * 4) * -1.5;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(e.facing, 1);

  const isHurt = e.hurtTimer > 0.12;
  const suitDark = isHurt ? '#ffffff' : '#10141a';
  const suitMid = isHurt ? '#e0e0e0' : '#1b222c';
  const bandCol = e.type === 'runner' ? '#c92a2a' : (e.type === 'shuriken' ? '#862e9c' : '#1098ad');
  const eyeCol = e.type === 'runner' ? '#ff5252' : (e.type === 'shuriken' ? '#e08aff' : '#66d9e8');

  // Flowing Headband Tails
  ctx.strokeStyle = bandCol; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-4, -47 + bob);
  const wave = Math.sin(e.anim * 12) * 5;
  ctx.quadraticCurveTo(-18, -50 + wave, isChasing ? -34 : -24, -43 - wave); ctx.stroke();

  // Smoke Ninja Cloak
  if (e.type === 'smoke') {
    ctx.fillStyle = isHurt ? '#fff' : '#15222b';
    ctx.beginPath(); ctx.moveTo(-4, -42 + bob); ctx.lineTo(-18, -10); ctx.lineTo(6, -12); ctx.closePath(); ctx.fill();
  }

  const drawLeg = (thighA, kneeA, col) => {
    ctx.save(); ctx.translate(0, -23); ctx.rotate(thighA);
    ctx.fillStyle = col; ctx.fillRect(-4, 0, 8, 12);
    ctx.translate(0, 11); ctx.rotate(kneeA);
    ctx.fillStyle = suitMid; ctx.fillRect(-3.5, 0, 7, 12);
    ctx.fillStyle = '#3a4452'; ctx.fillRect(-3.5, 3, 7, 2); ctx.fillRect(-3.5, 7, 7, 2);
    ctx.restore();
  };

  if (isMoving) {
    const s = Math.sin(cycle);
    drawLeg(-s * 0.7, Math.max(0, s * 0.85), suitDark);
    drawLeg(s * 0.7, Math.max(0, -s * 0.85), suitMid);
  } else {
    drawLeg(0.28, -0.2, suitDark); drawLeg(-0.32, 0.25, suitMid);
  }

  ctx.save(); ctx.translate(0, -23 + bob);
  ctx.rotate(isChasing ? 0.48 : (isMoving ? 0.16 : 0.08));
  ctx.fillStyle = suitMid; ctx.fillRect(-8, -21, 16, 21);
  ctx.fillStyle = bandCol; ctx.fillRect(-8, -4, 16, 3.5);
  ctx.fillStyle = suitDark; ctx.beginPath(); ctx.arc(0, -26, 8.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9c3b0'; ctx.fillRect(1, -28, 7, 4);
  ctx.fillStyle = eyeCol; ctx.fillRect(3, -27, 4, 2);
  ctx.fillStyle = bandCol; ctx.fillRect(-8.5, -31, 17, 3.5);
  ctx.restore();

  const slashing = e.slashTimer > 0;
  let armA = isChasing ? 1.15 : (isMoving ? -Math.sin(cycle) * 0.4 : -0.3);
  let bladeA = isChasing ? 0.3 : -0.4;
  if (slashing) { const p = 1 - (e.slashTimer / 0.25); armA = -1.4 + p * 2.5; bladeA = -0.9 + p * 2.2; }
  else if (e.type === 'shuriken' && e.timer > 1.75) armA = -1.2;

  ctx.save(); ctx.translate(0, -40 + bob); ctx.rotate(armA);
  ctx.fillStyle = suitMid; ctx.fillRect(-3, 0, 6, 14);
  ctx.fillStyle = '#252e3a'; ctx.fillRect(-3, 12, 6, 5);
  if (e.type !== 'shuriken') {
    ctx.translate(0, 15); ctx.rotate(bladeA);
    ctx.fillStyle = '#222'; ctx.fillRect(-6, -1.5, 7, 3);
    ctx.fillStyle = e.type === 'smoke' ? '#99e9f2' : '#cfdbe3'; ctx.fillRect(1, -1.5, 24, 3);
  }
  ctx.restore();

  if (slashing) {
    ctx.strokeStyle = e.type === 'smoke' ? 'rgba(102, 217, 232, 0.8)' : 'rgba(255, 90, 90, 0.7)';
    ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(8, -28, 34, -0.8, 0.8); ctx.stroke();
  }
  ctx.restore();
}
