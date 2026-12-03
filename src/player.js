export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 28;
    this.h = 54;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.onGround = false;

    this.maxHp = 5;
    this.hp = 4; // Starts slightly wounded so you can test Buddha healing!
    this.swordLevel = 0;
    this.swordNames = ['Rusty Amegatana', 'Polished Amegatana', 'Awakened Amegatana'];

    this.attackTimer = 0;
    this.attackDir = 'forward';
    this.animTime = 0;
    this.isMeditating = false;
  }

  update(dt, input, platforms, statues) {
    this.animTime += dt;
    if (this.attackTimer > 0) this.attackTimer -= dt;

    // Check near Buddha statue
    const nearStatue = statues.find((s) => Math.abs((this.x + this.w / 2) - s.x) < 55 && this.onGround);
    if (nearStatue && input.keys.interact) {
      this.isMeditating = true;
      this.vx = 0;
      nearStatue.glow = Math.min(1, nearStatue.glow + dt * 2);
      if (nearStatue.glow >= 0.95) this.hp = this.maxHp;
      return nearStatue;
    } else {
      this.isMeditating = false;
      statues.forEach((s) => (s.glow = Math.max(0, s.glow - dt * 2)));
    }

    // Horizontal movement
    const speed = 310;
    if (input.keys.left) { this.vx = -speed; this.facing = -1; }
    else if (input.keys.right) { this.vx = speed; this.facing = 1; }
    else { this.vx = 0; }

    // Jump
    if (input.justPressed.jump && this.onGround) {
      this.vy = -660;
      this.onGround = false;
    }
    if (!input.keys.jump && this.vy < -250) {
      this.vy *= 0.65;
    }

    // Slash with Rusty Amegatana
    if (input.justPressed.attack && this.attackTimer <= 0) {
      this.attackTimer = 0.22;
      if (input.keys.up) this.attackDir = 'up';
      else if (input.keys.down && !this.onGround) this.attackDir = 'down';
      else this.attackDir = 'forward';
    }

    // Gravity & Collisions
    this.vy += 1650 * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    this.onGround = false;
    for (const p of platforms) {
      if (this.vy >= 0 && this.x + this.w > p.x && this.x < p.x + p.w) {
        if (this.y + this.h >= p.y && this.y + this.h - this.vy * dt <= p.y + 12) {
          this.y = p.y - this.h;
          this.vy = 0;
          this.onGround = true;
        }
      }
    }
    return nearStatue;
  }

  draw(ctx, cameraX) {
    const cx = this.x - cameraX + this.w / 2;
    const cy = this.y + this.h;
    const runBob = this.onGround && Math.abs(this.vx) > 0 ? Math.sin(this.animTime * 16) * 4 : 0;
    const lean = this.isMeditating ? 0 : (this.vx !== 0 ? this.facing * 5 : 0);

    ctx.save();
    ctx.translate(cx, cy);

    // Flowing Red Scarf
    ctx.strokeStyle = '#b83232';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(lean, -38 + runBob);
    const wave = Math.sin(this.animTime * 10) * 5;
    ctx.quadraticCurveTo(-this.facing * 16, -40 + wave, -this.facing * 28, -32 - wave);
    ctx.stroke();

    // Samurai Body & Legs (Ninja-like stance)
    ctx.fillStyle = '#182226';
    if (this.isMeditating) {
      ctx.fillRect(-14, -28, 28, 28);
    } else {
      const stride = this.onGround ? Math.sin(this.animTime * 16) * 8 : 6;
      ctx.fillRect(-9 + stride, -18, 6, 18);
      ctx.fillRect(3 - stride, -18, 6, 18);
      ctx.fillRect(-10 + lean * 0.5, -40 + runBob, 20, 24);
    }

    // Head & Straw Kasa Hat
    const headY = this.isMeditating ? -34 : -44 + runBob;
    ctx.fillStyle = '#d9c8b4';
    ctx.fillRect(-6 + lean, headY - 6, 12, 10);
    ctx.fillStyle = '#6e5233';
    ctx.beginPath();
    ctx.moveTo(-22 + lean, headY - 4);
    ctx.lineTo(lean, headY - 16);
    ctx.lineTo(22 + lean, headY - 4);
    ctx.closePath();
    ctx.fill();

    // Rusty Amegatana Sword & Slash Arc
    if (this.attackTimer > 0) {
      ctx.strokeStyle = this.swordLevel === 0 ? '#a86443' : '#d8f3ff';
      ctx.lineWidth = 6;
      ctx.beginPath();
      if (this.attackDir === 'up') ctx.arc(0, -45, 42, Math.PI * 1.15, Math.PI * 1.85);
      else if (this.attackDir === 'down') ctx.arc(0, -10, 42, Math.PI * 0.15, Math.PI * 0.85);
      else if (this.facing === 1) ctx.arc(10, -28, 44, -0.8, 0.8);
      else ctx.arc(-10, -28, 44, Math.PI - 0.8, Math.PI + 0.8);
      ctx.stroke();
    } else if (!this.isMeditating) {
      ctx.strokeStyle = '#7a442a'; // Rusty blade at hip
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-this.facing * 8, -22 + runBob);
      ctx.lineTo(-this.facing * 26, -30 + runBob);
      ctx.stroke();
    }

    ctx.restore();
  }
}
