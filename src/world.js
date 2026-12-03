export class World {
  constructor() {
    this.platforms = [
      // Zone 1: Temple Entrance & Warmup
      { x: -300, y: 500, w: 1100, h: 300 },
      { x: 420, y: 400, w: 160, h: 20 },
      { x: 650, y: 310, w: 180, h: 20 },

      // Gap 1 (Jumpable without Dash!)
      { x: 960, y: 470, w: 480, h: 330 },
      { x: 1120, y: 360, w: 150, h: 20 },

      // Zone 2: Bamboo Parkour Pillars & High Platforms
      { x: 1580, y: 430, w: 130, h: 370 },
      { x: 1840, y: 350, w: 150, h: 20 },
      { x: 2110, y: 270, w: 170, h: 20 },
      { x: 2400, y: 340, w: 160, h: 20 },

      // Gap 2 -> Forest Shrine & Second Buddha Statue
      { x: 2690, y: 480, w: 850, h: 320 },
      { x: 2880, y: 370, w: 170, h: 20 },
      { x: 3140, y: 280, w: 190, h: 20 },

      // Zone 3: Upper Canopy Run
      { x: 3680, y: 440, w: 220, h: 20 },
      { x: 4030, y: 370, w: 220, h: 20 },
      { x: 4390, y: 480, w: 950, h: 320 }
    ];

    this.statues = [
      { x: 180, y: 500, name: 'Mossy Buddha Statue', glow: 0 },
      { x: 3320, y: 480, name: 'Deep Forest Buddha', glow: 0 }
    ];

    this.toriiGates = [
      { x: 60, y: 500 },
      { x: 2760, y: 480 },
      { x: 4520, y: 480 }
    ];

    this.scrolls = [
      { x: 3235, y: 280, ability: 'dash', title: 'Shadow Step (Dash)', collected: false }
    ];

    this.bambooLayers = [
      this._generateBamboo(75, 0.25, '#0b161a', 18),
      this._generateBamboo(55, 0.5, '#112328', 26)
    ];

    this.leaves = Array.from({ length: 28 }, (_, i) => ({
      x: i * 190, y: (i * 73) % 600, speedX: 25 + (i % 4) * 10, speedY: 18 + (i % 3) * 8, phase: i
    }));
  }

  _generateBamboo(count, parallax, color, width) {
    const stalks = [];
    for (let i = 0; i < count; i++) {
      stalks.push({ x: -400 + i * 115 + (i % 3) * 25, w: width + (i % 2) * 6 });
    }
    return { parallax, color, stalks };
  }

  draw(ctx, cameraX, cameraY, viewW, viewH, time) {
    ctx.fillStyle = '#081014';
    ctx.fillRect(0, 0, viewW, viewH);

    // Moon with soft halo
    const moonX = viewW * 0.75 - cameraX * 0.03;
    const moonY = 125 - cameraY * 0.03;
    const moonGrad = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 130);
    moonGrad.addColorStop(0, 'rgba(230, 248, 240, 0.16)');
    moonGrad.addColorStop(1, 'rgba(230, 248, 240, 0)');
    ctx.fillStyle = moonGrad;
    ctx.beginPath(); ctx.arc(moonX, moonY, 130, 0, Math.PI * 2); ctx.fill();

    // Parallax Bamboo Forest
    this.bambooLayers.forEach((layer) => {
      ctx.fillStyle = layer.color;
      layer.stalks.forEach((s) => {
        const sx = s.x - cameraX * layer.parallax;
        if (sx + s.w < -50 || sx > viewW + 50) return;
        ctx.fillRect(sx, 0, s.w, viewH);
        ctx.fillStyle = '#060c0f';
        for (let y = 40; y < viewH; y += 95) ctx.fillRect(sx - 2, y, s.w + 4, 4);
        ctx.fillStyle = layer.color;
      });
    });

    // Drifting Bamboo Leaves
    ctx.fillStyle = 'rgba(70, 130, 105, 0.45)';
    this.leaves.forEach((l) => {
      const lx = ((l.x - time * l.speedX - cameraX * 0.7) % (viewW + 200) + (viewW + 200)) % (viewW + 200) - 100;
      const ly = ((l.y + time * l.speedY) % viewH);
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(Math.sin(time * 2 + l.phase) * 0.8);
      ctx.beginPath(); ctx.ellipse(0, 0, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });

    ctx.save();
    ctx.translate(-cameraX, -cameraY);

    this.toriiGates.forEach((g) => this._drawTorii(ctx, g));
    this.statues.forEach((st) => this._drawStatue(ctx, st, time));
    this.scrolls.forEach((sc) => { if (!sc.collected) this._drawScroll(ctx, sc, time); });

    // Ground & Wooden Parkour Platforms
    this.platforms.forEach((p) => {
      const isGround = p.h > 50;
      ctx.fillStyle = isGround ? '#10191c' : '#2a1e17';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = isGround ? '#213b34' : '#4a3528';
      ctx.fillRect(p.x, p.y, p.w, 6);
      if (!isGround) {
        ctx.fillStyle = '#18110d';
        ctx.fillRect(p.x + 12, p.y + 6, 8, 14);
        ctx.fillRect(p.x + p.w - 20, p.y + 6, 8, 14);
      }
    });

    ctx.restore();
  }

  _drawTorii(ctx, g) {
    ctx.fillStyle = '#4a1919';
    ctx.fillRect(g.x - 42, g.y - 135, 10, 135);
    ctx.fillRect(g.x + 32, g.y - 135, 10, 135);
    ctx.fillStyle = '#632020';
    ctx.fillRect(g.x - 56, g.y - 142, 112, 11);
    ctx.fillRect(g.x - 46, g.y - 116, 92, 8);
    ctx.fillStyle = '#140c0c';
    ctx.fillRect(g.x - 60, g.y - 146, 120, 5);
  }

  _drawStatue(ctx, st, time) {
    const { x, y, glow } = st;
    if (glow > 0) {
      const grad = ctx.createRadialGradient(x, y - 62, 8, x, y - 62, 115);
      grad.addColorStop(0, `rgba(250, 205, 95, ${0.5 * glow})`);
      grad.addColorStop(1, 'rgba(250, 205, 95, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(x, y - 62, 115, 0, Math.PI * 2); ctx.fill();

      // Rising golden meditation particles
      ctx.fillStyle = `rgba(255, 225, 130, ${glow})`;
      for (let i = 0; i < 6; i++) {
        const py = y - 25 - ((time * 45 + i * 18) % 95);
        const px = x + Math.sin(time * 3 + i) * 24;
        ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Detailed Stone Pedestal & Lotus Petals
    ctx.fillStyle = '#2d3634';
    ctx.fillRect(x - 38, y - 14, 76, 14);
    ctx.fillStyle = '#3f4b48';
    ctx.fillRect(x - 32, y - 24, 64, 10);
    for (let i = -24; i <= 24; i += 12) {
      ctx.beginPath(); ctx.arc(x + i, y - 24, 7, Math.PI, 0); ctx.fill();
    }

    // Crossed Legs & Draped Robe
    ctx.fillStyle = '#485652';
    ctx.beginPath(); ctx.ellipse(x, y - 31, 32, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 24, y - 30);
    ctx.quadraticCurveTo(x - 22, y - 72, x, y - 74);
    ctx.quadraticCurveTo(x + 22, y - 72, x + 24, y - 30);
    ctx.fill();

    // Robe Folds & Meditating Hands (Dhyana Mudra)
    ctx.strokeStyle = '#2c3633';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 14, y - 66); ctx.quadraticCurveTo(x, y - 46, x + 16, y - 62);
    ctx.stroke();
    ctx.fillStyle = '#5a6b66';
    ctx.beginPath(); ctx.ellipse(x, y - 40, 10, 5, 0, 0, Math.PI * 2); ctx.fill();

    // Head, Ears, Peaceful Eyes & Ushnisha
    ctx.fillStyle = '#4e5d58';
    ctx.beginPath(); ctx.arc(x, y - 88, 16, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y - 104, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x - 18, y - 92, 4, 11); // Left ear
    ctx.fillRect(x + 14, y - 92, 4, 11); // Right ear

    // Serene closed eyes & forehead dot
    ctx.strokeStyle = '#252e2b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(x - 6, y - 89, 3.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 6, y - 89, 3.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = glow > 0.2 ? '#ffd97d' : '#6d7f79';
    ctx.beginPath(); ctx.arc(x, y - 94, 1.8, 0, Math.PI * 2); ctx.fill();
  }

  _drawScroll(ctx, sc, time) {
    const y = sc.y - 34 + Math.sin(time * 4) * 5;
    ctx.fillStyle = 'rgba(110, 220, 255, 0.25)';
    ctx.beginPath(); ctx.arc(sc.x, y, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8d8b5'; ctx.fillRect(sc.x - 12, y - 5, 24, 10);
    ctx.fillStyle = '#8c2d2d'; ctx.fillRect(sc.x - 15, y - 6, 4, 12); ctx.fillRect(sc.x + 11, y - 6, 4, 12);
  }
}
