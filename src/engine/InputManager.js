/**
 * Decoupled Input Manager supporting Keyboard, Gamepad API, and Touch.
 */
export class InputManager {
  constructor() {
    this.keys = new Set();
    this.touch = { throttle: 0, brake: 0, steer: 0, drift: false };
    this.callbacks = { onPause: null, onCamera: null, onRestart: null };

    this._onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      if (!e.repeat) {
        if (e.code === 'KeyP' || e.code === 'Escape') this.callbacks.onPause?.();
        if (e.code === 'KeyC') this.callbacks.onCamera?.();
        if (e.code === 'KeyR') this.callbacks.onRestart?.();
      }
      this.keys.add(e.code);
    };

    this._onKeyUp = (e) => {
      this.keys.delete(e.code);
    };

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
  }

  setCallbacks({ onPause, onCamera, onRestart }) {
    this.callbacks = { onPause, onCamera, onRestart };
  }

  setTouch(partial) {
    Object.assign(this.touch, partial);
  }

  getState() {
    let throttle = this.touch.throttle;
    let brake = this.touch.brake;
    let steer = this.touch.steer;
    let drift = this.touch.drift;

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) throttle = 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) brake = 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) steer += 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) steer -= 1;
    if (this.keys.has('Space')) drift = true;

    // Gamepad polling (standard mapping)
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (pad) {
      if (pad.buttons[7]?.value > 0.1) throttle = Math.max(throttle, pad.buttons[7].value);
      if (pad.buttons[6]?.value > 0.1) brake = Math.max(brake, pad.buttons[6].value);
      if (Math.abs(pad.axes[0]) > 0.15) steer = -pad.axes[0];
      if (pad.buttons[0]?.pressed) drift = true;
    }

    return {
      throttle: Math.min(1, throttle),
      brake: Math.min(1, brake),
      steer: Math.max(-1, Math.min(1, steer)),
      drift,
    };
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
  }
}
