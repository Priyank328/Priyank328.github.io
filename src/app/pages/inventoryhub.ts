import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { describePage } from '../seo';
import { site } from '../site';
import { StackDemo } from '../stack-demo';

@Component({
  selector: 'app-inventoryhub',
  imports: [RouterLink, StackDemo],
  template: `
    <article class="wrap">
      <header>
        <h1>InventoryHub</h1>
        <p class="lead">Inventory and purchasing for a small business, with an ASP.NET Core 8 API, a SQL Server database and an Angular 22 front end.</p>
        @if (site.inventoryHubDemo || site.inventoryHubCode) {
          <p class="links">
            @if (site.inventoryHubDemo; as url) { <a class="button" [href]="url">Open the live demo</a> }
            @if (site.inventoryHubCode; as url) { <a [href]="url">Read the code</a> }
          </p>
        }
      </header>
      <img src="images/dashboard.jpg" width="1008" height="768" fetchpriority="high"
           alt="Dashboard with 18 active products, 4 low on stock, inventory value and a 30-day chart" />

      <div class="text">
        <h2>The problem</h2>
        <p>A stock count is only useful if people trust it. That means two people can't sell the same last unit, a delivery can't be half recorded, and anyone can see why a number changed.</p>

        <h2>Every change leaves a record</h2>
        <p>Stock changes in one place in the code. Each sale, delivery or correction saves the change, the new total, who made it and when, so the history always explains the current number.</p>
      </div>
      <img src="images/product-detail.jpg" width="1008" height="768" loading="lazy"
           alt="Product page showing 8 circular saws on hand and a form for recording stock in, stock out or an adjustment" />

      <div class="text">
        <h2>Two people, one last unit</h2>
        <p>Try it: sell the last saw, then try to sell one more.</p>
      </div>
      <app-stack-demo />
      <div class="text">
        <p>Each product row has a SQL Server <code>rowversion</code>. If someone else changed the product first, the second save fails. The API then reloads the product, checks the stock again and retries, or refuses the sale if the stock is gone.</p>

        <h2>Deliveries are all or nothing</h2>
        <p>A purchase order moves from draft to ordered to received. Receiving it updates the order, every product and every history record in one database transaction. It can only be received once.</p>
      </div>
      <img src="images/purchase-orders.jpg" width="1024" height="768" loading="lazy"
           alt="A received purchase order for circular saws and orbit sanders totalling $814.43" />

      <div class="text">
        <h2>What testing on a real database caught</h2>
        <p>The API tests run on SQLite because it's fast and needs no setup. They passed, but receiving an order crashed on SQL Server: its automatic retry setting rejects transactions opened by hand. The fix was to remove the extra transaction, since a single save already runs in one. Tests on a stand-in database don't replace trying the real one.</p>

        <h2>How it's checked</h2>
        <p>There are 21 API tests covering permissions, validation, overselling and the purchase order steps, and 12 Angular tests for sign-in and paging.</p>

        <h2>How it was built</h2>
        <p>I built InventoryHub with help from Claude, an AI coding assistant, which wrote much of the code.</p>

        <h2>What I'd add next</h2>
        <p>Live dashboard updates with SignalR, CSV import, and API tests that run against SQL Server as well as SQLite.</p>
        <p class="back"><a class="button" routerLink="/" fragment="work">Back to all work</a></p>
      </div>
    </article>
  `,
  styles: `
    header { padding-block: clamp(48px, 8vw, 120px) clamp(40px, 5vw, 72px); }
    .lead { font-size: clamp(1.25rem, 2.1vw, 1.75rem); line-height: 1.35; letter-spacing: -.02em; color: var(--soft); max-width: 34em; margin-top: 32px; }
    h2 { font-size: clamp(1.6rem, 2.4vw, 2.1rem); margin-top: 56px; }
    .text { max-width: 720px; margin: 0 auto; padding-block: 16px 80px; }
    img { display: block; width: 100%; height: auto; border: 1px solid var(--line); }
    code { font: .92em ui-monospace, 'Cascadia Code', Menlo, monospace; background: #efefef; padding: 2px 6px; }
    .back { margin-top: 56px; }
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
