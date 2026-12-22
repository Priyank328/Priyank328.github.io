import { Component, computed, signal } from '@angular/core';

/** One large screenshot at a time, with buttons to switch between the app's main screens. */
@Component({
  selector: 'app-screen-tour',
  template: `
    <div class="tabs" role="group" aria-label="Choose a screen">
      @for (screen of screens; track screen.name; let i = $index) {
        <button type="button" [attr.aria-pressed]="index() === i" (click)="index.set(i)">{{ screen.name }}</button>
      }
    </div>
    <figure>
      <img [src]="current().image" [alt]="current().alt" [attr.width]="current().width" height="768" />
      <figcaption role="status">{{ current().caption }}</figcaption>
    </figure>
  `,
  styles: `
    :host { display: block; }
    .tabs { display: flex; border: 1px solid #000; border-bottom: 0; }
    button { flex: 1; min-height: 52px; padding: 10px 14px; background: #fff; color: #000; border: 0; border-left: 1px solid #000; font: inherit; font-weight: 550; cursor: pointer; transition: background-color .15s, color .15s; }
    button:first-child { border-left: 0; }
    button:hover { background: #efefef; }
    button[aria-pressed=true] { background: #000; color: #fff; }
    button:focus-visible { outline-offset: -6px; }
    figure { margin: 0; }
    img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; object-position: top left; border: 1px solid #000; }
    figcaption { margin-top: 14px; max-width: 62ch; min-height: 3em; }
  `,
})
export class ScreenTour {
  protected readonly screens = [
    { name: 'Dashboard', image: 'images/dashboard.jpg', width: 1008, alt: 'Dashboard with 18 active products, 4 low on stock, inventory value and a 30-day chart', caption: 'The dashboard answers the first question of the day: what is running low, and what is it all worth?' },
    { name: 'Product', image: 'images/product-detail.jpg', width: 1008, alt: 'Product page showing 8 circular saws on hand and a form for recording stock', caption: 'Staff record a sale, a delivery or a correction here. Each one is added to the product\'s history.' },
    { name: 'Purchase order', image: 'images/purchase-orders.jpg', width: 1024, alt: 'A received purchase order for circular saws and orbit sanders totalling $814.43', caption: 'When a delivery arrives, one click adds the stock for every product on the order.' },
  ];
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.screens[this.index()]);
}
