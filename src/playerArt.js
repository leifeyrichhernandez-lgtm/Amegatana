export function drawSamurai(ctx, p, cameraX, cameraY) {
  p.shadowSmoke.forEach((s) => {
    ctx.fillStyle = `rgba(12, 22, 32, ${s.life * 0.7})`;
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

  p.sparks.forEach((sp) => {
    ctx.fillStyle = p.swordLevel === 0 ? `rgba(235, 150, 90, ${sp.life})` : `rgba(170, 245, 255, ${sp.life})`;
    ctx.fillRect(sp.x - cameraX, sp.y - cameraY, 3.5, 3.5);
  });

  const cx = p.x - cameraX + p.w / 2;
  const cy = p.y - cameraY + p.h;
  const isRunning = p.onGround && Math.abs(p.vx) > 10;
  const isDashing = p.dashTimer > 0;
  const attacking = p.attackTimer > 0;
  const rawProg = attacking ? 1 - (p.attackTimer / p.attackDuration) : 0;

  // Realistic 3-phase swing curve: Wind-up (0..0.2), Fast Strike (0.2..0.65), Follow-through (0.65..1)
  let swing = 0;
  if (attacking) {
    if (rawProg < 0.2) swing = -0.25 * (rawProg / 0.2);
    else if (rawProg < 0.65) swing = -0.25 + 1.35 * ((rawProg - 0.2) / 0.45);
    else swing = 1.1 - 0.1 * ((rawProg - 0.65) / 0.35);
  }

  const runCycle = p.animTime * 15;
  const lungeX = attacking && p.onGround ? Math.max(0, swing) * 6 : 0;
  const bob = p.isMeditating || isDashing ? 0 : (isRunning ? Math.abs(Math.sin(runCycle)) * -4 : (attacking ? 2 : 0));

  ctx.save();
  ctx.translate(cx + lungeX * p.facing, cy);
  ctx.scale(p.facing, 1);

  // Flowing Red Scarf
  ctx.strokeStyle = '#c93434'; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(-4, -43 + bob);
  const wave = isDashing ? 0 : Math.sin(p.animTime * 11) * 6;
  ctx.quadraticCurveTo(-24, -46 + wave, isDashing ? -52 : -36, -36 - wave); ctx.stroke();

  if (p.isMeditating) {
    ctx.fillStyle = '#1c2a30'; ctx.fillRect(-15, -24, 30, 24);
    ctx.fillStyle = '#decbb6'; ctx.fillRect(-5, -35, 10, 10);
    ctx.fillStyle = '#85633b';
    ctx.beginPath(); ctx.moveTo(-24, -33); ctx.lineTo(0, -46); ctx.lineTo(24, -33); ctx.closePath(); ctx.fill();
    ctx.restore(); return;
  }

  // Articulated Hakama Legs
  const drawLeg = (thighA, kneeA, col) => {
    ctx.save(); ctx.translate(0, -24); ctx.rotate(thighA);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(7, 14); ctx.lineTo(-6, 14); ctx.fill();
    ctx.translate(0, 13); ctx.rotate(kneeA);
    ctx.fillStyle = '#1b262b'; ctx.fillRect(-3.5, 0, 7, 11);
    ctx.fillStyle = '#d8cbb8'; ctx.fillRect(-3.5, 9, 9, 3);
    ctx.restore();
  };

  if (isDashing) {
    drawLeg(0.95, 0.35, '#11181c'); drawLeg(-0.85, 1.25, '#1d2b30');
  } else if (!p.onGround) {
    const rise = p.vy < 0;
    drawLeg(rise ? 0.55 : 0.25, rise ? 0.65 : 0.4, '#11181c');
    drawLeg(rise ? -0.85 : -0.45, rise ? 1.15 : 0.7, '#1d2b30');
  } else if (attacking) {
    drawLeg(0.45, -0.2, '#11181c'); drawLeg(-0.55, 0.45, '#1d2b30'); // Fumi-komi sword step!
  } else if (isRunning) {
    const s = Math.sin(runCycle);
    drawLeg(-s * 0.65, Math.max(0, s * 0.8), '#11181c');
    drawLeg(s * 0.65, Math.max(0, -s * 0.8), '#1d2b30');
  } else {
    drawLeg(0.22, -0.15, '#11181c'); drawLeg(-0.25, 0.2, '#1d2b30');
  }

  // Torso Twist & Kasa Hat
  ctx.save();
  ctx.translate(0, -24 + bob);
  const torsoRot = isDashing ? 0.55 : (attacking ? -0.12 + swing * 0.38 : (isRunning ? 0.18 : 0.05));
  ctx.rotate(torsoRot);
  ctx.fillStyle = '#22333b'; ctx.fillRect(-9, -22, 18, 22);
  ctx.fillStyle = '#334a54'; ctx.fillRect(-7, -20, 14, 4);
  ctx.fillStyle = '#a82c2c'; ctx.fillRect(-9, -5, 18, 4);
  ctx.fillStyle = '#decbb6'; ctx.fillRect(-5, -32, 10, 10);
  ctx.fillStyle = isDashing ? '#ffffff' : '#8ef0ff'; ctx.fillRect(1, -29, 4, 2.2);

  ctx.fillStyle = '#85633b';
  ctx.beginPath(); ctx.moveTo(-24, -30); ctx.lineTo(0, -43); ctx.lineTo(24, -30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a351d'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();

  // Two-Handed Katana Grip & Realistic Slash Arc
  let armA = isDashing ? 1.15 : (isRunning ? -Math.sin(runCycle) * 0.4 - 0.3 : -0.35);
  let swA = isDashing ? 0.45 : -0.65;
  if (attacking) {
    if (p.attackDir === 'up') { armA = -0.5 - swing * 1.9; swA = -0.3 - swing * 1.4; }
    else if (p.attackDir === 'down') { armA = -1.6 + swing * 2.5; swA = -1.2 + swing * 2.4; }
    else { armA = -1.65 + swing * 2.45; swA = -1.35 + swing * 2.35; }
  }

  ctx.save();
  ctx.translate(0, -41 + bob);
  ctx.rotate(armA);
  ctx.fillStyle = '#334a54'; ctx.fillRect(-5, -3, 10, 8);
  ctx.fillStyle = '#1b282e'; ctx.fillRect(-3, 5, 6, 12);
  ctx.fillStyle = '#decbb6'; ctx.fillRect(-3, 14, 6, 6); // Two hands on tsuka hilt

  ctx.translate(0, 17); ctx.rotate(swA);
  ctx.fillStyle = '#2b1d14'; ctx.fillRect(-12, -2, 14, 4); // Long katana hilt
  ctx.fillStyle = '#d4af57'; ctx.fillRect(1, -5, 3, 10);
  ctx.fillStyle = p.swordLevel === 0 ? '#96583b' : (p.swordLevel === 1 ? '#e2eef2' : '#94f2ff');
  ctx.beginPath(); ctx.moveTo(4, -2); ctx.lineTo(44, -1.2); ctx.lineTo(48, 0); ctx.lineTo(44, 1.8); ctx.lineTo(4, 2); ctx.fill();
  ctx.restore();

  // Tapered Realistic Motion-Blur Slash Trail (only during fast strike phase)
  if (attacking && rawProg >= 0.18 && rawProg <= 0.85) {
    const alpha = 1 - Math.abs(rawProg - 0.45) * 1.6;
    ctx.strokeStyle = p.swordLevel === 0 ? `rgba(220, 145, 95, ${Math.max(0, alpha)})` : `rgba(170, 245, 255, ${Math.max(0, alpha)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    if (p.attackDir === 'up') ctx.arc(0, -42, 54, Math.PI * 1.15, Math.PI * 1.85);
    else if (p.attackDir === 'down') ctx.arc(0, -14, 54, Math.PI * 0.15, Math.PI * 0.85);
    else ctx.arc(6, -34, 56, -0.95, 0.85);
    ctx.stroke();
  }

  ctx.restore();
}
