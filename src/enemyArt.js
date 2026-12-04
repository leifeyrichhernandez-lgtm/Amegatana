export function drawNinja(ctx, e, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(e.facing, 1);

  if (e.type === 'garmadon') {
    const pulse = Math.sin(e.anim * 6) * 2;
    const aura = ctx.createRadialGradient(0, -38, 6, 0, -38, 48);
    aura.addColorStop(0, 'rgba(140, 40, 220, 0.35)');
    aura.addColorStop(1, 'rgba(20, 0, 40, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -38, 48, 0, Math.PI * 2);
    ctx.fill();

    // Sort/lilla pansret krop
    ctx.fillStyle = e.hurtTimer > 0 ? '#ffffff' : '#130f1c';
    ctx.fillRect(-13, -54, 26, 36);
    ctx.fillStyle = '#5f3dc4';
    ctx.fillRect(-13, -46, 26, 4);
    ctx.fillRect(-13, -32, 26, 4);

    // Hoved + rødglødende øjne + horn-hjelm (Lord Garmadon inspiration)
    ctx.fillStyle = '#0b0910';
    ctx.beginPath();
    ctx.arc(0, -61, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff2a2a';
    ctx.fillRect(2, -63, 4, 2.5);
    ctx.fillStyle = '#251c36';
    ctx.beginPath();
    ctx.moveTo(-16, -65);
    ctx.lineTo(0, -76);
    ctx.lineTo(16, -65);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#d4af57';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-6, -73);
    ctx.lineTo(-14, -86);
    ctx.moveTo(6, -73);
    ctx.lineTo(14, -86);
    ctx.stroke();

    // 4 arme med 4 glødende klinger
    const atk = e.state === 'attack';
    const wind = e.state === 'windup';
    const swords = [
      { y: -48, a: atk ? 0.1 : (wind ? -1.4 : -0.5 + pulse * 0.04), col: '#b197fc' },
      { y: -44, a: atk ? -0.25 : (wind ? -1.7 : -0.9 - pulse * 0.04), col: '#ff6b6b' },
      { y: -34, a: atk ? 0.35 : (wind ? -1.1 : -0.2 + pulse * 0.04), col: '#b197fc' },
      { y: -30, a: atk ? 0.0 : (wind ? -1.5 : -0.7 - pulse * 0.04), col: '#ff6b6b' },
    ];
    swords.forEach((s) => {
      ctx.save();
      ctx.translate(6, s.y);
      ctx.rotate(s.a);
      ctx.fillStyle = '#1c1629';
      ctx.fillRect(0, -2, 14, 4);
      ctx.strokeStyle = s.col;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(14, 0);
      ctx.lineTo(54, 0);
      ctx.stroke();
      ctx.restore();
    });
    ctx.restore();
    return;
  }

  if (e.type === 'samuraiBoss') {
    // Kappe + rød/guld O-yoroi samurai-rustning
    ctx.fillStyle = '#2b0909';
    ctx.beginPath();
    ctx.moveTo(-8, -52);
    ctx.lineTo(-24, -8);
    ctx.lineTo(-4, -8);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = e.hurtTimer > 0 ? '#ffffff' : '#8c1d1d';
    ctx.fillRect(-13, -54, 26, 36);
    ctx.strokeStyle = '#fcc419';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-13, -52, 26, 16);
    ctx.fillStyle = '#6b1414';
    ctx.fillRect(-17, -53, 8, 16);
    ctx.strokeRect(-17, -53, 8, 16);

    // Kabuto-hjelm med gylden månesegl
    ctx.fillStyle = '#1a1d20';
    ctx.beginPath();
    ctx.arc(0, -61, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-16, -59);
    ctx.quadraticCurveTo(0, -75, 16, -59);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffd43b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(2, -71, 8, 0.3, Math.PI - 0.3);
    ctx.stroke();

    // Katana
    ctx.strokeStyle = e.state === 'windup' ? '#ffd43b' : '#f1f3f5';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    if (e.state === 'attack') {
      ctx.moveTo(10, -34);
      ctx.lineTo(74, -34);
    } else if (e.state === 'windup') {
      ctx.moveTo(-8, -32);
      ctx.lineTo(-42, -32);
    } else {
      ctx.moveTo(6, -34);
      ctx.lineTo(44, -56);
    }
    ctx.stroke();
    ctx.restore();
    return;
  }

  // Almindelige fjender (bandit / guard)
  const isGuard = e.type === 'guard';
  ctx.fillStyle = e.hurtTimer > 0 ? '#ffffff' : (isGuard ? '#5c1a1a' : '#2b3036');
  ctx.fillRect(-10, -44, 20, 28);
  ctx.fillStyle = '#c8a684';
  ctx.beginPath();
  ctx.arc(0, -50, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = isGuard ? '#8c2d19' : '#4a3723';
  ctx.beginPath();
  ctx.moveTo(-18, -53);
  ctx.lineTo(0, -63);
  ctx.lineTo(18, -53);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = e.state === 'windup' ? '#ff6b6b' : '#dee2e6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  if (e.state === 'attack') {
    ctx.moveTo(8, -34);
    ctx.lineTo(52, -30);
  } else if (e.state === 'windup') {
    ctx.moveTo(4, -38);
    ctx.lineTo(-16, -64);
  } else {
    ctx.moveTo(6, -32);
    ctx.lineTo(28, -46);
  }
  ctx.stroke();
  ctx.restore();
}
