import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, signal, viewChild } from '@angular/core';

export interface Dot {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  homeX: number;
  homeY: number;
}

const CELL = 3; // the letters are cut into squares this big, in pixels
const MARGIN = 90; // room around the text for dots to fly into
const PULL = 0.035; // how strongly a dot is pulled home
const FRICTION = 0.84; // how much speed it keeps each step
const REACH = 75; // how close the pointer must be to push a dot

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

/**
 * Normal text that breaks into dots around the mouse and closes up again.
 * At rest it is plain HTML text. While dots are moving, a canvas on top draws the same letters
 * with holes where the dots have left. Touch screens and reduced motion keep the plain text.
 */
@Component({
  selector: 'app-scatter-text',
  template: `<span #label [class.hidden]="scattering()">{{ text() }}</span><canvas #canvas aria-hidden="true"></canvas>`,
  styles: `
    :host { display: block; }
    .hidden { color: transparent; text-shadow: none; }
    canvas { position: absolute; left: -90px; top: -90px; pointer-events: none; }
  `,
})
export class ScatterText {
  readonly text = input.required<string>();
  protected readonly scattering = signal(false);

  private readonly label = viewChild.required<ElementRef<HTMLElement>>('label');
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly letters = typeof document === 'undefined' ? null : document.createElement('canvas');
  private dots: Dot[] = [];
  private pointer: { x: number; y: number } | null = null;
  private frame = 0;

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(async () => {
      if (!document.fonts || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
      await document.fonts.ready;
      const onMove = (event: PointerEvent) => this.onMove(event);
      const resize = new ResizeObserver(() => this.setUp());
      resize.observe(this.label().nativeElement.parentElement!);
      document.addEventListener('pointermove', onMove, { passive: true });
      destroy.onDestroy(() => {
        resize.disconnect();
        document.removeEventListener('pointermove', onMove);
        cancelAnimationFrame(this.frame);
      });
    });
  }

  /** Draws the letters once on a hidden canvas and cuts them into dots. */
  private setUp(): void {
    const host = this.label().nativeElement.parentElement!;
    const style = getComputedStyle(this.label().nativeElement);
    const width = host.offsetWidth;
    const height = host.offsetHeight;
    const scale = devicePixelRatio;
    this.dots = [];
    this.scattering.set(false);

    for (const canvas of [this.canvasRef().nativeElement, this.letters!]) {
      canvas.width = (width + MARGIN * 2) * scale;
      canvas.height = (height + MARGIN * 2) * scale;
      canvas.style.width = `${width + MARGIN * 2}px`;
      canvas.style.height = `${height + MARGIN * 2}px`;
      canvas.getContext('2d')!.scale(scale, scale);
    }

    const ctx = this.letters!.getContext('2d', { willReadFrequently: true })!;
    ctx.font = `${style.fontWeight} expanded ${style.fontSize} ${style.fontFamily}`;
    ctx.letterSpacing = style.letterSpacing;
    ctx.fillStyle = '#fff';
    const text = style.textTransform === 'uppercase' ? this.text().toUpperCase() : this.text();
    const size = ctx.measureText(text);
    // If this browser can't draw the letters exactly like the page does, leave the plain text alone.
    if (Math.abs(size.width - width) > 3) return;

    const baseline = MARGIN + (height + size.fontBoundingBoxAscent - size.fontBoundingBoxDescent) / 2;
    ctx.fillText(text, MARGIN, baseline);
    const image = ctx.getImageData(0, 0, this.letters!.width, this.letters!.height);
    for (let y = 0; y < height + MARGIN * 2; y += CELL) {
      for (let x = 0; x < width + MARGIN * 2; x += CELL) {
        const px = Math.round((x + CELL / 2) * scale);
        const py = Math.round((y + CELL / 2) * scale);
        const opacity = image.data[(py * image.width + px) * 4 + 3];
        if (opacity > 60) this.dots.push({ x, y, speedX: 0, speedY: 0, homeX: x, homeY: y });
      }
    }

    if (style.textShadow !== 'none') {
      ctx.shadowColor = 'rgb(0 0 0 / .6)';
      ctx.shadowBlur = parseFloat(style.fontSize) * 0.16 * scale;
      ctx.fillText(text, MARGIN, baseline);
    }
  }

  private onMove(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || !this.dots.length) return;
    const box = this.canvasRef().nativeElement.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const near = x > 0 && y > 0 && x < box.width && y < box.height;
    this.pointer = near ? { x, y } : null;
    if (near || this.scattering()) this.start();
  }

  private start(): void {
    if (!this.frame) this.frame = requestAnimationFrame(() => this.tick());
  }

  /** One frame: move the dots, cut holes where they came from, and draw them where they are now. */
  private tick(): void {
    this.frame = 0;
    const canvas = this.canvasRef().nativeElement;
    const ctx = canvas.getContext('2d')!;
    const width = canvas.width / devicePixelRatio;
    const height = canvas.height / devicePixelRatio;

    const away: Dot[] = [];
    let moving = false;
    for (const dot of this.dots) {
      moveDot(dot, this.pointer);
      if (Math.abs(dot.x - dot.homeX) + Math.abs(dot.y - dot.homeY) > 0.6) away.push(dot);
      if (Math.abs(dot.speedX) + Math.abs(dot.speedY) > 0.05) moving = true;
    }

    ctx.clearRect(0, 0, width, height);
    this.scattering.set(away.length > 0);
    if (away.length) {
      ctx.drawImage(this.letters!, 0, 0, width, height);
      for (const dot of away) ctx.clearRect(dot.homeX, dot.homeY, CELL, CELL);
      ctx.fillStyle = '#fff';
      for (const dot of away) ctx.fillRect(dot.x, dot.y, CELL - 0.8, CELL - 0.8);
    }
    if (moving) this.start();
  }
}
