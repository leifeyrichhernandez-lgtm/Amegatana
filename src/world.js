import { drawWorldDecor } from './worldArt.js?v=3';

export class World {
  constructor() {
    this.platforms = [
      // Zone 1-3: Entrance, Pillars & Forest Shrine (Larger Dash Scroll Platform)
      { x: -300, y: 500, w: 1150, h: 450 }, { x: 420, y: 400, w: 180, h: 20 }, { x: 660, y: 310, w: 200, h: 20 },
      { x: 980, y: 470, w: 540, h: 480 }, { x: 1120, y: 360, w: 170, h: 20 },
      { x: 1640, y: 430, w: 160, h: 520 }, { x: 1880, y: 350, w: 190, h: 20 },
      { x: 2150, y: 270, w: 190, h: 20 }, { x: 2440, y: 340, w: 190, h: 20 },
      { x: 2740, y: 480, w: 920, h: 470 }, { x: 2900, y: 370, w: 200, h: 20 },
      { x: 3140, y: 270, w: 380, h: 22 }, // Large Dash Scroll Platform

      // Zone 4-5: Higher Sky Ascent #1 -> Large Arena for 4-Armed Oni Miniboss!
      { x: 3760, y: 440, w: 240, h: 20 }, { x: 3960, y: 330, w: 180, h: 20 },
      { x: 3720, y: 220, w: 180, h: 20 }, { x: 3960, y: 120, w: 200, h: 20 },
      { x: 4240, y: 150, w: 280, h: 20 }, { x: 4580, y: 260, w: 190, h: 20 },
      { x: 4160, y: 10, w: 180, h: 22, sky: true }, { x: 3860, y: -110, w: 190, h: 22, sky: true },
      { x: 4160, y: -230, w: 200, h: 22, sky: true }, { x: 4460, y: -340, w: 210, h: 22, sky: true },
      { x: 4750, y: -430, w: 520, h: 26, sky: true }, // Large Sky Arena for Jump Scroll + Garmadon-style Boss!

      { x: 4500, y: 480, w: 1850, h: 470 }, { x: 5020, y: 360, w: 240, h: 20 },
      { x: 5400, y: 280, w: 220, h: 20 }, { x: 5780, y: 360, w: 210, h: 20 },

      // Zone 6-7: Deeper Ravine & Outer Temple Bridge
      { x: 6480, y: 580, w: 340, h: 370 }, { x: 6960, y: 700, w: 960, h: 320 },
      { x: 7160, y: 580, w: 180, h: 20 }, { x: 7440, y: 480, w: 180, h: 20 }, { x: 7720, y: 380, w: 200, h: 20 },
      { x: 8040, y: 460, w: 780, h: 490 }, { x: 8960, y: 420, w: 240, h: 20 }, { x: 9340, y: 340, w: 240, h: 20 },
      { x: 9720, y: 440, w: 1250, h: 510 }, { x: 10080, y: 330, w: 220, h: 20 }, { x: 10440, y: 250, w: 240, h: 20 },
      { x: 11100, y: 440, w: 1650, h: 510 },

      // Zone 8-9: Tall Wall-Jump Shaft, High Sky Arena #2 (Samurai Boss + Armor!) & Extended Sanctum
      { x: 12900, y: 420, w: 240, h: 530 }, { x: 13260, y: 60, w: 55, h: 500 },
      { x: 13060, y: -40, w: 55, h: 360 }, { x: 13260, y: -120, w: 280, h: 180 },
      { x: 13600, y: -250, w: 200, h: 22, sky: true }, { x: 13280, y: -380, w: 210, h: 22, sky: true },
      { x: 13620, y: -510, w: 220, h: 22, sky: true }, { x: 13960, y: -620, w: 560, h: 26, sky: true }, // Large Sky Arena for Armor + Classic Samurai Boss!

      { x: 13700, y: 120, w: 260, h: 20 }, { x: 14100, y: 260, w: 280, h: 20 },
      { x: 14540, y: 480, w: 3400, h: 470 }, { x: 15100, y: 360, w: 260, h: 20 },
      { x: 15560, y: 260, w: 260, h: 20 }, { x: 16020, y: 320, w: 280, h: 20 },
      { x: 16500, y: 240, w: 280, h: 20 }
    ];

    this.statues = [
      { x: 250, y: 500, glow: 0 }, { x: 3440, y: 480, glow: 0 }, { x: 4640, y: 480, glow: 0 },
      { x: 8160, y: 460, glow: 0 }, { x: 11260, y: 440, glow: 0 }, { x: 14700, y: 480, glow: 0 }
    ];

    this.toriiGates = [
      { x: 40, y: 500 }, { x: 2800, y: 480 }, { x: 4560, y: 480 },
      { x: 7040, y: 700 }, { x: 9800, y: 440 }, { x: 14620, y: 480 }
    ];

    this.lanterns = [
      { x: 140, y: 430 }, { x: 1050, y: 400 }, { x: 2880, y: 410 },
      { x: 4720, y: 410 }, { x: 9880, y: 370 }, { x: 14800, y: 410 }, { x: 17350, y: 410 }
    ];

    this.scrolls = [
      { x: 155, y: 500, ability: 'lore', title: 'Scroll of the Amegatana', collected: false },
      { x: 3330, y: 270, ability: 'dash', title: 'Shadow Step (Dash)', collected: false },
      { x: 5150, y: -430, ability: 'highJump', title: 'Wind Strider (+50% Jump Height)', collected: false },
      { x: 14400, y: -620, ability: 'armor', title: 'Sacred Dragon Armor (+1 Max HP)', collected: false }
    ];

    this.bambooWalls = [{ x: 17120, y: 320, w: 46, h: 160, hp: 3, shake: 0 }];
    this.blacksmith = { x: 17520, y: 480 };
    this.chests = [
      { x: 750, y: 310, amount: 15, opened: false }, { x: 4360, y: 150, amount: 25, opened: false },
      { x: 10540, y: 250, amount: 25, opened: false }, { x: 15680, y: 260, amount: 30, opened: false }
    ];

    this.bambooLayers = [this._generateBamboo(255, 0.25, '#0b161a', 18), this._generateBamboo(215, 0.5, '#112328', 26)];
  }

  _generateBamboo(count, parallax, color, width) {
    const stalks = [];
    for (let i = 0; i < count; i++) stalks.push({ x: -400 + i * 115 + (i % 3) * 25, w: width + (i % 2) * 6 });
    return { parallax, color, stalks };
  }

  draw(ctx, cameraX, cameraY, viewW, viewH, time, forgeAnim = 0) {
    drawWorldDecor(ctx, this, cameraX, cameraY, viewW, viewH, time, forgeAnim);
  }
}
