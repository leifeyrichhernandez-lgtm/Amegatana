import { InputHandler } from './input.js';
import { World } from './world.js';
import { Player } from './player.js';
import { EnemyManager } from './enemies.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const interactBtn = document.getElementById('btn-interact');
const dashBtn = document.getElementById('btn-dash');

window.addEventListener('error', (e) => {
  ctx.fillStyle = '#300';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ff6b6b';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('Error: ' + e.message, 20, 50);
  ctx.fillText('File: ' + e.filename + ' (Line ' + e.lineno + ')', 20, 80);
});

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const input = new InputHandler(canvas);
const world = new World();
const player = new Player(105, 420);
const enemies = new EnemyManager();

let gameStarted = false;
const startGame = () => {
  if (!gameStarted) {
    gameStarted = true;
    sfx.init();
    sfx.play('meditate');
  }
};
window.addEventListener('keydown', startGame);
window.addEventListener('pointerdown', startGame);

let cameraX = player.x - canvas.width * 0.35;
let cameraY = player.y - canvas.height * 0.6;
let forgeAnim = 0;
let prevSwordLevel = 0;
let lastTime = performance.now();

function drawTitleScreen() {
  ctx.fillStyle = 'rgba(6, 12, 16, 0.72)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6f0ec';
  ctx.font = 'bold 38px Georgia, serif';
  ctx.fillText('PATH OF THE AMEGATANА', canvas.width / 2, canvas.height * 0.38);
  ctx.fillStyle = '#8ef0ff';
  ctx.font = '16px sans-serif';
  ctx.fillText('A 2D Samurai Action-Platformer in the Misty Bamboo Forest', canvas.width / 2, canvas.height * 0.45);
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('— Click or Press Any Key to Begin —', canvas.width / 2, canvas.height * 0.58);
  ctx.textAlign = 'left';
}

function drawLoreScroll() {
  const w = Math.min(540, canvas.width - 40);
  const h = 165;
  const x = (canvas.width - w) / 2;
  const y = 115;
  ctx.fillStyle = 'rgba(28, 22, 16, 0.92)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#d4af57';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('~ SCROLL OF THE AMEGATANА ~', canvas.width / 2, y + 28);
  ctx.fillStyle = '#e8dcc8';
  ctx.font = '13px sans-serif';
  const lines = [
    '• Defeat Shadow Ninjas to collect Sword Fragments.',
    '• Hold [E] at Buddha Statues to meditate, heal, and save your spirit.',
    '• Climb high into the Floating Sky Islands to uncover hidden Magic Relics.',
    '• Cut through the bamboo barrier at the far east to reach the Master Blacksmith.'
  ];
  lines.forEach((line, i) => ctx.fillText(line, canvas.width / 2, y + 58 + i * 24));
  ctx.textAlign = 'left';
}

function drawHUD({ nearStatue, nearSmith }) {
  for (let i = 0; i < player.maxHp; i++) {
    ctx.fillStyle = i < player.hp ? (i === 5 ? '#fcc419' : '#c93b3b') : '#262f33';
    ctx.beginPath();
    ctx.arc(32 + i * 28, 32, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#9fb3ad';
  ctx.font = '14px sans-serif';
  ctx.fillText(`Weapon: ${player.swordNames[player.swordLevel]}`, 24, 62);

  ctx.fillStyle = '#74c0fc';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText(`Sword Fragments: ${player.fragments}`, 24, 84);

  if (player.abilities.dash && dashBtn) {
    dashBtn.classList.remove('hidden');
    ctx.fillStyle = player.dashCooldown <= 0 ? '#7ae0f5' : '#4a6269';
    ctx.font = '13px sans-serif';
    ctx.fillText(player.dashCooldown <= 0 ? 'Shadow Step: Ready [Shift / Right-Click]' : 'Shadow Step: Recharging...', 24, 106);
  }

  ctx.fillStyle = 'rgba(200, 220, 215, 0.45)';
  ctx.font = '13px sans-serif';
  ctx.fillText('Move: A/D | Jump/Wall-Jump: W/Space | Slash: J / Left-Click | Interact: E', 24, canvas.height - 20);

  if (player.readingLore) drawLoreScroll();

  if (nearStatue) {
    if (interactBtn) {
      interactBtn.textContent = 'Meditate';
      interactBtn.classList.remove('hidden');
    }
    ctx.fillStyle = '#f3c669';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(player.isMeditating ? 'Meditating... Levitating in Spirit' : 'Hold [E] to Meditate at Buddha Statue', canvas.width / 2, 95);
    ctx.textAlign = 'left';
  } else if (nearSmith) {
    if (interactBtn) {
      interactBtn.textContent = 'Reforge';
      interactBtn.classList.remove('hidden');
    }
    ctx.fillStyle = '#ffd166';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    let msg = 'Master Blacksmith: Your Amegatana has reached its Awakened peak!';
    if (player.swordLevel === 0) msg = `Master Blacksmith: Press [E] to forge Polished Amegatana (50 Fragments | You have: ${player.fragments})`;
    else if (player.swordLevel === 1) msg = `Master Blacksmith: Press [E] to forge Awakened Amegatana (150 Fragments | You have: ${player.fragments})`;
    ctx.fillText(msg, canvas.width / 2, 95);
    ctx.textAlign = 'left';
  } else if (interactBtn) {
    interactBtn.classList.add('hidden');
  }

  if (player.bannerTimer > 0) {
    ctx.fillStyle = '#8ef0ff';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(player.bannerText, canvas.width / 2, 130);
    ctx.textAlign = 'left';
  }
}

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  let status = { nearStatue: null, nearSmith: false };
  if (gameStarted) {
    if (forgeAnim > 0) forgeAnim -= dt;
    status = player.update(dt, input, world);
    if (player.swordLevel > prevSwordLevel) {
      prevSwordLevel = player.swordLevel;
      forgeAnim = 1.6;
    }
    if (player.isMeditating) enemies.spawnAll();
    enemies.update(dt, player, world.platforms);
  } else {
    player.animTime += dt;
  }

  const targetX = player.x - canvas.width * 0.38;
  const targetY = player.y - canvas.height * 0.58;
  cameraX += (targetX - cameraX) * Math.min(1, dt * 8);
  cameraY += (targetY - cameraY) * Math.min(1, dt * 8);
  const shakeX = player.shakeTimer > 0 ? (Math.random() - 0.5) * 6 : 0;
  const shakeY = player.shakeTimer > 0 ? (Math.random() - 0.5) * 6 : 0;

  world.draw(ctx, cameraX + shakeX, cameraY + shakeY, canvas.width, canvas.height, player.animTime, forgeAnim);
  enemies.draw(ctx, cameraX + shakeX, cameraY + shakeY);
  player.draw(ctx, cameraX + shakeX, cameraY + shakeY);

  if (!gameStarted) drawTitleScreen();
  else drawHUD(status);

  input.clearFrame();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
