import { InputHandler } from './input.js';
import { World } from './world.js';
import { Player } from './player.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const interactBtn = document.getElementById('btn-interact');
const dashBtn = document.getElementById('btn-dash');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const input = new InputHandler(canvas);
const world = new World();
const player = new Player(120, 420);

let cameraX = player.x - canvas.width * 0.35;
let cameraY = player.y - canvas.height * 0.6;
let lastTime = performance.now();

function drawHUD(nearStatue) {
  for (let i = 0; i < player.maxHp; i++) {
    ctx.fillStyle = i < player.hp ? '#c93b3b' : '#262f33';
    ctx.beginPath();
    ctx.arc(32 + i * 28, 32, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#9fb3ad';
  ctx.font = '14px sans-serif';
  ctx.fillText(`Weapon: ${player.swordNames[player.swordLevel]}`, 24, 62);

  if (player.abilities.dash) {
    dashBtn.classList.remove('hidden');
    ctx.fillStyle = player.dashCooldown <= 0 ? '#7ae0f5' : '#4a6269';
    ctx.fillText(player.dashCooldown <= 0 ? 'Shadow Step: Ready [Shift / Right-Click]' : 'Shadow Step: Recharging...', 24, 84);
  }

  ctx.fillStyle = 'rgba(200, 220, 215, 0.45)';
  ctx.fillText('Move: A/D | Jump: W/Space | Slash: J / Left-Click | Meditate: E', 24, canvas.height - 20);

  if (nearStatue) {
    interactBtn.classList.remove('hidden');
    ctx.fillStyle = '#f3c669';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    const text = player.isMeditating ? 'Meditating... Restoring Spirit' : 'Hold [E] or Meditate at Buddha Statue';
    ctx.fillText(text, canvas.width / 2, 110);
    ctx.textAlign = 'left';
  } else {
    interactBtn.classList.add('hidden');
  }

  if (player.bannerTimer > 0) {
    ctx.fillStyle = '#8ef0ff';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(player.bannerText, canvas.width / 2, 150);
    ctx.textAlign = 'left';
  }
}

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  const nearStatue = player.update(dt, input, world);

  // Smooth Camera following both X and Y
  const targetX = player.x - canvas.width * 0.38;
  const targetY = player.y - canvas.height * 0.58;
  cameraX += (targetX - cameraX) * Math.min(1, dt * 8);
  cameraY += (targetY - cameraY) * Math.min(1, dt * 8);

  world.draw(ctx, cameraX, cameraY, canvas.width, canvas.height, player.animTime);
  player.draw(ctx, cameraX, cameraY);
  drawHUD(nearStatue);

  input.clearFrame();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
