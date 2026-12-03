export class World {
  constructor() {
    this.platforms = [
      { x: -300, y: 500, w: 1800, h: 300 },
      { x: 420, y: 390, w: 180, h: 20 },
      { x: 680, y: 300, w: 200, h: 20 },
      { x: 960, y: 230, w: 220, h: 20 },
      { x: 1650, y: 550, w: 900, h: 300 } // Platform efter en kløft
    ];

    this.statues = [
      { x: 180, y: 500, name: 'Mossy Buddha Statue', glow: 0 }
    ];

    this.scrolls = [
      { x: 1060, y: 230, ability: 'dash', title: 'Shadow Step (Dash)', collected: false }
    ];

    this.bambooLayers = [
      this._generateBamboo(45, 0.25, '#0c171b', 18),
      this._generateBamboo(35, 0.5, '#122429', 26)
    ];
  }

  _generateBamboo(count, parallax, color, width) {
    const stalks = [];
    for (let i = 0; i < count; i++) {
      stalks.push({ x: -400 + i * 110 + (i % 3) * 25, w: width + (i % 2) * 6 });
    }
    return { parallax, color, stalks };
  }

  draw(ctx, cameraX, cameraY, viewW, viewH, time) {
    ctx.fillStyle = '#091115';
    ctx.fillRect(0, 0, viewW, viewH);

    // Moon
    ctx.fillStyle = 'rgba(220, 240, 230, 0.08)';
    ctx.beginPath();
    ctx.arc(viewW * 0.75 - cameraX * 0.04, 130 - cameraY * 0.04, 65, 0, Math.PI * 2);
    ctx.fill();

    // Parallax Bamboo Forest
    this.bambooLayers.forEach((layer) => {
      ctx.fillStyle = layer.color;
      layer.stalks.forEach((s) => {
        const sx = s.x - cameraX * layer.parallax;
        if (sx + s.w < -50 || sx > viewW + 50) return;
        ctx.fillRect(sx, 0, s.w, viewH);
        ctx.fillStyle = '#070d10';
        for (let y = 40; y < viewH; y += 95) {
          ctx.fillRect(sx - 2, y, s.w + 4, 4);
        }
        ctx.fillStyle = layer.color;
      });
    });

    ctx.save();
    ctx.translate(-cameraX, -cameraY);

    this.statues.forEach((st) => this._drawStatue(ctx, st));
    this.scrolls.forEach((sc) => { if (!sc.collected) this._drawScroll(ctx, sc, time); });

    // Ground & Wooden Platforms
    this.platforms.forEach((p) => {
      const isGround = p.h > 50;
      ctx.fillStyle = isGround ? '#111a1d' : '#261c16';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = isGround ? '#1e352f' : '#3d2c22';
      ctx.fillRect(p.x, p.y, p.w, 6);
    });

    ctx.restore();
  }

  _drawStatue(ctx, st) {
    const { x, y, glow } = st;
    if (glow > 0) {
      const grad = ctx.createRadialGradient(x, y - 55, 5, x, y - 55, 85);
      grad.addColorStop(0, `rgba(245, 200, 90, ${0.45 * glow})`);
      grad.addColorStop(1, 'rgba(245, 200, 90, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y - 55, 85, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#3b4542';
    ctx.fillRect(x - 32, y - 18, 64, 18);
    ctx.beginPath();
    ctx.moveTo(x - 28, y - 18);
    ctx.quadraticCurveTo(x, y - 85, x + 28, y - 18);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - 78, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - 93, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawScroll(ctx, sc, time) {
    const hover = Math.sin(time * 4) * 5;
    const y = sc.y - 34 + hover;
    ctx.fillStyle = 'rgba(110, 220, 255, 0.25)';
    ctx.beginPath();
    ctx.arc(sc.x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e8d8b5';
    ctx.fillRect(sc.x - 12, y - 5, 24, 10);
    ctx.fillStyle = '#8c2d2d';
    ctx.fillRect(sc.x - 15, y - 6, 4, 12);
    ctx.fillRect(sc.x + 11, y - 6, 4, 12);
  }
}
