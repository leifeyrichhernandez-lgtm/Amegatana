import { drawWorldDecor } from './worldArt.js?v=3';

export class World {
  constructor() {
    this.platforms = [
      // Zone 1-3: Entrance, Pillars & Forest Shrine
      { x: -300, y: 500, w: 1150, h: 450 }, { x: 420, y: 400, w: 160, h: 20 }, { x: 650, y: 310, w: 180, h: 20 },
      { x: 980, y: 470, w: 500, h: 480 }, { x: 1120, y: 360, w: 150, h: 20 },
      { x: 1610, y: 430, w: 140, h: 520 }, { x: 1840, y: 350, w: 170, h: 20 },
      { x: 2110, y: 270, w: 170, h: 20 }, { x: 2400, y: 340, w: 170, h: 20 },
      { x: 2700, y: 480, w: 850, h: 470 }, { x: 2880, y: 370, w: 170, h: 20 }, { x: 3140, y: 280, w: 190, h: 20 },

      // Zone 4-5: High Canopy & Floating Sky Islands #1 (Jump Boost Scroll!)
      { x: 3670, y: 440, w: 230, h: 20 }, { x: 3860, y: 340, w: 160, h: 20 },
      { x: 3650, y: 240, w: 160, h: 20 }, { x: 3900, y: 150, w: 180, h: 20 },
      { x: 4160, y: 180, w: 260, h: 20 }, { x: 4510, y: 280, w: 170, h: 20 },
      // Sky Ascent #1
      { x: 4120, y: 40, w: 160, h: 22, sky: true }, { x: 3840, y: -70, w: 170, h: 22, sky: true },
      { x: 4140, y: -180, w: 180, h: 22, sky: true }, { x: 4450, y: -270, w: 260, h: 24, sky: true },

      { x: 4430, y: 480, w: 1750, h: 470 }, { x: 4950, y: 360, w: 220, h: 20 },
      { x: 5320, y: 290, w: 200, h: 20 }, { x: 5680, y: 370, w: 190, h: 20 },

      // Zone 6-7: Sunken Ravine & Outer Temple Bridge
      { x: 6340, y: 580, w: 320, h: 370 }, { x: 6820, y: 680, w: 920, h: 320 },
      { x: 7020, y: 570, w: 160, h: 20 }, { x: 7280, y: 480, w: 160, h: 20 }, { x: 7540, y: 390, w: 180, h: 20 },
      { x: 7850, y: 460, w: 720, h: 490 }, { x: 8740, y: 420, w: 220, h: 20 }, { x: 9120, y: 350, w: 220, h: 20 },
      { x: 9500, y: 440, w: 1200, h: 510 }, { x: 9850, y: 330, w: 200, h: 20 }, { x: 10200, y: 250, w: 220, h: 20 },
      { x: 10860, y: 440, w: 1600, h: 510 },

      // Zone 8-9: Wall-Jump Shaft, Floating Sky Islands #2 (Dragon Armor!) & Blacksmith
      { x: 12620, y: 420, w: 220, h: 530 }, { x: 12960, y: 120, w: 55, h: 440 },
      { x: 12770, y: 40, w: 55, h: 290 }, { x: 12960, y: -40, w: 260, h: 160 },
      // Sky Ascent #2 (High Floating Islands for Sacred Armor!)
      { x: 13260, y: -170, w: 190, h: 22, sky: true }, { x: 12950, y: -290, w: 190, h: 22, sky: true },
      { x: 13280, y: -410, w: 210, h: 22, sky: true }, { x: 13620, y: -510, w: 300, h: 24, sky: true },

      { x: 13380, y: 140, w: 240, h: 20 }, { x: 13760, y: 280, w: 260, h: 20 },
      { x: 14180, y: 480, w: 2900, h: 470 }, { x: 14750, y: 360, w: 240, h: 20 },
      { x: 15200, y: 270, w: 240, h: 20 }, { x: 15650, y: 320, w: 260, h: 20 }
    ];

    this.statues = [
      { x: 250, y: 500, glow: 0 }, { x: 3320, y: 480, glow: 0 }, { x: 4560, y: 480, glow: 0 },
      { x: 7960, y: 460, glow: 0 }, { x: 11020, y: 440, glow: 0 }, { x: 14320, y: 480, glow: 0 }
    ];

    this.toriiGates = [
      { x: 40, y: 500 }, { x: 2760, y: 480 }, { x: 4490, y: 480 },
      { x: 6890, y: 680 }, { x: 9580, y: 440 }, { x: 14250, y: 480 }
    ];

    this.lanterns = [
      { x: 140, y: 430 }, { x: 1050, y: 400 }, { x: 2820, y: 410 },
      { x: 4650, y: 410 }, { x: 9650, y: 370 }, { x: 14420, y: 410 }, { x: 16480, y: 410 }
    ];

    this.scrolls = [
      { x: 155, y: 500, ability: 'lore', title: 'Scroll of the Amegatana', collected: false },
      { x: 3235, y: 280, ability: 'dash', title: 'Shadow Step (Dash)', collected: false },
      { x: 4580, y: -270, ability: 'highJump', title: 'Wind Strider (+50% Jump Height)', collected: false },
      { x: 13770, y: -510, ability: 'armor', title: 'Sacred Dragon Armor (+1 Max HP)', collected: false }
    ];

    this.bambooWalls = [{ x: 16280, y: 320, w: 46, h: 160, hp: 3, shake: 0 }];
    this.blacksmith = { x: 16620, y: 480 };
    this.chests = [
      { x: 720, y: 310, amount: 15, opened: false }, { x: 4280, y: 180, amount: 25, opened: false },
      { x: 10290, y: 250, amount: 25, opened: false }, { x: 15290, y: 270, amount: 30, opened: false }
    ];

    this.bambooLayers = [this._generateBamboo(235, 0.25, '#0b161a', 18), this._generateBamboo(195, 0.5, '#112328', 26)];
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
