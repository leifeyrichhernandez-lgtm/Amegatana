import { InputHandler } from './input.js';
import { World } from './world.js';
import { Player } from './player.js';
import { EnemyManager } from './enemies.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const input = new InputHandler(canvas);
const world = new World();
const player = new Player(140, 480);
const enemies = new EnemyManager();

let cameraX = 0;
let cameraY = 0;
let lastTime = performance.now();

function drawLanterns(ctx, player) {
  const t = performance.now() * 0.001;
  const lowHp = player.hp === 1;

  for (let i = 0; i < player.maxHp; i++) {
    const lit = i < player.hp;
    const shakeX = lowHp && lit ? Math.sin(t * 48 + i) * 3.2 : 0;
    const shakeY = lowHp && lit ? Math.cos(t * 54) * 2.2 : 0;
    const lx = 36 + i * 34 + shakeX;
    const ly = 36 + shakeY;

    // Snor
    ctx.strokeStyle = '#5c4033';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, ly - 18);
    ctx.lineTo(lx, ly - 11);
    ctx.stroke();

    // Glød på tændte lanterner (gul normalt, rød ved 1 HP)
    if (lit) {
      const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, lowHp ? 24 : 20);
      glow.addColorStop(0, lowHp ? 'rgba(255, 60, 60, 0.85)' : 'rgba(255, 225, 100, 0.8)');
      glow.addColorStop(1, 'rgba(255, 180, 0, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(lx, ly, lowHp ? 24 : 20, 0, Math.PI * 2);
      ctx.fill();
    }

    // Selve papirlanternen (slukket = mørkegrå)
    ctx.fillStyle = !lit ? '#262b30' : (lowHp ? '#e03131' : '#fcc419');
    ctx.beginPath();
    ctx.roundRect(lx - 9, ly - 11, 18, 22, 6);
    ctx.fill();

    // Ribber + top/bund
    ctx.strokeStyle = !lit ? '#16191c' : (lowHp ? '#7a1010' : '#b87d14');
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(lx - 8, ly - 4);
    ctx.lineTo(lx + 8, ly - 4);
    ctx.moveTo(lx - 8, ly + 4);
    ctx.lineTo(lx + 8, ly + 4);
    ctx.stroke();

    ctx.fillStyle = '#1a1412';
    ctx.fillRect(lx - 7, ly - 13, 14, 3);
    ctx.fillRect(lx - 7, ly + 10, 14, 3);
  }
}

function drawHUD(nearStatue, nearSmith) {
  ctx.save();
  drawLanterns(ctx, player);

  ctx.fillStyle = '#f1f3f5';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(`Weapon: ${player.swordNames[player.swordLevel]}`, 24, 68);
  ctx.fillStyle = '#ffd43b';
  ctx.fillText(`Sword Fragments: ${player.fragments}`, 24, 88);

  const unlocked = [];
  if (player.abilities.dash) unlocked.push('Shadow Dash [Shift]');
  if (player.abilities.highJump) unlocked.push('Dragon Leap');
  if (player.abilities.armor) unlocked.push('Dragon Armor');
  if (unlocked.length) {
    ctx.fillStyle = '#a5d8ff';
    ctx.font = '13px sans-serif';
    ctx.fillText(`Relics: ${unlocked.join('  •  ')}`, 24, 108);
  }

  ctx.textAlign = 'center';
  if (nearStatue) {
    ctx.fillStyle = 'rgba(10,16,22,0.82)';
    ctx.fillRect(canvas.width / 2 - 170, canvas.height - 95, 340, 34);
    ctx.fillStyle = '#ffe066';
    ctx.font = '14px sans-serif';
    ctx.fillText('Hold [E] to Meditate & Save at Buddha Statue', canvas.width / 2, canvas.height - 73);
  } else if (nearSmith) {
    const cost = player.swordLevel === 0 ? 50 : (player.swordLevel === 1 ? 150 : 0);
    const msg = player.swordLevel < 2
      ? `Press [E] to Reforge Amegatana (${cost} Fragments)`
      : 'Amegatana is Fully Awakened!';
    ctx.fillStyle = 'rgba(10,16,22,0.82)';
    ctx.fillRect(canvas.width / 2 - 200, canvas.height - 95, 400, 34);
    ctx.fillStyle = '#ffa94d';
    ctx.font = '14px sans-serif';
    ctx.fillText(msg, canvas.width / 2, canvas.height - 73);
  }

  if (player.bannerTimer > 0 && player.bannerText) {
    ctx.fillStyle = 'rgba(8, 12, 18, 0.85)';
    ctx.fillRect(canvas.width / 2 - 270, 24, 540, 38);
    ctx.strokeStyle = '#d4af57';
    ctx.strokeRect(canvas.width / 2 - 270, 24, 540, 38);
    ctx.fillStyle = '#fff3bf';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText(player.bannerText, canvas.width / 2, 48);
  }

  if (player.readingLore) {
    ctx.fillStyle = 'rgba(14, 18, 24, 0.92)';
    ctx.fillRect(canvas.width / 2 - 280, canvas.height - 155, 560, 110);
    ctx.strokeStyle = '#d4af57';
    ctx.strokeRect(canvas.width / 2 - 280, canvas.height - 155, 560, 110);
    ctx.fillStyle = '#ffd43b';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('Legend of the Amegatana', canvas.width / 2, canvas.height - 130);
    ctx.fillStyle = '#e9ecef';
    ctx.font = '13px Georgia, serif';
    ctx.fillText('Forged in ancient rain, the Amegatana slumbers in rust.', canvas.width / 2, canvas.height - 105);
    ctx.fillText('Gather Sword Fragments and seek the Master Blacksmith.', canvas.width / 2, canvas.height - 85);
    ctx.fillText('Meditate before Buddha Statues to restore spirit & bind your soul.', canvas.width / 2, canvas.height - 65);
  }

  ctx.restore();
}

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (Object.values(input.justPressed).some(Boolean)) sfx.unlock();

  const { nearStatue, nearSmith } = player.update(dt, input, world);
  enemies.update(dt, player);

  const targetCamX = player.x + player.w / 2 - canvas.width * 0.42;
  const targetCamY = player.y + player.h / 2 - canvas.height * 0.58;
  cameraX += (targetCamX - cameraX) * Math.min(1, dt * 8);
  cameraY += (targetCamY - cameraY) * Math.min(1, dt * 8);

  const shakeX = player.shakeTimer > 0 ? (Math.random() - 0.5) * 8 : 0;
  const shakeY = player.shakeTimer > 0 ? (Math.random() - 0.5) * 8 : 0;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  world.draw(ctx, cameraX + shakeX, cameraY + shakeY, canvas.width, canvas.height, player.animTime);
  enemies.draw(ctx, cameraX + shakeX, cameraY + shakeY, player);
  player.draw(ctx, cameraX + shakeX, cameraY + shakeY);
  drawHUD(nearStatue, nearSmith);

  input.clearJustPressed();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
