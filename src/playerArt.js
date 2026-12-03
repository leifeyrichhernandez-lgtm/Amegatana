import { drawAmegatana } from './swordArt.js';

export function drawSamurai(ctx, p, cameraX, cameraY) {
  p.shadowSmoke.forEach((s) => {
    ctx.fillStyle = `rgba(30, 42, 48, ${s.life * 0.65})`;
    ctx.beginPath(); ctx.arc(s.x - cameraX, s.y - cameraY, s.r, 0, Math.PI * 2); ctx.fill();
  });

  p.afterimages.forEach((img) => {
    ctx.save(); ctx.translate(img.x - cameraX + p.w / 2, img.y - cameraY + p.h);
    ctx.scale(img.facing, 1); ctx.rotate(0.45);
    ctx.fillStyle = `rgba(20, 45, 65, ${img.alpha * 0.75})`;
    ctx.strokeStyle = `rgba(110, 235, 255, ${img.alpha * 0.85})`; ctx.lineWidth = 1.5;
    ctx.fillRect(-10, -42, 20, 28); ctx.strokeRect(-10, -42, 20, 28);
    ctx.beginPath(); ctx.moveTo(-24, -44); ctx.lineTo(0, -56); ctx.lineTo(24, -44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  });

  const cx = p.x - cameraX + p.w / 2, cy = p.y - cameraY + p.h;
  const isWallSliding = !p.onGround && p.onWall !== 0;
  const isMoving = p.onGround && Math.abs(p.vx) > 10;
  const isNaruto = isMoving && p.isNarutoRunning && p.attackTimer <= 0;
  const isDashing = p.dashTimer > 0, attacking = p.attackTimer > 0;
  const t = attacking ? 1 - (p.attackTimer / p.attackDuration) : 0;
  const swing = attacking ? (t < 0.18 ? -0.2 * (t / 0.18) : -0.2 + 1.2 * Math.sin(((t - 0.18) / 0.82) * (Math.PI / 2))) : 0;

  const cycle = p.animTime * (isNaruto ? 20 : 12);
  const lungeX = attacking ? Math.max(0, swing) * (p.comboStep === 2 ? 14 : 6) : 0;
  const floatY = p.isMeditating ? -18 + Math.sin(p.animTime * 3.2) * 5 : 0;
  const idleBreath = !isMoving && p.onGround && !attacking ? Math.sin(p.animTime * 3) * 1.2 : 0;
  const bob = p.isMeditating ? floatY : (isDashing || isWallSliding ? 0 : (isMoving ? Math.abs(Math.sin(cycle)) * (isNaruto ? -5 : -3) : idleBreath));
  const renderFacing = isWallSliding ? p.onWall : p.facing;

  ctx.save(); ctx.translate(cx + lungeX * renderFacing, cy);

  if (p.abilities.armor) {
    const aura = ctx.createRadialGradient(0, -28 + bob, 4, 0, -28 + bob, 38);
    aura.addColorStop(0, 'rgba(255, 190, 60, 0.25)'); aura.addColorStop(1, 'rgba(255, 80, 50, 0)');
    ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, -28 + bob, 38, 0, Math.PI * 2); ctx.fill();
  }

  ctx.scale(renderFacing, 1);
  _drawScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto);

  if (p.isMeditating) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, 0, 18, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(0, floatY);
    ctx.fillStyle = '#162126'; ctx.beginPath(); ctx.ellipse(0, -6, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.abilities.armor ? '#7a1c1c' : '#1e2d34'; ctx.fillRect(-10, -29, 20, 22);
    ctx.fillStyle = '#fcc419'; ctx.fillRect(-9, -23, 18, 1.5);
    ctx.fillStyle = '#decbb6'; ctx.fillRect(-5, -39, 10, 10);
    ctx.fillStyle = '#8c683e'; ctx.beginPath(); ctx.moveTo(-25, -36); ctx.lineTo(0, -50); ctx.lineTo(25, -36); ctx.closePath(); ctx.fill();
    ctx.restore(); return;
  }

  // Natural Articulated Hakama Legs
  const drawLeg = (thighA, kneeA, col) => {
    ctx.save(); ctx.translate(0, -24); ctx.rotate(thighA);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.lineTo(8, 14); ctx.lineTo(-7, 14); ctx.fill();
    ctx.translate(0, 13); ctx.rotate(kneeA);
    ctx.fillStyle = p.abilities.armor ? '#5c1919' : '#1b262b'; ctx.fillRect(-3.5, 0, 7, 11);
    ctx.fillStyle = '#d8cbb8'; ctx.fillRect(-3.5, 9, 9, 3); ctx.restore();
  };

  if (isWallSliding) { drawLeg(-0.95, 1.15, '#11181c'); drawLeg(-0.35, 0.55, '#1d2b30'); }
  else if (isDashing) { drawLeg(0.95, 0.35, '#11181c'); drawLeg(-0.85, 1.25, '#1d2b30'); }
  else if (!p.onGround) { const r = p.vy < 0; drawLeg(r ? 0.55 : 0.2, r ? 0.65 : 0.35, '#11181c'); drawLeg(r ? -0.85 : -0.4, r ? 1.15 : 0.65, '#1d2b30'); }
  else if (attacking) { const d = p.comboStep === 2 ? 0.75 : 0.5; drawLeg(d, -0.15, '#11181c'); drawLeg(-d - 0.1, 0.55, '#1d2b30'); }
  else if (isMoving) { const s = Math.sin(cycle) * (isNaruto ? 0.85 : 0.55); drawLeg(-s, Math.max(0, s * 1.1), '#11181c'); drawLeg(s, Math.max(0, -s * 1.1), '#1d2b30'); }
  else { drawLeg(0.22, -0.15, '#11181c'); drawLeg(-0.25, 0.2, '#1d2b30'); }

  // Samurai Armor Torso, Shoulder Guard & Kasa Hat
  ctx.save(); ctx.translate(0, -24 + bob);
  const torsoLean = isWallSliding ? -0.18 : (isDashing ? 0.58 : (isNaruto ? 0.52 : (attacking ? (p.comboStep === 2 ? 0.35 : -0.15 + swing * 0.42) : (isMoving ? 0.12 : 0.03))));
  ctx.rotate(torsoLean);
  ctx.fillStyle = p.abilities.armor ? '#7a1c1c' : '#1e2d34'; ctx.beginPath(); ctx.roundRect(-10, -23, 20, 23, 3); ctx.fill();
  ctx.fillStyle = p.abilities.armor ? '#a62626' : '#2d434d'; ctx.fillRect(-9, -21, 18, 5);
  ctx.fillStyle = '#fcc419'; ctx.fillRect(-9, -16, 18, p.abilities.armor ? 2.5 : 1.5);
  ctx.fillStyle = '#a82c2c'; ctx.fillRect(-10, -5, 20, 4.5);
  ctx.fillStyle = '#decbb6'; ctx.fillRect(-5, -33, 11, 10);
  ctx.fillStyle = '#c93434'; ctx.fillRect(-6, -24, 12, 4);
  ctx.fillStyle = isDashing || isNaruto ? '#ffffff' : (p.abilities.armor ? '#ffd43b' : '#8ef0ff'); ctx.fillRect(1, -30, 4.5, 2.2);
  ctx.fillStyle = '#8c683e'; ctx.beginPath(); ctx.moveTo(-26, -30); ctx.lineTo(0, -45); ctx.lineTo(26, -30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3d2b16'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();

  if (isWallSliding) {
    ctx.strokeStyle = '#334a54'; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(2, -41); ctx.lineTo(13, -47); ctx.stroke();
    ctx.restore(); return;
  }

  // Arms & Amegatana (Swept straight back during 3-sec Naruto Sprint!)
  let bladeAngle = isDashing || isNaruto ? 2.75 : (isMoving ? -0.5 + Math.sin(cycle) * 0.2 : -0.65);
  let handX = isDashing || isNaruto ? -16 : (isMoving ? 6 + Math.sin(cycle) * 3 : 7);
  let handY = isDashing || isNaruto ? -30 + bob : -30 + bob;
  if (attacking) {
    if (p.attackDir === 'up') { bladeAngle = -0.3 - swing * 2.3; handX = 6 - swing * 4; handY = -36 - swing * 12; }
    else if (p.attackDir === 'down') { bladeAngle = 0.2 + swing * 2.3; handX = 6 - swing * 4; handY = -24 + swing * 10; }
    else if (p.comboStep === 0) { bladeAngle = -2.1 + swing * 2.85; handX = 4 + swing * 8; handY = -44 + swing * 18; }
    else if (p.comboStep === 1) { bladeAngle = 1.1 - swing * 2.55; handX = 4 + swing * 8; handY = -22 - swing * 16; }
    else { bladeAngle = 0.02; handX = 4 + swing * 18; handY = -31; }
  }

  ctx.strokeStyle = p.abilities.armor ? '#7a1c1c' : '#334a54'; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(isNaruto ? 4 : 0, -40 + bob); ctx.lineTo(handX, handY); ctx.stroke();

  ctx.save(); ctx.translate(handX, handY); ctx.rotate(bladeAngle);
  drawAmegatana(ctx, p.swordLevel, p.animTime);
  ctx.restore();

  if (attacking && t > 0.12) {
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
  ctx.restore();
}

function _drawScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto) {
  const speedRatio = isWallSliding ? 0.15 : Math.min(1, Math.abs(p.vx) / 300);
  const isFalling = !p.onGround && !p.isMeditating && p.vy > 40;
  const neckX = isNaruto ? 4 : -5, neckY = (p.isMeditating ? -28 : -44) + bob;

  // When falling, scarf billows UPWARDS above his shoulders!
  const reachX = isDashing || isNaruto ? -62 : (isFalling ? -24 - speedRatio * 18 : -8 - speedRatio * 34);
  const reachY = isDashing || isNaruto ? neckY + 2 : (isFalling ? neckY - 26 - Math.min(22, p.vy * 0.03) : neckY + 28 - speedRatio * 24);
  const wave1 = Math.sin(p.animTime * (5 + speedRatio * 12)) * (2 + speedRatio * 6);
  const wave2 = Math.cos(p.animTime * (5 + speedRatio * 12) - 1.1) * (2.5 + speedRatio * 7);

  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#d63636'; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(neckX, neckY);
  ctx.bezierCurveTo(neckX + reachX * 0.45, neckY + (reachY - neckY) * 0.45 - wave1, neckX + reachX * 0.8, reachY + wave2, neckX + reachX, reachY + wave1);
  ctx.stroke(); ctx.restore();
}
