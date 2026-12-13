import { sfx } from './audio.js';
import { drawNinja } from './enemyArt.js';

export class EnemyManager {
  constructor() {
    this.enemies = [
      // Mange flere fjender rundt på hele banen
      this._make('bandit', 660, 482, 540, 780),
      this._make('bandit', 980, 452, 880, 1180),
      this._make('guard', 1360, 452, 1250, 1520),
      this._make('bandit', 1780, 482, 1650, 2050),
      this._make('guard', 2180, 482, 2020, 2420),
      this._make('bandit', 1400, -188, 1310, 1520),
      this._make('guard', 2120, -428, 2030, 2260),
      this._make('guard', 2780, 462, 2580, 3050),
      this._make('bandit', 3180, 462, 3020, 3480),
      this._make('guard', 3780, 482, 3600, 4050),
      this._make('shadowNinja', 4180, 482, 3950, 4440),
      this._make('bandit', 4750, 482, 4600, 5050),
      this._make('guard', 5180, 482, 4950, 5480),
      this._make('bandit', 5820, 442, 5630, 6060),
      this._make('shadowNinja', 5850, 1022, 5760, 5920),
      this._make('guard', 6740, 482, 6580, 7060),
      this._make('bandit', 7180, 482, 6980, 7460),
      this._make('guard', 7820, 462, 7620, 8200),
      this._make('shadowNinja', 8320, 462, 8050, 8580),
      this._make('bandit', 8920, 482, 8740, 9320),
      this._make('shadowNinja', 9450, 482, 9150, 9740),
      this._make('guard', 10150, 452, 9900, 10550),
      this._make('bandit', 10680, 452, 10400, 10860),
      this._make('guard', 11250, 482, 11020, 11650),
      this._make('shadowNinja', 11820, 482, 11550, 12060),
      this._make('guard', 12550, 482, 12220, 12950),
      this._make('bandit', 13080, 482, 12850, 13280),
      this._make('shadowNinja', 13750, 442, 13440, 14120),
      this._make('guard', 14250, 442, 13950, 14460),
      this._make('bandit', 14850, 482, 14620, 15250),
      this._make('guard', 15420, 482, 15150, 15720),
      this._make('bandit', 16150, 452, 15880, 16520),
      this._make('shadowNinja', 16680, 452, 16400, 16920),
      this._make('guard', 17350, 482, 17080, 17750),
      this._make('bandit', 17920, 482, 17650, 18200),
      this._make('shadowNinja', 18650, 442, 18360, 19020),
      this._make('guard', 19180, 442, 18900, 19440),
      this._make('guard', 19950, 482, 19600, 20380),
      this._make('bandit', 20520, 482, 20250, 20760),
      this._make('shadowNinja', 21250, 462, 20920, 21620),
      this._make('guard', 21780, 462, 21500, 22020),

      // MINIBOSSER
      this._make('garmadon', 2740, -552, 2410, 2930),
      this._make('samuraiBoss', 4120, 168, 3810, 4390),
      this._make('sasukeBoss', 8220, 138, 7710, 8500),

      // ELITE-LIVVAGTER INDE I BORGEN OMKRING SLUTBOSSEN
      this._make('guard', 22620, 482, 22420, 22950),
      this._make('shadowNinja', 22920, 482, 22650, 23250),
      this._make('guard', 23680, 482, 23350, 23980),
      this._make('shadowNinja', 23920, 482, 23600, 24100),

      // KÆMPE SLUTBOSS (3x så stor + 3 forskellige angreb)
      this._make('finalBoss', 23450, 364, 22420, 24060)
    ];
    this.drops = new Array();
    this.bossWaves = new Array();
    this.finalBossKilled = null;
  }

  _make(type, x, y, minX, maxX) {
    const isFinal = type === 'finalBoss';
    const isBoss = type === 'garmadon' || type === 'samuraiBoss' || type === 'sasukeBoss' || isFinal;
    const hpMap = { bandit: 3, guard: 5, shadowNinja: 6, garmadon: 18, samuraiBoss: 20, sasukeBoss: 36, finalBoss: 145 };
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
      state: 'patrol', attackKind: 0, timer: 0, cooldown: 0, hurtTimer: 0, anim: 0, teleportCd: 0
    };
  }

  update(dt, player) {
    const slash = player.getSlashBox();
    const heavyBonus = player.comboStep === 3 ? 2 : 0;
    const dmg = 1 + player.swordLevel + (player.hasDualSword ? 2 : 0) + heavyBonus;

    // Opdater slutbossens chokbølger & ildkugler
    for (let i = this.bossWaves.length - 1; i >= 0; i--) {
      const wv = this.bossWaves[i];
      wv.x += wv.vx * dt;
      wv.life -= dt;
      if (Math.abs((player.x + 14) - wv.x) < wv.r && Math.abs((player.y + 42) - wv.y) < wv.h) {
        player.takeDamage(2, Math.sign(wv.vx) || 1);
      }
      if (wv.life <= 0) this.bossWaves.splice(i, 1);
    }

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
      const aggroRange = isFinal ? 950 : (isBoss ? 420 : (e.type === 'shadowNinja' ? 290 : 240));

      if ((e.type === 'sasukeBoss' || e.type === 'shadowNinja') && e.teleportCd <= 0 && dist < 175 && dy < 95 && e.state === 'patrol') {
        e.teleportCd = e.type === 'shadowNinja' ? 2.6 : 3.0;
        const behindX = player.x - player.facing * 52;
        e.x = Math.max(e.minX, Math.min(e.maxX, behindX));
        e.facing = Math.sign((player.x + player.w / 2) - (e.x + e.w / 2)) || 1;
        e.state = 'windup';
        e.timer = e.type === 'shadowNinja' ? 0.28 : 0.24;
      }

      for (let i = player.arrows.length - 1; i >= 0; i--) {
        const ar = player.arrows[i];
        if (ar.x > e.x && ar.x < e.x + e.w && ar.y > e.y && ar.y < e.y + e.h) {
          e.hp -= ar.dmg;
          e.hurtTimer = 0.14;
          player.arrows.splice(i, 1);
          sfx.play('hit');
          if (e.hp <= 0) { this._onEnemyDefeated(e, player); break; }
        }
      }
      if (e.hp <= 0) continue;

      if (slash && !player.hitSet.has(e) &&
          slash.x < e.x + e.w && slash.x + slash.w > e.x &&
          slash.y < e.y + e.h && slash.y + slash.h > e.y) {
        player.hitSet.add(e);
        if ((e.type === 'guard' || e.type === 'samuraiBoss') && e.state === 'patrol' && Math.sign(dx) === e.facing && dist < 95) {
          e.state = 'windup'; e.timer = 0.25; player.vx = -Math.sign(dx) * 230; sfx.play('parry');
        } else {
          e.hp -= dmg;
          e.hurtTimer = 0.14;
          e.x += Math.sign(dx) * (isBoss ? -3 : (player.comboStep === 3 ? -22 : -14));
          e.x = Math.max(e.minX, Math.min(e.maxX, e.x));
          sfx.play('hit');
          if (e.hp <= 0) { this._onEnemyDefeated(e, player); continue; }
        }
      }

      if (e.state === 'windup') {
        e.timer -= dt;
        if (e.timer <= 0) {
          e.state = 'attack';
          e.timer = isFinal ? 0.36 : (e.type === 'sasukeBoss' ? 0.30 : (isBoss ? 0.28 : 0.2));
          sfx.play('slash');
          // Slutbossens 3 forskellige angreb!
          if (isFinal) {
            if (e.attackKind === 1) {
              // Angreb 2: Jordskælvs-slam der sender chokbølger til begge sider
              this.bossWaves.push({ kind: 'quake', x: e.x + e.w / 2, y: 525, vx: -460, r: 24, h: 36, life: 1.8 });
              this.bossWaves.push({ kind: 'quake', x: e.x + e.w / 2, y: 525, vx: 460, r: 24, h: 36, life: 1.8 });
            } else if (e.attackKind === 2) {
              // Angreb 3: Dæmonisk ildbølge fremad
              this.bossWaves.push({ kind: 'fire', x: e.x + e.w / 2 + e.facing * 50, y: 470, vx: e.facing * 580, r: 26, h: 55, life: 1.6 });
            }
          }
        }
      } else if (e.state === 'attack') {
        e.timer -= dt;
        const reach = isFinal ? 205 : (e.type === 'sasukeBoss' ? 105 : (isBoss ? 92 : 58));
        if (e.type === 'samuraiBoss') e.x = Math.max(e.minX, Math.min(e.maxX, e.x + e.facing * 260 * dt));
        else if (e.type === 'sasukeBoss') e.x = Math.max(e.minX, Math.min(e.maxX, e.x + e.facing * 520 * dt));
        else if (isFinal && e.attackKind === 0) e.x = Math.max(e.minX, Math.min(e.maxX, e.x + e.facing * 430 * dt));

        const hitX = e.facing === 1 ? e.x + e.w - 14 : e.x - reach + 14;
        if (player.x < hitX + reach && player.x + player.w > hitX && dy < (isFinal ? 125 : 54)) {
          const hitDmg = (isFinal || e.type === 'garmadon' || e.type === 'sasukeBoss') ? 2 : 1;
          player.takeDamage(hitDmg, e.facing);
        }
        if (e.timer <= 0) {
          e.state = 'patrol';
          if (isFinal) e.attackKind = (e.attackKind + 1) % 3;
          e.cooldown = isFinal ? 0.48 : (e.type === 'sasukeBoss' ? 0.42 : (isBoss ? 0.65 : 0.78));
        }
      } else if (dist < aggroRange && dy < (isFinal ? 240 : 120)) {
        e.facing = Math.sign(dx) || 1;
        const stopDist = isFinal ? (e.attackKind === 2 ? 360 : 175) : (e.type === 'sasukeBoss' ? 145 : (isBoss ? 72 : 46));
        if (dist > stopDist) {
          const spd = isFinal ? 215 : (e.type === 'sasukeBoss' ? 255 : (e.type === 'shadowNinja' ? 185 : (e.type === 'samuraiBoss' ? 195 : (e.type === 'garmadon' ? 145 : (e.type === 'guard' ? 120 : 150)))));
          e.x += e.facing * spd * dt;
          e.x = Math.max(e.minX, Math.min(e.maxX, e.x));
        } else if (e.cooldown <= 0) {
          e.state = 'windup';
          e.timer = isFinal ? 0.36 : (e.type === 'sasukeBoss' ? 0.28 : (isBoss ? 0.36 : 0.38));
        }
      } else {
        e.x += e.facing * 55 * dt;
        if (e.x <= e.minX) { e.x = e.minX; e.facing = 1; }
        if (e.x >= e.maxX) { e.x = e.maxX; e.facing = -1; }
      }
    }

    for (let i = this.drops.length - 1; i >= 0; i--) {
const d = this.drops[i];
d.vy += 900 * dt; d.x += d.vx * dt; d.y += d.vy * dt;
if (d.y > 530 && d.y < 600) { d.y = 530; d.vx *= 0.7; d.vy = 0; }
if (d.y > 1070) { d.y = 1070; d.vx *= 0.7; d.vy = 0; }
if (Math.abs((player.x + 14) - d.x) < 34 && Math.abs((player.y + 29) - d.y) < 42) {
player.addFragments(d.val);
this.drops.splice(i, 1);
}
}
}
_onEnemyDefeated(e, player) {
if (e.type === 'sasukeBoss') player.unlockDualAmegatana();
if (e.type === 'finalBoss') this.finalBossKilled = { x: e.x + e.w / 2, y: e.y + e.h, facing: e.facing };
const isBoss = e.type === 'garmadon' || e.type === 'samuraiBoss' || e.type === 'sasukeBoss' || e.type === 'finalBoss';
const count = isBoss ? 14 : (e.type === 'guard' || e.type === 'shadowNinja' ? 4 : 2);
for (let i = 0; i < count; i++) {
this.drops.push({ x: e.x + e.w / 2, y: e.y + 20, vx: (Math.random() - 0.5) * 260, vy: -240 - Math.random() * 140, val: isBoss ? 25 : 8 });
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
// Tegn slutbossens chokbølger & ildkugler
for (const wv of this.bossWaves) {
const wx = wv.x - cameraX;
const wy = wv.y - cameraY;
if (wv.kind === 'quake') {
ctx.fillStyle = '#adb5bd';
ctx.beginPath(); ctx.moveTo(wx - 18, wy + 15); ctx.lineTo(wx, wy - 24); ctx.lineTo(wx + 18, wy + 15); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#ff6b6b';
ctx.fillRect(wx - 12, wy + 10, 24, 5);
} else {
ctx.fillStyle = 'rgba(255, 80, 30, 0.35)';
ctx.beginPath(); ctx.arc(wx, wy, 32, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = '#ff922b';
ctx.beginPath(); ctx.arc(wx, wy, 18, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = '#ffe066';
ctx.beginPath(); ctx.arc(wx, wy, 9, 0, Math.PI * 2); ctx.fill();
}
}
for (const d of this.drops) {
ctx.fillStyle = '#ffd43b';
ctx.beginPath(); ctx.arc(d.x - cameraX, d.y - cameraY, 4.5, 0, Math.PI * 2); ctx.fill();
}
}
_drawBossBar(ctx, e, player) {
const rangeX = e.type === 'finalBoss' ? 1100 : 560;
if (!player || Math.abs(player.x - e.x) > rangeX || Math.abs(player.y - e.y) > 340) return;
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
