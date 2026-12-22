import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';

interface Dot {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  homeX: number;
  homeY: number;
}

const DOTS = 20_000;
const PULL = 0.03; // how strongly a dot is pulled home
const FRICTION = 0.85; // how much speed it keeps each step
const REACH = 90; // how close the pointer must be to push a dot, in pixels

/** Moves one dot by one step. Kept apart from the drawing so it can be tested. */
export function moveDot(dot: Dot, pointer: { x: number; y: number } | null): void {
  // 1. Pull the dot towards its home.
  dot.speedX += (dot.homeX - dot.x) * PULL;
  dot.speedY += (dot.homeY - dot.y) * PULL;

  // 2. Push it away from the pointer. The closer it is, the harder the push.
  if (pointer) {
    const dx = dot.x - pointer.x;
    const dy = dot.y - pointer.y;
    const distance = Math.hypot(dx, dy);
    if (distance > 0 && distance < REACH) {
      const push = (1 - distance / REACH) * 4;
      dot.speedX += (dx / distance) * push;
      dot.speedY += (dy / distance) * push;
    }
  }

  // 3. Slow down a little, then move.
  dot.speedX *= FRICTION;
  dot.speedY *= FRICTION;
  dot.x += dot.speedX;
  dot.y += dot.speedY;
}

/** The greeting, drawn with dots that gather from random places and move away from the pointer. */
@Component({
  selector: 'app-name-dots',
  template: `<canvas #canvas role="img" aria-label="Hi, I am Priyank Mistry" (pointermove)="onPointer($event)" (pointerleave)="pointer = null"></canvas>`,
  styles: `
    :host { display: block; }
    canvas { display: block; width: 100%; height: clamp(320px, 58svh, 600px); touch-action: pan-y; }
  `,
})
export class NameDots {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  protected pointer: { x: number; y: number } | null = null;
  private dots: Dot[] = [];
  private width = 0;
  private height = 0;
  private frame = 0;

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(async () => {
      if (!document.fonts) return; // the test environment can't load fonts or draw on a canvas
      await document.fonts.load('600 100px "Host Grotesk Variable"');
      const resize = new ResizeObserver(() => this.setUp());
      resize.observe(this.canvasRef().nativeElement);
      destroy.onDestroy(() => {
        resize.disconnect();
        cancelAnimationFrame(this.frame);
      });
    });
  }

  protected onPointer(event: PointerEvent): void {
    this.pointer = { x: event.offsetX, y: event.offsetY };
    this.start();
  }

  /** Sizes the canvas and gives every dot a home inside the letters. */
  private setUp(): void {
    const canvas = this.canvasRef().nativeElement;
    if (canvas.clientWidth === this.width && canvas.clientHeight === this.height) return;
    this.width = canvas.clientWidth;
    this.height = canvas.clientHeight;
    canvas.width = this.width * devicePixelRatio;
    canvas.height = this.height * devicePixelRatio;

    const homes = this.pixelsInText();
    this.dots = Array.from({ length: DOTS }, (_, i) => {
      const home = homes[Math.floor(Math.random() * homes.length)];
      const old = this.dots[i];
      return {
        x: old?.x ?? Math.random() * this.width,
        y: old?.y ?? Math.random() * this.height,
        speedX: 0,
        speedY: 0,
        homeX: home.x,
        homeY: home.y,
      };
    });

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const dot of this.dots) {
        dot.x = dot.homeX;
        dot.y = dot.homeY;
      }
    }
    this.start();
  }

  /** Writes the greeting on a hidden canvas and returns the position of every coloured pixel. */
  private pixelsInText(): { x: number; y: number }[] {
    const lines = this.width < 700 ? ['Hi, I am', 'Priyank', 'Mistry'] : ['Hi, I am', 'Priyank Mistry'];
    const hidden = document.createElement('canvas');
    hidden.width = this.width;
    hidden.height = this.height;
    const ctx = hidden.getContext('2d')!;

    ctx.font = '600 100px "Host Grotesk Variable"';
    const widest = Math.max(...lines.map((line) => ctx.measureText(line).width));
    const size = Math.min((this.width / widest) * 97, (this.height / lines.length) * 0.95);
    ctx.font = `600 ${size}px "Host Grotesk Variable"`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    lines.forEach((line, i) => {
      const middle = this.height / 2 + (i - (lines.length - 1) / 2) * size * 0.95;
      ctx.fillText(line, this.width / 2, middle);
    });

    const { data } = ctx.getImageData(0, 0, this.width, this.height);
    const pixels: { x: number; y: number }[] = [];
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const opacity = data[(y * this.width + x) * 4 + 3];
        if (opacity > 128) pixels.push({ x, y });
      }
    }
    return pixels;
  }

  private start(): void {
    if (!this.frame) this.frame = requestAnimationFrame(() => this.tick());
  }

  /** One frame: move every dot, draw them all, and stop once nothing is moving. */
  private tick(): void {
    const ctx = this.canvasRef().nativeElement.getContext('2d')!;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.fillStyle = '#fff';

    let moving = false;
    for (const dot of this.dots) {
      moveDot(dot, this.pointer);
      ctx.fillRect(dot.x, dot.y, 1.8, 1.8);
      if (Math.abs(dot.speedX) + Math.abs(dot.speedY) > 0.05) moving = true;
    }
    this.frame = 0;
    if (moving) this.start();
  }
}
