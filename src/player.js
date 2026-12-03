export class Player {
  constructor(x, y) {
    this.spawnX = x; this.spawnY = y;
    this.x = x; this.y = y;
    this.w = 28; this.h = 58;
    this.vx = 0; this.vy = 0;
    this.facing = 1; this.onGround = false;

    this.maxHp = 5; this.hp = 4;
    this.swordLevel = 0;
    this.swordNames = ['Rusty Amegatana', 'Polished Amegatana', 'Awakened Amegatana'];

    this.abilities = { dash: false };
    this.dashTimer = 0; this.dashCooldown = 0;
    this.afterimages = []; this.sparks = [];

    this.attackTimer = 0; this.attackDuration = 0.24; this.attackDir = 'forward';
    this.shakeTimer = 0; this.animTime = 0;
    this.isMeditating = false; this.bannerText = ''; this.bannerTimer = 0;
  }

  update(dt, input, world) {
    this.animTime += dt;
    if (this.attackTimer > 0) this.attackTimer -= dt;
    if (this.dashCooldown > 0) this.dashCooldown -= dt;
    if (this.shakeTimer > 0) this.shakeTimer -= dt;
    if (this.bannerTimer > 0) this.bannerTimer -= dt;

    this.afterimages.forEach((a) => (a.alpha -= dt * 3.5));
    this.afterimages = this.afterimages.filter((a) => a.alpha > 0);

    this.sparks.forEach((sp) => {
      sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.life -= dt * 3.2;
    });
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
      this.dashTimer = 0.16; this.dashCooldown = 0.65; this.vy = 0;
    }

    if (this.dashTimer > 0) {
      this.dashTimer -= dt; this.vx = this.facing * 820; this.vy = 0;
      this.afterimages.push({ x: this.x, y: this.y, facing: this.facing, alpha: 0.55 });
    } else {
      const speed = 325;
      if (input.keys.left) { this.vx = -speed; this.facing = -1; }
      else if (input.keys.right) { this.vx = speed; this.facing = 1; }
      else { this.vx = 0; }

      if (input.justPressed.jump && this.onGround) { this.vy = -700; this.onGround = false; }
      if (!input.keys.jump && this.vy < -260) this.vy *= 0.65;
      this.vy += 1650 * dt;
    }

    if (input.justPressed.attack && this.attackTimer <= 0) {
      this.attackTimer = this.attackDuration;
      this.shakeTimer = 0.08;
      if (input.keys.up) this.attackDir = 'up';
      else if (input.keys.down && !this.onGround) this.attackDir = 'down';
      else this.attackDir = 'forward';
      this._spawnSlashSparks();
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

  _spawnSlashSparks() {
    for (let i = 0; i < 8; i++) {
      const ang = (Math.random() - 0.5) * 1.4 + (this.facing === 1 ? 0 : Math.PI);
      const spd = 120 + Math.random() * 180;
      this.sparks.push({ x: this.x + this.w / 2 + this.facing * 26, y: this.y + 26, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1 });
    }
  }

  draw(ctx, cameraX, cameraY) {
    this.afterimages.forEach((img) => {
      ctx.save();
      ctx.translate(img.x - cameraX + this.w / 2, img.y - cameraY + this.h);
      ctx.scale(img.facing, 1);
      ctx.fillStyle = `rgba(90, 200, 220, ${img.alpha * 0.5})`;
      ctx.beginPath(); ctx.ellipse(0, -30, 14, 26, 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });

    // Slash Sparks
    this.sparks.forEach((sp) => {
      ctx.fillStyle = this.swordLevel === 0 ? `rgba(235, 150, 90, ${sp.life})` : `rgba(170, 245, 255, ${sp.life})`;
      ctx.fillRect(sp.x - cameraX, sp.y - cameraY, 3.5, 3.5);
    });

    const cx = this.x - cameraX + this.w / 2;
    const cy = this.y - cameraY + this.h;
    const isRunning = this.onGround && Math.abs(this.vx) > 10;
    const runCycle = this.animTime * 15;
    const bob = this.isMeditating ? 0 : (isRunning ? Math.abs(Math.sin(runCycle)) * -4 : 0);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(this.facing, 1);

    // Flowing Red Scarf
    ctx.strokeStyle = '#c93434'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(-4, -43 + bob);
    const wave = Math.sin(this.animTime * 11) * 6;
    ctx.quadraticCurveTo(-22, -46 + wave, -36, -36 - wave); ctx.stroke();

    if (this.isMeditating) {
      ctx.fillStyle = '#1c2a30'; ctx.fillRect(-15, -24, 30, 24);
      ctx.fillStyle = '#decbb6'; ctx.fillRect(-5, -35, 10, 10);
      ctx.fillStyle = '#85633b';
      ctx.beginPath(); ctx.moveTo(-24, -33); ctx.lineTo(0, -46); ctx.lineTo(24, -33); ctx.closePath(); ctx.fill();
      ctx.restore(); return;
    }

    // Hakama Pants & Legs
    const drawLeg = (thighA, kneeA, col) => {
      ctx.save(); ctx.translate(0, -24); ctx.rotate(thighA);
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(7, 14); ctx.lineTo(-6, 14); ctx.fill();
      ctx.translate(0, 13); ctx.rotate(kneeA);
      ctx.fillStyle = '#1b262b'; ctx.fillRect(-3.5, 0, 7, 11);
      ctx.fillStyle = '#d8cbb8'; ctx.fillRect(-3.5, 9, 9, 3);
      ctx.restore();
    };

    if (!this.onGround) {
      const rise = this.vy < 0;
      drawLeg(rise ? 0.55 : 0.25, rise ? 0.65 : 0.4, '#11181c');
      drawLeg(rise ? -0.85 : -0.45, rise ? 1.15 : 0.7, '#1d2b30');
    } else if (isRunning) {
      const s = Math.sin(runCycle);
      drawLeg(-s * 0.65, Math.max(0, s * 0.8), '#11181c');
      drawLeg(s * 0.65, Math.max(0, -s * 0.8), '#1d2b30');
    } else {
      drawLeg(0.22, -0.15, '#11181c'); drawLeg(-0.25, 0.2, '#1d2b30');
    }

    // Layered Samurai Armor, Chin Strap & Kasa Straw Hat
    ctx.save();
    ctx.translate(0, -24 + bob);
    ctx.rotate(this.dashTimer > 0 ? 0.45 : (isRunning ? 0.18 : 0.05));
    ctx.fillStyle = '#141e22'; ctx.fillRect(3, -18, 6, 14);
    ctx.fillStyle = '#22333b'; ctx.fillRect(-9, -22, 18, 22);
    ctx.fillStyle = '#334a54'; ctx.fillRect(-7, -20, 14, 4); // Chest plate
    ctx.fillStyle = '#a82c2c'; ctx.fillRect(-9, -5, 18, 4); // Red Obi belt
    ctx.fillStyle = '#decbb6'; ctx.fillRect(-5, -32, 10, 10);
    ctx.fillStyle = '#9e2b2b'; ctx.fillRect(-2, -25, 2, 4); // Hat chin cord
    ctx.fillStyle = '#8ef0ff'; ctx.fillRect(1, -29, 3.5, 2); // Sharp samurai eye

    ctx.fillStyle = '#85633b';
    ctx.beginPath(); ctx.moveTo(-24, -30); ctx.lineTo(0, -43); ctx.lineTo(24, -30); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#4a351d'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();

    // Shoulder Pauldron (Sode), Arm & Amegatana
    const attacking = this.attackTimer > 0;
    const prog = attacking ? 1 - (this.attackTimer / this.attackDuration) : 0;
    let armA = isRunning ? -Math.sin(runCycle) * 0.4 - 0.3 : -0.35;
    let swA = -0.55;
    if (attacking) {
      if (this.attackDir === 'up') { armA = -2.2 + prog * 1.4; swA = -1.6 + prog * 1.2; }
      else if (this.attackDir === 'down') { armA = 0.8 + prog * 1.1; swA = 1.4 + prog * 0.9; }
      else { armA = -1.3 + prog * 2.3; swA = -1.1 + prog * 2.5; }
    }

    ctx.save();
    ctx.translate(-1, -42 + bob);
    ctx.rotate(armA);
    ctx.fillStyle = '#334a54'; ctx.fillRect(-5, -3, 10, 8); // Shoulder guard
    ctx.fillStyle = '#1b282e'; ctx.fillRect(-3, 5, 6, 11);
    ctx.fillStyle = '#decbb6'; ctx.fillRect(-3, 15, 6, 5);
    ctx.translate(0, 17); ctx.rotate(swA);
    ctx.fillStyle = '#2b1d14'; ctx.fillRect(-10, -2, 12, 4);
    ctx.fillStyle = '#d4af57'; ctx.fillRect(1, -5, 3, 10);
    ctx.fillStyle = this.swordLevel === 0 ? '#96583b' : (this.swordLevel === 1 ? '#e2eef2' : '#94f2ff');
    ctx.fillRect(4, -2, 42, 4);
    ctx.restore();

    // Epic Multi-Layered Crescent Slash Wave
    if (attacking) {
      const fade = 1 - prog * 0.6;
      const outerCol = this.swordLevel === 0 ? `rgba(215, 130, 80, ${0.85 * fade})` : `rgba(140, 240, 255, ${0.9 * fade})`;
      const coreCol = `rgba(255, 250, 235, ${0.95 * fade})`;

      const drawArc = (r, w, col) => {
        ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
        if (this.attackDir === 'up') ctx.arc(0, -45, r, Math.PI * 1.1, Math.PI * 1.9);
        else if (this.attackDir === 'down') ctx.arc(0, -10, r, Math.PI * 0.1, Math.PI * 0.9);
        else ctx.arc(10, -32, r, -0.95, 0.95);
        ctx.stroke();
      };
      drawArc(56, 12, outerCol);
      drawArc(52, 4, coreCol);
    }

    ctx.restore();
  }
}
