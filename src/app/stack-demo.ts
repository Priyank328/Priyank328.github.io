import { Component, computed, DestroyRef, inject, signal } from '@angular/core';

type Layer = 'screen' | 'api' | 'sql' | null;
const STEP_MS = 650;

/**
 * A small simulation of one InventoryHub sale. Each click goes from the screen to the API to the
 * database and back, lighting up each layer in turn. Nothing leaves the browser.
 */
@Component({
  selector: 'app-stack-demo',
  template: `
    <div class="panel">
      <section class="layer screen" [class.on]="active() === 'screen'" aria-label="Screen">
        <h3>Screen</h3>
        <div class="product">
          <span>Circular saws in stock</span>
          <output class="count" aria-label="Units in stock">{{ stock() }}</output>
        </div>
        <div class="actions">
          <button type="button" class="button" [attr.aria-disabled]="busy()" (click)="sell()">Sell one</button>
          <button type="button" class="restock" [attr.aria-disabled]="busy()" (click)="restock()">Restock 3</button>
        </div>
      </section>
      <section class="layer api" [class.on]="active() === 'api'" aria-label="API">
        <h3>.NET API</h3>
        <code>{{ api() }}</code>
      </section>
      <section class="layer sql" [class.on]="active() === 'sql'" aria-label="Database">
        <h3>SQL Server</h3>
        <code>{{ sql() }}</code>
      </section>
    </div>
    <p class="status" role="status">{{ status() }}</p>
  `,
  styles: `
    :host { display: block; container-type: inline-size; }
    .panel { display: grid; grid-template-columns: 1.2fr 1fr 1fr; background: #000; color: #fff; outline: 1px solid var(--edge, #000); }
    .layer { min-width: 0; padding: clamp(20px, 2.4vw, 36px); display: flex; flex-direction: column; transition: background-color .2s, color .2s; border: 1px solid #000; }
    .layer + .layer { border-left-color: #3d3d3d; }
    .layer.on { background: #fff; color: #000; }
    .product { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; margin-top: auto; padding-top: 32px; }
    .count { font-size: clamp(5rem, 9vw, 8.5rem); font-weight: 500; letter-spacing: -.06em; line-height: .8; }
    .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; margin-top: 32px; }
    .actions .button { background: #fff; color: #000; }
    .actions .button:hover { background: #000; color: #fff; border-color: currentColor; }
    .layer.on .button { background: #000; color: #fff; }
    [aria-disabled=true] { cursor: default; }
    .restock { background: none; border: 0; padding: 12px 0; font: inherit; color: inherit; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; }
    code { display: block; min-height: 9.3em; margin-top: 24px; font: 450 .9375rem/1.55 ui-monospace, 'Cascadia Code', Menlo, monospace; letter-spacing: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
    .status { min-height: 3em; }
    @container (max-width: 960px) {
      .panel { grid-template-columns: 1fr 1fr; }
      .screen { grid-column: 1 / -1; }
      .product { padding-top: 4px; }
      .count { font-size: 5.5rem; }
      .actions { margin-top: 18px; }
      .status { min-height: 1.5em; }
      .layer.api, .layer.sql { border-top-color: #3d3d3d; }
      .layer.api { border-left-color: #000; }
      code { min-height: 4.7em; margin-top: 12px; }
    }
    @container (max-width: 520px) {
      .panel { grid-template-columns: minmax(0, 1fr); }
      .layer.sql { border-left-color: #000; }
    }
  `,
})
export class StackDemo {
  protected readonly stock = signal(3);
  protected readonly active = signal<Layer>(null);
  protected readonly api = signal('Waiting for a request');
  protected readonly sql = signal('Products\nPWR-3002  QuantityOnHand 3');
  protected readonly status = signal('A simulation of one sale. Each part lights up as the request passes through it.');
  protected readonly busy = computed(() => this.active() !== null);

  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  sell(): void {
    const left = this.stock() - 1;
    if (left >= 0) {
      this.run('Out', 1, left, `Sold. All three layers agree: ${left} left.`);
      return;
    }
    if (this.busy()) return;
    this.play([
      ['screen', () => this.status.set('Sending the sale…')],
      ['api', () => this.api.set('POST /api/stock-movements\n{ type: "Out", quantity: 1 }')],
      ['sql', () => this.sql.set('SELECT QuantityOnHand\n→ 0')],
      ['api', () => this.api.set('409 Conflict\nOnly 0 units are in stock')],
      ['screen', () => this.status.set('Refused. The API checked the stock first, so nothing changed.')],
    ]);
  }

  restock(): void {
    this.run('In', 3, this.stock() + 3, 'Restocked. The delivery is in the history too.');
  }

  private run(type: 'In' | 'Out', quantity: number, result: number, done: string): void {
    if (this.busy()) return;
    this.play([
      ['screen', () => this.status.set(type === 'Out' ? 'Sending the sale…' : 'Sending the delivery…')],
      ['api', () => this.api.set(`POST /api/stock-movements\n{ type: "${type}", quantity: ${quantity} }`)],
      ['sql', () => this.sql.set(`UPDATE Products\nSET QuantityOnHand = ${result}\nINSERT INTO StockMovements`)],
      ['api', () => this.api.set(`201 Created\n{ quantityAfter: ${result} }`)],
      ['screen', () => { this.stock.set(result); this.status.set(done); }],
    ]);
  }

  private play(steps: [Layer, () => void][]): void {
    const [step, ...rest] = steps;
    if (!step) {
      this.active.set(null);
      return;
    }
    this.active.set(step[0]);
    step[1]();
    this.timer = setTimeout(() => this.play(rest), STEP_MS);
  }
}
