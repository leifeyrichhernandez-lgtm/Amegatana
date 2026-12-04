function drawAmegatana(ctx, swordLevel) {
  ctx.fillStyle = '#1b1f24';
  ctx.fillRect(-1.8, -2, 3.6, 12);
  ctx.fillStyle = swordLevel === 2 ? '#ffd43b' : '#8c2d19';
  ctx.fillRect(-1.8, 1, 3.6, 2);
  ctx.fillRect(-1.8, 5, 3.6, 2);
  ctx.fillStyle = swordLevel === 0 ? '#5c4033' : '#d4af57';
  ctx.fillRect(-5, 9, 10, 2.5);

  const bladeLen = 34 + swordLevel * 6;
  ctx.fillStyle = swordLevel === 0 ? '#868e96' : (swordLevel === 1 ? '#e9ecef' : '#a5f3fc');
  ctx.beginPath();
  ctx.moveTo(-1.8, 11.5);
  ctx.lineTo(1.8, 11.5);
  ctx.lineTo(1.2, 11.5 + bladeLen);
  ctx.lineTo(-1.2, 15 + bladeLen);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = swordLevel === 0 ? '#9c4221' : '#ffffff';
  ctx.fillRect(swordLevel === 0 ? -1 : 0.3, 14, swordLevel === 0 ? 2 : 0.8, bladeLen - 4);
}

function drawLeg(ctx, hipA, kneeA, isFront, isGold) {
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

function drawBackArm(ctx, x, y, shA, elA, col) {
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

function drawSlashTrail(ctx, p, t) {
  const alpha = Math.max(0, Math.min(0.85, (1 - Math.abs(t - 0.5) * 1.6) * 0.85));
  ctx.fillStyle = p.swordLevel === 0 ? `rgba(225, 140, 85, ${alpha})` : `rgba(140, 245, 255, ${alpha})`;
  ctx.beginPath();
  if (p.attackDir === 'up') {
    ctx.moveTo(-45, -36); ctx.lineTo(0, -96); ctx.lineTo(45, -36); ctx.lineTo(0, -68);
  } else if (p.attackDir === 'down') {
    ctx.moveTo(-45, -20); ctx.lineTo(0, 40); ctx.lineTo(45, -20); ctx.lineTo(0, 12);
  } else if (p.comboStep === 0) {
    ctx.moveTo(14, -68); ctx.lineTo(68, -42); ctx.lineTo(58, -12); ctx.lineTo(36, -38);
  } else if (p.comboStep === 1) {
    ctx.moveTo(14, 4); ctx.lineTo(68, -22); ctx.lineTo(58, -52); ctx.lineTo(36, -26);
  } else {
    ctx.moveTo(22, -39); ctx.lineTo(86, -31); ctx.lineTo(22, -23); ctx.lineTo(36, -31);
  }
  ctx.closePath();
  ctx.fill();
}

function drawMeditation(ctx, p, floatY) {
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
  ctx.moveTo(-23, -38); ctx.lineTo(0, -49); ctx.lineTo(23, -38);
  ctx.closePath();
  ctx.fill();
}

function drawPeakScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto) {
  const speedRatio = isWallSliding ? 0.12 : Math.min(1.35, Math.abs(p.vx) / 300);
  const isFalling = !p.onGround && !p.isMeditating && p.vy > 40;
  const isRising = !p.onGround && !p.isMeditating && p.vy < -60;
  const neckX = isNaruto ? 5 : -2;
  const neckY = (p.isMeditating ? -29 : -45) + bob;

  ctx.fillStyle = '#9e2a2a';
  ctx.fillRect(neckX - 5, neckY - 2.5, 11, 5.5);
  ctx.fillStyle = '#e03131';
  ctx.fillRect(neckX - 4, neckY - 1.5, 9, 2);

  const totalLen = isDashing ? 74 : (isNaruto ? 68 : 46 + speedRatio * 14);
  const dirX = isDashing || isNaruto ? -1 : (isWallSliding ? -0.35 : -0.22 - speedRatio * 0.68);
  const dirY = isDashing || isNaruto ? -0.05 : (isFalling ? -0.82 : (isRising ? 0.65 : 0.72 - speedRatio * 0.68));
  const mag = Math.hypot(dirX, dirY) || 1;
  const ux = dirX / mag, uy = dirY / mag, px = -uy, py = ux;

  const segments = 9, segLen = totalLen / segments;
  const freq = 6 + speedRatio * 11;
  const ampBase = isDashing ? 5.5 : (1.6 + speedRatio * 4.8);
  const pts = [{ x: neckX - 2, y: neckY }];

  for (let i = 1; i <= segments; i++) {
    const ratio = i / segments;
    const wave = Math.sin(p.animTime * freq - i * 0.78) * ampBase * ratio;
    const gravitySag = (1 - Math.min(1, speedRatio)) * (ratio * ratio) * 14;
    pts.push({ x: pts[0].x + ux * (segLen * i) + px * wave, y: pts[0].y + uy * (segLen * i) + py * wave + gravitySag });
  }

  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < segments - 1; i++) {
    ctx.strokeStyle = i % 2 === 0 ? '#c92a2a' : '#b82525';
    ctx.lineWidth = 5.4 - (i / segments) * 2.8;
    ctx.beginPath();
    ctx.moveTo(pts[i].x, pts[i].y);
    ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
    ctx.stroke();
  }

  const base = pts[segments - 2], t1 = pts[segments - 1], t2 = pts[segments];
  ctx.strokeStyle = '#e03131';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(base.x, base.y); ctx.lineTo(t1.x + px * 2.5, t1.y + py * 2.5 - 2); ctx.stroke();
  ctx.strokeStyle = '#a61e1e';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(base.x, base.y); ctx.lineTo(t2.x - px * 2.5, t2.y - py * 2.5 + 3); ctx.stroke();
  ctx.restore();
}

function drawNarutoDash(ctx, p, cameraX, cameraY) {
  for (let i = 0; i < p.afterimages.length; i++) {
    const img = p.afterimages[i];
    ctx.save();
    ctx.translate(img.x - cameraX + p.w / 2, img.y - cameraY + p.h);
    ctx.scale(img.facing, 1);
    ctx.fillStyle = `rgba(18, 36, 52, ${img.alpha * 0.55})`;
    ctx.beginPath();
    ctx.moveTo(-14, -6); ctx.lineTo(14, -18); ctx.lineTo(20, -36); ctx.lineTo(-4, -44);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = `rgba(224, 49, 49, ${img.alpha * 0.65})`;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(8, -38); ctx.lineTo(-36, -34); ctx.stroke();
    ctx.restore();
  }

  for (let i = 0; i < p.shadowSmoke.length; i++) {
    const s = p.shadowSmoke[i];
    ctx.fillStyle = `rgba(225, 235, 245, ${Math.max(0, s.life * 0.55)})`;
    ctx.beginPath(); ctx.arc(s.x - cameraX, s.y - cameraY, s.r, 0, Math.PI * 2); ctx.fill();
  }

  if (p.dashTimer > 0) {
    ctx.save();
    ctx.translate(p.x - cameraX + p.w / 2, p.y - cameraY + p.h - 28);
    ctx.scale(p.facing, 1);
    ctx.strokeStyle = 'rgba(180, 238, 255, 0.78)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(18, -18); ctx.lineTo(-88, -18);
    ctx.moveTo(24, -4); ctx.lineTo(-110, -4);
    ctx.moveTo(12, 11); ctx.lineTo(-76, 11);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawSamurai(ctx, p, cameraX, cameraY) {
  if (p.onGround) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.beginPath();
    ctx.ellipse(p.x - cameraX + p.w / 2, p.y - cameraY + p.h, 16, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  drawNarutoDash(ctx, p, cameraX, cameraY);

  const cx = p.x - cameraX + p.w / 2;
  const cy = p.y - cameraY + p.h;
  const speedRatio = Math.min(1, Math.abs(p.vx) / 300);
  const isWallSliding = !p.onGround && p.onWall !== 0;
  const isMoving = p.onGround && speedRatio > 0.05;
  const isNaruto = isMoving && p.isNarutoRunning && p.attackTimer <= 0;
  const isDashing = p.dashTimer > 0;
  const attacking = p.attackTimer > 0;
  const t = attacking ? 1 - (p.attackTimer / p.attackDuration) : 0;
  const swing = attacking ? (t < 0.18 ? -0.2 * (t / 0.18) : -0.2 + 1.2 * Math.sin(((t - 0.18) / 0.82) * (Math.PI / 2))) : 0;

  const cycle = p.animTime * (isNaruto ? 19 : 11);
  const lungeX = attacking ? Math.max(0, swing) * (p.comboStep === 2 ? 14 : 6) : 0;
  const floatY = p.isMeditating ? -18 + Math.sin(p.animTime * 3.2) * 5 : 0;
  const squash = p.landSquash * 4;
  const bob = p.isMeditating ? floatY : (isDashing || isWallSliding ? 0 : (isMoving ? Math.sin(cycle * 2) * -2.2 * speedRatio + squash : Math.sin(p.animTime * 2.5) * 1.1 + squash));
  const renderFacing = isWallSliding ? p.onWall : p.facing;

  ctx.save();
  ctx.translate(cx + lungeX * renderFacing, cy);

  if (p.abilities.armor) {
    ctx.fillStyle = 'rgba(255, 190, 60, 0.12)';
    ctx.beginPath(); ctx.arc(0, -30 + bob, 32, 0, Math.PI * 2); ctx.fill();
  }

  ctx.scale(renderFacing, 1);
  drawPeakScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto);

  if (p.isMeditating) {
    drawMeditation(ctx, p, floatY);
    ctx.restore();
    return;
  }

  const gold = p.abilities.armor;
  if (!isWallSliding && !isNaruto && !isDashing) {
    drawBackArm(ctx, -2, -42 + bob, attacking ? -0.3 : 0.18 - Math.sin(cycle) * 0.25 * speedRatio, -0.5, '#131b20');
  }

  if (isWallSliding) {
    drawLeg(ctx, -0.95, 1.2, false, gold); drawLeg(ctx, -0.35, 0.6, true, gold);
  } else if (isDashing) {
    drawLeg(ctx, 1.05, 0.35, false, gold); drawLeg(ctx, -0.95, 1.35, true, gold);
  } else if (!p.onGround) {
    const airBend = Math.max(-0.5, Math.min(0.6, p.vy * 0.001));
    drawLeg(ctx, 0.35 - airBend * 0.4, 0.55, false, gold); drawLeg(ctx, -0.65 + airBend * 0.5, 0.95, true, gold);
  } else if (attacking) {
    const d = p.comboStep === 2 ? 0.72 : 0.48;
    drawLeg(ctx, d, -0.1, false, gold); drawLeg(ctx, -d - 0.08, 0.5, true, gold);
  } else {
    const amp = (isNaruto ? 0.85 : 0.52) * speedRatio;
    const s1 = Math.sin(cycle), s2 = Math.sin(cycle - 0.55);
    drawLeg(ctx, -s1 * amp - 0.14 * (1 - speedRatio), Math.max(0.05, s2 * amp * 1.25), false, gold);
    drawLeg(ctx, s1 * amp + 0.18 * (1 - speedRatio), Math.max(0.05, -s2 * amp * 1.25), true, gold);
  }

  ctx.save();
  ctx.translate(0, -26 + bob);
  const lean = isWallSliding ? -0.16 : (isDashing ? 0.68 : (isNaruto ? 0.54 : (attacking ? (p.comboStep === 2 ? 0.32 : -0.1 + swing * 0.36) : speedRatio * 0.16 + Math.sin(p.animTime * 2.5) * 0.02)));
    lean = Math.max(-0.8, Math.min(0.8, lean));
  ctx.rotate(lean);
  ctx.restore();

  ctx.restore();
}
