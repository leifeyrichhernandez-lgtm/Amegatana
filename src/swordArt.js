export function drawAmegatana(ctx, swordLevel, animTime) {
  // Skæfte (Tsuka)
  ctx.fillStyle = '#1b1f24';
  ctx.fillRect(-1.8, -2, 3.6, 12);
  ctx.fillStyle = swordLevel === 2 ? '#ffd43b' : '#8c2d19';
  ctx.fillRect(-1.8, 1, 3.6, 2);
  ctx.fillRect(-1.8, 5, 3.6, 2);

  // Parerplade (Tsuba)
  ctx.fillStyle = swordLevel === 0 ? '#5c4033' : '#d4af57';
  ctx.fillRect(-5, 9, 10, 2.5);

  // Klinge (længde og farve efter opgradering)
  const bladeLen = 34 + swordLevel * 6;
  if (swordLevel === 0) {
    ctx.fillStyle = '#868e96';
  } else if (swordLevel === 1) {
    ctx.fillStyle = '#e9ecef';
  } else {
    ctx.fillStyle = '#a5f3fc';
  }

  ctx.beginPath();
  ctx.moveTo(-1.8, 11.5);
  ctx.lineTo(1.8, 11.5);
  ctx.lineTo(1.2, 11.5 + bladeLen);
  ctx.lineTo(-1.2, 15 + bladeLen);
  ctx.closePath();
  ctx.fill();

  // Rustpletter på niveau 0 eller lysende kant på niveau 1-2
  if (swordLevel === 0) {
    ctx.fillStyle = '#9c4221';
    ctx.fillRect(-1, 18, 2, 5);
    ctx.fillRect(-1.2, 30, 2.2, 6);
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0.3, 12, 0.8, bladeLen - 1);
  }
}
