import { drawWorld } from './worldArt.js';

export class World {
  constructor() {
    this.platforms = [
      // Længere bund-terræn (udvidet til x = 4450)
      { x: -120, y: 540, w: 920, h: 240, type: 'ground' },
      { x: 860, y: 510, w: 680, h: 270, type: 'ground' },
      { x: 1620, y: 540, w: 860, h: 240, type: 'ground' },
      { x: 2560, y: 520, w: 940, h: 260, type: 'ground' },
      { x: 3560, y: 540, w: 920, h: 240, type: 'ground' },

      // Smedje & lave pagode-tage
      { x: 380, y: 410, w: 230, h: 24, type: 'roof' },
      { x: 680, y: 310, w: 220, h: 24, type: 'roof' },
      { x: 1020, y: 240, w: 240, h: 24, type: 'roof' },
      { x: 1360, y: 340, w: 220, h: 24, type: 'roof' },

      // Stor platform til Shadow Dash Scroll
      { x: 1660, y: 220, w: 360, h: 26, type: 'roof' },

      // Højere opstigning mod sky-templet
      { x: 1320, y: 110, w: 220, h: 24, type: 'roof' },
      { x: 960, y: -10, w: 240, h: 24, type: 'roof' },
      { x: 1300, y: -130, w: 240, h: 24, type: 'roof' },
      { x: 1660, y: -250, w: 250, h: 24, type: 'roof' },
      { x: 2020, y: -370, w: 260, h: 24, type: 'roof' },

      // Stor sky-arena til High Jump Scroll & Lord Kage (Garmadon-miniboss)
      { x: 2380, y: -480, w: 580, h: 30, type: 'roof' },
      { x: 3020, y: -340, w: 260, h: 24, type: 'roof' },
      { x: 3340, y: -190, w: 260, h: 24, type: 'roof' },

      // Østlige højdedrag & stor arena til Armor Scroll & Kenshi (Samurai-miniboss)
      { x: 2740, y: 360, w: 240, h: 24, type: 'roof' },
      { x: 3080, y: 220, w: 260, h: 24, type: 'roof' },
      { x: 3440, y: 110, w: 260, h: 24, type: 'roof' },
      { x: 3780, y: 240, w: 640, h: 32, type: 'roof' },

      // Klatrevægge
      { x: 1580, y: 240, w: 36, h: 300, type: 'wall' },
      { x: 2520, y: 240, w: 36, h: 280, type: 'wall' },
      { x: 3740, y: 40, w: 36, h: 230, type: 'wall' },
    ];

    this.bambooWalls = [
      { x: 1220, y: 390, w: 28, h: 120, hp: 3, maxHp: 3, shake: 0 },
      { x: 2450, y: 390, w: 28, h: 150, hp: 3, maxHp: 3, shake: 0 },
      { x: 3530, y: 390, w: 28, h: 150, hp: 4, maxHp: 4, shake: 0 },
    ];

    this.statues = [
      { x: 150, y: 540, glow: 0 },
      { x: 1740, y: 540, glow: 0 },
      { x: 2460, y: -480, glow: 0 },
      { x: 3640, y: 540, glow: 0 },
    ];

    this.blacksmith = { x: 470, y: 540 };

    this.scrolls = [
      { x: 260, y: 515, ability: 'lore', title: 'Legend of the Amegatana' },
      { x: 1850, y: 195, ability: 'dash', title: 'Shadow Dash Scroll', collected: false },
      { x: 2870, y: -505, ability: 'highJump', title: 'Dragon Leap Scroll', collected: false },
      { x: 4320, y: 215, ability: 'armor', title: 'Imperial Dragon Armor', collected: false },
    ];

    this.chests = [
      { x: 770, y: 286, amount: 30, opened: false },
      { x: 1265, y: 486, amount: 45, opened: false },
      { x: 1710, y: -274, amount: 60, opened: false },
      { x: 3180, y: 196, amount: 75, opened: false },
      { x: 4320, y: 516, amount: 90, opened: false },
    ];
  }

  draw(ctx, cameraX, cameraY, width, height, animTime) {
    drawWorld(ctx, this, cameraX, cameraY, width, height, animTime);
  }
}
