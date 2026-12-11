function drawBlade(ctx, lvl) {
  ctx.fillStyle = '#1b1f24';
  ctx.fillRect(-1.8, -2, 3.6, 12);
  ctx.fillStyle = lvl >= 3 ? '#ffd43b' : '#8c2d19';
  ctx.fillRect(-1.8, 1, 3.6, 2);
  ctx.fillRect(-1.8, 5, 3.6, 2);
  ctx.fillStyle = lvl === 0 ? '#5c4033' : '#d4af57';
  ctx.fillRect(-5, 9, 10, 2.5);

  const len = 34 + lvl * 4;
  const colors = ['#868e96', '#ced4da', '#f8f9fa', '#ffd43b', '#a5f3fc'];
  ctx.fillStyle = colors[lvl] || '#a5f3fc';
  ctx.beginPath();
  ctx.moveTo(-1.8, 11.5);
  ctx.lineTo(1.8, 11.5);
  ctx.lineTo(1.2, 11.5 + len);
  ctx.lineTo(-1.2, 15 + len);
  ctx.closePath();
  ctx.fill();

  if (lvl === 0) {
    ctx.fillStyle = '#9c4221';
    ctx.fillRect(-1, 16, 2, 6);
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0.3, 14, 0.8, len - 4);
  }
}

function drawLimb(ctx, x, y, a1, a2, w, l1, l2, col1, col2, foot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a1);
  ctx.fillStyle = col1;
  ctx.fillRect(-w / 2, 0, w, l1);
  ctx.translate(0, l1 - 1);
  ctx.rotate(a2);
  ctx.fillStyle = col2;
  ctx.fillRect(-w * 0.38, 0, w * 0.76, l2);
  if (foot) {
    ctx.fillStyle = '#d8c3ad';
    ctx.fillRect(-2, l2 - 1, 8, 3);
  }
  ctx.restore();
}

function drawScarf(ctx, p, bob, dash, wall, naruto) {
  const spd = wall ? 0.12 : Math.min(1.35, Math.abs(p.vx) / 300);
  const fall = !p.onGround && !p.isMeditating && p.vy > 40;
  const rise = !p.onGround && !p.isMeditating && p.vy < -60;
  const nx = naruto ? 5 : -2;
  const ny = (p.isMeditating ? -29 : -45) + bob;

  ctx.fillStyle = '#9e2a2a';
  ctx.fillRect(nx - 5, ny - 2.5, 11, 5.5);

  const len = dash ? 78 : (naruto ? 72 : 48 + spd * 14);
  const dx = dash || naruto ? -1 : (wall ? -0.35 : -0.22 - spd * 0.68);
  const dy = dash || naruto ? -0.05 : (fall ? -0.82 : (rise ? 0.65 : 0.72 - spd * 0.68));
  const m = Math.hypot(dx, dy) || 1;
  const ux = dx / m, uy = dy / m, px = -uy, py = ux;
  const segs = 40;
  const sl = len / segs;
  const freq = 6 + spd * 11;
  const amp = dash ? 5.5 : 1.6 + spd * 4.8;
  const pts = [{ x: nx - 2, y: ny }];

  for (let i = 1; i <= segs; i++) {
    const r = i / segs;
    const w = Math.sin(p.animTime * freq - r * 6.4) * amp * r;
    const sag = (1 - Math.min(1, spd)) * r * r * 14;
    pts.push({ x: pts[0].x + ux * sl * i + px * w, y: pts[0].y + uy * sl * i + py * w + sag });
  }

  ctx.lineCap = 'round';
  for (let i = 0; i < segs - 4; i++) {
    const r = i / segs;
    ctx.strokeStyle = Math.floor(i / 4) % 2 === 0 ? '#c92a2a' : '#b82525';
    ctx.lineWidth = 5.2 - r * 2.8;
    ctx.beginPath();
    ctx.moveTo(pts[i].x, pts[i].y);
    ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
    ctx.stroke();
  }

  const b = pts[segs - 5], t1 = pts[segs - 2], t2 = pts[segs];
  ctx.strokeStyle = '#e03131';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(t1.x + px * 2.5, t1.y + py * 2.5 - 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(t2.x - px * 2.5, t2.y - py * 2.5 + 3); ctx.stroke();
}

export function drawSamurai(ctx, p, camX, camY) {
  const cx = p.x - camX + p.w / 2;
  const cy = p.y - camY + p.h;

  if (p.onGround) {
    ctx.fillStyle = 'rgba(0,0,0,0.38)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 16, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < p.afterimages.length; i++) {
    const img = p.afterimages[i];
    ctx.save();
    ctx.translate(img.x - camX + p.w / 2, img.y - camY + p.h);
    ctx.scale(img.facing, 1);
    ctx.fillStyle = 'rgba(18, 36, 52, ' + (img.alpha * 0.55) + ')';
    ctx.beginPath();
    ctx.moveTo(-14, -6); ctx.lineTo(14, -18); ctx.lineTo(20, -36); ctx.lineTo(-4, -44);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  for (let i = 0; i < p.shadowSmoke.length; i++) {
    const s = p.shadowSmoke[i];
    ctx.fillStyle = 'rgba(225, 235, 245, ' + Math.max(0, s.life * 0.55) + ')';
    ctx.beginPath(); ctx.arc(s.x - camX, s.y - camY, s.r, 0, Math.PI * 2); ctx.fill();
  }

  for (let i = 0; i < p.arrows.length; i++) {
    const ar = p.arrows[i];
    const ax = ar.x - camX;
    const ay = ar.y - camY;
    ctx.strokeStyle = '#ffd43b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(ax - Math.sign(ar.vx) * 18, ay);
    ctx.lineTo(ax + Math.sign(ar.vx) * 8, ay);
    ctx.stroke();
  }

  const spd = Math.min(1, Math.abs(p.vx) / 300);
  const wall = !p.onGround && p.onWall !== 0;
  const move = p.onGround && spd > 0.05;
  const naruto = move && p.isNarutoRunning && p.attackTimer <= 0;
  const dash = p.dashTimer > 0;
  const atk = p.attackTimer > 0;
  const baseDur = p.hasDualSword ? 0.24 : 0.30;
  const curDur = p.comboStep === 3 ? baseDur * 1.38 : baseDur;
  const t = atk ? Math.max(0, Math.min(1, 1 - p.attackTimer / curDur)) : 0;
  const sw = atk ? (t < 0.18 ? -0.2 * (t / 0.18) : -0.2 + 1.2 * Math.sin(((t - 0.18) / 0.82) * 1.57)) : 0;
  const cyc = p.animTime * (naruto ? 19 : 11);
  const floatY = p.isMeditating ? -18 + Math.sin(p.animTime * 3.2) * 5 : 0;
  const bob = p.isMeditating ? floatY : (dash || wall ? 0 : (move ? Math.sin(cyc * 2) * -2.2 * spd : Math.sin(p.animTime * 2.5) * 1.1) + p.landSquash * 4);
  const face = wall ? p.onWall : p.facing;

  const outfitStyles = [
    { coat: '#1b262e', trim: '#2c3d47', belt: '#9e2a2a' },
    { coat: '#7a1c1c', trim: '#f08c00', belt: '#1b262e' },
    { coat: '#184e77', trim: '#74c0fc', belt: '#ffd43b' },
    { coat: '#7a1c1c', trim: '#fcc419', belt: '#ffd43b' }
  ];
  const st = outfitStyles[p.outfitIndex] || outfitStyles[0];

  ctx.save();
  ctx.translate(cx + (atk && !p.hasBow ? Math.max(0, sw) * (p.comboStep >= 2 ? 14 : 6) : 0) * face, cy);
  ctx.scale(face, 1);

  if (dash) {
    ctx.strokeStyle = 'rgba(180, 238, 255, 0.78)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(18, -46); ctx.lineTo(-88, -46);
    ctx.moveTo(24, -32); ctx.lineTo(-110, -32);
    ctx.moveTo(12, -17); ctx.lineTo(-76, -17);
    ctx.stroke();
  }

  drawScarf(ctx, p, bob, dash, wall, naruto);

  if (p.isMeditating) {
    ctx.translate(0, floatY);
    ctx.fillStyle = '#141d22';
    ctx.beginPath(); ctx.ellipse(0, -6, 19, 6.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = st.coat;
    ctx.fillRect(-8, -28, 16, 22);
    ctx.fillStyle = '#d4b494';
    ctx.beginPath(); ctx.arc(0, -34, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.outfitIndex === 3 ? '#ffd43b' : '#74c0fc';
    ctx.fillRect(1.8, -34.5, 3, 1.5);
    ctx.fillStyle = '#7c5d38';
    ctx.beginPath(); ctx.moveTo(-23, -38); ctx.lineTo(0, -49); ctx.lineTo(23, -38); ctx.closePath(); ctx.fill();
    ctx.restore();
    return;
  }

  if (p.hasDualSword && !p.hasBow && !wall) {
    ctx.save();
    ctx.translate(5, -40 + bob);
    ctx.rotate(atk ? -1.4 + sw * 2.2 : (dash || naruto ? 1.45 : -0.35));
    drawBlade(ctx, p.swordLevel);
    ctx.restore();
  }

  if (!wall && !naruto && !dash) {
    drawLimb(ctx, -2, -42 + bob, atk ? -0.3 : 0.18 - Math.sin(cyc) * 0.25 * spd, -0.5, 5, 11, 10, '#131b20', '#131b20', false);
  }
  if (dash || naruto) {
    drawLimb(ctx, -3, -42 + bob, 1.25, 0.1, 5, 11, 10, '#131b20', '#131b20', false);
  }

  const amp = (naruto ? 0.85 : 0.52) * spd;
  const s1 = Math.sin(cyc), s2 = Math.sin(cyc - 0.55);
  const l1 = wall ? [-0.95, 1.2] : (dash ? [1.05, 0.35] : (!p.onGround ? [0.35, 0.55] : (atk && !p.hasBow ? [0.5, -0.1] : [-s1 * amp - 0.14 * (1 - spd), Math.max(0.05, s2 * amp * 1.25)])));
  const l2 = wall ? [-0.35, 0.6] : (dash ? [-0.95, 1.35] : (!p.onGround ? [-0.65, 0.95] : (atk && !p.hasBow ? [-0.58, 0.5] : [s1 * amp + 0.18 * (1 - spd), Math.max(0.05, -s2 * amp * 1.25)])));
  drawLimb(ctx, 0, -26, l1[0], l1[1], 9, 14, 12, '#10171c', '#151e24', true);
  drawLimb(ctx, 0, -26, l2[0], l2[1], 9, 14, 12, '#182228', '#222f38', true);

  ctx.save();
  ctx.translate(0, -26 + bob);
  ctx.rotate(wall ? -0.16 : (dash ? 0.68 : (naruto ? 0.54 : (atk && !p.hasBow ? -0.1 + sw * 0.36 : spd * 0.16))));
  ctx.fillStyle = st.coat;
  ctx.beginPath();
  ctx.moveTo(-6, -21); ctx.lineTo(7, -21); ctx.lineTo(6, 4); ctx.lineTo(-8 - spd * 8, 6);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = st.trim; ctx.fillRect(-6, -15, 12, 2);
  ctx.fillStyle = st.belt; ctx.fillRect(-7, -4, 14, 3.8);
  ctx.fillStyle = '#d4b494';
  ctx.beginPath(); ctx.arc(0, -27, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = dash || naruto ? '#ffffff' : (p.outfitIndex === 3 ? '#ffd43b' : '#74c0fc');
  ctx.fillRect(2, -28, 2.8, 1.4);

  if (p.hatIndex === 1) {
    ctx.fillStyle = '#9e2a2a';
    ctx.beginPath(); ctx.moveTo(-22, -30); ctx.lineTo(0, -40); ctx.lineTo(22, -30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd43b'; ctx.fillRect(-4, -36, 8, 2);
  } else if (p.hatIndex === 2) {
    ctx.fillStyle = '#14181d';
    ctx.beginPath(); ctx.moveTo(-26, -29); ctx.lineTo(0, -44); ctx.lineTo(26, -29); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c92a2a'; ctx.fillRect(-14, -31, 28, 2);
  } else if (p.hatIndex === 3) {
    ctx.fillStyle = '#1b1f24';
    ctx.beginPath(); ctx.moveTo(-16, -29); ctx.lineTo(0, -44); ctx.lineTo(16, -29); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(3, -41, 8, 0.25, Math.PI - 0.25); ctx.stroke();
  } else {
    ctx.fillStyle = '#7c5d38';
    ctx.beginPath(); ctx.moveTo(-24, -30); ctx.lineTo(0, -43); ctx.lineTo(24, -30); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  let shA = dash || naruto ? 1.25 : (move ? -0.15 + Math.sin(cyc) * 0.25 * spd : 0.12);
  let elA = dash || naruto ? 0.1 : -0.65;
  let swA = dash || naruto ? 1.45 : -0.42;
  if (p.hasBow) {
    shA = -1.35;
    elA = -0.15;
    swA = 0.0;
  } else if (atk) {
    if (p.attackDir === 'up') { shA = -0.6 - sw * 1.9; elA = -0.3; swA = -0.4 - sw * 0.6; }
    else if (p.attackDir === 'down') { shA = -0.8 + sw * 1.9; elA = 0.2; swA = 0.4 + sw * 0.5; }
    else if (p.comboStep === 0) { shA = -2.1 + sw * 2.5; elA = -0.2; swA = -0.5 + sw * 0.6; }
    else if (p.comboStep === 1) { shA = 0.9 - sw * 2.2; elA = -0.3; swA = 0.5 - sw * 0.8; }
else if (p.comboStep === 2) { shA = -0.35 + sw * 0.35; elA = -0.8 + sw * 0.8; swA = 0.8 - sw * 0.8; }
else { shA = -2.4 + sw * 2.8; elA = -0.1; swA = -0.6 + sw * 0.8; }
}
ctx.save();
ctx.translate(naruto || dash ? 4 : 0, -42 + bob);
ctx.rotate(shA);
ctx.fillStyle = st.trim; ctx.fillRect(-4.5, -2, 9, 7);
ctx.fillStyle = '#182228'; ctx.fillRect(-2.6, 4, 5.2, 10);
ctx.translate(0, 13); ctx.rotate(elA);
ctx.fillStyle = '#222f38'; ctx.fillRect(-2.4, 0, 4.8, 10);
ctx.translate(0, 10.5); ctx.rotate(swA);
if (p.hasBow) {
ctx.strokeStyle = '#8c5a32';
ctx.lineWidth = 3;
ctx.beginPath();
ctx.arc(4, 6, 18, -1.2, 1.2);
ctx.stroke();
ctx.strokeStyle = '#f8f9fa';
ctx.lineWidth = 1;
ctx.beginPath();
ctx.moveTo(10, -10);
ctx.lineTo(10, 22);
ctx.stroke();
} else {
drawBlade(ctx, p.swordLevel);
}
ctx.restore();
if (atk && !p.hasBow && t > 0.12) {
const isHeavy = p.comboStep === 3;
const al = Math.max(0, Math.min(0.92, (1 - Math.abs(t - 0.5) * 1.6) * (isHeavy ? 0.95 : 0.85)));
ctx.fillStyle = isHeavy
? 'rgba(255, 212, 59, ' + al + ')'
: (p.hasDualSword ? 'rgba(116, 192, 252, ' + al + ')' : (p.swordLevel === 0 ? 'rgba(225, 140, 85, ' + al + ')' : 'rgba(140, 245, 255, ' + al + ')'));
ctx.beginPath();
if (p.attackDir === 'up') { ctx.moveTo(-45, -36); ctx.lineTo(0, -96); ctx.lineTo(45, -36); ctx.lineTo(0, -68); }
else if (p.attackDir === 'down') { ctx.moveTo(-45, -20); ctx.lineTo(0, 40); ctx.lineTo(45, -20); ctx.lineTo(0, 12); }
else if (p.comboStep === 0) { ctx.moveTo(14, -68); ctx.lineTo(68, -42); ctx.lineTo(58, -12); ctx.lineTo(36, -38); }
else if (p.comboStep === 1) { ctx.moveTo(14, 4); ctx.lineTo(68, -22); ctx.lineTo(58, -52); ctx.lineTo(36, -26); }
else if (p.comboStep === 2) { ctx.moveTo(22, -39); ctx.lineTo(86, -31); ctx.lineTo(22, -23); ctx.lineTo(36, -31); }
else { ctx.moveTo(12, -78); ctx.lineTo(98, -32); ctx.lineTo(82, 10); ctx.lineTo(34, -32); }
ctx.closePath();
ctx.fill();
}
ctx.restore();
}
