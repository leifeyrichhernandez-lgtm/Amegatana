import { drawAmegatana } from './swordArt.js';
import { drawLeg, drawBackArm, drawSlashTrail, drawMeditation, drawScarf } from './playerParts.js';

export function drawSamurai(ctx, p, cameraX, cameraY) {
  if (p.onGround) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath(); ctx.ellipse(p.x - cameraX + p.w / 2, p.y - cameraY + p.h, 17, 4, 0, 0, Math.PI * 2); ctx.fill();
  }
  p.shadowSmoke.forEach((s) => {
    ctx.fillStyle = `rgba(30, 42, 48, ${s.life * 0.65})`;
    ctx.beginPath(); ctx.arc(s.x - cameraX, s.y - cameraY, s.r, 0, Math.PI * 2); ctx.fill();
  });
  p.afterimages.forEach((img) => {
    ctx.save(); ctx.translate(img.x - cameraX + p.w / 2, img.y - cameraY + p.h);
    ctx.scale(img.facing, 1); ctx.rotate(0.45);
    ctx.fillStyle = `rgba(20, 55, 75, ${img.alpha * 0.65})`;
    ctx.beginPath(); ctx.ellipse(0, -30, 11, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  });

  const cx = p.x - cameraX + p.w / 2, cy = p.y - cameraY + p.h;
  const isWallSliding = !p.onGround && p.onWall !== 0;
  const isMoving = p.onGround && Math.abs(p.vx) > 10;
  const isNaruto = isMoving && p.isNarutoRunning && p.attackTimer <= 0;
  const isDashing = p.dashTimer > 0, attacking = p.attackTimer > 0;
  const t = attacking ? 1 - (p.attackTimer / p.attackDuration) : 0;
  const swing = attacking ? (t < 0.18 ? -0.2 * (t / 0.18) : -0.2 + 1.2 * Math.sin(((t - 0.18) / 0.82) * (Math.PI / 2))) : 0;

  const cycle = p.animTime * (isNaruto ? 19 : 11);
  const lungeX = attacking ? Math.max(0, swing) * (p.comboStep === 2 ? 14 : 6) : 0;
  const floatY = p.isMeditating ? -18 + Math.sin(p.animTime * 3.2) * 5 : 0;
  const bob = p.isMeditating ? floatY : (isDashing || isWallSliding ? 0 : (isMoving ? Math.abs(Math.sin(cycle)) * (isNaruto ? -4.5 : -2.5) : (!isMoving && p.onGround ? Math.sin(p.animTime * 2.6) * 1.1 : 0)));
  const renderFacing = isWallSliding ? p.onWall : p.facing;

  ctx.save(); ctx.translate(cx + lungeX * renderFacing, cy);
  if (p.abilities.armor) {
    const aura = ctx.createRadialGradient(0, -30 + bob, 4, 0, -30 + bob, 38);
    aura.addColorStop(0, 'rgba(255, 190, 60, 0.22)'); aura.addColorStop(1, 'rgba(255, 80, 50, 0)');
    ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, -30 + bob, 38, 0, Math.PI * 2); ctx.fill();
  }

  ctx.scale(renderFacing, 1);
  drawScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto);
  if (p.isMeditating) { drawMeditation(ctx, p, floatY); ctx.restore(); return; }

  const gold = p.abilities.armor;
  if (!isWallSliding && !isNaruto && !isDashing) drawBackArm(ctx, -3, -43 + bob, attacking ? -0.4 : 0.25, attacking ? -0.8 : -0.5, '#162026', gold);

  if (isWallSliding) { drawLeg(ctx, -0.95, 1.2, false, gold); drawLeg(ctx, -0.35, 0.6, true, gold); }
  else if (isDashing) { drawLeg(ctx, 0.95, 0.35, false, gold); drawLeg(ctx, -0.85, 1.25, true, gold); }
  else if (!p.onGround) { const r = p.vy < 0; drawLeg(ctx, r ? 0.5 : 0.2, r ? 0.7 : 0.35, false, gold); drawLeg(ctx, r ? -0.85 : -0.4, r ? 1.2 : 0.65, true, gold); }
  else if (attacking) { const d = p.comboStep === 2 ? 0.72 : 0.48; drawLeg(ctx, d, -0.12, false, gold); drawLeg(ctx, -d - 0.08, 0.52, true, gold); }
  else if (isMoving) { const s = Math.sin(cycle) * (isNaruto ? 0.85 : 0.52); drawLeg(ctx, -s, Math.max(0, s * 1.15), false, gold); drawLeg(ctx, s, Math.max(0, -s * 1.15), true, gold); }
  else { drawLeg(ctx, 0.18, -0.1, false, gold); drawLeg(ctx, -0.22, 0.16, true, gold); }

  ctx.save(); ctx.translate(0, -27 + bob);
  ctx.rotate(isWallSliding ? -0.16 : (isDashing ? 0.55 : (isNaruto ? 0.5 : (attacking ? (p.comboStep === 2 ? 0.32 : -0.12 + swing * 0.38) : (isMoving ? 0.1 : 0.02)))));
  const armorMain = gold ? '#7a1c1c' : '#202e36', armorHigh = gold ? '#a62626' : '#2e414d';
  ctx.fillStyle = armorMain; ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(-9, -20); ctx.quadraticCurveTo(0, -23, 9, -20); ctx.lineTo(7, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = armorHigh; ctx.beginPath(); ctx.ellipse(1, -14, 7.5, 5, 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d4af57'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#9e2a2a'; ctx.beginPath(); ctx.roundRect(-8, -4, 16, 4.5, 2); ctx.fill();
  if (!attacking && !isNaruto && !isDashing) { ctx.strokeStyle = '#181412'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(4, -2); ctx.lineTo(-26, -12); ctx.stroke(); }

  ctx.fillStyle = '#cfa986'; ctx.fillRect(-3, -24, 6, 5);
  ctx.fillStyle = '#dfc0a0'; ctx.beginPath(); ctx.arc(0, -28, 6.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(15, 20, 25, 0.45)'; ctx.fillRect(-5, -32, 11, 4);
  ctx.fillStyle = isDashing || isNaruto ? '#ffffff' : (gold ? '#ffd43b' : '#74c0fc'); ctx.fillRect(2.2, -29.2, 3, 1.6);
  ctx.fillStyle = '#4a351d'; ctx.beginPath(); ctx.ellipse(0, -31, 24, 3.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#85633b'; ctx.beginPath(); ctx.moveTo(-25, -31); ctx.quadraticCurveTo(-8, -42, 0, -45); ctx.quadraticCurveTo(8, -42, 25, -31); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#382714'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();

  if (isWallSliding) { drawBackArm(ctx, 2, -43, -1.9, -0.5, armorHigh, gold); ctx.restore(); return; }

  let shA = isDashing || isNaruto ? 1.15 : (isMoving ? -0.25 + Math.sin(cycle) * 0.25 : 0.15);
  let elA = isDashing || isNaruto ? 0.15 : (isMoving ? -0.55 : -0.75);
  let swA = isDashing || isNaruto ? 1.45 : (isMoving ? -0.3 : -0.45);
  if (attacking) {
    if (p.attackDir === 'up') { shA = -0.6 - swing * 1.9; elA = -0.3; swA = -0.4 - swing * 0.6; }
    else if (p.attackDir === 'down') { shA = -0.8 + swing * 1.9; elA = 0.2; swA = 0.4 + swing * 0.5; }
    else if (p.comboStep === 0) { shA = -2.1 + swing * 2.5; elA = -0.2 + swing * 0.2; swA = -0.5 + swing * 0.6; }
    else if (p.comboStep === 1) { shA = 0.9 - swing * 2.2; elA = -0.3; swA = 0.5 - swing * 0.8; }
    else { shA = -0.35 + swing * 0.35; elA = -0.8 + swing * 0.8; swA = 0.8 - swing * 0.8; }
  }

  ctx.save(); ctx.translate(isNaruto ? 4 : 0, -43 + bob); ctx.rotate(shA);
  ctx.fillStyle = armorHigh; ctx.beginPath(); ctx.roundRect(-5, -2, 10, 8, 2); ctx.fill();
  ctx.fillStyle = '#1b262c'; ctx.beginPath(); ctx.roundRect(-3, 4, 6, 10, 2.5); ctx.fill();
  ctx.translate(0, 13); ctx.rotate(elA);
  ctx.fillStyle = '#24323b'; ctx.beginPath(); ctx.roundRect(-2.8, 0, 5.6, 10, 2.5); ctx.fill();
  ctx.fillStyle = '#dfc0a0'; ctx.beginPath(); ctx.arc(0, 11, 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.translate(0, 11); ctx.rotate(swA);
  drawAmegatana(ctx, p.swordLevel, p.animTime); ctx.restore();

  if (attacking && t > 0.12) drawSlashTrail(ctx, p, t);
  ctx.restore();
}
