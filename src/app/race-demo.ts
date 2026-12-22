import { Component, computed, DestroyRef, inject, signal } from '@angular/core';

interface Step {
  who: 'Asha' | 'Ben';
  text: string;
  outcome?: 'sold' | 'refused';
}

const STEP_MS = 900;

const WITHOUT_CHECK: Step[] = [
  { who: 'Asha', text: 'Reads the stock: 1 left' },
  { who: 'Ben', text: 'Reads the stock: 1 left' },
  { who: 'Asha', text: 'Saves 1 − 1 = 0', outcome: 'sold' },
  { who: 'Ben', text: 'Saves 1 − 1 = 0', outcome: 'sold' },
];

const WITH_CHECK: Step[] = [
  { who: 'Asha', text: 'Reads the stock: 1 left, version 7' },
  { who: 'Ben', text: 'Reads the stock: 1 left, version 7' },
  { who: 'Asha', text: 'Saves 0. Still version 7, so it works. Now version 8.', outcome: 'sold' },
  { who: 'Ben', text: 'Saves 0. No longer version 7, so SQL Server rejects it. Reloads: 0 left.', outcome: 'refused' },
];

/** Two people buy the last saw at the same moment, with and without the rowversion check. */
@Component({
  selector: 'app-race-demo',
  template: `
    <div class="panel">
      <div class="controls">
        <button type="button" [attr.aria-pressed]="mode() === 'without'" (click)="run('without')">Buy without the check</button>
        <button type="button" [attr.aria-pressed]="mode() === 'with'" (click)="run('with')">Buy with the check</button>
      </div>
      <div class="people">
        @for (person of people; track person) {
          <section>
            <h3>{{ person }}</h3>
            <ol>
              @for (step of shown(); track $index) {
                @if (step.who === person) {
                  <li>{{ step.text }} @if (step.outcome) { <strong [class.refused]="step.outcome === 'refused'">{{ step.outcome === 'sold' ? 'Sold' : 'Out of stock' }}</strong> }</li>
                }
              }
            </ol>
          </section>
        }
      </div>
      <p class="result" role="status">{{ result() }}</p>
    </div>
  `,
  styles: `
    :host { display: block; container-type: inline-size; }
    .panel { background: #000; color: #fff; }
    .controls { display: flex; flex-wrap: wrap; gap: 12px; padding: clamp(20px, 3cqw, 36px); }
    button { min-height: 48px; padding: 10px 20px; background: #000; color: #fff; border: 1px solid #8a8a8a; font: inherit; font-weight: 550; cursor: pointer; transition: background-color .15s, color .15s; }
    button:hover { border-color: #fff; }
    button[aria-pressed=true] { background: #fff; color: #000; border-color: #fff; }
    .people { display: grid; grid-template-columns: 1fr 1fr; border-block: 1px solid #3d3d3d; }
    section { min-width: 0; min-height: 250px; padding: clamp(20px, 3cqw, 36px); }
    section + section { border-left: 1px solid #3d3d3d; }
    ol { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 14px; }
    li { animation: appear .3s; }
    strong { display: block; width: fit-content; margin-top: 10px; padding: 4px 12px; background: #fff; color: #000; font-weight: 600; }
    strong.refused { background: none; color: #fff; outline: 1px solid #fff; }
    .result { margin: 0; max-width: none; min-height: 5em; padding: clamp(20px, 3cqw, 36px); font-size: 1.25rem; line-height: 1.4; }
    @keyframes appear { from { opacity: .2; translate: 0 6px; } }
    @container (max-width: 520px) {
      section { min-height: 330px; }
      .controls button { flex: 1 1 100%; }
    }
  `,
})
export class RaceDemo {
  protected readonly people = ['Asha', 'Ben'] as const;
  protected readonly mode = signal<'without' | 'with' | null>(null);
  private readonly count = signal(0);
  private readonly steps = computed(() => (this.mode() === 'with' ? WITH_CHECK : WITHOUT_CHECK));
  protected readonly shown = computed(() => this.steps().slice(0, this.count()));
  protected readonly result = computed(() => {
    if (!this.mode()) return 'One saw left. Asha and Ben both press Buy at the same moment. Choose a version to see what happens.';
    if (this.count() < this.steps().length) return 'Both orders are going through…';
    return this.mode() === 'with'
      ? 'One saw, one sale. Ben is told it is out of stock, and the count is right.'
      : 'One saw, two sales. The count says 0, so nobody notices until a customer is left waiting.';
  });
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  run(mode: 'without' | 'with'): void {
    clearInterval(this.timer);
    this.mode.set(mode);
    this.count.set(1);
    this.timer = setInterval(() => {
      this.count.update((n) => n + 1);
      if (this.count() >= this.steps().length) clearInterval(this.timer);
    }, STEP_MS);
  }
}
