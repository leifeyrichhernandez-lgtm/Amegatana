import { drawAmegatana } from './swordArt.js';

export function drawSamurai(ctx, p, cameraX, cameraY) {
  // Ground contact shadow for realism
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
    ctx.beginPath(); ctx.ellipse(0, -30, 11, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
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
  const idleBreath = !isMoving && p.onGround && !attacking ? Math.sin(p.animTime * 2.6) * 1.1 : 0;
  const bob = p.isMeditating ? floatY : (isDashing || isWallSliding ? 0 : (isMoving ? Math.abs(Math.sin(cycle)) * (isNaruto ? -4.5 : -2.5) : idleBreath));
  const renderFacing = isWallSliding ? p.onWall : p.facing;

  ctx.save(); ctx.translate(cx + lungeX * renderFacing, cy);

  if (p.abilities.armor) {
    const aura = ctx.createRadialGradient(0, -30 + bob, 4, 0, -30 + bob, 38);
    aura.addColorStop(0, 'rgba(255, 190, 60, 0.22)'); aura.addColorStop(1, 'rgba(255, 80, 50, 0)');
    ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, -30 + bob, 38, 0, Math.PI * 2); ctx.fill();
  }

  ctx.scale(renderFacing, 1);
  _drawScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto);

  if (p.isMeditating) { _drawMeditation(ctx, p, floatY); ctx.restore(); return; }

  // 1. BACK ARM (Depth layer behind torso)
  if (!isWallSliding && !isNaruto && !isDashing) {
    _drawArm(ctx, -3, -43 + bob, attacking ? -0.4 : 0.25, attacking ? -0.8 : -0.5, '#162026', p.abilities.armor);
  }

  // 2. ANATOMICAL LEGS & HAKAMA (Thigh -> Knee -> Calf -> Sandal)
  const drawLeg = (hipA, kneeA, isFront) => {
    ctx.save(); ctx.translate(0, -27 + bob * 0.4); ctx.rotate(hipA);
    // Flowing Hakama trouser leg
    ctx.fillStyle = isFront ? '#1c272e' : '#12191e';
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5.5, 0); ctx.lineTo(8, 15); ctx.lineTo(-6.5, 15); ctx.closePath(); ctx.fill();
    // Calf & Kyahan shin wraps
    ctx.translate(0.5, 14); ctx.rotate(kneeA);
    ctx.fillStyle = isFront ? '#24323b' : '#182229';
    ctx.beginPath(); ctx.moveTo(-3.5, 0); ctx.lineTo(3.5, 0); ctx.lineTo(2.5, 12); ctx.lineTo(-2.5, 12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = p.abilities.armor ? '#d4af57' : '#5c6b73'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-3, 3); ctx.lineTo(3, 5); ctx.moveTo(-2.8, 7); ctx.lineTo(2.8, 9); ctx.stroke();
    // Foot & Waraji straw sandal
    ctx.fillStyle = '#d8c3ad'; ctx.beginPath(); ctx.ellipse(2, 12.5, 5, 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8c683e'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-3, 13.5); ctx.lineTo(7, 13.5); ctx.stroke();
    ctx.restore();
  };

  if (isWallSliding) { drawLeg(-0.95, 1.2, false); drawLeg(-0.35, 0.6, true); }
  else if (isDashing) { drawLeg(0.95, 0.35, false); drawLeg(-0.85, 1.25, true); }
  else if (!p.onGround) { const r = p.vy < 0; drawLeg(r ? 0.5 : 0.2, r ? 0.7 : 0.35, false); drawLeg(r ? -0.85 : -0.4, r ? 1.2 : 0.65, true); }
  else if (attacking) { const d = p.comboStep === 2 ? 0.72 : 0.48; drawLeg(d, -0.12, false); drawLeg(-d - 0.08, 0.52, true); }
  else if (isMoving) { const s = Math.sin(cycle) * (isNaruto ? 0.85 : 0.52); drawLeg(-s, Math.max(0, s * 1.15), false); drawLeg(s, Math.max(0, -s * 1.15), true); }
  else { drawLeg(0.18, -0.1, false); drawLeg(-0.22, 0.16, true); }

  // 3. REALISTIC TORSO, YOROI ARMOR, HEAD & CURVED KASA HAT
  ctx.save(); ctx.translate(0, -27 + bob);
  const lean = isWallSliding ? -0.16 : (isDashing ? 0.55 : (isNaruto ? 0.5 : (attacking ? (p.comboStep === 2 ? 0.32 : -0.12 + swing * 0.38) : (isMoving ? 0.1 : 0.02))));
  ctx.rotate(lean);

  // Tapered athletic torso & Do breastplate
  const armorMain = p.abilities.armor ? '#7a1c1c' : '#202e36';
  const armorHigh = p.abilities.armor ? '#a62626' : '#2e414d';
  ctx.fillStyle = armorMain;
  ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(-9, -20); ctx.quadraticCurveTo(0, -23, 9, -20); ctx.lineTo(7, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = armorHigh; ctx.beginPath(); ctx.ellipse(1, -14, 7.5, 5, 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d4af57'; ctx.lineWidth = 1.2; ctx.stroke();

  // Obi Waist Sash & Sheathed Scabbard (Saya) when idle
  ctx.fillStyle = '#9e2a2a'; ctx.beginPath(); ctx.roundRect(-8, -4, 16, 4.5, 2); ctx.fill();
  if (!attacking && !isNaruto && !isDashing) {
    ctx.strokeStyle = '#181412'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(4, -2); ctx.lineTo(-26, -12); ctx.stroke();
  }

  // Neck, Jawline, Nose & Focused Eye under Hat Shadow
  ctx.fillStyle = '#cfa986'; ctx.fillRect(-3, -24, 6, 5);
  ctx.fillStyle = '#dfc0a0';
  ctx.beginPath(); ctx.arc(0, -28, 6.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(5, -29); ctx.lineTo(7.5, -27); ctx.lineTo(5, -26); ctx.fill(); // Nose profile
  ctx.fillStyle = 'rgba(15, 20, 25, 0.45)'; ctx.fillRect(-5, -32, 11, 4); // Realistic brim shadow on upper face
  ctx.fillStyle = isDashing || isNaruto ? '#ffffff' : (p.abilities.armor ? '#ffd43b' : '#74c0fc');
  ctx.fillRect(2.2, -29.2, 3, 1.6); // Sharp eye glint
  ctx.strokeStyle = '#7a2222'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-2, -26); ctx.lineTo(1, -22); ctx.stroke(); // Chin cord

  // Curved Woven Kasa Straw Hat with Rim & Underside Shadow
  ctx.fillStyle = '#4a351d';
  ctx.beginPath(); ctx.ellipse(0, -31, 24, 3.5, 0, 0, Math.PI * 2); ctx.fill(); // Dark underside
  const hatGrad = ctx.createLinearGradient(-20, -44, 20, -31);
  hatGrad.addColorStop(0, '#9c784c'); hatGrad.addColorStop(0.5, '#7c5d38'); hatGrad.addColorStop(1, '#594125');
  ctx.fillStyle = hatGrad;
  ctx.beginPath(); ctx.moveTo(-25, -31); ctx.quadraticCurveTo(-8, -42, 0, -45); ctx.quadraticCurveTo(8, -42, 25, -31); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#382714'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();

  // 4. FRONT TWO-SEGMENT ARM & AMEGATANА SWORD
  if (isWallSliding) {
    _drawArm(ctx, 2, -43, -1.9, -0.5, armorHigh, p.abilities.armor);
    ctx.restore(); return;
  }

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
  // Sode Shoulder Armor Plate
  ctx.fillStyle = armorHigh; ctx.beginPath(); ctx.roundRect(-5, -2, 10, 8, 2); ctx.fill();
  ctx.strokeStyle = '#d4af57'; ctx.lineWidth = 1; ctx.strokeRect(-5, -2, 10, 8);
  // Upper arm
  ctx.fillStyle = '#1b262c'; ctx.beginPath(); ctx.roundRect(-3, 4, 6, 10, 2.5); ctx.fill();
  // Elbow -> Forearm -> Hand
  ctx.translate(0, 13); ctx.rotate(elA);
  ctx.fillStyle = '#24323b'; ctx.beginPath(); ctx.roundRect(-2.8, 0, 5.6, 10, 2.5); ctx.fill();
  ctx.fillStyle = '#dfc0a0'; ctx.beginPath(); ctx.arc(0, 11, 3.2, 0, Math.PI * 2); ctx.fill();
  // Sword in hand
  ctx.translate(0, 11); ctx.rotate(swA);
  drawAmegatana(ctx, p.swordLevel, p.animTime);
  ctx.restore();

  if (attacking && t > 0.12) _drawSlashTrail(ctx, p, t);
  ctx.restore();
}

function _drawArm(ctx, x, y, shA, elA, col, isGold) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(shA);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-3, 0, 6, 12, 2.5); ctx.fill();
  ctx.translate(0, 11); ctx.rotate(elA);
  ctx.beginPath(); ctx.roundRect(-2.5, 0, 5, 10, 2); ctx.fill();
  ctx.fillStyle = isGold ? '#fcc419' : '#dfc0a0'; ctx.beginPath(); ctx.arc(0, 10, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function _drawSlashTrail(ctx, p, t) {
  const alpha = Math.max(0, Math.min(1, 1 - Math.abs(t - 0.5) * 1.6));
  ctx.fillStyle = p.swordLevel === 0 ? `rgba(225, 140, 85, ${alpha * 0.85})` : `rgba(140, 245, 255, ${alpha * 0.9})`;
  ctx.beginPath();
  if (p.attackDir === 'up') { ctx.arc(0, -42, 58, Math.PI * 1.15, Math.PI * 1.85); ctx.arc(0, -34, 42, Math.PI * 1.85, Math.PI * 1.15, true); }
  else if (p.attackDir === 'down') { ctx.arc(0, -14, 58, Math.PI * 0.15, Math.PI * 0.85); ctx.arc(0, -22, 42, Math.PI * 0.85, Math.PI * 0.15, true); }
  else if (p.comboStep === 0) { ctx.arc(6, -36, 60, -1.25, 0.45); ctx.arc(12, -30, 44, 0.45, -1.25, true); }
