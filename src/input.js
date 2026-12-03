export class InputHandler {
  constructor(canvas) {
    this.canvas = canvas || document.getElementById('gameCanvas');
    this.keys = {
      left: false, right: false, up: false, down: false,
      jump: false, attack: false, dash: false, interact: false
    };
    this.justPressed = { jump: false, attack: false, dash: false, interact: false };
    this._bindKeyboard();
    this._bindMouse();
    this._bindTouch();
  }

  _setKey(action, isDown) {
    if (isDown && !this.keys[action]) {
      if (action in this.justPressed) this.justPressed[action] = true;
    }
    this.keys[action] = isDown;
  }

  _bindKeyboard() {
    const map = {
      KeyA: 'left', ArrowLeft: 'left',
      KeyD: 'right', ArrowRight: 'right',
      KeyW: 'up', ArrowUp: 'up',
      KeyS: 'down', ArrowDown: 'down',
      Space: 'jump',
      KeyJ: 'attack',
      KeyK: 'dash', ShiftLeft: 'dash', ShiftRight: 'dash',
      KeyE: 'interact'
    };

    window.addEventListener('keydown', (e) => {
      if (map[e.code]) this._setKey(map[e.code], true);
      if (e.code === 'KeyW' || e.code === 'ArrowUp') this._setKey('jump', true);
    });

    window.addEventListener('keyup', (e) => {
      if (map[e.code]) this._setKey(map[e.code], false);
      if (e.code === 'KeyW' || e.code === 'ArrowUp') this._setKey('jump', false);
    });
  }

  _bindMouse() {
    if (!this.canvas) return;
    this.canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) this._setKey('attack', true);
      if (e.button === 2) this._setKey('dash', true);
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this._setKey('attack', false);
      if (e.button === 2) this._setKey('dash', false);
    });
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  _bindTouch() {
    const buttons = [
      ['btn-left', 'left'], ['btn-right', 'right'],
      ['btn-jump', 'jump'], ['btn-attack', 'attack'],
      ['btn-dash', 'dash'], ['btn-interact', 'interact']
    ];

    buttons.forEach(([id, action]) => {
      const el = document.getElementById(id);
      if (!el) return;
      const start = (e) => { e.preventDefault(); e.stopPropagation(); el.classList.add('active'); this._setKey(action, true); };
      const end = (e) => { e.preventDefault(); e.stopPropagation(); el.classList.remove('active'); this._setKey(action, false); };
      el.addEventListener('touchstart', start, { passive: false });
      el.addEventListener('touchend', end);
      el.addEventListener('mousedown', start);
      el.addEventListener('mouseup', end);
    });
  }

  clearFrame() {
    this.justPressed.jump = false;
    this.justPressed.attack = false;
    this.justPressed.dash = false;
    this.justPressed.interact = false;
  }
}
