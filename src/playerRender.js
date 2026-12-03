export function drawSamurai(ctx, p, cameraX, cameraY) {
  // Draw Dash Shadow Afterimages
  p.afterimages.forEach((img) => {
    ctx.save();
    ctx.translate(img.x - cameraX + p.w / 2, img.y - cameraY + p.h);
    ctx.scale(img.facing, 1);
    ctx.fillStyle = `rgba(90, 200, 220, ${img.alpha * 0.5})`;
    ctx.beginPath();
    ctx.ellipse(0, -30, 14, 26, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  const cx = p.x - cameraX + p.w / 2;
  const cy = p.y - cameraY + p.h;
  const isRunning = p.onGround && Math.abs(p.vx) > 10;
  const runCycle = p.animTime * 15;
  const bob = p.isMeditating ? 0 : (isRunning ? Math.abs(Math.sin(runCycle)) * -4 : 0);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(p.facing, 1);

  // Flowing Red Scarf
  ctx.strokeStyle = '#c43333';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-4, -42 + bob);
  const wave = Math.sin(p.animTime * 11) * 6;
  ctx.quadraticCurveTo(-20, -45 + wave, -34, -36 - wave);
  ctx.stroke();

  if (p.isMeditating) {
    _drawMeditating(ctx);
  } else {
    _drawLegs(ctx, p, isRunning, runCycle);
    _drawTorsoAndHead(ctx, p, isRunning, bob);
    _drawArmsAndAmegatana(ctx, p, isRunning, runCycle, bob);
  }

  ctx.restore();
}

function _drawLegs(ctx, p, isRunning, runCycle) {
  const drawLeg = (thighAngle, kneeAngle, color) => {
    ctx.save();
    ctx.translate(0, -24);
    ctx.rotate(thighAngle);
    ctx.fillStyle = color;
    ctx.fillRect(-4, 0, 8, 13); // Thigh
    ctx.translate(0, 12);
    ctx.rotate(kneeAngle);
    ctx.fillStyle = '#1b262b';
    ctx.fillRect(-3.5, 0, 7, 12); // Shin + wrapping
    ctx.fillStyle = '#d8cbb8';
    ctx.fillRect(-3.5, 10, 9, 3); // Straw sandal
    ctx.restore();
  };

  if (!p.onGround) {
    // Dynamic ninja jump pose (one knee tucked up, one trailing)
    const rise = p.vy < 0;
    drawLeg(rise ? 0.55 : 0.25, rise ? 0.65 : 0.4, '#11181c'); // Back leg
    drawLeg(rise ? -0.85 : -0.45, rise ? 1.15 : 0.7, '#1d2b30'); // Front tucked leg
  } else if (isRunning) {
    const s = Math.sin(runCycle);
    drawLeg(-s * 0.65, Math.max(0, s * 0.8), '#11181c');
    drawLeg(s * 0.65, Math.max(0, -s * 0.8), '#1d2b30');
  } else {
    // Combat stance
    drawLeg(0.22, -0.15, '#11181c');
    drawLeg(-0.25, 0.2, '#1d2b30');
  }
}

function _drawTorsoAndHead(ctx, p, isRunning, bob) {
  ctx.save();
  ctx.translate(0, -24 + bob);
  ctx.rotate(p.dashTimer > 0 ? 0.45 : (isRunning ? 0.18 : 0.05));

  // Back Arm (for depth)
  ctx.fillStyle = '#141e22';
  ctx.fillRect(3, -18, 6, 14);

  // Armor Torso & Red Sash
  ctx.fillStyle = '#202f36';
  ctx.beginPath();
  ctx.roundRect(-8, -21, 16, 22, 3);
  ctx.fill();
  ctx.fillStyle = '#9e2b2b';
  ctx.fillRect(-8, -5, 16, 4); // Obi belt

  // Head & Straw Kasa Hat
  ctx.fillStyle = '#decbb6';
  ctx.fillRect(-5, -31, 10, 10);
  ctx.fillStyle = '#111';
  ctx.fillRect(1, -28, 3, 2); // Focused eye

  ctx.fillStyle = '#7c5d38';
  ctx.beginPath();
  ctx.moveTo(-22, -29);
  ctx.lineTo(0, -41);
  ctx.lineTo(22, -29);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4a351d';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();
}

function _drawArmsAndAmegatana(ctx, p, isRunning, runCycle, bob) {
  const attacking = p.attackTimer > 0;
  const progress = attacking ? 1 - (p.attackTimer / p.attackDuration) : 0;

  let armAngle = isRunning ? -Math.sin(runCycle) * 0.4 - 0.3 : -0.35;
  let swordAngle = -0.55;

  if (attacking) {
    if (p.attackDir === 'up') { armAngle = -2.2 + progress * 1.4; swordAngle = -1.6 + progress * 1.2; }
    else if (p.attackDir === 'down') { armAngle = 0.8 + progress * 1.1; swordAngle = 1.4 + progress * 0.9; }
    else { armAngle = -1.3 + progress * 2.3; swordAngle = -1.1 + progress * 2.5; }
  }

  ctx.save();
  ctx.translate(-1, -41 + bob);
  ctx.rotate(armAngle);

  // Front Shoulder, Arm & Hand
  ctx.fillStyle = '#2a3d45';
  ctx.fillRect(-4, -2, 8, 9);
  ctx.fillStyle = '#1b282e';
  ctx.fillRect(-3, 6, 6, 10);
  ctx.fillStyle = '#decbb6';
  ctx.fillRect(-3, 15, 6, 5); // Hand gripping hilt

  // Amegatana Sword
  ctx.translate(0, 17);
  ctx.rotate(swordAngle);
  ctx.fillStyle = '#2b1d14';
  ctx.fillRect(-10, -2, 12, 4); // Hilt
  ctx.fillStyle = '#c9a34e';
  ctx.fillRect(1, -5, 3, 10); // Tsuba guard

  // Blade (Rusty vs Polished vs Awakened)
  ctx.fillStyle = p.swordLevel === 0 ? '#8c5338' : (p.swordLevel === 1 ? '#dce8ed' : '#8ef0ff');
  ctx.beginPath();
  ctx.moveTo(4, -2.5);
  ctx.lineTo(42, -1.5);
  ctx.lineTo(46, 0);
  ctx.lineTo(42, 2);
  ctx.lineTo(4, 2.5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  // Dynamic Slash Trail
  if (attacking) {
    ctx.strokeStyle = p.swordLevel === 0 ? 'rgba(205, 130, 90, 0.75)' : 'rgba(190, 245, 255, 0.85)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    if (p.attackDir === 'up') ctx.arc(0, -45, 48, Math.PI * 1.15, Math.PI * 1.85);
    else if (p.attackDir === 'down') ctx.arc(0, -10, 48, Math.PI * 0.15, Math.PI * 0.85);
    else ctx.arc(8, -32, 50, -0.85, 0.85);
    ctx.stroke();
  }
}

function _drawMeditating(ctx) {
  ctx.fillStyle = '#202f36';
  ctx.beginPath();
  ctx.roundRect(-14, -24, 28, 24, 6);
  ctx.fill();
  ctx.fillStyle = '#decbb6';
  ctx.fillRect(-5, -34, 10, 10);
  ctx.fillStyle = '#7c5d38';
  ctx.beginPath();
  ctx.moveTo(-22, -32);
  ctx.lineTo(0, -44);
  ctx.lineTo(22, -32);
  ctx.closePath();
  ctx.fill();
}
