export function drawSamurai(ctx, p, cameraX, cameraY) {
  // 1. Dark Shadow Smoke Clouds from Shadow Step
  p.shadowSmoke.forEach((s) => {
    ctx.fillStyle = `rgba(12, 22, 32, ${s.life * 0.7})`;
    ctx.beginPath(); ctx.arc(s.x - cameraX, s.y - cameraY, s.r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(95, 215, 245, ${s.life * 0.35})`;
    ctx.lineWidth = 1.5; ctx.stroke();
  });

  // 2. Full Ninja Silhouette Afterimages (Shadow Clones)
  p.afterimages.forEach((img) => {
    ctx.save();
    ctx.translate(img.x - cameraX + p.w / 2, img.y - cameraY + p.h);
    ctx.scale(img.facing, 1);
    ctx.rotate(0.45);
    ctx.fillStyle = `rgba(20, 45, 65, ${img.alpha * 0.75})`;
    ctx.strokeStyle = `rgba(110, 235, 255, ${img.alpha * 0.85})`;
    ctx.lineWidth = 1.5;
    // Dash ninja body silhouette + hat + trailing blade
    ctx.fillRect(-10, -42, 20, 28); ctx.strokeRect(-10, -42, 20, 28);
    ctx.beginPath(); ctx.moveTo(-24, -44); ctx.lineTo(0, -56); ctx.lineTo(24, -44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, -24); ctx.lineTo(-48, -28); ctx.stroke(); // Trailing katana glow
    ctx.restore();
  });

  // 3. Slash Sparks
  p.sparks.forEach((sp) => {
    ctx.fillStyle = p.swordLevel === 0 ? `rgba(235, 150, 90, ${sp.life})` : `rgba(170, 245, 255, ${sp.life})`;
    ctx.fillRect(sp.x - cameraX, sp.y - cameraY, 3.5, 3.5);
  });

  const cx = p.x - cameraX + p.w / 2;
  const cy = p.y - cameraY + p.h;
  const isRunning = p.onGround && Math.abs(p.vx) > 10;
  const isDashing = p.dashTimer > 0;
  const runCycle = p.animTime * 15;
  const bob = p.isMeditating || isDashing ? 0 : (isRunning ? Math.abs(Math.sin(runCycle)) * -4 : 0);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(p.facing, 1);

  // Speed lines during Shadow Dash
  if (isDashing) {
    ctx.strokeStyle = 'rgba(140, 245, 255, 0.75)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const ly = -12 - i * 12;
      ctx.beginPath(); ctx.moveTo(-15, ly); ctx.lineTo(-65 - i * 10, ly); ctx.stroke();
    }
  }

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

  // Legs (Ninja Dash Pose vs Jump vs Run)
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
    drawLeg(0.95, 0.35, '#11181c');  // Back leg stretched far behind
    drawLeg(-0.85, 1.25, '#1d2b30'); // Front knee driving forward
  } else if (!p.onGround) {
    const rise = p.vy < 0;
    drawLeg(rise ? 0.55 : 0.25, rise ? 0.65 : 0.4, '#11181c');
    drawLeg(rise ? -0.85 : -0.45, rise ? 1.15 : 0.7, '#1d2b30');
  } else if (isRunning) {
    const s = Math.sin(runCycle);
    drawLeg(-s * 0.65, Math.max(0, s * 0.8), '#11181c');
    drawLeg(s * 0.65, Math.max(0, -s * 0.8), '#1d2b30');
  } else {
    drawLeg(0.22, -0.15, '#11181c'); drawLeg(-0.25, 0.2, '#1d2b30');
  }

  // Layered Samurai Armor, Chin Cord & Kasa Straw Hat
  ctx.save();
  ctx.translate(0, -24 + bob);
  ctx.rotate(isDashing ? 0.55 : (isRunning ? 0.18 : 0.05));
  ctx.fillStyle = '#141e22'; ctx.fillRect(3, -18, 6, 14);
  ctx.fillStyle = '#22333b'; ctx.fillRect(-9, -22, 18, 22);
  ctx.fillStyle = '#334a54'; ctx.fillRect(-7, -20, 14, 4);
  ctx.fillStyle = '#a82c2c'; ctx.fillRect(-9, -5, 18, 4);
  ctx.fillStyle = '#decbb6'; ctx.fillRect(-5, -32, 10, 10);
  ctx.fillStyle = '#9e2b2b'; ctx.fillRect(-2, -25, 2, 4);
  ctx.fillStyle = isDashing ? '#ffffff' : '#8ef0ff'; ctx.fillRect(1, -29, 4, 2.2);

  ctx.fillStyle = '#85633b';
  ctx.beginPath(); ctx.moveTo(-24, -30); ctx.lineTo(0, -43); ctx.lineTo(24, -30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a351d'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();

  // Arm & Amegatana Sword (Swept back ninja-style during Dash!)
  const attacking = p.attackTimer > 0;
  const prog = attacking ? 1 - (p.attackTimer / p.attackDuration) : 0;
  let armA = isDashing ? 1.15 : (isRunning ? -Math.sin(runCycle) * 0.4 - 0.3 : -0.35);
  let swA = isDashing ? 0.45 : -0.55;
  if (attacking) {
    if (p.attackDir === 'up') { armA = -2.2 + prog * 1.4; swA = -1.6 + prog * 1.2; }
    else if (p.attackDir === 'down') { armA = 0.8 + prog * 1.1; swA = 1.4 + prog * 0.9; }
    else { armA = -1.3 + prog * 2.3; swA = -1.1 + prog * 2.5; }
  }

  ctx.save();
  ctx.translate(-1, -42 + bob);
  ctx.rotate(armA);
  ctx.fillStyle = '#334a54'; ctx.fillRect(-5, -3, 10, 8);
  ctx.fillStyle = '#1b282e'; ctx.fillRect(-3, 5, 6, 11);
  ctx.fillStyle = '#decbb6'; ctx.fillRect(-3, 15, 6, 5);
  ctx.translate(0, 17); ctx.rotate(swA);
  ctx.fillStyle = '#2b1d14'; ctx.fillRect(-10, -2, 12, 4);
  ctx.fillStyle = '#d4af57'; ctx.fillRect(1, -5, 3, 10);
  ctx.fillStyle = p.swordLevel === 0 ? '#96583b' : (p.swordLevel === 1 ? '#e2eef2' : '#94f2ff');
  ctx.fillRect(4, -2, 42, 4);
  ctx.restore();

  if (attacking) {
    const fade = 1 - prog * 0.6;
    const outerCol = p.swordLevel === 0 ? `rgba(215, 130, 80, ${0.85 * fade})` : `rgba(140, 240, 255, ${0.9 * fade})`;
    const drawArc = (r, w, col) => {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
      if (p.attackDir === 'up') ctx.arc(0, -45, r, Math.PI * 1.1, Math.PI * 1.9);
      else if (p.attackDir === 'down') ctx.arc(0, -10, r, Math.PI * 0.1, Math.PI * 0.9);
      else ctx.arc(10, -32, r, -0.95, 0.95);
      ctx.stroke();
    };
    drawArc(56, 12, outerCol);
    drawArc(52, 4, `rgba(255, 250, 235, ${0.95 * fade})`);
  }

  ctx.restore();
}
