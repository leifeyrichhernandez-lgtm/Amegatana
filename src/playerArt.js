export function drawSamurai(ctx, p, cameraX, cameraY) {
  p.shadowSmoke.forEach((s) => {
    ctx.fillStyle = `rgba(25, 38, 46, ${s.life * 0.65})`;
    ctx.beginPath(); ctx.arc(s.x - cameraX, s.y - cameraY, s.r, 0, Math.PI * 2); ctx.fill();
  });

  p.afterimages.forEach((img) => {
    ctx.save();
    ctx.translate(img.x - cameraX + p.w / 2, img.y - cameraY + p.h);
    ctx.scale(img.facing, 1); ctx.rotate(0.45);
    ctx.fillStyle = `rgba(20, 45, 65, ${img.alpha * 0.75})`;
    ctx.strokeStyle = `rgba(110, 235, 255, ${img.alpha * 0.85})`; ctx.lineWidth = 1.5;
    ctx.fillRect(-10, -42, 20, 28); ctx.strokeRect(-10, -42, 20, 28);
    ctx.beginPath(); ctx.moveTo(-24, -44); ctx.lineTo(0, -56); ctx.lineTo(24, -44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  });

  const cx = p.x - cameraX + p.w / 2;
  const cy = p.y - cameraY + p.h;
  const isWallSliding = !p.onGround && p.onWall !== 0;
  const isRunning = p.onGround && Math.abs(p.vx) > 10;
  const isDashing = p.dashTimer > 0;
  const attacking = p.attackTimer > 0;
  const t = attacking ? 1 - (p.attackTimer / p.attackDuration) : 0;

  const swing = attacking ? (t < 0.18 ? -0.2 * (t / 0.18) : -0.2 + 1.2 * Math.sin(((t - 0.18) / 0.82) * (Math.PI / 2))) : 0;
  const runCycle = p.animTime * 15;
  const lungeX = attacking ? Math.max(0, swing) * (p.comboStep === 2 ? 14 : 6) : 0;
  const floatY = p.isMeditating ? -18 + Math.sin(p.animTime * 3.5) * 5 : 0;
  const bob = p.isMeditating || isDashing || isWallSliding ? floatY : (isRunning ? Math.abs(Math.sin(runCycle)) * -4 : (attacking ? 2.5 : 0));
  const renderFacing = isWallSliding ? p.onWall : p.facing;

  ctx.save();
  ctx.translate(cx + lungeX * renderFacing, cy);
  ctx.scale(renderFacing, 1);

  _drawDynamicScarf(ctx, p, bob, isDashing, isWallSliding);

  // Realistic Levitating Meditation Pose!
  if (p.isMeditating) {
    _drawLevitatingMeditation(ctx, p, floatY);
    ctx.restore();
    return;
  }

  // Articulated Hakama Legs + Kusazuri Armor Plates
  const drawLeg = (thighA, kneeA, col) => {
    ctx.save(); ctx.translate(0, -24); ctx.rotate(thighA);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(-5.5, 0); ctx.lineTo(5.5, 0); ctx.lineTo(8, 14); ctx.lineTo(-7, 14); ctx.fill();
    ctx.strokeStyle = '#0d1317'; ctx.lineWidth = 1; ctx.stroke();
    ctx.translate(0, 13); ctx.rotate(kneeA);
    ctx.fillStyle = '#1b262b'; ctx.fillRect(-3.5, 0, 7, 11);
    ctx.fillStyle = '#3b4d54'; ctx.fillRect(-3.5, 2, 7, 5); // Shin guard (Suneate)
    ctx.fillStyle = '#d8cbb8'; ctx.fillRect(-3.5, 9, 9.5, 3); // Tabi & sandal
    ctx.restore();
  };

  if (isWallSliding) {
    drawLeg(-0.95, 1.15, '#11181c'); drawLeg(-0.35, 0.55, '#1d2b30');
  } else if (isDashing) {
    drawLeg(0.95, 0.35, '#11181c'); drawLeg(-0.85, 1.25, '#1d2b30');
  } else if (!p.onGround) {
    const rise = p.vy < 0;
    drawLeg(rise ? 0.55 : 0.25, rise ? 0.65 : 0.4, '#11181c');
    drawLeg(rise ? -0.85 : -0.45, rise ? 1.15 : 0.7, '#1d2b30');
  } else if (attacking) {
    const deep = p.comboStep === 2 ? 0.75 : 0.5;
    drawLeg(deep, -0.15, '#11181c'); drawLeg(-deep - 0.1, 0.55, '#1d2b30');
  } else if (isRunning) {
    const s = Math.sin(runCycle);
    drawLeg(-s * 0.65, Math.max(0, s * 0.8), '#11181c');
    drawLeg(s * 0.65, Math.max(0, -s * 0.8), '#1d2b30');
  } else {
    drawLeg(0.22, -0.15, '#11181c'); drawLeg(-0.25, 0.2, '#1d2b30');
  }

  // Detailed O-Yoroi Armor Torso, Waist Plates & Kasa Straw Hat
  ctx.save();
  ctx.translate(0, -24 + bob);
  const torsoRot = isWallSliding ? -0.18 : (isDashing ? 0.55 : (attacking ? (p.comboStep === 2 ? 0.35 : -0.15 + swing * 0.42) : (isRunning ? 0.18 : 0.05)));
  ctx.rotate(torsoRot);

  // Scabbard (Saya) on hip
  ctx.strokeStyle = '#18120e'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(-4, -5); ctx.lineTo(-28, -14); ctx.stroke();

  // Layered Chest Armor
  ctx.fillStyle = '#1c2b33'; ctx.fillRect(-9, -22, 18, 22);
  ctx.fillStyle = '#324852'; ctx.fillRect(-8, -21, 16, 5);
  ctx.fillStyle = '#263840'; ctx.fillRect(-8, -14, 16, 4);
  ctx.fillStyle = '#b52b2b'; ctx.fillRect(-9.5, -6, 19, 4.5); // Crimson Obi
  ctx.fillStyle = '#2d404a'; ctx.fillRect(-9, -1, 8, 6); ctx.fillRect(1, -1, 8, 6); // Kusazuri hip plates

  // Face, Mask & Woven Kasa Hat
  ctx.fillStyle = '#decbb6'; ctx.fillRect(-5, -32, 10, 10);
  ctx.fillStyle = '#161c20'; ctx.fillRect(-2, -26, 7, 4); // Half-face samurai menpo mask
  ctx.fillStyle = '#c93434'; ctx.fillRect(-6, -23, 12, 4);
  ctx.fillStyle = isDashing ? '#ffffff' : '#8ef0ff'; ctx.fillRect(1, -29.5, 4.5, 2.2);

  ctx.fillStyle = '#8c683e';
  ctx.beginPath(); ctx.moveTo(-25, -30); ctx.lineTo(0, -44); ctx.lineTo(25, -30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c9a34e'; ctx.lineWidth = 1.5; ctx.stroke(); // Gold rim on kasa
  ctx.restore();

  if (isWallSliding) {
    ctx.strokeStyle = '#334a54'; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(2, -41); ctx.lineTo(13, -47); ctx.stroke();
    ctx.fillStyle = '#decbb6'; ctx.fillRect(10, -50, 5, 5);
    ctx.restore(); return;
  }

  let bladeAngle = isDashing ? 2.6 : (isRunning ? -2.3 + Math.sin(runCycle) * 0.25 : -0.75);
  let handX = isDashing ? -6 : (isRunning ? 4 : 7);
  let handY = isDashing ? -28 : -31 + bob;

  if (attacking) {
    if (p.attackDir === 'up') { bladeAngle = -0.3 - swing * 2.3; handX = 6 - swing * 4; handY = -36 - swing * 12; }
    else if (p.attackDir === 'down') { bladeAngle = 0.2 + swing * 2.3; handX = 6 - swing * 4; handY = -24 + swing * 10; }
    else if (p.comboStep === 0) { bladeAngle = -2.1 + swing * 2.85; handX = 4 + swing * 8; handY = -44 + swing * 18; }
    else if (p.comboStep === 1) { bladeAngle = 1.1 - swing * 2.55; handX = 4 + swing * 8; handY = -22 - swing * 16; }
    else { bladeAngle = 0.02; handX = 4 + swing * 18; handY = -31; }
  }

  ctx.strokeStyle = '#24353d'; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-2, -40 + bob); ctx.lineTo(handX - 3, handY); ctx.stroke();
  ctx.strokeStyle = '#3a525e';
  ctx.beginPath(); ctx.moveTo(2, -40 + bob); ctx.lineTo(handX + 2, handY); ctx.stroke();

  ctx.save();
  ctx.translate(handX, handY); ctx.rotate(bladeAngle);
  ctx.fillStyle = '#decbb6'; ctx.fillRect(-7, -3, 9, 6);
  ctx.fillStyle = '#2b1d14'; ctx.fillRect(-13, -2, 14, 4);
  ctx.fillStyle = '#d4af57'; ctx.fillRect(1, -5, 3, 10);
  ctx.fillStyle = p.swordLevel === 0 ? '#a86442' : (p.swordLevel === 1 ? '#e2eef2' : '#94f2ff');
  ctx.beginPath(); ctx.moveTo(4, -2.2); ctx.lineTo(46, -1.2); ctx.lineTo(50, 0); ctx.lineTo(46, 1.8); ctx.lineTo(4, 2.2); ctx.fill();
  ctx.restore();

  if (attacking && t > 0.12) {
    const alpha = Math.max(0, Math.min(1, 1 - Math.abs(t - 0.5) * 1.6));
    ctx.save();
    ctx.fillStyle = p.swordLevel === 0 ? `rgba(225, 140, 85, ${alpha * 0.85})` : `rgba(140, 245, 255, ${alpha * 0.9})`;
    ctx.beginPath();
    if (p.attackDir === 'up') { ctx.arc(0, -42, 58, Math.PI * 1.15, Math.PI * 1.85); ctx.arc(0, -34, 42, Math.PI * 1.85, Math.PI * 1.15, true); }
    else if (p.attackDir === 'down') { ctx.arc(0, -14, 58, Math.PI * 0.15, Math.PI * 0.85); ctx.arc(0, -22, 42, Math.PI * 0.85, Math.PI * 0.15, true); }
    else if (p.comboStep === 0) { ctx.arc(6, -36, 60, -1.25, 0.45); ctx.arc(12, -30, 44, 0.45, -1.25, true); }
    else if (p.comboStep === 1) { ctx.arc(6, -26, 60, -0.45, 1.25); ctx.arc(12, -32, 44, 1.25, -0.45, true); }
    else { ctx.moveTo(22, -39); ctx.lineTo(86, -31); ctx.lineTo(22, -23); ctx.lineTo(36, -31); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}

function _drawLevitatingMeditation(ctx, p, floatY) {
  // Golden Spirit Ripple Ring beneath floating samurai
  ctx.strokeStyle = 'rgba(255, 215, 110, 0.45)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, -2, 24 + Math.sin(p.animTime * 4) * 4, 6, 0, 0, Math.PI * 2); ctx.stroke();

  ctx.save();
  ctx.translate(0, floatY);
  // Crossed Lotus Legs
  ctx.fillStyle = '#152026';
  ctx.beginPath(); ctx.ellipse(0, -10, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#22333b'; ctx.fillRect(-10, -32, 20, 22);
  ctx.fillStyle = '#334a54'; ctx.fillRect(-9, -30, 18, 5);
  ctx.fillStyle = '#b52b2b'; ctx.fillRect(-10, -15, 20, 4);

  // Arms resting calmly on knees in mudra
  ctx.strokeStyle = '#2d414a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-9, -28); ctx.lineTo(-14, -14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9, -28); ctx.lineTo(14, -14); ctx.stroke();

  // Amegatana resting horizontally across lap
  ctx.fillStyle = '#2b1d14'; ctx.fillRect(-24, -14, 12, 3);
  ctx.fillStyle = '#d4af57'; ctx.fillRect(-12, -16, 2.5, 7);
  ctx.fillStyle = p.swordLevel === 0 ? '#a86442' : (p.swordLevel === 1 ? '#e2eef2' : '#94f2ff');
  ctx.fillRect(-9.5, -13.5, 34, 3);

  // Head & Kasa Hat
  ctx.fillStyle = '#decbb6'; ctx.fillRect(-5, -42, 10, 10);
  ctx.fillStyle = '#c93434'; ctx.fillRect(-6, -33, 12, 4);
  ctx.fillStyle = '#8c683e';
  ctx.beginPath(); ctx.moveTo(-25, -40); ctx.lineTo(0, -54); ctx.lineTo(25, -40); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c9a34e'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();
}

function _drawDynamicScarf(ctx, p, bob, isDashing, isWallSliding) {
  const speedRatio = isWallSliding ? 0.15 : Math.min(1, Math.abs(p.vx) / 325);
  const fallLift = p.onGround ? 0 : Math.max(-14, Math.min(20, p.vy * 0.03));
  const neckX = -5;
  const neckY = (p.isMeditating ? -33 : -44) + bob;
  const reachX = isDashing ? -58 : (-8 - speedRatio * 34);
  const reachY = isDashing ? neckY + 2 : (neckY + 28 - speedRatio * 24 - fallLift);
  const wave1 = Math.sin(p.animTime * (4 + speedRatio * 12)) * (1.5 + speedRatio * 6);
  const wave2 = Math.cos(p.animTime * (4 + speedRatio * 12) - 1.1) * (2 + speedRatio * 7);

  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#d63636'; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(neckX, neckY);
