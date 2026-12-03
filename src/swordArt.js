export function drawAmegatana(ctx, swordLevel, time) {
  // Tsuka (Wrapped Katana Handle) & Kashira Pommel
  ctx.fillStyle = '#1c1410';
  ctx.fillRect(-15, -2.5, 16, 5);
  ctx.fillStyle = swordLevel === 2 ? '#fcc419' : '#8c2d2d';
  for (let x = -13; x <= -3; x += 4) ctx.fillRect(x, -2.5, 2, 5); // Diamond hilt wrap
  ctx.fillStyle = '#d4af57';
  ctx.fillRect(-16, -3, 2, 6); // Pommel cap
  ctx.fillRect(1, -6, 3.5, 12); // Ornate Tsuba handguard

  // Curved Katana Blade Geometry
  ctx.beginPath();
  ctx.moveTo(4.5, -2.8);
  ctx.quadraticCurveTo(28, -3.2, 50, -5.5); // Curved spine
  ctx.lineTo(56, -2.5); // Kissaki razor tip
  ctx.quadraticCurveTo(30, 1.5, 4.5, 2.6); // Sharp cutting edge
  ctx.closePath();

  if (swordLevel === 0) {
    // 0: Rusty Amegatana (Dark iron + rust patches + chipped edge)
    ctx.fillStyle = '#5c4d47'; ctx.fill();
    ctx.fillStyle = '#9c4a27';
    ctx.fillRect(12, -2, 9, 3); ctx.fillRect(28, -3, 11, 2.5); ctx.fillRect(42, -4, 6, 2);
    ctx.strokeStyle = '#362721'; ctx.lineWidth = 1; ctx.stroke();
  } else if (swordLevel === 1) {
    // 1: Polished Amegatana (Mirror steel + wavy hamon line)
    const grad = ctx.createLinearGradient(4, -4, 56, 2);
    grad.addColorStop(0, '#ced4da'); grad.addColorStop(0.5, '#ffffff'); grad.addColorStop(1, '#adb5bd');
    ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = '#74c0fc'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(6, 0.5); ctx.quadraticCurveTo(28, -0.5, 51, -2.5); ctx.stroke();
  } else {
    // 2: Awakened Amegatana (Glowing Rain-Lightning Blade + Aura)
    ctx.shadowColor = '#3bc9db'; ctx.shadowBlur = 12;
    const grad = ctx.createLinearGradient(4, 0, 56, 0);
    grad.addColorStop(0, '#3bc9db'); grad.addColorStop(0.6, '#99e9f2'); grad.addColorStop(1, '#ffffff');
    ctx.fillStyle = grad; ctx.fill();
    ctx.shadowBlur = 0;
    // Orbiting rain/lightning sparks along blade
    ctx.fillStyle = '#e3fafc';
    const px = 10 + ((time * 55) % 42);
    ctx.fillRect(px, -4 + Math.sin(time * 20) * 2, 3, 2);
  }
}
