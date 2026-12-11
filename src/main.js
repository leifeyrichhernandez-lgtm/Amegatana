import { InputHandler } from './input.js';
import { World } from './world.js';
import { Player, HATS, OUTFITS } from './player.js';
import { EnemyManager } from './enemies.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d', { alpha: false });

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  ctx.imageSmoothingEnabled = false;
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

function drawLanterns(ctx, player, t) {
  const lowHp = player.hp === 1;

  for (let i = 0; i < player.maxHp; i++) {
    const lit = i < player.hp;
    const shakeX = lowHp && lit ? Math.sin(t * 48 + i) * 3.2 : 0;
    const shakeY = lowHp && lit ? Math.cos(t * 54) * 2.2 : 0;
    const lx = 36 + i * 34 + shakeX;
    const ly = 36 + shakeY;

    ctx.strokeStyle = '#5c4033';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, ly - 18);
    ctx.lineTo(lx, ly - 11);
    ctx.stroke();

    if (lit) {
      ctx.fillStyle = lowHp ? 'rgba(255, 60, 60, 0.24)' : 'rgba(255, 225, 100, 0.24)';
      ctx.beginPath();
      ctx.arc(lx, ly, lowHp ? 21 : 18, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = !lit ? '#262b30' : (lowHp ? '#e03131' : '#fcc419');
    ctx.beginPath();
    ctx.roundRect(lx - 9, ly - 11, 18, 22, 6);
    ctx.fill();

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

function drawHUD(nearStatue, nearSmith, nearTailor) {
  drawLanterns(ctx, player, player.animTime);

  const wTitle = (player.hasDualSword ? 'Dual ' : '') + player.swordNames[player.swordLevel];
  ctx.fillStyle = '#f1f3f5';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Weapon: ' + wTitle, 24, 68);
  ctx.fillStyle = '#ffd43b';
  ctx.fillText('Sword Fragments: ' + player.fragments, 24, 88);

const unlocked = new Array();

  if (player.abilities.dash) unlocked.push('Shadow Dash [Shift]');
  if (player.abilities.highJump) unlocked.push('Dragon Leap');
  if (player.abilities.armor) unlocked.push('Dragon Armor');
  if (player.hasDualSword) unlocked.push('Dual Amegatana');
  if (unlocked.length) {
    ctx.fillStyle = '#a5d8ff';
    ctx.font = '13px sans-serif';
    ctx.fillText('Relics: ' + unlocked.join('  •  '), 24, 108);
  }

  ctx.textAlign = 'center';
  if (nearStatue) {
    ctx.fillStyle = 'rgba(10,16,22,0.82)';
    ctx.fillRect(canvas.width / 2 - 170, canvas.height - 95, 340, 34);
    ctx.fillStyle = '#ffe066';
    ctx.font = '14px sans-serif';
    ctx.fillText('Hold [E] to Meditate & Save at Buddha Statue', canvas.width / 2, canvas.height - 73);
  } else if (nearSmith) {
    const cost = player.swordLevel < 4 ? player.swordCosts[player.swordLevel] : 0;
    const nextName = player.swordLevel < 4 ? player.swordNames[player.swordLevel + 1] : '';
    const msg = player.swordLevel < 4
      ? 'Press [E] to Forge ' + nextName + ' (' + cost + ' Fragments)'
      : 'Amegatana is Fully Awakened!';
    ctx.fillStyle = 'rgba(10,16,22,0.82)';
    ctx.fillRect(canvas.width / 2 - 220, canvas.height - 95, 440, 34);
    ctx.fillStyle = '#ffa94d';
    ctx.font = '14px sans-serif';
    ctx.fillText(msg, canvas.width / 2, canvas.height - 73);
  } else if (nearTailor) {
    const nextHat = (player.hatIndex + 1) % HATS.length;
    const nextOutfit = (player.outfitIndex + 1) % OUTFITS.length;
    const hatTxt = player.unlockedHats[nextHat]
      ? '[E] Equip ' + HATS[nextHat].name
      : '[E] Buy ' + HATS[nextHat].name + ' (' + HATS[nextHat].cost + ' Frags)';
    const outTxt = player.unlockedOutfits[nextOutfit]
      ? '[W + E] Equip ' + OUTFITS[nextOutfit].name
      : '[W + E] Buy ' + OUTFITS[nextOutfit].name + ' (' + OUTFITS[nextOutfit].cost + ' Frags)';
    ctx.fillStyle = 'rgba(14, 12, 26, 0.88)';
    ctx.fillRect(canvas.width / 2 - 270, canvas.height - 105, 540, 42);
    ctx.strokeStyle = '#9775fa';
    ctx.strokeRect(canvas.width / 2 - 270, canvas.height - 105, 540, 42);
    ctx.fillStyle = '#e5dbff';
    ctx.font = '13px sans-serif';
    ctx.fillText('Master Tailor — ' + hatTxt + '   |   ' + outTxt, canvas.width / 2, canvas.height - 79);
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
    ctx.fillText('Climb high above the clouds to find the hidden Master Tailor.', canvas.width / 2, canvas.height - 65);
  }
}

function loop(now) {
  const rawDt = (now - lastTime) / 1000;
  lastTime = now;
  const dt = Math.min(0.033, Math.max(0.001, rawDt));

  const { nearStatue, nearSmith, nearTailor } = player.update(dt, input, world);
  enemies.update(dt, player);

  const targetCamX = player.x + player.w / 2 - canvas.width * 0.42;
  const targetCamY = player.y + player.h / 2 - canvas.height * 0.58;
  cameraX += (targetCamX - cameraX) * Math.min(1, dt * 8);
  cameraY += (targetCamY - cameraY) * Math.min(1, dt * 8);

  const camX = Math.round(cameraX);
  const camY = Math.round(cameraY);

  world.draw(ctx, camX, camY, canvas.width, canvas.height, player.animTime);
  enemies.draw(ctx, camX, camY, player);
  player.draw(ctx, camX, camY);
  drawHUD(nearStatue, nearSmith, nearTailor);

  input.endFrame();
let cutscene = null;

function drawExecutionCutscene(ctx, cs, camX, camY) {
  const bx = cs.x - camX;
  const by = cs.y - camY;
  const p = Math.min(1, cs.timer / 3.4);

  // Sorte biograf-bjælker foroven og forneden
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, canvas.width, 68);
  ctx.fillRect(0, canvas.height - 68, canvas.width, 68);

  // Kæmpens krop falder sammen, og hovedet flyver af ved hugget!
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(3.0, 3.0);

  // Krop uden hoved
  ctx.fillStyle = '#2b0909';
  ctx.fillRect(-10, -24, 8, 24);
  ctx.fillRect(2, -24, 8, 24);
  ctx.fillStyle = '#6b1111';
  ctx.fillRect(-13, -48, 26, 26);

  // Hoved + horn-hjelm der flyver op i luften og lander på jorden
  const headX = p * 38;
  const headY = -56 - Math.sin(p * Math.PI) * 34 + p * 50;
  ctx.save();
  ctx.translate(headX, headY);
  ctx.rotate(p * 6.5);
  ctx.fillStyle = '#14161a';
  ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(0, -13); ctx.lineTo(16, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#ffd43b';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-5, -9); ctx.lineTo(-15, -22);
  ctx.moveTo(5, -9); ctx.lineTo(15, -22);
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // Hvidt Iaijutsu-sværdskær tværs over skærmen i starten af cutscenen
  if (p < 0.35) {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(bx - 240, by - 110);
    ctx.lineTo(bx + 240, by - 195);
    ctx.stroke();
  }

  ctx.fillStyle = '#ffd43b';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('SHOGUN
AKUMA HAS BEEN BEHEADED', canvas.width / 2, 44);
ctx.fillStyle = '#f8f9fa';
ctx.font = '14px Georgia, serif';
ctx.fillText('Peace has returned to the realm of the Amegatana.', canvas.width / 2, canvas.height - 28);
}
function loop(now) {
const rawDt = (now - lastTime) / 1000;
lastTime = now;
const dt = Math.min(0.033, Math.max(0.001, rawDt));
if (enemies.finalBossKilled && !cutscene) {
cutscene = { x: enemies.finalBossKilled.x, y: enemies.finalBossKilled.y, timer: 0 };
enemies.finalBossKilled = null;
player.x = cutscene.x + 120;
player.facing = -1;
}
let nearStatue = null, nearSmith = false, nearTailor = false;
if (cutscene) {
cutscene.timer += dt;
if (cutscene.timer > 5.0) cutscene = null;
} else {
const res = player.update(dt, input, world);
nearStatue = res.nearStatue;
nearSmith = res.nearSmith;
nearTailor = res.nearTailor;
enemies.update(dt, player);
}
const focusX = cutscene ? cutscene.x : player.x + player.w / 2;
const focusY = cutscene ? cutscene.y - 90 : player.y + player.h / 2;
const targetCamX = focusX - canvas.width * 0.45;
const targetCamY = focusY - canvas.height * 0.58;
cameraX += (targetCamX - cameraX) * Math.min(1, dt * 8);
cameraY += (targetCamY - cameraY) * Math.min(1, dt * 8);
const camX = Math.round(cameraX);
const camY = Math.round(cameraY);
world.draw(ctx, camX, camY, canvas.width, canvas.height, player.animTime);
enemies.draw(ctx, camX, camY, player);
player.draw(ctx, camX, camY);
if (cutscene) {
drawExecutionCutscene(ctx, cutscene, camX, camY);
} else {
drawHUD(nearStatue, nearSmith, nearTailor);
}
input.endFrame();
requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
