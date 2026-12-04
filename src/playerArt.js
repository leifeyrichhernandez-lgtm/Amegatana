import { drawAmegatana } from './swordArt.js';
import { drawLeg, drawBackArm, drawSlashTrail, drawMeditation, drawScarf } from './playerParts.js';

export function drawSamurai(ctx, p, cameraX, cameraY) {
  if (p.onGround) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.beginPath(); ctx.ellipse(p.x - cameraX + p.w / 2, p.y - cameraY + p.h, 16, 3.5, 0, 0, Math.PI * 2); ctx.fill();
  }
  p.afterimages.forEach((img) => {
    ctx.save(); ctx.translate(img.x - cameraX + p.w / 2, img.y - cameraY + p.h);
    ctx.scale(img.facing, 1); ctx.rotate(0.45);
    ctx.fillStyle = `rgba(20, 55, 75, ${img.alpha * 0.65})`;
    ctx.beginPath(); ctx.ellipse(0, -30, 10, 25, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  });

  const cx = p.x - cameraX + p.w / 2, cy = p.y - cameraY + p.h;
  const speedRatio = Math.min(1, Math.abs(p.vx) / 300);
  const isWallSliding = !p.onGround && p.onWall !== 0;
  const isMoving = p.onGround && speedRatio > 0.05;
  const isNaruto = isMoving && p.isNarutoRunning && p.attackTimer <= 0;
  const isDashing = p.dashTimer > 0, attacking = p.attackTimer > 0;
  const t = attacking ? 1 - (p.attackTimer / p.attackDuration) : 0;
  const swing = attacking ? (t < 0.18 ? -0.2 * (t / 0.18) : -0.2 + 1.2 * Math.sin(((t - 0.18) / 0.82) * (Math.PI / 2))) : 0;

  const cycle = p.animTime * (isNaruto ? 19 : 11);
  const lungeX = attacking ? Math.max(0, swing) * (p.comboStep === 2 ? 14 : 6) : 0;
  const floatY = p.isMeditating ? -18 + Math.sin(p.animTime * 3.2) * 5 : 0;
  const squash = p.landSquash * 4;
  const bob = p.isMeditating ? floatY : (isDashing || isWallSliding ? 0 : (isMoving ? Math.sin(cycle * 2) * -2.2 * speedRatio + squash : Math.sin(p.animTime * 2.5) * 1.1 + squash));
  const renderFacing = isWallSliding ? p.onWall : p.facing;

  ctx.save(); ctx.translate(cx + lungeX * renderFacing, cy);
  if (p.abilities.armor) {
    const aura = ctx.createRadialGradient(0, -30 + bob, 4, 0, -30 + bob, 36);
    aura.addColorStop(0, 'rgba(255, 190, 60, 0.2)'); aura.addColorStop(1, 'rgba(255, 80, 50, 0)');
    ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, -30 + bob, 36, 0, Math.PI * 2); ctx.fill();
  }

  ctx.scale(renderFacing, 1);
  drawScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto);
  if (p.isMeditating) { drawMeditation(ctx, p, floatY); ctx.restore(); return; }

  const gold = p.abilities.armor;
  if (!isWallSliding && !isNaruto && !isDashing) drawBackArm(ctx, -2, -42 + bob, attacking ? -0.3 : 0.18 - Math.sin(cycle) * 0.25 * speedRatio, -0.5, '#131b20');

  // Overlapping fluid leg motion (knee lags slightly behind hip for natural flow!)
  if (isWallSliding) { drawLeg(ctx, -0.95, 1.2, false, gold); drawLeg(ctx, -0.35, 0.6, true, gold); }
  else if (isDashing) { drawLeg(ctx, 0.95, 0.35, false, gold); drawLeg(ctx, -0.85, 1.25, true, gold); }
  else if (!p.onGround) {
    const airBend = Math.max(-0.5, Math.min(0.6, p.vy * 0.001));
    drawLeg(ctx, 0.35 - airBend * 0.4, 0.55, false, gold); drawLeg(ctx, -0.65 + airBend * 0.5, 0.95, true, gold);
  } else if (attacking) { const d = p.comboStep === 2 ? 0.72 : 0.48; drawLeg(ctx, d, -0.1, false, gold); drawLeg(ctx, -d - 0.08, 0.5, true, gold); }
  else {
    const amp = (isNaruto ? 0.85 : 0.52) * speedRatio;
    const s1 = Math.sin(cycle), s2 = Math.sin(cycle - 0.55); // Delayed knee follow-through!
    drawLeg(ctx, -s1 * amp - 0.14 * (1 - speedRatio), Math.max(0.05, s2 * amp * 1.25), false, gold);
    drawLeg(ctx, s1 * amp + 0.18 * (1 - speedRatio), Math.max(0.05, -s2 * amp * 1.25), true, gold);
  }

  // Sleek Samurai Silhouette, Flowing Haori Coat Tail & Curved Straw Hat
  ctx.save(); ctx.translate(0, -26 + bob);
  const lean = isWallSliding ? -0.16 : (isDashing ? 0.58 : (isNaruto ? 0.54 : (attacking ? (p.comboStep === 2 ? 0.32 : -0.1 + swing * 0.36) : speedRatio * 0.16 + Math.sin(p.animTime * 2.5) * 0.02)));
  ctx.rotate(lean);

  const coatCol = gold ? '#7a1c1c' : '#1b262e', trimCol = gold ? '#fcc419' : '#2c3d47';
  // Flowing Haori coat hem that trails smoothly behind
  const hemLag = isNaruto || isDashing ? -14 : -speedRatio * 8 + Math.sin(cycle * 2) * 1.5;
  ctx.fillStyle = coatCol;
  ctx.beginPath(); ctx.moveTo(-6, -21); ctx.quadraticCurveTo(0, -23, 7, -21);
  ctx.lineTo(6, 4); ctx.lineTo(-8 + hemLag, 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = trimCol; ctx.fillRect(-6, -15, 12, 2);
  ctx.fillStyle = '#9e2a2a'; ctx.beginPath(); ctx.roundRect(-7, -4, 14, 3.8, 2); ctx.fill();

  // Clean, sleek head & curved Kasa hat (no cluttered face pixels)
  ctx.fillStyle = '#d4b494'; ctx.beginPath(); ctx.arc(0, -27, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(10, 15, 20, 0.55)'; ctx.beginPath(); ctx.arc(0, -28, 5.6, Math.PI, 0); ctx.fill();
  ctx.fillStyle = isDashing || isNaruto ? '#ffffff' : (gold ? '#ffd43b' : '#74c0fc'); ctx.fillRect(2, -28, 2.8, 1.4);

  ctx.fillStyle = '#3d2b16'; ctx.beginPath(); ctx.ellipse(0, -30, 23, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7c5d38'; ctx.beginPath(); ctx.moveTo(-24, -30); ctx.quadraticCurveTo(-7, -41, 0, -44); ctx.quadraticCurveTo(7, -41, 24, -30); ctx.closePath(); ctx.fill();
  ctx.restore();

  if (isWallSliding) { drawBackArm(ctx, 2, -42, -1.9, -0.5, trimCol); ctx.restore(); return; }

  // Fluid Front Arm with Delayed Elbow Follow-Through
  const armWave = Math.sin(cycle - 0.4) * 0.28 * speedRatio;
  let shA = isDashing || isNaruto ? 1.2 : (isMoving ? -0.15 + armWave : 0.12 + Math.sin(p.animTime * 2.5) * 0.04);
  let elA = isDashing || isNaruto ? 0.12 : (isMoving ? -0.55 - armWave * 0.6 : -0.75);
  let swA = isDashing || isNaruto ? 1.45 : (isMoving ? -0.35 : -0.48);
  if (attacking) {
    if (p.attackDir === 'up') { shA = -0.6 - swing * 1.9; elA = -0.3; swA = -0.4 - swing * 0.6; }
    else if (p.attackDir === 'down') { shA = -0.8 + swing * 1.9; elA = 0.2; swA = 0.4 + swing * 0.5; }
    else if (p.comboStep === 0) { shA = -2.1 + swing * 2.5; elA = -0.2 + swing * 0.2; swA = -0.5 + swing * 0.6; }
    else if (p.comboStep === 1) { shA = 0.9 - swing * 2.2; elA = -0.3; swA = 0.5 - swing * 0.8; }
    else { shA = -0.35 + swing * 0.35; elA = -0.8 + swing * 0.8; swA = 0.8 - swing * 0.8; }
  }

  ctx.save(); ctx.translate(isNaruto ? 4 : 0, -42 + bob); ctx.rotate(shA);
  ctx.fillStyle = trimCol; ctx.beginPath(); ctx.roundRect(-4.5, -2, 9, 7, 2); ctx.fill();
  ctx.fillStyle = '#182228'; ctx.beginPath(); ctx.roundRect(-2.6, 4, 5.2, 10, 2.5); ctx.fill();
  ctx.translate(0, 13); ctx.rotate(elA);
  ctx.fillStyle = '#222f38'; ctx.beginPath(); ctx.roundRect(-2.4, 0, 4.8, 10, 2.5); ctx.fill();
  ctx.fillStyle = '#d4b494'; ctx.beginPath(); ctx.arc(0, 10.5, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.translate(0, 10.5); ctx.rotate(swA);
  drawAmegatana(ctx, p.swordLevel, p.animTime); ctx.restore();

  if (attacking && t > 0.12) drawSlashTrail(ctx, p, t);
  ctx.restore();
}
