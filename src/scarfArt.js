export function drawPeakScarf(ctx, p, bob, isDashing, isWallSliding, isNaruto) {
  const vxAbs = Math.abs(p.vx);
  const speedRatio = isWallSliding ? 0.12 : Math.min(1.35, vxAbs / 300);
  const isFalling = !p.onGround && !p.isMeditating && p.vy > 40;
  const isRising = !p.onGround && !p.isMeditating && p.vy < -60;

  const neckX = isNaruto ? 5 : -2;
  const neckY = (p.isMeditating ? -29 : -45) + bob;

  // Halskrave der sidder tæt omkring nakken
  ctx.fillStyle = '#9e2a2a';
  ctx.beginPath();
  ctx.roundRect(neckX - 5, neckY - 2.5, 11, 5.5, 2.5);
  ctx.fill();
  ctx.fillStyle = '#e03131';
  ctx.fillRect(neckX - 4, neckY - 1.5, 9, 2);

  // Beregn målpunkt og vindretning for tørklædets 10 led
  const totalLen = isDashing ? 74 : (isNaruto ? 68 : 46 + speedRatio * 14);
  const dirX = isDashing || isNaruto ? -1 : (isWallSliding ? -0.35 : -0.22 - speedRatio * 0.68);
  const dirY = isDashing || isNaruto
    ? -0.05
    : (isFalling ? -0.82 : (isRising ? 0.65 : 0.72 - speedRatio * 0.68));

  const mag = Math.hypot(dirX, dirY) || 1;
  const ux = dirX / mag;
  const uy = dirY / mag;
  // Vinkelret vektor til bølgebevægelser
  const px = -uy;
  const py = ux;

  const segments = 9;
  const segLen = totalLen / segments;
  const freq = 6 + speedRatio * 11;
  const ampBase = isDashing ? 5.5 : (1.6 + speedRatio * 4.8);

  const pts = [{ x: neckX - 2, y: neckY }];
  for (let i = 1; i <= segments; i++) {
    const ratio = i / segments;
    const wave =
      Math.sin(p.animTime * freq - i * 0.78) * ampBase * ratio +
      Math.cos(p.animTime * (freq * 0.6) - i * 1.1) * (ampBase * 0.35) * ratio;

    // Tyngdekraft trækker spidsen let ned når man står stille
    const gravitySag = (1 - Math.min(1, speedRatio)) * (ratio * ratio) * 14;

    pts.push({
      x: pts[0].x + ux * (segLen * i) + px * wave,
      y: pts[0].y + uy * (segLen * i) + py * wave + gravitySag,
    });
  }

  // Tegn selve tørklædet med gradvis spidsere form + mørk skyggekant
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let i = 0; i < segments - 1; i++) {
    const width = 5.4 - (i / segments) * 2.8;
    ctx.strokeStyle = i % 2 === 0 ? '#c92a2a' : '#b82525';
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(pts[i].x, pts[i].y);
    ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
    ctx.stroke();
  }

  // Splittet, flagrende dobbelt-spids yderst (peak anime-detalje)
  const tailBase = pts[segments - 2];
  const tip1 = pts[segments - 1];
  const tip2 = pts[segments];
  const splitWave = Math.sin(p.animTime * (freq + 4)) * (2.5 + speedRatio * 3);

  ctx.strokeStyle = '#e03131';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(tailBase.x, tailBase.y);
  ctx.lineTo(tip1.x + px * (2.2 + splitWave * 0.4), tip1.y + py * 2.2 - 2);
  ctx.stroke();

  ctx.strokeStyle = '#a61e1e';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(tailBase.x, tailBase.y);
  ctx.lineTo(tip2.x - px * (2.5 - splitWave * 0.5), tip2.y - py * 2.5 + 3);
  ctx.stroke();

  ctx.restore();
}
