import { drawSamurai } from './playerArt.js';

export class Player {
  constructor(x, y) {
    this.spawnX = x; this.spawnY = y;
    this.x = x; this.y = y; this.w = 28; this.h = 58;
    this.vx = 0; this.vy = 0; this.facing = 1; this.onGround = false;

    this.maxHp = 5; this.hp = 5; this.invulnTimer = 0;
    this.swordLevel = 0;
    this.swordNames = ['Rusty Amegatana', 'Polished Amegatana', 'Awakened Amegatana'];

    this.abilities = { dash: false };
    this.dashTimer = 0; this.dashCooldown = 0;
    this.afterimages = []; this.sparks = []; this.shadowSmoke = [];

    this.attackTimer = 0; this.attackDuration = 0.24; this.attackDir = 'forward';
    this.hitSet = new Set();
    this.shakeTimer = 0; this.animTime = 0;
    this.isMeditating = false; this.bannerText = ''; this.bannerTimer = 0;
  }

  getSlashBox() {
    if (this.attackTimer <= 0) return null;
    if (this.attackDir === 'up') return { x: this.x - 18, y: this.y - 48, w: 64, h: 52 };
    if (this.attackDir === 'down') return { x: this.x - 18, y: this.y + 44, w: 64, h: 52 };
    return { x: this.facing === 1 ? this.x + 20 : this.x - 62, y: this.y - 4, w: 62, h: 58 };
  }

  takeDamage(amount, pushDir) {
    if (this.invulnTimer > 0 || this.dashTimer > 0) return;
    this.hp -= amount;
    this.invulnTimer = 1.0;
    this.shakeTimer = 0.14;
    this.vx = pushDir * 280;
    this.vy = -260;
    if (this.hp <= 0) {
      this.hp = this.maxHp;
      this.x = this.spawnX; this.y = this.spawnY;
      this.vx = 0; this.vy = 0;
      this.bannerText = 'Awakened at Buddha Statue';
      this.bannerTimer = 2.5;
    }
  }

  update(dt, input, world) {
    this.animTime += dt;
    if (this.attackTimer > 0) this.attackTimer -= dt;
    if (this.dashCooldown > 0) this.dashCooldown -= dt;
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.shakeTimer > 0) this.shakeTimer -= dt;
    if (this.bannerTimer > 0) this.bannerTimer -= dt;

    this.afterimages.forEach((a) => (a.alpha -= dt * 3.8));
    this.afterimages = this.afterimages.filter((a) => a.alpha > 0);
    this.shadowSmoke.forEach((s) => { s.x += s.vx * dt; s.y += s.vy * dt; s.r += dt * 18; s.life -= dt * 3; });
    this.shadowSmoke = this.shadowSmoke.filter((s) => s.life > 0);
    this.sparks.forEach((sp) => { sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.life -= dt * 3.2; });
    this.sparks = this.sparks.filter((sp) => sp.life > 0);

    if (this.y > 1150) {
      this.x = this.spawnX; this.y = this.spawnY; this.vx = 0; this.vy = 0;
      this.hp = Math.max(1, this.hp - 1);
    }

    const nearStatue = world.statues.find((s) => Math.abs((this.x + this.w / 2) - s.x) < 55 && this.onGround);
    if (nearStatue && input.keys.interact && this.dashTimer <= 0) {
      this.isMeditating = true; this.vx = 0;
      this.spawnX = nearStatue.x - this.w / 2; this.spawnY = nearStatue.y - this.h;
      nearStatue.glow = Math.min(1, nearStatue.glow + dt * 2);
      if (nearStatue.glow >= 0.95) this.hp = this.maxHp;
      return nearStatue;
    } else {
      this.isMeditating = false;
      world.statues.forEach((s) => (s.glow = Math.max(0, s.glow - dt * 2)));
    }

    world.scrolls.forEach((sc) => {
      if (!sc.collected && Math.abs((this.x + this.w / 2) - sc.x) < 40 && Math.abs((this.y + this.h / 2) - sc.y) < 55) {
        sc.collected = true; this.abilities[sc.ability] = true;
        this.bannerText = `Skill Learned: ${sc.title}`; this.bannerTimer = 3.5;
      }
    });

    if (this.abilities.dash && input.justPressed.dash && this.dashCooldown <= 0 && this.dashTimer <= 0) {
      this.dashTimer = 0.18; this.dashCooldown = 0.65; this.vy = 0; this.shakeTimer = 0.06;
    }

    if (this.dashTimer > 0) {
      this.dashTimer -= dt; this.vx = this.facing * 860; this.vy = 0;
      this.afterimages.push({ x: this.x, y: this.y, facing: this.facing, alpha: 0.75 });
      this.shadowSmoke.push({ x: this.x + 14, y: this.y + 30, vx: -this.facing * 40, vy: (Math.random() - 0.5) * 40, r: 5, life: 0.8 });
    } else if (this.invulnTimer < 0.8) {
      const speed = 325;
      if (input.keys.left) { this.vx = -speed; this.facing = -1; }
      else if (input.keys.right) { this.vx = speed; this.facing = 1; }
      else { this.vx = 0; }

      if (input.justPressed.jump && this.onGround) { this.vy = -700; this.onGround = false; }
      if (!input.keys.jump && this.vy < -260) this.vy *= 0.65;
      this.vy += 1650 * dt;
    } else {
      this.vy += 1650 * dt;
    }

    if (input.justPressed.attack && this.attackTimer <= 0) {
      this.attackTimer = this.attackDuration; this.shakeTimer = 0.06;
      this.hitSet.clear();
      if (input.keys.up) this.attackDir = 'up';
      else if (input.keys.down && !this.onGround) this.attackDir = 'down';
      else this.attackDir = 'forward';
    }

    this.x += this.vx * dt; this.y += this.vy * dt;
    this.onGround = false;
    for (const p of world.platforms) {
      if (this.vy >= 0 && this.x + this.w > p.x && this.x < p.x + p.w) {
        if (this.y + this.h >= p.y && this.y + this.h - this.vy * dt <= p.y + 14) {
          this.y = p.y - this.h; this.vy = 0; this.onGround = true;
        }
      }
    }
    return nearStatue;
  }

  draw(ctx, cameraX, cameraY) {
    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 16) % 2 === 0) return;
    drawSamurai(ctx, this, cameraX, cameraY);
  }
}
