 // Wooden Dojo Roof & Pillars
  ctx.fillStyle = '#241811';
  ctx.fillRect(x - 45, y - 135, 10, 135);
  ctx.fillRect(x + 115, y - 135, 10, 135);
  ctx.fillStyle = '#382419';
  ctx.beginPath();
  ctx.moveTo(x - 65, y - 130); ctx.lineTo(x + 40, y - 175); ctx.lineTo(x + 145, y - 130);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#63412c'; ctx.lineWidth = 2; ctx.stroke();

  // Stone Furnace & Blazing Coals
  ctx.fillStyle = '#2b3036'; ctx.fillRect(x + 48, y - 48, 56, 48);
  ctx.fillStyle = '#1a1d21'; ctx.fillRect(x + 56, y - 40, 40, 24);
  const glow = 18 + Math.sin(time * 20) * 4 + (forgeBurst > 0 ? 14 : 0);
  const fireGrad = ctx.createRadialGradient(x + 76, y - 34, 4, x + 76, y - 34, glow + 18);
  fireGrad.addColorStop(0, 'rgba(255, 230, 120, 0.95)');
  fireGrad.addColorStop(0.5, 'rgba(255, 95, 30, 0.65)');
  fireGrad.addColorStop(1, 'rgba(255, 60, 10, 0)');
  ctx.fillStyle = fireGrad; ctx.beginPath(); ctx.arc(x + 76, y - 34, glow + 18, 0, Math.PI * 2); ctx.fill();

  // Quenching Water Barrel (Mizubune) & Weapon Display Rack
  ctx.fillStyle = '#3d281a'; ctx.fillRect(x - 35, y - 28, 26, 28);
  ctx.fillStyle = '#4dabf7'; ctx.fillRect(x - 32, y - 26, 20, 4);

  // Heavy Iron Anvil + Red-Hot Glowing Katana Blade on Top
  ctx.fillStyle = '#343a40'; ctx.fillRect(x + 14, y - 20, 22, 20);
  ctx.fillStyle = '#495057';
  ctx.beginPath(); ctx.moveTo(x + 4, y - 28); ctx.lineTo(x + 46, y - 28); ctx.lineTo(x + 40, y - 20); ctx.lineTo(x + 10, y - 20); ctx.fill();

  // Red-hot blade being forged on anvil
  ctx.fillStyle = forgeBurst > 0 ? '#fff3bf' : '#ff6b35';
  ctx.fillRect(x + 8, y - 31, 34, 3);

  // Hammer strike cycle
  const strikeCycle = (time * 3.8) % 1;
  const hammerDown = forgeBurst > 0 ? true : strikeCycle > 0.72;
  const armAngle = hammerDown ? 0.55 : -1.15 + Math.sin(strikeCycle * Math.PI) * 0.3;

  // Master Blacksmith Character (Muscular torso, leather apron, white beard, headband)
  ctx.save();
  ctx.translate(x - 4, y);
  ctx.fillStyle = '#1e242b'; ctx.fillRect(-10, -24, 9, 24); ctx.fillRect(1, -24, 9, 24);
  ctx.fillStyle = '#d4a373'; ctx.fillRect(-12, -52, 24, 28); // Broad muscular shoulders
  ctx.fillStyle = '#4a3222'; ctx.fillRect(-11, -48, 22, 34); // Heavy leather smith apron
  ctx.fillStyle = '#5c3d28'; ctx.fillRect(-11, -30, 22, 4);  // Tool belt

  // Head, White Beard & Hachimaki Headband
  ctx.fillStyle = '#e0b899'; ctx.beginPath(); ctx.arc(0, -61, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f1f3f5';
  ctx.beginPath(); ctx.moveTo(-8, -58); ctx.lineTo(0, -44); ctx.lineTo(8, -58); ctx.fill(); // Long white beard
  ctx.fillStyle = '#ced4da'; ctx.fillRect(-10, -67, 20, 4); // Headband
  ctx.fillStyle = '#111'; ctx.fillRect(3, -62, 4, 2); // Focused eyes

  // Forging Arm & Heavy Iron Hammer
  ctx.save();
  ctx.translate(6, -46);
  ctx.rotate(armAngle);
  ctx.fillStyle = '#d4a373'; ctx.fillRect(-3, 0, 7, 18); // Muscular arm
  ctx.translate(0, 17);
  ctx.fillStyle = '#2b1d14'; ctx.fillRect(-2, -16, 4, 24); // Hammer handle
  ctx.fillStyle = '#212529'; ctx.fillRect(-8, -22, 16, 9);  // Heavy hammer head
  ctx.restore();
  ctx.restore();

  // Flying Forge Sparks every time the hammer strikes the anvil!
  if (hammerDown) {
    const sparkCount = forgeBurst > 0 ? 16 : 6;
    for (let i = 0; i < sparkCount; i++) {
      const ang = -Math.PI * 0.15 - ((i * 1.37) % 2.2);
      const dist = ((time * 160 + i * 19) % (forgeBurst > 0 ? 65 : 32));
      ctx.fillStyle = i % 2 === 0 ? '#ffd43b' : '#ff922b';
      ctx.fillRect(x + 24 + Math.cos(ang) * dist, y - 31 + Math.sin(ang) * dist, 3, 3);
    }
  }
}
