import { InputHandler } from './input.js';
import { World } from './world.js';
import { Player } from './player.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const interactBtn = document.getElementById('btn-interact');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const input = new InputHandler();
const world = new World();
const player = new Player(120, 420);

let lastTime = performance.now();

function drawHUD(nearStatue) {
  // HP Seals
  for (let i = 0; i < player.maxHp; i++) {
    ctx.fillStyle = i < player.hp ? '#c93b3b' : '#262f33';
    ctx.beginPath();
    ctx.arc(32 + i * 28, 32, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Current Sword Name
  ctx.fillStyle = '#9fb3ad';
  ctx.font = '14px sans-serif';
  ctx.fillText(`Weapon: ${player.swordNames[player.swordLevel]}`, 24, 62);

  // Controls hint
  ctx.fillStyle = 'rgba(200, 220, 215, 0.45)';
  ctx.fillText('Move: A/D | Jump: W/Space | Slash: J | Meditate: E', 24, canvas.height - 20);

  // Buddha Statue Prompt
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
}

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  const nearStatue = player.update(dt, input, world.platforms, world.statues);
  const cameraX = player.x - canvas.width * 0.35;

  world.draw(ctx, cameraX, canvas.width, canvas.height);
  player.draw(ctx, cameraX);
  drawHUD(nearStatue);

  input.clearFrame();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
