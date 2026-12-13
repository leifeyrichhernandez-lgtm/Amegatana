import { drawSamurai } from './playerArt.js';
import { sfx } from './audio.js';

export const HATS = [
  { name: 'Straw Kasa', cost: 0 },
  { name: 'Crimson Jingasa', cost: 100 },
  { name: 'Shadow Ronin Hat', cost: 250 },
  { name: 'Golden Kabuto', cost: 500 }
];

export const OUTFITS = [
  { name: 'Midnight Shinobi', cost: 0 },
  { name: 'Crimson Ronin', cost: 150 },
  { name: 'Azure Daimyo', cost: 300 },
  { name: 'Imperial Gold', cost: 600 }
];

export class Player {
  constructor(x, y) {
    this.spawnX = x; this.spawnY = y;
    this.x = x; this.y = y; this.w = 28; this.h = 58;
    this.vx = 0; this.vy = 0; this.facing = 1;
    this.onGround = false; this.onWall = 0; this.wallJumpLock = 0;
    this.runTime = 0; this.isNarutoRunning = false; this.landSquash = 0;

    this.maxHp = 5; this.hp = 5; this.invulnTimer = 0;
    this.swordLevel = 0;
    this.swordNames = [
      'Rusty Amegatana',
      'Amegatana',
      'Polished Amegatana',
      'Golden Amegatana',
      'Awakened Amegatana'
    ];
    this.swordCosts = new Array(50, 150, 400, 800);
    this.hasDualSword = false;
    this.hasBow = false;
    this.arrows = new Array();

    this.hatIndex = 0;
    this.unlockedHats = [true, false, false, false];
    this.outfitIndex = 0;
    this.unlockedOutfits = [true, false, false, false];

    this.fragments = 0; this.explainedFragments = false;

    this.abilities = { dash: false, highJump: false, armor: false };
    this.dashTimer = 0; this.dashCooldown = 0;
    this.afterimages = new Array();
    this.shadowSmoke = new Array();

    this.attackTimer = 0; this.attackDuration = 0.30; this.attackDir = 'forward';
    this.comboStep = 0; this.comboResetTimer = 0;
    this.hitSet = new Set();
    this.shakeTimer = 0; this.animTime = 0;
    this.isMeditating = false; this.readingLore = false;
    this.resetGate = false;
    this.bannerText = ''; this.bannerTimer = 0;
  }

  addFragments(amount) {
    this.fragments += amount; sfx.play('pickup');
    if (!this.explainedFragments) {
      this.explainedFragments = true;
      this.bannerText = 'Sword Fragment! Bring fragments to the Master Blacksmith to reforge the Amegatana.';
      this.bannerTimer = 5.0;
    }
  }

  unlockDualAmegatana() {
    this.hasDualSword = true;
    this.attackDuration = 0.24;
    this.bannerText = 'Boss Defeated! Unlocked: Dual Amegatana (Twin Blades + Bonus Damage)!';
    this.bannerTimer = 6.0;
  }

  getSlashBox() {
    if (this.hasBow || this.attackTimer <= 0) return null;
    const isHeavy = this.comboStep === 3;
    const extra = (isHeavy ? 28 : (this.comboStep === 2 ? 16 : 0)) + this.swordLevel * 6 + (this.hasDualSword ? 16 : 0);
    if (this.attackDir === 'up') return { x: this.x - 20, y: this.y - 54, w: 68, h: 58 };
    if (this.attackDir === 'down') return { x: this.x - 20, y: this.y + 44, w: 68, h: 58 };
    return { x: this.facing === 1 ? this.x + 18 : this.x - (68 + extra), y: this.y - 6, w: 68 + extra, h: 62 };
  }

  takeDamage(amount, pushDir) {
    if (this.invulnTimer > 0 || this.dashTimer > 0) return;
    this.hp -= amount; this.invulnTimer = 1.0; this.shakeTimer = 0.14;
    this.vx = pushDir * 280; this.vy = -260; this.runTime = 0; sfx.play('parry');
    if (this.hp <= 0) {
      this.hp = this.maxHp; this.x = this.spawnX; this.y = this.spawnY; this.vx = 0; this.vy = 0;
      this.resetGate = true;
      this.bannerText = 'Awakened at Buddha Statue'; this.bannerTimer = 2.5;
    }
  }

  update(dt, input, world) {
    this.animTime += dt;
    if (this.attackTimer > 0) this.attackTimer -= dt;
    if (this.wallJumpLock > 0) this.wallJumpLock -= dt;
    if (this.comboResetTimer > 0) this.comboResetTimer -= dt; else this.comboStep = 0;
    if (this.dashCooldown > 0) this.dashCooldown -= dt;
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.shakeTimer > 0) this.shakeTimer -= dt;
    if (this.bannerTimer > 0) this.bannerTimer -= dt;
    if (this.landSquash > 0) this.landSquash = Math.max(0, this.landSquash - dt * 5);

    this.afterimages.forEach((a) => (a.alpha -= dt * 3.8));
    this.afterimages = this.afterimages.filter((a) => a.alpha > 0);
    this.shadowSmoke.forEach((s) => { s.x += s.vx * dt; s.y += s.vy * dt; s.r += dt * 16; s.life -= dt * 3; });
    this.shadowSmoke = this.shadowSmoke.filter((s) => s.life > 0);

    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const ar = this.arrows[i];
      ar.x += ar.vx * dt;
      ar.y += ar.vy * dt;
      ar.vy += 150 * dt;
      ar.life -= dt;
      if (ar.life <= 0) this.arrows.splice(i, 1);
    }

    if (this.y > 1450) { this.x = this.spawnX; this.y = this.spawnY; this.vx = 0; this.vy = 0; this.hp = Math.max(1, this.hp - 1); }

    const loreScroll = world.scrolls.find((s) => s.ability === 'lore' && Math.abs((this.x + 14) - s.x) < 48);
    this.readingLore = Boolean(loreScroll && Math.abs(this.vx) < 10 && this.onGround);

    const nearSmith = Math.abs((this.x + 14) - world.blacksmith.x) < 65 && this.onGround;
    if (nearSmith && input.justPressed.interact && this.swordLevel < 4) {
      const cost = this.swordCosts[this.swordLevel];
      if (this.fragments >= cost) {
        this.fragments -= cost;
        this.swordLevel += 1;
        this.shakeTimer = 0.18;
        sfx.play('forge');
        this.bannerText = 'Forged: ' + this.swordNames[this.swordLevel] + '! (Power Increased)';
        this.bannerTimer = 4.0;
      }
    }

    const nearTailor = world.tailor && Math.abs((this.x + 14) - world.tailor.x) < 75 && Math.abs((this.y + this.h) - world.tailor.y) < 40 && this.onGround;
    if (nearTailor && input.justPressed.interact) {
      if (input.keys.up) {
        const nextOutfit = (this.outfitIndex + 1) % OUTFITS.length;
        if (this.unlockedOutfits[nextOutfit]) {
          this.outfitIndex = nextOutfit;
          this.bannerText = 'Equipped Outfit: ' + OUTFITS[nextOutfit].name;
          this.bannerTimer = 3.0;
        } else if (this.fragments >= OUTFITS[nextOutfit].cost) {
          this.fragments -= OUTFITS[nextOutfit].cost;
          this.unlockedOutfits[nextOutfit] = true;
          this.outfitIndex = nextOutfit;
          this.bannerText = 'Purchased & Equipped: ' + OUTFITS[nextOutfit].name + '!';
          this.bannerTimer = 4.0;
        }
      } else {
        const nextHat = (this.hatIndex + 1) % HATS.length;
        if (this.unlockedHats[nextHat]) {
          this.hatIndex = nextHat;
          this.bannerText = 'Equipped Hat: ' + HATS[nextHat].name;
          this.bannerTimer = 3.0;
        } else if (this.fragments >= HATS[nextHat].cost) {
          this.fragments -= HATS[nextHat].cost;
          this.unlockedHats[nextHat] = true;
          this.hatIndex = nextHat;
          this.bannerText = 'Purchased & Equipped: ' + HATS[nextHat].name + '!';
          this.bannerTimer = 4.0;
        }
      }
    }

    const nearStatue = world.statues.find((s) => Math.abs((this.x + 14) - s.x) < 55 && Math.abs((this.y + this.h) - s.y) < 30 && this.onGround);
    if (nearStatue && input.keys.interact && this.dashTimer <= 0) {
      if (!this.isMeditating) sfx.play('meditate');
      this.isMeditating = true; this.vx = 0; this.runTime = 0;
      this.spawnX = nearStatue.x - 14; this.spawnY = nearStatue.y - this.h;
      nearStatue.glow = Math.min(1, nearStatue.glow + dt * 2);
      if (nearStatue.glow >= 0.95) this.hp = this.maxHp;
      return { nearStatue, nearSmith, nearTailor };
    } else {
      this.isMeditating = false;
      world.statues.forEach((s) => (s.glow = Math.max(0, s.glow - dt * 2)));
    }

    world.scrolls.forEach((sc) => {
      if (sc.ability !== 'lore' && !sc.collected && Math.abs((this.x + 14) - sc.x) < 42 && Math.abs((this.y + 29) - sc.y) < 55) {
        sc.collected = true;
        if (sc.ability === 'bow') {
          this.hasBow = true;
          this.bannerText = 'Found Ancient Yumi Bow! Your sword has been replaced by long-range arrows!';
        } else {
          this.abilities[sc.ability] = true;
          if (sc.ability === 'armor') { this.maxHp = 6; this.hp = 6; this.outfitIndex = 3; this.unlockedOutfits[3] = true; }
          this.bannerText = 'Relic Acquired: ' + sc.title;
        }
        this.bannerTimer = 5.0;
        sfx.play('pickup');
      }
    });

    world.chests.forEach((c) => {
      if (!c.opened && Math.abs((this.x + 14) - c.x) < 40 && Math.abs((this.y + 29) - c.y) < 50) {
        c.opened = true; this.addFragments(c.amount);
        this.bannerText = 'Found ' + c.amount + ' Sword Fragments!'; this.bannerTimer = 3.0;
      }
    });

    if (this.abilities.dash && input.justPressed.dash && this.dashCooldown <= 0 && this.dashTimer <= 0) {
      this.dashTimer = 0.18; this.dashCooldown = 0.65; this.vy = 0; this.shakeTimer = 0.06; sfx.play('dash');
      for (let i = 0; i < 6; i++) {
        this.shadowSmoke.push({
          x: this.x + 14 + (Math.random() - 0.5) * 16,
          y: this.y + 30 + (Math.random() - 0.5) * 28,
          vx: (Math.random() - 0.5) * 90 - this.facing * 60,
          vy: (Math.random() - 0.5) * 70,
          r: 7 + Math.random() * 6,
          life: 1
        });
      }
    }

    const jumpPower = this.abilities.highJump ? -860 : -700;
    if (this.dashTimer > 0) {
      this.dashTimer -= dt; this.vx = this.facing * 860; this.vy = 0;
      this.afterimages.push({ x: this.x, y: this.y, facing: this.facing, alpha: 0.75 });
    } else if (this.invulnTimer < 0.8) {
      if (this.wallJumpLock <= 0) {
        const movingDir = input.keys.left ? -1 : (input.keys.right ? 1 : 0);
        if (movingDir !== 0 && movingDir === this.facing && this.attackTimer <= 0) this.runTime += dt;
        else if (movingDir === 0) this.runTime = Math.max(0, this.runTime - dt * 4);
        else { this.facing = movingDir; this.runTime = 0; }

        this.isNarutoRunning = this.runTime >= 2.0;
        const targetVx = movingDir * (this.isNarutoRunning ? 435 : 300);
this.vx += (targetVx - this.vx) * Math.min(1, dt * 18);
}
if (input.justPressed.jump) {
if (this.onGround) { this.vy = jumpPower; this.onGround = false; sfx.play('jump'); }
else if (this.onWall !== 0) {
this.vy = jumpPower * 0.95; this.vx = -this.onWall * 390; this.facing = -this.onWall;
this.wallJumpLock = 0.16; this.onWall = 0; sfx.play('jump');
}
}
if (!input.keys.jump && this.vy < -260) this.vy *= 0.65;
this.vy += 1650 * dt;
if (this.onWall !== 0 && this.vy > 140) this.vy = 140;
} else { this.vy += 1650 * dt; }
if (input.justPressed.attack && this.attackTimer <= 0) {
this.hitSet.clear();
sfx.play('slash');
if (this.hasBow) {
this.attackTimer = 0.34;
const dirY = input.keys.up ? -440 : (input.keys.down && !this.onGround ? 440 : -15);
const dirX = input.keys.up ? this.facing * 220 : this.facing * 820;
this.arrows.push({
x: this.x + 14 + this.facing * 14,
y: this.y + 24,
vx: dirX,
vy: dirY,
dmg: 1 + (this.hasDualSword ? 1 : 0),
life: 1.15
});
} else {
if (input.keys.up) {
this.attackDir = 'up';
this.attackTimer = this.attackDuration;
} else if (input.keys.down && !this.onGround) {
this.attackDir = 'down';
this.attackTimer = this.attackDuration;
} else {
this.attackDir = 'forward';
this.comboStep = this.comboResetTimer > 0 ? (this.comboStep + 1) % 4 : 0;
this.comboResetTimer = 0.72;
const baseDur = this.hasDualSword ? 0.24 : 0.30;
this.attackTimer = this.comboStep === 3 ? baseDur * 1.38 : baseDur;
}
}
}
const slash = this.getSlashBox();
world.bambooWalls.forEach((bw) => {
if (bw.shake > 0) bw.shake -= dt;
if (bw.hp > 0 && slash && !this.hitSet.has(bw) &&
slash.x < bw.x + bw.w && slash.x + slash.w > bw.x && slash.y < bw.y + bw.h && slash.y + slash.h > bw.y) {
this.hitSet.add(bw); bw.hp -= 1; bw.shake = 0.2; sfx.play('parry');
}
for (let i = this.arrows.length - 1; i >= 0; i--) {
const ar = this.arrows[i];
if (bw.hp > 0 && ar.x > bw.x && ar.x < bw.x + bw.w && ar.y > bw.y && ar.y < bw.y + bw.h) {
bw.hp -= 1; bw.shake = 0.2; this.arrows.splice(i, 1);
}
}
});
this._moveAndCollide(dt, world);
return { nearStatue, nearSmith, nearTailor };
}
_moveAndCollide(dt, world) {
if (this.resetGate && world.castleGate) {
world.castleGate.closed = false;
this.resetGate = false;
}
if (world.castleGate && !world.castleGate.bossDefeated && !world.castleGate.closed && this.x > 22385) {
world.castleGate.closed = true;
this.bannerText = 'The Castle Gates Slam Shut! Defeat Shogun Akuma!';
this.bannerTimer = 4.0;
}
const solids = [...world.platforms, ...world.bambooWalls.filter((b) => b.hp > 0)];
if (world.castleGate && world.castleGate.closed) solids.push(world.castleGate);
this.x += this.vx * dt; this.onWall = 0;
for (const p of solids) {
if (p.h <= 30) continue;
if (this.y + this.h > p.y + 6 && this.y < p.y + p.h - 6) {
if (this.vx > 0 && this.x + this.w > p.x && this.x < p.x) { this.x = p.x - this.w; this.onWall = 1; }
else if (this.vx < 0 && this.x < p.x + p.w && this.x + this.w > p.x + p.w) { this.x = p.x + p.w; this.onWall = -1; }
}
}
const wasAirborne = !this.onGround;
this.y += this.vy * dt; this.onGround = false;
for (const p of world.platforms) {
if (this.vy >= 0 && this.x + this.w > p.x && this.x < p.x + p.w) {
if (this.y + this.h >= p.y && this.y + this.h - this.vy * dt <= p.y + 14) {
this.y = p.y - this.h; this.vy = 0; this.onGround = true; this.onWall = 0;
if (wasAirborne) this.landSquash = 1;
}
}
}
}
draw(ctx, cameraX, cameraY) {
if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 16) % 2 === 0) return;
drawSamurai(ctx, this, cameraX, cameraY);
}
}
