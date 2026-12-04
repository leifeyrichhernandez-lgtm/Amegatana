function drawHumanoidLegs(ctx, anim, col1, col2, scale = 1) {
  const stride = Math.sin(anim * 9) * 0.45;
  [-1, 1].forEach((dir, idx) => {
    ctx.save();
    ctx.translate(0, -24 * scale);
    ctx.rotate(stride * dir);
    ctx.fillStyle = idx === 0 ? col2 : col1;
    ctx.beginPath();
    ctx.roundRect(-3.5 * scale, 0, 7 * scale, 13 * scale, 3);
    ctx.fill();
    ctx.translate(0, 12 * scale);
    ctx.rotate(Math.max(0.05, -stride * dir * 0.6));
    ctx.fillRect(-2.5 * scale, 0, 5 * scale, 11 * scale);
    ctx.fillStyle = '#d8c3ad';
    ctx.fillRect(-2 * scale, 10 * scale, 7 * scale, 2.5 * scale);
    ctx.restore();
  });
}

function drawSwordBlade(ctx, len, color, glowColor) {
  ctx.save();
  ctx.fillStyle = '#1a1d20';
  ctx.fillRect(0, -1.8, 11, 3.6);
  ctx.fillStyle = '#d4af57';
  ctx.fillRect(10, -4.5, 2.5, 9);
  if (glowColor) {
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 10;
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(12.5, -2);
  ctx.lineTo(12.5 + len, -1.2);
  ctx.lineTo(16 + len, 0.5);
  ctx.lineTo(12.5, 2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawNinja(ctx, e, cx, cy) {
  ctx.save();
  // Skygge under fødderne
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, e.w * 0.48, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(cx, cy);
  ctx.scale(e.facing, 1);
  const flash = e.hurtTimer > 0;

  // 1. MINIBOSS: LORD KAGE (Lord Garmadon inspiration - 4 arme, horn-hjelm, lilla/røde energiklinger)
  if (e.type === 'garmadon') {
    const aura = ctx.createRadialGradient(0, -40, 8, 0, -40, 54);
    aura.addColorStop(0, 'rgba(130, 50, 230, 0.35)');
    aura.addColorStop(1, 'rgba(20, 0, 40, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -40, 54, 0, Math.PI * 2);
    ctx.fill();

    drawHumanoidLegs(ctx, e.anim, '#161124', '#0d0a17', 1.2);

    // Flammende lilla kappe
    ctx.fillStyle = '#241442';
    ctx.beginPath();
    ctx.moveTo(-8, -56);
    ctx.lineTo(-28, -10 + Math.sin(e.anim * 8) * 3);
    ctx.lineTo(-4, -10);
    ctx.closePath();
    ctx.fill();

    // Sort/lilla pansret overkrop & brystplade
    ctx.fillStyle = flash ? '#ffffff' : '#141020';
    ctx.beginPath();
    ctx.roundRect(-13, -58, 26, 32, 5);
    ctx.fill();
    ctx.strokeStyle = '#9775fa';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-11, -55, 22, 13);
    ctx.strokeRect(-11, -39, 22, 10);

    // Hoved, rødglødende øjne & Kabuto-hornhjelm
    ctx.fillStyle = '#09070f';
    ctx.beginPath();
    ctx.arc(0, -66, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff2a2a';
    ctx.fillRect(2, -68, 4.5, 2.5);

    ctx.fillStyle = '#221836';
    ctx.beginPath();
    ctx.moveTo(-18, -68);
    ctx.quadraticCurveTo(0, -84, 18, -68);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fcc419';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-6, -77);
    ctx.lineTo(-16, -93);
    ctx.moveTo(6, -77);
    ctx.lineTo(16, -93);
    ctx.stroke();

    // 4 arme med 4 sværd!
    const atk = e.state === 'attack';
    const wind = e.state === 'windup';
    const arms = [
      { x: -4, y: -52, a: atk ? 0.12 : (wind ? -1.5 : -0.55), col: '#d0bfff', glow: '#9775fa' },
      { x: 6, y: -50, a: atk ? -0.18 : (wind ? -1.8 : -0.9), col: '#ffc9c9', glow: '#ff6b6b' },
      { x: -3, y: -38, a: atk ? 0.32 : (wind ? -1.2 : -0.25), col: '#d0bfff', glow: '#9775fa' },
      { x: 6, y: -36, a: atk ? 0.02 : (wind ? -1.6 : -0.7), col: '#ffc9c9', glow: '#ff6b6b' },
    ];
    arms.forEach((arm) => {
      ctx.save();
      ctx.translate(arm.x, arm.y);
      ctx.rotate(arm.a);
      ctx.fillStyle = '#1d1630';
      ctx.beginPath();
      ctx.roundRect(-2, -3, 16, 6, 3);
      ctx.fill();
      ctx.translate(14, 0);
      drawSwordBlade(ctx, 42, arm.col, arm.glow);
      ctx.restore();
    });

    if (atk) {
      ctx.fillStyle = 'rgba(177, 151, 252, 0.35)';
      ctx.beginPath();
      ctx.arc(16, -42, 68, -0.9, 0.9);
      ctx.lineTo(16, -42);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  // 2. MINIBOSS: KENSHI (Klassisk rustnings-samurai med O-yoroi & gylden månesegl)
  if (e.type === 'samuraiBoss') {
    drawHumanoidLegs(ctx, e.anim, '#2b1212', '#1a0b0b', 1.18);

    // Rød/sort kappe
    ctx.fillStyle = '#380c0c';
    ctx.beginPath();
    ctx.moveTo(-8, -56);
    ctx.lineTo(-26, -10 + Math.sin(e.anim * 7) * 2.5);
    ctx.lineTo(-4, -10);
    ctx.closePath();
    ctx.fill();

    // O-yoroi rustning med gyldne lameller
    ctx.fillStyle = flash ? '#ffffff' : '#8c1d1d';
    ctx.beginPath();
    ctx.roundRect(-12, -57, 24, 31, 4);
    ctx.fill();
    ctx.strokeStyle = '#fcc419';
    ctx.lineWidth = 1.5;
    for (let y = -52; y <= -34; y += 6) {
      ctx.beginPath();
      ctx.moveTo(-11, y);
      ctx.lineTo(11, y);
      ctx.stroke();
    }

    // Skulderplader (Sode)
    ctx.fillStyle = '#6b1414';
    ctx.fillRect(-16, -56, 8, 17);
    ctx.strokeRect(-16, -56, 8, 17);

    // Ansigt med rød dæmonmaske (Menpo) & Kabuto-hjelm med månesegl
    ctx.fillStyle = '#d4a373';
    ctx.beginPath();
    ctx.arc(0, -65, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5c1111';
    ctx.fillRect(-2, -65, 9, 6);
    ctx.fillStyle = '#ffd43b';
    ctx.fillRect(3, -67, 3, 1.8);

    ctx.fillStyle = '#1b1f24';
    ctx.beginPath();
    ctx.moveTo(-17, -66);
    ctx.quadraticCurveTo(0, -82, 17, -66);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffd43b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(3, -78, 9, 0.25, Math.PI - 0.25);
    ctx.stroke();

    // Arm & Katana
    const swAngle = e.state === 'attack' ? 0.05 : (e.state === 'windup' ? -2.2 : -0.75);
    ctx.save();
    ctx.translate(4, -46);
    ctx.rotate(swAngle);
    ctx.fillStyle = '#6b1414';
    ctx.beginPath();
    ctx.roundRect(-2, -3, 16, 6, 3);
    ctx.fill();
    ctx.translate(14, 0);
    drawSwordBlade(ctx, 50, '#f8f9fa', e.state === 'windup' ? '#ffd43b' : '#ff6b6b');
    ctx.restore();

    if (e.state === 'attack') {
      ctx.fillStyle = 'rgba(255, 107, 107, 0.35)';
      ctx.beginPath();
      ctx.arc(14, -44, 74, -0.75, 0.75);
      ctx.lineTo(14, -44);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  // 3. ALMINDELIGE FJENDER (Bandit & Ashigaru Guard med rigtige lemmer, kappe og katana)
  const isGuard = e.type === 'guard';
  drawHumanoidLegs(ctx, e.anim, isGuard ? '#2b1616' : '#1b2229', '#11161b', 1.0);

  // Kappe / tørklæde
  ctx.fillStyle = isGuard ? '#7a1c1c' : '#343a40';
  ctx.beginPath();
  ctx.moveTo(-5, -45);
  ctx.lineTo(-18, -22 + Math.sin(e.anim * 8) * 2);
  ctx.lineTo(-3, -22);
  ctx.closePath();
  ctx.fill();

  // Overkrop
  ctx.fillStyle = flash ? '#ffffff' : (isGuard ? '#5c1a1a' : '#263038');
  ctx.beginPath();
  ctx.roundRect(-9, -46, 18, 24, 4);
  ctx.fill();
  if (isGuard) {
    ctx.strokeStyle = '#d4af57';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-8, -44, 16, 12);
  }

  // Hoved, maske & stråhat / jernhat (Jingasa)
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
  ctx.quadraticCurveTo(0, -67, 18, -55);
  ctx.closePath();
  ctx.fill();

  // Arm & sværd
  const swA = e.state === 'attack' ? 0.1 : (e.state === 'windup' ? -1.9 : -0.65);
  ctx.save();
  ctx.translate(3, -38);
  ctx.rotate(swA);
  ctx.fillStyle = isGuard ? '#5c1a1a' : '#263038';
  ctx.beginPath();
  ctx.roundRect(-2, -2.5, 13, 5, 2.5);
  ctx.fill();
  ctx.translate(11, 0);
  drawSwordBlade(ctx, 34, '#e9ecef', e.state === 'windup' ? '#ff6b6b' : null);
  ctx.restore();

  if (e.state === 'attack') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.beginPath();
    ctx.arc(8, -36, 48, -0.8, 0.8);
    ctx.lineTo(8, -36);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}
