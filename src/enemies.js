```javascript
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
      this._make('guard', 4920, 482, 4620, 5220),
      this._make('guard', 6780, 482, 6600, 7120),
      this._make('guard', 7880, 462, 7640, 8450),
      this._make('guard', 10200, 452, 9900, 10800),
      this._make('guard', 12800, 482, 12300, 13200),
      this._make('guard', 15100, 482, 14650, 15650),
      this._make('guard', 17500, 482, 17100, 18100),
      this._make('guard', 20100, 482, 19650, 20700),

      // MINIBOSSER
      this._make('garmadon', 2740, -552, 2410, 2930),
      this._make('samuraiBoss', 4120, 168, 3810, 4390),
      this._make('sasukeBoss', 8220, 138, 7710, 8500),

      // KÆMPE SLUTBOSS (3x SÅ STOR SOM SPILLEREN = 176px høj!)
      this._make('finalBoss', 23350, 364, 22220, 23900)
    ];
    this.drops = [];
    this.finalBossKilled = null;
  }

  _make(type, x, y, minX, maxX) {
    const isFinal = type === 'finalBoss';
    const isBoss = type === 'garmadon' || type === 'samuraiBoss' || type === 'sasukeBoss' || isFinal;
    const hpMap = { bandit: 3, guard: 5, garmadon: 18, samuraiBoss: 20, sasukeBoss: 36, finalBoss: 95 };
    const nameMap = {
      garmadon: 'Lord Kage — Four-Armed Warlord',
      samuraiBoss: 'Kenshi — Master of the Crimson Blade',
      sasukeBoss: 'Uchiha Ren — Heir of the Lightning Blade',
      finalBoss: 'SHOGUN AKUMA — THE COLOSSAL DEMON WARLORD'
    };
    return {
      type, x, y,
      w: isFinal ? 96 : (isBoss ? 38 : 30),
      h: isFinal ? 176 : (isBoss ? 70 : 58),
      vx: 0, facing: -1, minX, maxX,
      hp: hpMap[type], maxHp: hpMap[type],
      bossName: nameMap[type] || '',
      state: 'patrol', timer: 0, cooldown: 0, hurtTimer: 0, anim: 0,
      teleportCd: 0
    };
  }

  update(dt, player) {
    const slash = player.getSlashBox();
    const dmg = 1 + player.swordLevel + (player.hasDualSword ? 2 : 0);

    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      e.anim += dt;
      if (e.hurtTimer > 0) e.hurtTimer -= dt;
      if (e.cooldown > 0) e.cooldown -= dt;
      if (e.teleportCd > 0) e.teleportCd -= dt;

      const dx = (player.x + player.w / 2) - (e.x + e.w / 2);
      const dy = Math.abs((player.y + player.h / 2) - (e.y + e.h / 2));
      const dist = Math.abs(dx);
      const isFinal = e.type === 'finalBoss';
      const isBoss = e.type === 'garmadon' || e.type === 'samuraiBoss' || e.type === 'sasukeBoss' || isFinal;
      const aggroRange = isFinal ? 760 : (isBoss ? 420 : 240);

      if (e.type === 'sasukeBoss' && e.teleportCd <= 0 && dist < 130 && dy < 90 && e.state === 'patrol') {
        e.teleportCd = 3.2;
        const behindX = player.x - player.facing * 75;
        e.x = Math.max(e.minX, Math.min(e.maxX, behindX));
        e.facing = Math.sign((player.x + player.w / 2) - (e.x + e.w / 2)) || 1;
        e.state = 'windup';
        e.timer = 0.24;
      }

      // Træf med pile fra Buen
      for (let i = player.arrows.length - 1; i >= 0; i--) {
        const ar = player.arrows[i];
        if (ar.x > e.x && ar.x < e.x + e.w && ar.y > e.y && ar.y < e.y + e.h) {
          e.hp -= ar.dmg;
          e.hurtTimer = 0.14;
          player.arrows.splice(i, 1);
          sfx.play('hit');
          if (e.hp <= 0) {
            this._onEnemyDefeated(e, player);
            break;
          }
        }
      }
      if (e.hp <= 0) continue;

      // Træf med sværd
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
          e.hurtTimer = 0.14;
          e.x += Math.sign(dx) * (isBoss ? -3 : -14);
          e.x = Math.max(e.minX, Math.min(e.maxX, e.x));
          sfx.play('hit');

          if (e.hp <= 0) {
            this._onEnemyDefeated(e, player);
            continue;
          }
        }
      }

      if (e.state === 'windup') {
        e.timer -= dt;
        if (e.timer <= 0) {
          e.state = 'attack';
          e.timer = isFinal ? 0.42 : (e.type === 'sasukeBoss' ? 0.30 : (isBoss ? 0.28 : 0.2));
          sfx.play('slash');
        }
      } else if (e.state === 'attack') {
        e.timer -= dt;
        const reach = isFinal ? 195 : (e.type === 'sasukeBoss' ? 105 : (isBoss ? 92 : 56));
        if (e.type === 'samuraiBoss') {
          e.x = Math.max(e.minX, Math.min(e.maxX, e.x + e.facing * 260 * dt));
        } else if (e.type === 'sasukeBoss') {
          e.x = Math.max(e.minX, Math.min(e.maxX, e.x + e.facing * 520 * dt));
        } else if (isFinal) {
          e.x = Math.max(e.minX, Math.min(e.maxX, e.x + e.facing * 310 * dt));
        }

        const hitX = e.facing === 1 ? e.x + e.w - 14 : e.x - reach + 14;
        if (player.x < hitX + reach && player.x + player.w > hitX && dy < (isFinal ? 120 : 54)) {
          const hitDmg = (isFinal || e.type === 'garmadon' || e.type === 'sasukeBoss') ? 2 : 1;
          player.takeDamage(hitDmg, e.facing);
        }
        if (e.timer <= 0) {
          e.state = 'patrol';
          e.cooldown = isFinal ? 0.75 : (e.type === 'sasukeBoss' ? 0.42 : (isBoss ? 0.65 : 0.85));
        }
      } else if (dist < aggroRange && dy < (isFinal ? 220 : 120)) {
        e.facing = Math.sign(dx) || 1;
        const stopDist = isFinal ? 160 : (e.type === 'sasukeBoss' ? 145 : (isBoss ? 72 : 46));
        if (dist > stopDist) {
          const spd = isFinal ? 175 : (e.type === 'sasukeBoss' ? 255 : (e.type === 'samuraiBoss' ? 195 : (e.type === 'garmadon' ? 145 : (e.type === 'guard' ? 120 : 145))));
          e.x += e.facing * spd * dt;
          e.x = Math.max(e.minX, Math.min(e.maxX, e.x));
        } else if (e.cooldown <= 0) {
          e.state = 'windup';
          e.timer = isFinal ? 0.48 : (e.type === 'sasukeBoss' ? 0.28 : (isBoss ? 0.36 : 0.42));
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

  _onEnemyDefeated(e, player) {
    if (e.type === 'sasukeBoss') {
      player.unlockDualAmegatana();
    }
    if (e.type === 'finalBoss') {
      this.finalBossKilled = {
        x: e.x + e.w / 2,
        y: e.y + e.h,
        facing: e.facing
      };
    }
    const isBoss = e.type === 'garmadon' || e.type === 'samuraiBoss' || e.type === 'sasukeBoss' || e.type === 'finalBoss';
    const count = isBoss ? 14 : (e.type === 'guard' ? 4 : 2);
    for (let i = 0; i < count; i++) {
      this.drops.push({
        x: e.x + e.w / 2,
        y: e.y + 20,
        vx: (Math.random() - 0.5) * 260,
        vy: -240 - Math.random() * 140,
        val: isBoss ? 25 : 8
      });
    }
  }

  draw(ctx, cameraX, cameraY, player) {
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      const cx = e.x - cameraX + e.w / 2;
      const cy = e.y - cameraY + e.h;

      drawNinja(ctx, e, cx, cy);

      if (e.type === 'garmadon' || e.type === 'samuraiBoss' || e.type === 'sasukeBoss' || e.type === 'finalBoss') {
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
    const rangeX = e.type === 'finalBoss' ? 900 : 560;
    if (!player || Math.abs(player.x - e.x) > rangeX || Math.abs(player.y - e.y) > 320) return;
    const w = e.type === 'finalBoss' ? 560 : 440;
    const x = ctx.canvas.width / 2 - w / 2;
    const y = ctx.canvas.height - 46;
    ctx.fillStyle = 'rgba(10, 12, 16, 0.88)';
    ctx.fillRect(x - 4, y - 22, w + 8, 34);
    ctx.fillStyle = e.type === 'finalBoss' ? '#ff6b6b' : (e.type === 'sasukeBoss' ? '#74c0fc' : '#ffd43b');
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(e.bossName, ctx.canvas.width / 2, y - 7);
    ctx.fillStyle = '#2b2d30';
    ctx.fillRect(x, y, w, 8);
    ctx.fillStyle = e.type === 'finalBoss' ? '#c92a2a' : (e.type === 'sasukeBoss' ? '#339af0' : (e.type === 'garmadon' ? '#9775fa' : '#e03131'));
    ctx.fillRect(x, y, w * Math.max(0, e.hp / e.maxHp), 8);
  }
}
