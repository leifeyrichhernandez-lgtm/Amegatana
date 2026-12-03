export class World {
  constructor() {
    this.platforms = [
      // Zone 1-3: Entrance, Pillars & Forest Shrine
      { x: -300, y: 500, w: 1150, h: 450 }, { x: 420, y: 400, w: 160, h: 20 }, { x: 650, y: 310, w: 180, h: 20 },
      { x: 980, y: 470, w: 500, h: 480 }, { x: 1120, y: 360, w: 150, h: 20 },
      { x: 1610, y: 430, w: 140, h: 520 }, { x: 1840, y: 350, w: 170, h: 20 },
      { x: 2110, y: 270, w: 170, h: 20 }, { x: 2400, y: 340, w: 170, h: 20 },
      { x: 2700, y: 480, w: 850, h: 470 }, { x: 2880, y: 370, w: 170, h: 20 }, { x: 3140, y: 280, w: 190, h: 20 },

      // Zone 4-5: High Canopy & Shadow Valley
      { x: 3670, y: 440, w: 230, h: 20 }, { x: 3860, y: 340, w: 160, h: 20 },
      { x: 3650, y: 240, w: 160, h: 20 }, { x: 3900, y: 150, w: 180, h: 20 },
      { x: 4160, y: 180, w: 260, h: 20 }, { x: 4510, y: 280, w: 170, h: 20 },
      { x: 4430, y: 480, w: 1750, h: 470 }, { x: 4950, y: 360, w: 220, h: 20 },
      { x: 5320, y: 290, w: 200, h: 20 }, { x: 5680, y: 370, w: 190, h: 20 },

      // Zone 6-7: Sunken Ravine & Outer Temple Bridge
      { x: 6340, y: 580, w: 320, h: 370 }, { x: 6820, y: 680, w: 920, h: 320 },
      { x: 7020, y: 570, w: 160, h: 20 }, { x: 7280, y: 480, w: 160, h: 20 }, { x: 7540, y: 390, w: 180, h: 20 },
      { x: 7850, y: 460, w: 720, h: 490 }, { x: 8740, y: 420, w: 220, h: 20 }, { x: 9120, y: 350, w: 220, h: 20 },
      { x: 9500, y: 440, w: 1200, h: 510 }, { x: 9850, y: 330, w: 200, h: 20 }, { x: 10200, y: 250, w: 220, h: 20 },
      { x: 10860, y: 440, w: 1600, h: 510 },

      // Zone 8: Vertical Wall-Jump Canyon Shaft!
      { x: 12620, y: 420, w: 220, h: 530 },
      { x: 12960, y: 120, w: 55, h: 440 }, // Right wall to wall-jump off
      { x: 12770, y: 40, w: 55, h: 290 },  // Left wall to wall-jump back!
      { x: 12960, y: -40, w: 260, h: 160 }, // Top ledge after wall-jump climb

      // Zone 9: The Storm Bamboo Sanctum (Massive Final Stretch)
      { x: 13380, y: 140, w: 240, h: 20 },
      { x: 13760, y: 280, w: 260, h: 20 },
      { x: 14180, y: 480, w: 2450, h: 470 },
      { x: 14750, y: 360, w: 240, h: 20 },
      { x: 15200, y: 270, w: 240, h: 20 },
      { x: 15650, y: 320, w: 260, h: 20 }
    ];

    this.statues = [
      { x: 180, y: 500, glow: 0 }, { x: 3320, y: 480, glow: 0 }, { x: 4560, y: 480, glow: 0 },
      { x: 7960, y: 460, glow: 0 }, { x: 11020, y: 440, glow: 0 }, { x: 14320, y: 480, glow: 0 }
    ];

    this.toriiGates = [
      { x: 60, y: 500 }, { x: 2760, y: 480 }, { x: 4490, y: 480 },
      { x: 6890, y: 680 }, { x: 9580, y: 440 }, { x: 14250, y: 480 }, { x: 16500, y: 480 }
    ];

    this.scrolls = [
      { x: 3235, y: 280, ability: 'dash', title: 'Shadow Step (Dash)', collected: false }
    ];

    this.bambooLayers = [
      this._generateBamboo(215, 0.25, '#0b161a', 18),
      this._generateBamboo(175, 0.5, '#112328', 26)
    ];

    this.leaves = Array.from({ length: 38 }, (_, i) => ({
      x: i * 210, y: (i * 73) % 750, speedX: 25 + (i % 4) * 10, speedY: 18 + (i % 3) * 8, phase: i
    }));
  }

  _generateBamboo(count, parallax, color, width) {
    const stalks = [];
    for (let i = 0; i < count; i++) stalks.push({ x: -400 + i * 115 + (i % 3) * 25, w: width + (i % 2) * 6 });
    return { parallax, color, stalks };
  }

  draw(ctx, cameraX, cameraY, viewW, viewH, time) {
    ctx.fillStyle = '#081014'; ctx.fillRect(0, 0, viewW, viewH);

    const moonX = viewW * 0.75 - cameraX * 0.015;
    const moonY = 125 - cameraY * 0.015;
    const moonGrad = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 130);
    moonGrad.addColorStop(0, 'rgba(230, 248, 240, 0.16)'); moonGrad.addColorStop(1, 'rgba(230, 248, 240, 0)');
    ctx.fillStyle = moonGrad; ctx.beginPath(); ctx.arc(moonX, moonY, 130, 0, Math.PI * 2); ctx.fill();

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

    ctx.fillStyle = 'rgba(70, 130, 105, 0.45)';
    this.leaves.forEach((l) => {
      const lx = ((l.x - time * l.speedX - cameraX * 0.7) % (viewW + 200) + (viewW + 200)) % (viewW + 200) - 100;
      const ly = ((l.y + time * l.speedY) % viewH);
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(Math.sin(time * 2 + l.phase) * 0.8);
      ctx.beginPath(); ctx.ellipse(0, 0, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    });

    ctx.save();
    ctx.translate(-cameraX, -cameraY);

    this.toriiGates.forEach((g) => this._drawTorii(ctx, g));
    this.statues.forEach((st) => this._drawStatue(ctx, st));
    this.scrolls.forEach((sc) => { if (!sc.collected) this._drawScroll(ctx, sc, time); });

    this.platforms.forEach((p) => {
      const isSolid = p.h > 30;
      ctx.fillStyle = isSolid ? '#10191c' : '#2a1e17';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = isSolid ? '#213b34' : '#4a3528';
      ctx.fillRect(p.x, p.y, p.w, 6);
    });

    ctx.restore();
  }

  _drawTorii(ctx, g) {
    ctx.fillStyle = '#4a1919';
    ctx.fillRect(g.x - 42, g.y - 135, 10, 135); ctx.fillRect(g.x + 32, g.y - 135, 10, 135);
    ctx.fillStyle = '#632020';
    ctx.fillRect(g.x - 56, g.y - 142, 112, 11); ctx.fillRect(g.x - 46, g.y - 116, 92, 8);
  }

  _drawStatue(ctx, st) {
    const { x, y, glow } = st;
    if (glow > 0) {
      const grad = ctx.createRadialGradient(x, y - 62, 8, x, y - 62, 115);
      grad.addColorStop(0, `rgba(250, 205, 95, ${0.5 * glow})`); grad.addColorStop(1, 'rgba(250, 205, 95, 0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y - 62, 115, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#2d3634'; ctx.fillRect(x - 38, y - 14, 76, 14);
    ctx.fillStyle = '#3f4b48'; ctx.fillRect(x - 32, y - 24, 64, 10);
    ctx.fillStyle = '#485652'; ctx.beginPath(); ctx.ellipse(x, y - 31, 32, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 24, y - 30); ctx.quadraticCurveTo(x - 22, y - 72, x, y - 74);
    ctx.quadraticCurveTo(x + 22, y - 72, x + 24, y - 30); ctx.fill();
    ctx.fillStyle = '#4e5d58'; ctx.beginPath(); ctx.arc(x, y - 88, 16, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y - 104, 7, 0, Math.PI * 2); ctx.fill();
  }

  _drawScroll(ctx, sc, time) {
    const y = sc.y - 34 + Math.sin(time * 4) * 5;
    ctx.fillStyle = 'rgba(110, 220, 255, 0.25)'; ctx.beginPath(); ctx.arc(sc.x, y, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8d8b5'; ctx.fillRect(sc.x - 12, y - 5, 24, 10);
    ctx.fillStyle = '#8c2d2d'; ctx.fillRect(sc.x - 15, y - 6, 4, 12); ctx.fillRect(sc.x + 11, y - 6, 4, 12);
  }
}
