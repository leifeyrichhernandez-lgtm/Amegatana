import { drawSamurai } from './playerRender.js';

export class Player {
  constructor(x, y) {
    this.spawnX = x;
    this.spawnY = y;
    this.x = x;
    this.y = y;
    this.w = 28;
    this.h = 58;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.onGround = false;

    this.maxHp = 5;
    this.hp = 4;
    this.swordLevel = 0;
    this.swordNames = ['Rusty Amegatana', 'Polished Amegatana', 'Awakened Amegatana'];

    // Abilities (unlocked via scrolls!)
    this.abilities = { dash: false };
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.afterimages = [];

    this.attackTimer = 0;
    this.attackDuration = 0.24;
    this.attackDir = 'forward';
    this.animTime = 0;
    this.isMeditating = false;
    this.bannerText = '';
    this.bannerTimer = 0;
  }

  update(dt, input, world) {
    this.animTime += dt;
    if (this.attackTimer > 0) this.attackTimer -= dt;
    if (this.dashCooldown > 0) this.dashCooldown -= dt;
    if (this.bannerTimer > 0) this.bannerTimer -= dt;

    // Fade afterimages
    this.afterimages.forEach((a) => (a.alpha -= dt * 3.5));
    this.afterimages = this.afterimages.filter((a) => a.alpha > 0);

    // Respawn if fallen into abyss
    if (this.y > 1150) {
      this.x = this.spawnX;
      this.y = this.spawnY;
      this.vx = 0;
      this.vy = 0;
      this.hp = Math.max(1, this.hp - 1);
    }

    // Buddha Meditation
    const nearStatue = world.statues.find((s) => Math.abs((this.x + this.w / 2) - s.x) < 55 && this.onGround);
    if (nearStatue && input.keys.interact && this.dashTimer <= 0) {
      this.isMeditating = true;
      this.vx = 0;
      this.spawnX = nearStatue.x - this.w / 2;
      this.spawnY = nearStatue.y - this.h;
      nearStatue.glow = Math.min(1, nearStatue.glow + dt * 2);
      if (nearStatue.glow >= 0.95) this.hp = this.maxHp;
      return nearStatue;
    } else {
      this.isMeditating = false;
      world.statues.forEach((s) => (s.glow = Math.max(0, s.glow - dt * 2)));
    }

    // Collect Ability Scrolls
    world.scrolls.forEach((sc) => {
      if (!sc.collected && Math.abs((this.x + this.w / 2) - sc.x) < 40 && Math.abs((this.y + this.h / 2) - sc.y) < 55) {
        sc.collected = true;
        this.abilities[sc.ability] = true;
        this.bannerText = `Skill Learned: ${sc.title}`;
        this.bannerTimer = 3.5;
      }
    });

    // Dash Execution
    if (this.abilities.dash && input.justPressed.dash && this.dashCooldown <= 0 && this.dashTimer <= 0) {
      this.dashTimer = 0.16;
      this.dashCooldown = 0.65;
      this.vy = 0;
    }

    if (this.dashTimer > 0) {
      this.dashTimer -= dt;
      this.vx = this.facing * 820;
      this.vy = 0;
      this.afterimages.push({ x: this.x, y: this.y, facing: this.facing, alpha: 0.55 });
    } else {
      const speed = 320;
      if (input.keys.left) { this.vx = -speed; this.facing = -1; }
      else if (input.keys.right) { this.vx = speed; this.facing = 1; }
      else { this.vx = 0; }

      if (input.justPressed.jump && this.onGround) {
        this.vy = -680;
        this.onGround = false;
      }
      if (!input.keys.jump && this.vy < -260) this.vy *= 0.65;
      this.vy += 1650 * dt;
    }

    // Slash
    if (input.justPressed.attack && this.attackTimer <= 0) {
      this.attackTimer = this.attackDuration;
      if (input.keys.up) this.attackDir = 'up';
      else if (input.keys.down && !this.onGround) this.attackDir = 'down';
      else this.attackDir = 'forward';
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    this.onGround = false;
    for (const p of world.platforms) {
      if (this.vy >= 0 && this.x + this.w > p.x && this.x < p.x + p.w) {
        if (this.y + this.h >= p.y && this.y + this.h - this.vy * dt <= p.y + 14) {
          this.y = p.y - this.h;
          this.vy = 0;
          this.onGround = true;
        }
      }
    }
    return nearStatue;
  }

  draw(ctx, cameraX, cameraY) {
    drawSamurai(ctx, this, cameraX, cameraY);
  }
}
