export function drawNarutoDashBackground(ctx, p, cameraX, cameraY) {
  const cx = p.x - cameraX + p.w / 2;
  const cy = p.y - cameraY + p.h;

  // 1. Skygge-klon efterbilleder (Shadow Clone / Shunshin silhouettes)
  for (let i = 0; i < p.afterimages.length; i++) {
    const img = p.afterimages[i];
    const ix = img.x - cameraX + p.w / 2;
    const iy = img.y - cameraY + p.h;

    ctx.save();
    ctx.translate(ix, iy);
    ctx.scale(img.facing, 1);

    // Mørk ninja-silhuet i Naruto-sprint stilling
    ctx.fillStyle = `rgba(18, 36, 52, ${img.alpha * 0.55})`;
    ctx.beginPath();
    ctx.moveTo(-14, -6);
    ctx.lineTo(14, -18);
    ctx.lineTo(20, -36);
    ctx.lineTo(-4, -44);
    ctx.closePath();
    ctx.fill();

    // Stråhat-silhuet
    ctx.beginPath();
    ctx.moveTo(-12, -40);
    ctx.lineTo(12, -49);
    ctx.lineTo(32, -34);
    ctx.closePath();
    ctx.fill();

    // Efterglød fra det røde halstørklæde
    ctx.strokeStyle = `rgba(224, 49, 49, ${img.alpha * 0.65})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(8, -38);
    ctx.lineTo(-36, -34);
    ctx.stroke();

    ctx.restore();
  }

  // 2. Skyggerøg-skyer fra Shunshin-teleportering (hurtige hvide/grå røgpust)
  for (let i = 0; i < p.shadowSmoke.length; i++) {
    const s = p.shadowSmoke[i];
    const sx = s.x - cameraX;
    const sy = s.y - cameraY;
    ctx.fillStyle = `rgba(225, 235, 245, ${Math.max(0, s.life * 0.55)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Naruto vind- & chakra-fartstriber + flyvende blade under selve dashet
  if (p.dashTimer > 0) {
    ctx.save();
    ctx.translate(cx, cy - 28);
    ctx.scale(p.facing, 1);

    // Hvide/lyseblå vindstreger der suser bagud
    ctx.strokeStyle = 'rgba(180, 238, 255, 0.78)';
    ctx.lineWidth = 2;
    const lines = [
      { x1: 18, y1: -18, x2: -88, y2: -18 },
      { x1: 24, y1: -4, x2: -110, y2: -4 },
      { x1: 12, y1: 11, x2: -76, y2: 11 },
      { x1: -10, y1: -25, x2: -65, y2: -25 },
    ];
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      ctx.beginPath();
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(l.x2, l.y2);
      ctx.stroke();
    }

    // Vind-chokbølge ring omkring samuraien ved dash-start
    if (p.dashTimer > 0.11) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(-18, 0, 10, 28, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Flyvende kirsebær-/løvblade hvirvlet op af hastigheden
    const leaves = [
      { x: -28, y: -14, a: 0.4, col: '#ff8787' },
      { x: -54, y: 6, a: -0.6, col: '#69db7c' },
      { x: -72, y: -10, a: 0.9, col: '#ffa8a8' },
      { x: -40, y: 16, a: 0.2, col: '#51cf66' },
    ];
    for (let i = 0; i < leaves.length; i++) {
      const lf = leaves[i];
      ctx.save();
      ctx.translate(lf.x, lf.y + Math.sin(p.animTime * 25 + i) * 4);
      ctx.rotate(lf.a + p.animTime * 12);
      ctx.fillStyle = lf.col;
      ctx.beginPath();
      ctx.ellipse(0, 0, 4.5, 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }
}

export function drawNarutoDashForeground(ctx, p) {
  if (p.dashTimer <= 0) return;
  // Hurtig chakra-spids foran samuraien når han skærer gennem luften
  ctx.fillStyle = 'rgba(165, 243, 252, 0.35)';
  ctx.beginPath();
  ctx.moveTo(34, -30);
  ctx.lineTo(-22, -52);
  ctx.lineTo(-8, -30);
  ctx.lineTo(-22, -8);
  ctx.closePath();
  ctx.fill();
}
