function drawLegs(ctx, anim, col1, col2) {
  const s = Math.sin(anim * 9) * 0.45;
  [-1, 1].forEach((dir, i) => {
    ctx.save();
    ctx.translate(0, -24);
    ctx.rotate(s * dir);
    ctx.fillStyle = i === 0 ? col2 : col1;
    ctx.fillRect(-3.5, 0, 7, 13);
    ctx.translate(0, 12);
    ctx.rotate(Math.max(0.05, -s * dir * 0.6));
    ctx.fillRect(-2.5, 0, 5, 11);
    ctx.fillStyle = '#d8c3ad';
    ctx.fillRect(-2, 10, 7, 2.5);
    ctx.restore();
  });
}

export function drawNinja(ctx, e, cx, cy) {
  if (cx < -140 || cx > ctx.canvas.width + 140) return;

  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, 15, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(cx, cy);
  ctx.scale(e.facing, 1);

  const isGuard = e.type === 'guard';
  const flash = e.hurtTimer > 0;
  drawLegs(ctx, e.anim, isGuard ? '#2b1616' : '#1b2229', '#11161b');

  // Kappe / tørklæde der blafrer bagud
  ctx.fillStyle = isGuard ? '#7a1c1c' : '#343a40';
  ctx.beginPath();
  ctx.moveTo(-5, -45);
  ctx.lineTo(-18, -22 + Math.sin(e.anim * 8) * 2);
  ctx.lineTo(-3, -22);
  ctx.closePath();
  ctx.fill();

  // Overkrop & rustningsplade
  ctx.fillStyle = flash ? '#ffffff' : (isGuard ? '#5c1a1a' : '#263038');
  ctx.fillRect(-9, -46, 18, 24);
  if (isGuard) {
    ctx.strokeStyle = '#d4af57';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-8, -44, 16, 12);
  }

  // Hoved, ninja-maske, glødende øjne & hat
  ctx.fillStyle = '#d4a373';
  ctx.beginPath();
  ctx.arc(0, -52, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#14181d';
  ctx.fillRect(-4, -52, 10, 5);
  ctx.fillStyle = isGuard ? '#ff6b6b' : '#74c0fc';
  ctx.fillRect(2, -54, 2.5, 1.5);

  ctx.fillStyle = isGuard ? '#3b1515' : '#6f4e37';
  ctx.beginPath();
  ctx.moveTo(-18, -55);
  ctx.lineTo(0, -66);
  ctx.lineTo(18, -55);
  ctx.closePath();
  ctx.fill();

  // Arm & Katana
  const swA = e.state === 'attack' ? 0.1 : (e.state === 'windup' ? -1.9 : -0.65);
  ctx.save();
  ctx.translate(3, -38);
  ctx.rotate(swA);
  ctx.fillStyle = isGuard ? '#5c1a1a' : '#263038';
  ctx.fillRect(-2, -2.5, 13, 5);
  ctx.translate(11, 0);
  ctx.fillStyle = '#1a1d20';
  ctx.fillRect(0, -1.8, 9, 3.6);
  ctx.fillStyle = '#d4af57';
  ctx.fillRect(8, -4, 2.5, 8);
  ctx.fillStyle = e.state === 'windup' ? '#ff8787' : '#e9ecef';
  ctx.beginPath();
  ctx.moveTo(10.5, -1.8);
  ctx.lineTo(42, -1);
  ctx.lineTo(45, 0.5);
  ctx.lineTo(10.5, 1.8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  if (e.state === 'attack') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.beginPath();
    ctx.moveTo(12, -58);
    ctx.lineTo(54, -36);
    ctx.lineTo(44, -12);
    ctx.lineTo(26, -34);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}
