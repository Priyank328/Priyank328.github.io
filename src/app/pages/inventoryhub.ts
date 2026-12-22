import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { describePage } from '../seo';
import { site } from '../site';
import { RaceDemo } from '../race-demo';
import { ScreenTour } from '../screen-tour';

@Component({
  selector: 'app-inventoryhub',
  imports: [RouterLink, RaceDemo, ScreenTour],
  template: `
    <article class="wrap">
      <header>
        <p class="by"><a routerLink="/">Priyank Mistry</a></p>
        <h1>InventoryHub</h1>
        <p class="lead">Inventory and purchasing for a small business, where the stock count can be trusted.</p>
        @if (site.inventoryHubDemo || site.inventoryHubCode) {
          <p class="links">
            @if (site.inventoryHubDemo; as url) { <a class="button" [href]="url">Open the live demo</a> }
            @if (site.inventoryHubCode; as url) { <a [href]="url">Read the code</a> }
          </p>
        }
        <dl class="facts">
          <div><dt>Back end</dt><dd>ASP.NET Core 8, Entity Framework Core</dd></div>
          <div><dt>Database</dt><dd>SQL Server</dd></div>
          <div><dt>Front end</dt><dd>Angular 22</dd></div>
          <div><dt>Tests</dt><dd>21 for the API, 12 for Angular</dd></div>
        </dl>
      </header>

      <app-screen-tour />

      <section class="split">
        <h2>The problem</h2>
        <p>A stock count is only useful if people trust it. That means two people can't sell the same last unit, a delivery can't be half recorded, and anyone can see why a number changed.</p>
      </section>

      <section class="split">
        <h2>Two people, one last unit</h2>
        <div>
          <p>Each product row has a SQL Server <code>rowversion</code>, a number that changes on every save. If someone else saved first, the second save fails, and the API reloads the product and checks the stock again.</p>
          <app-race-demo class="demo" />
        </div>
      </section>

      <section class="split">
        <h2>Every change leaves a record</h2>
        <p>Stock changes in one place in the code. Each sale, delivery or correction saves the change, the new total, who made it and when, so the history always explains the current number.</p>
      </section>

      <section class="split">
        <h2>Deliveries are all or nothing</h2>
        <p>A purchase order moves from draft to ordered to received. Receiving it updates the order, every product and every history record in one database transaction. It can only be received once.</p>
      </section>

      <section class="split">
        <h2>What a real database caught</h2>
        <p>The API tests run on SQLite because it's fast and needs no setup. They passed, but receiving an order crashed on SQL Server: its automatic retry setting rejects transactions opened by hand. The fix was to remove the extra transaction, since a single save already runs in one.</p>
      </section>

      <section class="split">
        <h2>How it was built</h2>
        <div>
          <p>I built InventoryHub with help from Claude, an AI coding assistant, which wrote much of the code.</p>
          <p>Next, I'd add live dashboard updates with SignalR, CSV import, and API tests that run against SQL Server as well as SQLite.</p>
          <p class="back"><a class="button" routerLink="/" fragment="work">Back to all work</a></p>
        </div>
      </section>
    </article>
  `,
  styles: `
    :host { display: block; background: #fff; color: #000; padding-bottom: clamp(80px, 10vw, 152px); }
    header { padding-block: clamp(48px, 7vw, 104px) clamp(40px, 5vw, 72px); }
    .by { margin: 0 0 clamp(28px, 4vw, 56px); font-size: 1.125rem; font-weight: 550; }
    .lead { font-size: clamp(1.25rem, 2.1vw, 1.75rem); line-height: 1.35; letter-spacing: -.02em; color: var(--soft); max-width: 34em; margin-top: 28px; }
    .facts { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin: clamp(40px, 5vw, 72px) 0 0; padding-top: 24px; border-top: 1px solid var(--line); }
    .facts dt { font-weight: 600; }
    .facts dd { margin: 4px 0 0; color: var(--soft); }
    .split { margin-top: clamp(72px, 8vw, 120px); }
    .split p { font-size: 1.1875rem; }
    .split > p, .split > div > p:first-child { margin-top: 0; }
    .demo { margin-top: 32px; }
    code { font: .92em ui-monospace, 'Cascadia Code', Menlo, monospace; background: #efefef; padding: 2px 6px; }
    .back { margin-top: 40px; }
    @media (max-width: 860px) { .facts { grid-template-columns: 1fr 1fr; } }
  `,
})
export class InventoryHub {
  protected readonly site = site;

  constructor() {
    describePage(
      'InventoryHub case study | Priyank Mistry',
      'How InventoryHub keeps stock counts trustworthy: change history, concurrency checks and all-or-nothing deliveries in .NET, SQL Server and Angular.',
      '/inventoryhub/',
    );
  }
}
