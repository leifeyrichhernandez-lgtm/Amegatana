export class InputHandler {
  constructor(canvas) {
    this.keys = { left: false, right: false, up: false, down: false, jump: false, attack: false, dash: false, interact: false };
    this.justPressed = { jump: false, attack: false, dash: false, interact: false };

    window.addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase();
      if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
      if (k === 'a' || k === 'arrowleft') this.keys.left = true;
      if (k === 'd' || k === 'arrowright') this.keys.right = true;
      if (k === 'w' || k === 'arrowup') {
        this.keys.up = true;
        if (!this.keys.jump) this.justPressed.jump = true;
        this.keys.jump = true;
      }
      if (k === ' ') {
        if (!this.keys.jump) this.justPressed.jump = true;
        this.keys.jump = true;
      }
      if (k === 's' || k === 'arrowdown') this.keys.down = true;
      if (k === 'j' || k === 'z') {
        if (!this.keys.attack) this.justPressed.attack = true;
        this.keys.attack = true;
      }
      if (k === 'shift' || k === 'k' || k === 'x') {
        if (!this.keys.dash) this.justPressed.dash = true;
        this.keys.dash = true;
      }
      if (k === 'e' || k === 'f') {
        if (!this.keys.interact) this.justPressed.interact = true;
        this.keys.interact = true;
      }
    });

    window.addEventListener('keyup', (e) => {
      const k = e.key.toLowerCase();
      if (k === 'a' || k === 'arrowleft') this.keys.left = false;
      if (k === 'd' || k === 'arrowright') this.keys.right = false;
      if (k === 'w' || k === 'arrowup') { this.keys.up = false; this.keys.jump = false; }
      if (k === ' ') this.keys.jump = false;
      if (k === 's' || k === 'arrowdown') this.keys.down = false;
      if (k === 'j' || k === 'z') this.keys.attack = false;
      if (k === 'shift' || k === 'k' || k === 'x') this.keys.dash = false;
      if (k === 'e' || k === 'f') this.keys.interact = false;
    });

    if (canvas) {
      canvas.addEventListener('mousedown', (e) => {
        if (e.button === 0) { this.justPressed.attack = true; this.keys.attack = true; }
        if (e.button === 2) { this.justPressed.dash = true; this.keys.dash = true; }
      });
      canvas.addEventListener('mouseup', (e) => {
        if (e.button === 0) this.keys.attack = false;
        if (e.button === 2) this.keys.dash = false;
      });
      canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    }
  }

  endFrame() {
    this.justPressed.jump = false;
    this.justPressed.attack = false;
    this.justPressed.dash = false;
    this.justPressed.interact = false;
  }
}
