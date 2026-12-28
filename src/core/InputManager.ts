export interface MouseDelta {
  x: number;
  y: number;
}

const BLOCKED_KEYS = new Set([
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'KeyQ',
  'KeyE',
  'KeyR',
  'KeyF',
  'KeyT',
  'KeyH',
  'KeyX',
  'ShiftLeft',
  'ShiftRight',
  'Space',
  'Tab',
]);

/**
 * Keyboard and raw mouse input with Pointer Lock. Mouse deltas are accumulated
 * from movementX/Y (not cursor position) and consumed once per simulation tick.
 */
export class InputManager {
  private readonly keys = new Set<string>();
  private readonly pressed = new Set<string>();
  private readonly buttons = new Set<number>();
  private wheel = 0;
  private deltaX = 0;
  private deltaY = 0;
  private pointerNx = 0;
  private pointerNy = 0;
  private locked = false;
  private unlockedInput = false;
  private disposed = false;
  /** Every key, button and mouse move reads as untouched (menus over a live match, or being down). */
  muted = false;
  /** Whether the browser granted unaccelerated mouse data. */
  rawInput = false;

  onLockChange?: (locked: boolean) => void;
  onLockError?: () => void;

  constructor(private readonly element: HTMLElement) {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.handleBlur);
    window.addEventListener('wheel', this.handleWheel, { passive: true });
    document.addEventListener('mousemove', this.handleMouseMove);
    document.addEventListener('mousedown', this.handleMouseDown);
    document.addEventListener('mouseup', this.handleMouseUp);
    document.addEventListener('pointerlockchange', this.handlePointerLockChange);
    document.addEventListener('pointerlockerror', this.handlePointerLockError);
    this.element.addEventListener('contextmenu', this.handleContextMenu);
    this.element.addEventListener('mouseleave', this.handleMouseLeave);
  }

  get isLocked(): boolean {
    return this.locked;
  }

  /**
   * Accept real mouse look and clicks without Pointer Lock. Used by
   * `?autostart=1` and as a fallback when the host browser refuses pointer
   * capture (e.g. an embedded preview pane). Only events landing on the
   * viewport element count, so UI clicks never fire the weapon.
   */
  setUnlockedInput(enabled: boolean): void {
    this.unlockedInput = enabled;
    if (!enabled && !this.locked) {
      this.buttons.clear();
      this.deltaX = 0;
      this.deltaY = 0;
      this.pointerNx = 0;
      this.pointerNy = 0;
    }
  }

  /**
   * Unlocked play only: raw motion stops once the OS cursor is parked on a
   * viewport edge, so holding it against an edge keeps the turn going and
   * full 360s stay reachable without pointer capture. Returns -1..1 per axis
   * (positive = right / down), zero while pointer-locked or away from edges.
   */
  getEdgeTurn(): MouseDelta {
    if (this.locked || !this.unlockedInput) return { x: 0, y: 0 };
    const margin = 0.07;
    const edge = (v: number): number => {
      const mag = Math.abs(v);
      if (mag <= 1 - margin) return 0;
      return Math.sign(v) * Math.min(1, (mag - (1 - margin)) / margin);
    };
    return { x: edge(this.pointerNx), y: edge(this.pointerNy) };
  }

  /** Raw mouse movement is accepted without pointer lock. */
  get hasUnlockedInput(): boolean {
    return this.unlockedInput;
  }

  /**
   * Test hooks for `?autostart=1`: queue synthetic mouse input without an OS
   * pointer lock, so automated runs never depend on real mouse events.
   */
  injectMouseButton(button: number, down: boolean): void {
    if (down) {
      if (!this.buttons.has(button)) this.pressed.add(`Mouse${button}`);
      this.buttons.add(button);
    } else {
      this.buttons.delete(button);
    }
  }

  injectMouseDelta(dx: number, dy: number): void {
    this.deltaX += dx;
    this.deltaY += dy;
  }

  requestPointerLock(): void {
    if (this.locked) return;
    // Raw input skips the system's pointer speed and acceleration. Browsers or
    // systems without it reject the option, so the plain lock comes second.
    const lock = (options?: { unadjustedMovement: boolean }): Promise<void> =>
      Promise.resolve(this.element.requestPointerLock(options) as unknown as Promise<void> | undefined);
    lock({ unadjustedMovement: true }).then(
      () => (this.rawInput = true),
      (error: unknown) => {
        this.rawInput = false;
        if (error instanceof DOMException && error.name === 'NotSupportedError') return lock().catch(() => this.onLockError?.());
        this.onLockError?.();
        return undefined;
      },
    );
  }

  exitPointerLock(): void {
    if (document.pointerLockElement === this.element) {
      document.exitPointerLock();
    }
  }

  /** Consume accumulated raw mouse movement since the previous call. */
  consumeMouseDelta(): MouseDelta {
    const delta = this.muted ? { x: 0, y: 0 } : { x: this.deltaX, y: this.deltaY };
    this.deltaX = 0;
    this.deltaY = 0;
    return delta;
  }

  peekMouseDelta(): MouseDelta {
    return { x: this.deltaX, y: this.deltaY };
  }

  isDown(code: string): boolean {
    return !this.muted && this.keys.has(code);
  }

  isMouseDown(button: number): boolean {
    return !this.muted && this.buttons.has(button);
  }

  /** Wheel notches this frame: 1 down, -1 up. */
  get wheelStep(): number {
    return this.muted ? 0 : Math.sign(this.wheel);
  }

  /** True only on the frame a key or mouse button transitioned down. */
  wasPressed(code: string): boolean {
    return !this.muted && this.pressed.has(code);
  }

  /** Movement axes in the conventional -1..1 range. */
  getMoveAxes(): { forward: number; strafe: number } {
    let forward = 0;
    let strafe = 0;
    if (this.isDown('KeyW')) forward += 1;
    if (this.isDown('KeyS')) forward -= 1;
    if (this.isDown('KeyD')) strafe += 1;
    if (this.isDown('KeyA')) strafe -= 1;
    return { forward, strafe };
  }

  getLeanAxis(): number {
    return (this.isDown('KeyE') ? 1 : 0) - (this.isDown('KeyQ') ? 1 : 0);
  }

  get sprintHeld(): boolean {
    return this.isDown('ShiftLeft') || this.isDown('ShiftRight');
  }

  /** Clear per-frame edge state. Call once at the end of every rendered frame. */
  endFrame(): void {
    this.pressed.clear();
    this.wheel = 0;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('blur', this.handleBlur);
    window.removeEventListener('wheel', this.handleWheel);
    document.removeEventListener('mousemove', this.handleMouseMove);
    document.removeEventListener('mousedown', this.handleMouseDown);
    document.removeEventListener('mouseup', this.handleMouseUp);
    document.removeEventListener('pointerlockchange', this.handlePointerLockChange);
    document.removeEventListener('pointerlockerror', this.handlePointerLockError);
    this.element.removeEventListener('contextmenu', this.handleContextMenu);
    this.element.removeEventListener('mouseleave', this.handleMouseLeave);
  }

  private readonly handleWheel = (event: WheelEvent): void => {
    if (this.locked || event.target === this.element) this.wheel += event.deltaY;
  };

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    // Typing a name or room code is not playing.
    if (event.code === 'Escape' || event.target instanceof HTMLInputElement) return;
    if (!this.keys.has(event.code)) {
      this.pressed.add(event.code);
    }
    this.keys.add(event.code);
    if (this.locked && (BLOCKED_KEYS.has(event.code) || event.code.startsWith('Arrow'))) {
      event.preventDefault();
    }
  };

  private readonly handleKeyUp = (event: KeyboardEvent): void => {
    this.keys.delete(event.code);
  };

  private readonly handleBlur = (): void => {
    this.keys.clear();
    this.buttons.clear();
    this.deltaX = 0;
    this.deltaY = 0;
    this.pointerNx = 0;
    this.pointerNy = 0;
  };

  private readonly handleMouseLeave = (): void => {
    this.pointerNx = 0;
    this.pointerNy = 0;
  };

  private readonly handleMouseMove = (event: MouseEvent): void => {
    if (!this.locked) {
      if (!this.unlockedInput || event.target !== this.element) return;
      const rect = this.element.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        this.pointerNx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
        this.pointerNy = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      }
    }
    // Without raw input browsers now and then report the cursor being put back as one huge move.
    if (!this.rawInput && this.locked && Math.hypot(event.movementX, event.movementY) > 400) return;
    this.deltaX += event.movementX || 0;
    this.deltaY += event.movementY || 0;
  };

  private readonly handleMouseDown = (event: MouseEvent): void => {
    if (!this.locked && (!this.unlockedInput || event.target !== this.element)) return;
    this.buttons.add(event.button);
    this.pressed.add(`Mouse${event.button}`);
    if (event.button === 2) event.preventDefault();
  };

  private readonly handleMouseUp = (event: MouseEvent): void => {
    this.buttons.delete(event.button);
  };

  private readonly handlePointerLockChange = (): void => {
    const nowLocked = document.pointerLockElement === this.element;
    if (nowLocked === this.locked) return;
    this.locked = nowLocked;
    if (!nowLocked) {
      this.keys.clear();
      this.buttons.clear();
      this.deltaX = 0;
      this.deltaY = 0;
      this.pointerNx = 0;
      this.pointerNy = 0;
    }
    this.onLockChange?.(nowLocked);
  };

  private readonly handlePointerLockError = (): void => {
    this.onLockError?.();
  };

  private readonly handleContextMenu = (event: MouseEvent): void => {
    event.preventDefault();
  };
}
