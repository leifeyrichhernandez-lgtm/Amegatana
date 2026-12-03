export class EnemyManager {
  constructor() {
    this.shurikens = [];
    this.spawnAll();
  }

  spawnAll() {
    this.shurikens = [];
    const data = [
      { x: 680, y: 446, type: 'runner', minX: 520, maxX: 780 },
      { x: 1200, y: 416, type: 'runner', minX: 1000, maxX: 1400 },
      { x: 1890, y: 296, type: 'shuriken', minX: 1850, maxX: 1960 },
      { x: 2450, y: 286, type: 'runner', minX: 2410, maxX: 2540 },
      { x: 3000, y: 426, type: 'runner', minX: 2800, maxX: 3150 },
      { x: 3740, y: 386, type: 'shuriken', minX: 3690, maxX: 3870 },
      { x: 4250, y: 126, type: 'runner', minX: 4180, maxX: 4380 }, // High tower ninja
      { x: 4700, y: 426, type: 'runner', minX: 4480, maxX: 4850 },
      { x: 5100, y: 426, type: 'shuriken', minX: 4950, maxX: 5250 },
      { x: 5650, y: 426, type: 'runner', minX: 5450, maxX: 5900 }
    ];
    this.enemies = data.map((d) => ({
      ...d, spawnX: d.x, spawnY: d.y, w: 26, h: 54, vx: 0, vy: 0,
      hp: 2, maxHp: 2, facing: -1, state: 'patrol', timer: 0, hurtTimer: 0, anim: Math.random() * 6
    }));
  }

  update(dt, player, platforms) {
    const slashBox = player.getSlashBox();

    this.enemies.forEach((e) => {
      if (e.hp <= 0) return;
      e.anim += dt;
      if (e.hurtTimer > 0) e.hurtTimer -= dt;
      if (e.timer > 0) e.timer -= dt;

      const dx = (player.x + player.w / 2) - (e.x + e.w / 2);
      const dy = Math.abs((player.y + player.h / 2) - (e.y + e.h / 2));
      const dist = Math.abs(dx);

      if (e.hurtTimer > 0.1) {
        e.x += e.vx * dt;
      } else if (e.type === 'runner') {
        if (dist < 280 && dy < 90) {
          e.facing = dx > 0 ? 1 : -1;
          e.vx = dist > 38 ? e.facing * 230 : 0;
        } else {
          e.vx = e.facing * 95;
          if (e.x <= e.minX) e.facing = 1;
          if (e.x >= e.maxX) e.facing = -1;
        }
        e.x += e.vx * dt;
      } else if (e.type === 'shuriken') {
        e.facing = dx > 0 ? 1 : -1;
        if (dist < 440 && dy < 140 && e.timer <= 0) {
          e.timer = 2.1;
          this.shurikens.push({ x: e.x + e.w / 2, y: e.y + 22, vx: e.facing * 390, rot: 0, life: 3 });
        }
      }

      // Gravity & Platform snap
      e.vy += 1500 * dt;
      e.y += e.vy * dt;
      for (const p of platforms) {
        if (e.vy >= 0 && e.x + e.w > p.x && e.x < p.x + p.w && e.y + e.h >= p.y && e.y + e.h - e.vy * dt <= p.y + 14) {
          e.y = p.y - e.h; e.vy = 0;
        }
      }

      // Player Slash Hits Ninja
      if (slashBox && !player.hitSet.has(e) && this._overlap(slashBox, e)) {
        player.hitSet.add(e);
        e.hp -= player.swordLevel === 0 ? 1 : 2;
        e.hurtTimer = 0.25;
        e.vx = player.facing * 240;
        player.shakeTimer = 0.08;
        if (player.attackDir === 'down') player.vy = -560; // Pogo bounce!
      }

      // Ninja Touches Player
      if (e.hp > 0 && this._overlap(player, e)) {
        player.takeDamage(1, e.x < player.x ? 1 : -1);
      }
    });

    // Update Shurikens
    this.shurikens.forEach((s) => {
      s.x += s.vx * dt; s.rot += dt * 18; s.life -= dt;
      const box = { x: s.x - 8, y: s.y - 8, w: 16, h: 16 };
      if (slashBox && this._overlap(slashBox, box)) {
        s.life = 0; player.shakeTimer = 0.05; // Deflected!
      } else if (s.life > 0 && this._overlap(player, box)) {
        s.life = 0; player.takeDamage(1, s.vx > 0 ? 1 : -1);
      }
    });
    this.shurikens = this.shurikens.filter((s) => s.life > 0);
  }

  _overlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  draw(ctx, cameraX, cameraY) {
    this.enemies.forEach((e) => {
      if (e.hp <= 0) return;
      const cx = e.x - cameraX + e.w / 2;
      const cy = e.y - cameraY + e.h;
      const stride = Math.abs(e.vx) > 10 ? Math.sin(e.anim * 16) * 7 : 0;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(e.facing, 1);

      // Shinobi Body & Legs
      ctx.fillStyle = e.hurtTimer > 0.12 ? '#ffffff' : '#13171c';
      ctx.fillRect(-8 + stride, -18, 6, 18);
      ctx.fillRect(2 - stride, -18, 6, 18);
      ctx.fillRect(-9, -40, 18, 24);
      ctx.beginPath(); ctx.arc(0, -45, 9, 0, Math.PI * 2); ctx.fill();

      // Headband & Glowing Eyes (Red = Runner, Purple = Shuriken)
      ctx.fillStyle = e.type === 'runner' ? '#b82828' : '#7b32a8';
      ctx.fillRect(-9, -49, 18, 4);
      ctx.fillStyle = e.type === 'runner' ? '#ff4d4d' : '#d67aff';
      ctx.fillRect(2, -46, 5, 2.5);

      // Ninja Tanto Blade
      ctx.fillStyle = '#9aa8b0';
      ctx.fillRect(8, -28, 20, 3);
      ctx.restore();
    });

    // Draw Spinning Shurikens
    this.shurikens.forEach((s) => {
      ctx.save();
      ctx.translate(s.x - cameraX, s.y - cameraY);
      ctx.rotate(s.rot);
      ctx.fillStyle = '#c8d6de';
      ctx.fillRect(-8, -2, 16, 4);
      ctx.fillRect(-2, -8, 4, 16);
      ctx.restore();
    });
  }
}
