export class World {
  constructor() {
    this.groundY = 500;
    this.platforms = [
      { x: -400, y: 500, w: 2600, h: 200 },
      { x: 420, y: 390, w: 180, h: 20 },
      { x: 700, y: 310, w: 200, h: 20 },
      { x: 1020, y: 380, w: 220, h: 20 }
    ];

    this.statues = [
      { x: 180, y: 500, name: 'Mossy Buddha Statue', glow: 0 }
    ];

    this.bambooLayers = [
      this._generateBamboo(35, 0.25, '#0c171b', 18),
      this._generateBamboo(25, 0.5, '#122429', 26)
    ];
  }

  _generateBamboo(count, parallax, color, width) {
    const stalks = [];
    for (let i = 0; i < count; i++) {
      stalks.push({ x: -300 + i * 110 + (i % 3) * 25, w: width + (i % 2) * 6 });
    }
    return { parallax, color, stalks };
  }

  draw(ctx, cameraX, viewW, viewH) {
    // Moon & Mist
    ctx.fillStyle = '#091115';
    ctx.fillRect(0, 0, viewW, viewH);

    ctx.fillStyle = 'rgba(220, 240, 230, 0.08)';
    ctx.beginPath();
    ctx.arc(viewW * 0.75 - cameraX * 0.05, 130, 65, 0, Math.PI * 2);
    ctx.fill();

    // Parallax Bamboo Forest (Non-interactive background)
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
    ctx.translate(-cameraX, 0);

    // Buddha Statues
    this.statues.forEach((st) => this._drawStatue(ctx, st));

    // Ground & Wooden Platforms
    this.platforms.forEach((p, idx) => {
      ctx.fillStyle = idx === 0 ? '#111a1d' : '#261c16';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = idx === 0 ? '#1e352f' : '#3d2c22';
      ctx.fillRect(p.x, p.y, p.w, 6);
    });

    ctx.restore();
  }

  _drawStatue(ctx, st) {
    const x = st.x;
    const y = st.y;
    if (st.glow > 0) {
      const grad = ctx.createRadialGradient(x, y - 55, 5, x, y - 55, 85);
      grad.addColorStop(0, `rgba(245, 200, 90, ${0.45 * st.glow})`);
      grad.addColorStop(1, 'rgba(245, 200, 90, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y - 55, 85, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pedestal & Sitting Buddha Silhouette (taller than samurai)
    ctx.fillStyle = '#3b4542';
    ctx.fillRect(x - 32, y - 18, 64, 18); // Base
    ctx.beginPath();
    ctx.moveTo(x - 28, y - 18);
    ctx.quadraticCurveTo(x, y - 85, x + 28, y - 18); // Shoulders/legs
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - 78, 15, 0, Math.PI * 2); // Head
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - 93, 6, 0, Math.PI * 2); // Ushnisha bun
    ctx.fill();
  }
}
