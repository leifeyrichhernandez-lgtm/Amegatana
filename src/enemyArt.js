function drawLegs(ctx, anim, col1, col2, scale = 1) {
  const s = Math.sin(anim * 9) * 0.45;
  [-1, 1].forEach((dir, i) => {
    ctx.save();
    ctx.translate(0, -24 * scale);
    ctx.rotate(s * dir);
    ctx.fillStyle = i === 0 ? col2 : col1;
    ctx.fillRect(-3.5 * scale, 0, 7 * scale, 13 * scale);
    ctx.translate(0, 12 * scale);
    ctx.rotate(Math.max(0.05, -s * dir * 0.6));
    ctx.fillRect(-2.5 * scale, 0, 5 * scale, 11 * scale);
    ctx.fillStyle = '#d8c3ad';
    ctx.fillRect(-2 * scale, 10 * scale, 7 * scale, 2.5 * scale);
    ctx.restore();
  });
}

export function drawNinja(ctx, e, cx, cy) {
  if (cx < -200 || cx > ctx.canvas.width + 200) return;

  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, e.w * 0.45, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(cx, cy);
  ctx.scale(e.facing, 1);
  const flash = e.hurtTimer > 0;
  const atk = e.state === 'attack';
  const wind = e.state === 'windup';

  if (e.type === 'finalBoss') {
    ctx.scale(3.0, 3.0);
    ctx.fillStyle = '#2b0505';
    ctx.beginPath();
    ctx.moveTo(-10, -48);
    ctx.lineTo(-28, -4 + Math.sin(e.anim * 7) * 3);
    ctx.lineTo(-4, -4);
    ctx.closePath();
    ctx.fill();

    drawLegs(ctx, e.anim, '#2b0909', '#140404', 1.0);
    ctx.fillStyle = flash ? '#ffffff' : '#5c0a0a';
    ctx.fillRect(-14, -49, 28, 27);
    ctx.fillStyle = '#8c1d1d';
    ctx.fillRect(-12, -45, 24, 18);
    ctx.strokeStyle = '#ffd43b';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-12, -46, 24, 18);
    ctx.beginPath();
    ctx.moveTo(-12, -40); ctx.lineTo(12, -40);
    ctx.moveTo(-12, -34); ctx.lineTo(12, -34);
    ctx.stroke();

    [-19, 10].forEach((sx) => {
      ctx.fillStyle = '#3b0707';
      ctx.fillRect(sx, -50, 9, 16);
      ctx.strokeStyle = '#ffd43b';
      ctx.strokeRect(sx, -50, 9, 16);
    });

    ctx.fillStyle = '#c99b72';
    ctx.beginPath(); ctx.arc(0, -55, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#9e1919';
    ctx.fillRect(-5, -55, 11, 5.5);
    ctx.fillStyle = '#ffec99';
    ctx.fillRect(2, -57, 3.8, 2);

    ctx.fillStyle = '#14161a';
    ctx.beginPath(); ctx.moveTo(-18, -56); ctx.lineTo(0, -70); ctx.lineTo(18, -56); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ffd43b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-5, -65); ctx.lineTo(-17, -80);
    ctx.moveTo(5, -65); ctx.lineTo(17, -80);
    ctx.moveTo(0, -67); ctx.lineTo(0, -77);
    ctx.stroke();

    ctx.save();
    ctx.translate(6, -38);
    ctx.rotate(atk ? 0.08 : (wind ? -2.1 : -0.7));
    ctx.fillStyle = '#111'; ctx.fillRect(0, -2, 12, 4);
    ctx.fillStyle = '#ffd43b'; ctx.fillRect(11, -5, 3, 10);
    const bladeCol = e.attackKind === 2 ? '#ff922b' : (e.attackKind === 1 ? '#ffa8a8' : '#f8f9fa');
    ctx.fillStyle = wind ? '#ff6b6b' : bladeCol;
    ctx.fillRect(14, -2.4, 56, 4.8);
    ctx.restore();

    if (atk) {
      ctx.fillStyle = e.attackKind === 2 ? 'rgba(255, 146, 43, 0.4)' : 'rgba(255, 70, 70, 0.38)';
      ctx.beginPath(); ctx.arc(14, -36, 70, -0.8, 0.8); ctx.lineTo(14, -36); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (e.type === 'sasukeBoss') {
    drawLegs(ctx, e.anim, '#18202c', '#10151d', 1.15);
    ctx.fillStyle = '#1b1626';
    ctx.beginPath(); ctx.moveTo(-8, -50); ctx.lineTo(-22, -16 + Math.sin(e.anim * 9) * 3); ctx.lineTo(-4, -16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = flash ? '#ffffff' : '#e9ecef';
    ctx.fillRect(-10, -54, 20, 28);
    ctx.fillStyle = '#7048e8';
    ctx.fillRect(-11, -32, 22, 5);
    ctx.beginPath(); ctx.arc(-13, -30, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e0be9c';
    ctx.beginPath(); ctx.arc(0, -61, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff2a2a'; ctx.fillRect(2.5, -63, 3, 2);
    ctx.fillStyle = '#0f1115';
    ctx.beginPath();
    ctx.moveTo(-9, -61); ctx.lineTo(-16, -68); ctx.lineTo(-9, -68); ctx.lineTo(-12, -77);
    ctx.lineTo(-3, -72); ctx.lineTo(3, -79); ctx.lineTo(7, -70); ctx.lineTo(13, -65); ctx.lineTo(7, -61);
    ctx.closePath(); ctx.fill();

    ctx.save();
    ctx.translate(4, -44);
    ctx.rotate(atk ? 0.05 : (wind ? -2.0 : -0.6));
    ctx.fillStyle = '#e9ecef'; ctx.fillRect(-2, -2.5, 14, 5);
    ctx.translate(12, 0);
    ctx.fillStyle = '#111'; ctx.fillRect(0, -2, 10, 4);
    ctx.fillStyle = '#f8f9fa'; ctx.fillRect(10, -1.6, 44, 3.2);
    ctx.restore();

    if (wind || atk) {
      ctx.strokeStyle = '#74c0fc';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      const bx = atk ? 34 : -14, by = -36;
      for (let i = 0; i < 6; i++) {
        const ang = e.anim * 35 + i * 1.1;
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(ang) * 14, by + Math.sin(ang) * 14);
        ctx.lineTo(bx + Math.cos(ang + 0.5) * 26, by + Math.sin(ang - 0.4) * 24);
      }
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (e.type === 'garmadon') {
    drawLegs(ctx, e.anim, '#161124', '#0d0a17', 1.15);
    ctx.fillStyle = flash ? '#ffffff' : '#141020';
    ctx.fillRect(-12, -55, 24, 30);
    ctx.strokeStyle = '#9775fa';
    ctx.strokeRect(-10, -52, 20, 12);
    ctx.fillStyle = '#09070f';
    ctx.beginPath(); ctx.arc(0, -63, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff2a2a'; ctx.fillRect(2, -65, 4, 2.5);
    ctx.fillStyle = '#221836';
    ctx.beginPath(); ctx.moveTo(-17, -65); ctx.lineTo(0, -80); ctx.lineTo(17, -65); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#fcc419'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-6, -74); ctx.lineTo(-15, -89); ctx.moveTo(6, -74); ctx.lineTo(15, -89); ctx.stroke();

    [-48, -36].forEach((ay, idx) => {
      ctx.save(); ctx.translate(5, ay); ctx.rotate(atk ? 0.1 - idx * 0.15 : -0.6 - idx * 0.2);
      ctx.strokeStyle = idx === 0 ? '#b197fc' : '#ff6b6b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(48, 0); ctx.stroke();
      ctx.restore();
    });
    ctx.restore();
    return;
  }

  if (e.type === 'samuraiBoss') {
    drawLegs(ctx, e.anim, '#2b1212', '#1a0b0b', 1.15);
    ctx.fillStyle = flash ? '#ffffff' : '#8c1d1d';
    ctx.fillRect(-12, -55, 24, 30);
    ctx.strokeStyle = '#fcc419'; ctx.strokeRect(-11, -52, 22, 14);
    ctx.fillStyle = '#1b1f24';
    ctx.beginPath(); ctx.moveTo(-16, -64); ctx.lineTo(0, -78); ctx.lineTo(16, -64); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(3, -75, 8, 0.25, Math.PI - 0.25); ctx.stroke();
    ctx.save(); ctx.translate(4, -44); ctx.rotate(atk ? 0.05 : -0.75);
    ctx.fillStyle = '#f8f9fa'; ctx.fillRect(8, -1.8, 48, 3.6);
    ctx.restore();
    ctx.restore();
    return;
  }

  const isGuard = e.type === 'guard';
  const isShadow = e.type === 'shadowNinja';
  drawLegs(ctx, e.anim, isShadow ? '#1f1633' : (isGuard ? '#2b1616' : '#1b2229'), '#11161b');

  ctx.fillStyle = isShadow ? '#5f3dc4' : (isGuard ? '#7a1c1c' : '#343a40');
  ctx.beginPath();
  ctx.moveTo(-5, -45); ctx.lineTo(-20, -20 + Math.sin(e.anim * 10) * 3); ctx.lineTo(-3, -22);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = flash ? '#ffffff' : (isShadow ? '#261b40' : (isGuard ? '#5c1a1a' : '#263038'));
  ctx.fillRect(-9, -46, 18, 24);
  if (isGuard || isShadow) {
    ctx.strokeStyle = isShadow ? '#b197fc' : '#d4af57';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-8, -44, 16, 12);
  }

  ctx.fillStyle = '#d4a373';
  ctx.beginPath(); ctx.arc(0, -52, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#14181d'; ctx.fillRect(-4, -52, 10, 5);
  ctx.fillStyle = isShadow ? '#d0bfff' : (isGuard ? '#ff6b6b' : '#74c0fc');
  ctx.fillRect(2, -54, 2.5, 1.5);

  if (!isShadow) {
    ctx.fillStyle = isGuard ? '#3b1515' : '#6f4e37';
    ctx.beginPath(); ctx.moveTo(-18, -55); ctx.lineTo(0, -66); ctx.lineTo(18, -55); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = '#5f3dc4';
    ctx.fillRect(-6, -57, 12, 2.5);
  }

  ctx.save();
  ctx.translate(3, -38);
  ctx.rotate(atk ? 0.1 : (wind ? -1.9 : -0.65));
  ctx.fillStyle = isShadow ? '#261b40' : (isGuard ? '#5c1a1a' : '#263038');
  ctx.fillRect(-2, -2.5, 13, 5);
  ctx.translate(11, 0);
  ctx.fillStyle = '#1a1d20'; ctx.fillRect(0, -1.8, 9, 3.6);
  ctx.fillStyle = '#d4af57'; ctx.fillRect(8, -4, 2.5, 8);
  ctx.fillStyle = wind ? '#ff8787' : (isShadow ? '#d0bfff' : '#e9ecef');
  ctx.beginPath();
  ctx.moveTo(10.5, -1.8); ctx.lineTo(42, -1); ctx.lineTo(45, 0.5); ctx.lineTo(10.5, 1.8);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  if (atk) {
    ctx.fillStyle = isShadow ? 'rgba(177, 151, 252, 0.35)' : 'rgba(255, 255, 255, 0.25)';
    ctx.beginPath();
    ctx.moveTo(12, -58); ctx.lineTo(54, -36); ctx.lineTo(44, -12); ctx.lineTo(26, -34);
    ctx.closePath(); ctx.fill();
  }

  ctx.restore();
}
