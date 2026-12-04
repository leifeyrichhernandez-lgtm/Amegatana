import { sfx } from './audio.js';
import { drawNinja } from './enemyArt.js';

export class EnemyManager {
  constructor() {
    this.enemies = [
      this._make('bandit', 720, 482, 580, 780),
      this._make('bandit', 1120, 452, 920, 1190),
      this._make('guard', 1420, 452, 1280, 1520),
      this._make('bandit', 1840, 482, 1680, 2120),
      this._make('guard', 2260, 482, 2100, 2420),
      this._make('bandit', 1400, -188, 1310, 1520),
      this._make('guard', 2120, -428, 2030, 2260),
      this._make('guard', 2840, 462, 2620, 3120),
      this._make('bandit', 3260, 462, 3100, 3480),
      this._make('guard', 3920, 482, 3760, 4240),

      // MINIBOSS 1: Lord Kage (inspireret af Lord Garmadon) bevogter High Jump
      this._make('garmadon', 2740, -552, 2410, 2930),

      // MINIBOSS 2: Kenshi (klassisk samurai) bevogter Dragon Armor
      this._make('samuraiBoss', 4120, 168, 3810, 4390),
    ];
    this.drops = [];
  }

  _make(type, x, y, minX, maxX) {
    const isBoss = type === 'garmadon' || type === 'samuraiBoss';
    const hpMap = { bandit: 3, guard: 5, garmadon: 16, samuraiBoss: 18 };
    const nameMap = {
      garmadon: 'Lord Kage — Four-Armed Warlord',
      samuraiBoss: 'Kenshi — Master of the Crimson Blade',
    };
    return {
      type, x, y, w: isBoss ? 40 : 30, h: isBoss ? 72 : 58,
      vx: 0, facing: -1, minX, maxX,
      hp: hpMap[type], maxHp: hpMap[type],
      bossName: nameMap[type] || '',
      state: 'patrol', timer: 0, cooldown: 0, hurtTimer: 0, anim: 0,
    };
  }

  update(dt, player) {
    const slash = player.getSlashBox();
    const dmg = 1 + player.swordLevel;

    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      e.anim += dt;
      if (e.hurtTimer > 0) e.hurtTimer -= dt;
      if (e.cooldown > 0) e.cooldown -= dt;

      const dx = (player.x + player.w / 2) - (e.x + e.w / 2);
      const dy = Math.abs((player.y + player.h / 2) - (e.y + e.h / 2));
      const dist = Math.abs(dx);
      const isBoss = e.type === 'garmadon' || e.type === 'samuraiBoss';
      const aggroRange = isBoss ? 360 : 240;

      if (slash && !player.hitSet.has(e) &&
          slash.x < e.x + e.w && slash.x + slash.w > e.x &&
          slash.y < e.y + e.h && slash.y + slash.h > e.y) {
        player.hitSet.add(e);
        if ((e.type === 'guard' || e.type === 'samuraiBoss') && e.state === 'patrol' && Math.sign(dx) === e.facing && dist < 95) {
          e.state = 'windup';
          e.timer = 0.25;
          player.vx = -Math.sign(dx) * 230;
          sfx.play('parry');
        } else {
          e.hp -= dmg;
          e.hurtTimer = 0.16;
          e.x += Math.sign(dx) * (isBoss ? -5 : -14);
          e.x = Math.max(e.minX, Math.min(e.maxX, e.x));
          player.shakeTimer = 0.08;
          sfx.play('hit');
          if (e.hp <= 0) {
            const count = isBoss ? 8 : (e.type === 'guard' ? 4 : 2);
            for (let i = 0; i < count; i++) {
              this.drops.push({
                x: e.x + e.w / 2,
                y: e.y + 20,
                vx: (Math.random() - 0.5) * 240,
                vy: -240 - Math.random() * 140,
                val: isBoss ? 15 : 5,
              });
            }
            continue;
          }
        }
      }

      if (e.state === 'windup') {
        e.timer -= dt;
        if (e.timer <= 0) {
          e.state = 'attack';
          e.timer = isBoss ? 0.28 : 0.2;
          sfx.play('slash');
        }
      } else if (e.state === 'attack') {
        e.timer -= dt;
        const reach = isBoss ? 92 : 56;
        if (e.type === 'samuraiBoss') {
          e.x = Math.max(e.minX, Math.min(e.maxX, e.x + e.facing * 260 * dt));
        }
        const hitX = e.facing === 1 ? e.x + e.w - 8 : e.x - reach + 8;
        if (player.x < hitX + reach && player.x + player.w > hitX && dy < 54) {
          player.takeDamage(e.type === 'garmadon' ? 2 : 1, e.facing);
        }
        if (e.timer <= 0) {
          e.state = 'patrol';
          e.cooldown = isBoss ? 0.65 : 0.85;
        }
      } else if (dist < aggroRange && dy < 110) {
        e.facing = Math.sign(dx) || 1;
        const stopDist = isBoss ? 72 : 46;
        if (dist > stopDist) {
          const spd = e.type === 'samuraiBoss' ? 195 : (e.type === 'garmadon' ? 145 : (e.type === 'guard' ? 120 : 145));
          e.x += e.facing * spd * dt;
          e.x = Math.max(e.minX, Math.min(e.maxX, e.x));
        } else if (e.cooldown <= 0) {
          e.state = 'windup';
          e.timer = isBoss ? 0.36 : 0.42;
        }
      } else {
        e.x += e.facing * 55 * dt;
        if (e.x <= e.minX) { e.x = e.minX; e.facing = 1; }
        if (e.x >= e.maxX) { e.x = e.maxX; e.facing = -1; }
      }
    }

    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.vy += 900 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.y > 530) { d.y = 530; d.vx *= 0.7; d.vy = 0; }
      if (Math.abs((player.x + 14) - d.x) < 34 && Math.abs((player.y + 29) - d.y) < 42) {
        player.addFragments(d.val);
        this.drops.splice(i, 1);
      }
    }
  }

  draw(ctx, cameraX, cameraY, player) {
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      const cx = e.x - cameraX + e.w / 2;
      const cy = e.y - cameraY + e.h;

      drawNinja(ctx, e, cx, cy);

      if (e.type === 'garmadon' || e.type === 'samuraiBoss') {
        this._drawBossBar(ctx, e, player);
      } else if (e.hp < e.maxHp) {
        ctx.fillStyle = '#111';
        ctx.fillRect(cx - 18, cy - 72, 36, 5);
        ctx.fillStyle = '#e03131';
        ctx.fillRect(cx - 18, cy - 72, 36 * (e.hp / e.maxHp), 5);
      }
    }

    for (const d of this.drops) {
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath();
      ctx.arc(d.x - cameraX, d.y - cameraY, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawBossBar(ctx, e, player) {
    if (!player || Math.abs(player.x - e.x) > 520 || Math.abs(player.y - e.y) > 260) return;
    const w = 420;
    const x = ctx.canvas.width / 2 - w / 2;
    const y = ctx.canvas.height - 46;
    ctx.fillStyle = 'rgba(10, 12, 16, 0.85)';
    ctx.fillRect(x - 4, y - 22, w + 8, 34);
    ctx.fillStyle = '#ffd43b';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(e.bossName, ctx.canvas.width / 2, y - 7);
    ctx.fillStyle = '#2b2d30';
    ctx.fillRect(x, y, w, 8);
    ctx.fillStyle = e.type === 'garmadon' ? '#9775fa' : '#e03131';
    ctx.fillRect(x, y, w * Math.max(0, e.hp / e.maxHp), 8);
  }
}
