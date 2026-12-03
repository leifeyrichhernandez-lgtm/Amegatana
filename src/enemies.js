import { drawNinja } from './enemyArt.js';

export class EnemyManager {
  constructor() {
    this.shurikens = [];
    this.smokePuffs = [];
    this.fragments = [];
    this.spawnAll();
  }

  spawnAll() {
    this.shurikens = [];
    this.smokePuffs = [];
    const data = [
      { x: 680, y: 446, type: 'runner', minX: 520, maxX: 780 },
      { x: 1200, y: 416, type: 'runner', minX: 1000, maxX: 1400 },
      { x: 1890, y: 296, type: 'shuriken', minX: 1850, maxX: 1960 },
      { x: 2450, y: 286, type: 'runner', minX: 2410, maxX: 2540 },
      { x: 3000, y: 426, type: 'smoke', minX: 2800, maxX: 3150 },
      { x: 3740, y: 386, type: 'shuriken', minX: 3690, maxX: 3870 },
      { x: 4250, y: 126, type: 'runner', minX: 4180, maxX: 4380 },
      { x: 4850, y: 426, type: 'runner', minX: 4680, maxX: 5050 },
      { x: 5380, y: 236, type: 'shuriken', minX: 5330, maxX: 5490 },
      { x: 5850, y: 426, type: 'smoke', minX: 5600, maxX: 6100 },
      { x: 6460, y: 526, type: 'runner', minX: 6360, maxX: 6620 },
      { x: 7150, y: 626, type: 'smoke', minX: 6900, maxX: 7350 },
      { x: 7580, y: 336, type: 'shuriken', minX: 7550, maxX: 7690 },
      { x: 8300, y: 406, type: 'runner', minX: 8100, maxX: 8520 },
      { x: 8820, y: 366, type: 'shuriken', minX: 8760, maxX: 8920 },
      { x: 9750, y: 386, type: 'smoke', minX: 9550, maxX: 9950 },
      { x: 10280, y: 196, type: 'shuriken', minX: 10220, maxX: 10390 },
      { x: 11400, y: 386, type: 'runner', minX: 11200, maxX: 11650 },
      { x: 11950, y: 386, type: 'smoke', minX: 11750, maxX: 12250 },
      { x: 13850, y: 226, type: 'shuriken', minX: 13800, maxX: 13960 },
      { x: 14650, y: 426, type: 'smoke', minX: 14450, maxX: 14950 },
      { x: 15250, y: 426, type: 'runner', minX: 15050, maxX: 15500 },
      { x: 15750, y: 266, type: 'shuriken', minX: 15700, maxX: 15880 },
      { x: 16050, y: 426, type: 'smoke', minX: 15850, maxX: 16220 }
    ];
    this.enemies = data.map((d) => ({
      ...d, w: 26, h: 54, vx: 0, vy: 0, hp: d.type === 'smoke' ? 3 : 2, facing: -1,
      timer: 0, hurtTimer: 0, slashTimer: 0, vanishTimer: 0, tpCooldown: 0, atkStyle: 0, anim: Math.random() * 6
    }));
  }

  spawnFragments(x, y, count) {
    for (let i = 0; i < count; i++) {
      this.fragments.push({ x, y, vx: (Math.random() - 0.5) * 200, vy: -160 - Math.random() * 140, anim: Math.random() * 5 });
    }
  }

  update(dt, player, platforms) {
    const slashBox = player.getSlashBox();
    this.smokePuffs.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 24; p.life -= dt * 2.5; });
    this.smokePuffs = this.smokePuffs.filter((p) => p.life > 0);

    this.fragments.forEach((f) => {
      f.anim += dt; f.vy += 900 * dt; f.x += f.vx * dt; f.y += f.vy * dt;
      for (const p of platforms) {
        if (f.vy >= 0 && f.x > p.x && f.x < p.x + p.w && f.y >= p.y && f.y - f.vy * dt <= p.y + 14) {
          f.y = p.y; f.vy = 0; f.vx *= 0.6;
        }
      }
      const dx = (player.x + 14) - f.x; const dy = (player.y + 28) - f.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 110) { f.x += (dx / dist) * 340 * dt; f.y += (dy / dist) * 340 * dt; }
      if (dist < 28) { f.collected = true; player.addFragments(1); }
    });
    this.fragments = this.fragments.filter((f) => !f.collected);

    this.enemies.forEach((e) => {
      if (e.hp <= 0) return;
      const dx = (player.x + player.w / 2) - (e.x + e.w / 2);
      if (Math.abs(dx) > 1500) return;

      e.anim += dt;
      if (e.hurtTimer > 0) e.hurtTimer -= dt;
      if (e.timer > 0) e.timer -= dt;
      if (e.slashTimer > 0) e.slashTimer -= dt;
      if (e.tpCooldown > 0) e.tpCooldown -= dt;

      if (e.vanishTimer > 0) {
        e.vanishTimer -= dt;
        if (e.vanishTimer <= 0) {
          e.x = player.x - player.facing * 72; e.y = player.y - 4;
          e.facing = player.facing; e.slashTimer = 0.28; e.atkStyle = (e.atkStyle + 1) % 3;
          this._spawnSmoke(e.x + 13, e.y + 27, 12);
        }
        return;
      }

      const dy = Math.abs((player.y + player.h / 2) - (e.y + e.h / 2));
      const dist = Math.abs(dx);

      if (e.hurtTimer > 0.1) {
        e.x += e.vx * dt;
      } else if (e.type === 'smoke') {
        if (dist < 320 && dy < 110 && e.tpCooldown <= 0 && player.onGround) {
          this._spawnSmoke(e.x + 13, e.y + 27, 12);
          e.vanishTimer = 0.45; e.tpCooldown = 3.5; return;
        }
        e.facing = dx > 0 ? 1 : -1;
        e.vx = dist < 260 && dist > 40 ? e.facing * 255 : 0;
        if (dist <= 55 && e.timer <= 0) { e.slashTimer = 0.28; e.timer = 1.0; e.atkStyle = (e.atkStyle + 1) % 3; }
        e.x += e.vx * dt;
      } else if (e.type === 'runner') {
        if (dist < 310 && dy < 95) {
          e.facing = dx > 0 ? 1 : -1;
          e.vx = dist > 44 ? e.facing * 245 : 0;
          if (dist <= 58 && e.timer <= 0) {
            e.slashTimer = 0.28; e.timer = 1.1; e.atkStyle = (e.atkStyle + 1) % 3;
            if (e.atkStyle === 1 && e.vy === 0) e.vy = -340; // Shinobi leap-slash!
            if (e.atkStyle === 2) e.vx = e.facing * 380; // Low dash-sweep!
          }
        } else {
          e.vx = e.facing * 95;
          if (e.x <= e.minX) e.facing = 1;
          if (e.x >= e.maxX) e.facing = -1;
        }
        e.x += e.vx * dt;
      } else if (e.type === 'shuriken') {
        e.facing = dx > 0 ? 1 : -1;
        if (dist < 460 && dy < 160 && e.timer <= 0) {
          e.timer = 2.1; e.atkStyle = (e.atkStyle + 1) % 3;
          if (e.atkStyle === 0) {
            this.shurikens.push({ x: e.x + 13, y: e.y + 20, vx: e.facing * 420, vy: 0, rot: 0, life: 3 });
          } else if (e.atkStyle === 1) {
            // 3-Shuriken Shinobi Fan Throw!
            [-95, 0, 95].forEach((vy) => this.shurikens.push({ x: e.x + 13, y: e.y + 20, vx: e.facing * 380, vy, rot: 0, life: 3 }));
          } else {
            e.vy = -380; // Jump throw!
            this.shurikens.push({ x: e.x + 13, y: e.y + 12, vx: e.facing * 410, vy: 50, rot: 0, life: 3 });
          }
        }
      }

      e.vy += 1500 * dt; e.y += e.vy * dt;
      for (const p of platforms) {
        if (e.vy >= 0 && e.x + e.w > p.x && e.x < p.x + p.w && e.y + e.h >= p.y && e.y + e.h - e.vy * dt <= p.y + 14) {
          e.y = p.y - e.h; e.vy = 0;
        }
      }

      if (slashBox && !player.hitSet.has(e) && this._overlap(slashBox, e)) {
        player.hitSet.add(e);
        e.hp -= player.swordLevel + 1;
        e.hurtTimer = 0.25; e.vx = player.facing * 250; player.shakeTimer = 0.08;
        if (player.attackDir === 'down') player.vy = -570;
        if (e.hp <= 0) {
          this._spawnSmoke(e.x + 13, e.y + 27, 12);
          this.spawnFragments(e.x + 13, e.y + 25, e.type === 'smoke' ? 4 : 2); // Fewer fragments dropped!
        }
      }

      if (e.hp > 0 && this._overlap(player, e)) player.takeDamage(1, e.x < player.x ? 1 : -1);
    });

    this.shurikens.forEach((s) => {
      s.x += s.vx * dt; s.y += (s.vy || 0) * dt; s.rot += dt * 18; s.life -= dt;
      const box = { x: s.x - 8, y: s.y - 8, w: 16, h: 16 };
      if (slashBox && this._overlap(slashBox, box)) { s.life = 0; player.shakeTimer = 0.05; }
      else if (s.life > 0 && this._overlap(player, box)) { s.life = 0; player.takeDamage(1, s.vx > 0 ? 1 : -1); }
    });
    this.shurikens = this.shurikens.filter((s) => s.life > 0);
  }

  _spawnSmoke(x, y, count) {
    for (let i = 0; i < count; i++) this.smokePuffs.push({ x, y, vx: (Math.random() - 0.5) * 150, vy: (Math.random() - 0.5) * 150, r: 8, life: 1 });
  }

  _overlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  draw(ctx, cameraX, cameraY) {
    this.enemies.forEach((e) => { if (e.hp > 0) drawNinja(ctx, e, cameraX, cameraY); });
    this.fragments.forEach((f) => {
      const hover = Math.sin(f.anim * 6) * 2.5;
      ctx.save(); ctx.translate(f.x - cameraX, f.y - 6 + hover - cameraY);
      ctx.fillStyle = '#74c0fc';
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(4, 0); ctx.lineTo(0, 6); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e7f5ff'; ctx.fillRect(-1, -2, 2, 4); ctx.restore();
    });
    this.smokePuffs.forEach((p) => {
      ctx.fillStyle = `rgba(30, 42, 52, ${p.life * 0.85})`;
      ctx.beginPath(); ctx.arc(p.x - cameraX, p.y - cameraY, p.r, 0, Math.PI * 2); ctx.fill();
    });
    this.shurikens.forEach((s) => {
      ctx.save(); ctx.translate(s.x - cameraX, s.y - cameraY); ctx.rotate(s.rot);
      ctx.fillStyle = '#dce8f0'; ctx.fillRect(-8, -2, 16, 4); ctx.fillRect(-2, -8, 4, 16); ctx.restore();
    });
  }
}
