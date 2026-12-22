import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { site } from './site';
import { StackDemo } from './stack-demo';

/** One large card per project. Each has two views to switch between, and the cards stack as you scroll. */
@Component({
  selector: 'app-work',
  imports: [RouterLink, StackDemo],
  template: `
    <article class="card dark">
      <div class="about">
        <h3>InventoryHub</h3>
        <p>Inventory and purchasing for a small business. Stock can't go below zero, every change is logged, and a delivery updates all its products together.</p>
        <p class="soft">ASP.NET Core 8, Entity Framework Core, SQL Server, Angular 22</p>
        <p class="links">
          <a class="button" routerLink="/inventoryhub">Read the case study</a>
          @if (site.inventoryHubDemo; as url) { <a [href]="url">Live demo</a> }
          @if (site.inventoryHubCode; as url) { <a [href]="url">Code</a> }
        </p>
      </div>
      <div class="view">
        <div class="switch" role="group" aria-label="InventoryHub views">
          <button type="button" [attr.aria-pressed]="!selling()" (click)="selling.set(false)">See the app</button>
          <button type="button" [attr.aria-pressed]="selling()" (click)="selling.set(true)">Try a sale</button>
        </div>
        <div class="screen">
          @if (selling()) { <app-stack-demo /> }
          @else { <img src="images/dashboard.jpg" width="1008" height="768" loading="lazy" alt="InventoryHub dashboard with stock counts and a 30-day chart" /> }
        </div>
      </div>
    </article>

    <article class="card dark">
      <div class="about">
        <h3>Nimbus</h3>
        <p>A weather app whose sky changes with the forecast. It also tells you what to wear and the best time to go outside.</p>
        <p class="soft">HTML, CSS, JavaScript, Open-Meteo API</p>
        <p class="links"><a class="button" [href]="site.nimbusDemo">Open Nimbus</a><a [href]="site.nimbusCode">Code</a></p>
      </div>
      <div class="view">
        <div class="switch" role="group" aria-label="Nimbus views">
          <button type="button" [attr.aria-pressed]="!weather()" (click)="weather.set(false)">Preview</button>
          <button type="button" [attr.aria-pressed]="weather()" (click)="weather.set(true)">Use it here</button>
        </div>
        <div class="screen">
          <!-- The real app loads only when someone asks for it, so it doesn't slow the page down. -->
          @if (weather()) { <iframe src="https://priyank328.github.io/My-First-Weather-App-Nimbus-/" title="Nimbus, the live weather app"></iframe> }
          @else { <img src="images/nimbus.jpg" width="1264" height="800" loading="lazy" alt="Nimbus showing 4 degrees and clear sky in Toronto, with advice on what to wear" /> }
        </div>
      </div>
    </article>

    <article class="card dark">
      <div class="about">
        <h3>Skin disease classifier</h3>
        <p>A neural network that sorts images into acne, melanoma and psoriasis. Data augmentation and a new activation function took it from 35% to 83% accuracy. An academic project, not a medical tool.</p>
        <p class="soft">Python, TensorFlow, Keras, Flask</p>
      </div>
      <div class="view">
        <div class="switch" role="group" aria-label="Classifier results">
          <button type="button" [attr.aria-pressed]="correct() === 35" (click)="correct.set(35)">First version</button>
          <button type="button" [attr.aria-pressed]="correct() === 83" (click)="correct.set(83)">After the changes</button>
        </div>
        <div class="screen score">
          <div class="dots" aria-hidden="true">
            @for (dot of dots; track dot) { <i [class.on]="dot < correct()" [style.transition-delay.ms]="dot * 6"></i> }
          </div>
          <p role="status"><strong>{{ correct() }}</strong> of every 100 images sorted correctly</p>
        </div>
      </div>
    </article>
  `,
  styles: `
    :host { display: grid; gap: clamp(24px, 3vw, 40px); }
    .card {
      display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 8fr); gap: clamp(28px, 4vw, 64px);
      padding: clamp(20px, 3vw, 44px); background: #191b20; border: 1px solid #2f323a; border-radius: clamp(20px, 2.4vw, 32px);
    }
    .card:nth-child(2) { background: #202329; }
    .card:nth-child(3) { background: #282b33; }
    .card:nth-child(n + 2) { --soft: #b9bdc5; }

    .about { display: flex; flex-direction: column; }
    h3 { font-family: var(--display); font-weight: 700; font-stretch: 125%; font-size: clamp(1.625rem, 2.7vw, 2.5rem); letter-spacing: -.035em; line-height: 1.05; }
    .about p { margin-top: 20px; font-size: clamp(1.125rem, 1.5vw, 1.375rem); line-height: 1.45; }
    .about .soft, .about .links { font-size: 1.0625rem; }
    .about .links { margin-top: auto; padding-top: 28px; }

    .switch { display: inline-flex; gap: 4px; padding: 4px; margin-bottom: 16px; border: 1px solid #454952; border-radius: 999px; }
    .switch button { min-height: 44px; padding: 8px 20px; border: 0; border-radius: 999px; background: none; color: #fff; font: inherit; font-weight: 550; cursor: pointer; transition: background-color .2s, color .2s; }
    .switch button:hover { background: #3a3e47; }
    .switch button[aria-pressed=true] { background: #fff; color: #000; }

    .screen { height: clamp(480px, min(37vw, 100svh - 226px), 560px); }
    .screen img, .screen iframe { display: block; width: 100%; height: 100%; border: 0; border-radius: 14px; object-fit: cover; object-position: left top; background: #2f7ddb; }
    .screen img { animation: show .35s; }
    app-stack-demo { --edge: #3a3d44; animation: show .35s; }
    @keyframes show { from { opacity: .3; } }

    .score { display: grid; grid-template-rows: 1fr auto; gap: 24px; }
    .dots { display: grid; grid-template-columns: repeat(20, 1fr); gap: clamp(5px, .7vw, 11px); align-content: center; }
    .dots i { aspect-ratio: 1; border-radius: 50%; background: #474b55; transition: background-color .3s; }
    .dots .on { background: #fff; }
    .score p { display: flex; align-items: baseline; gap: 14px; margin: 0; }
    .score strong { font-family: var(--display); font-stretch: 125%; font-size: clamp(3.5rem, 7vw, 6.5rem); line-height: .8; letter-spacing: -.05em; min-width: 1.45em; }

    /* The next card slides over the last one, but only where a whole card fits on the screen. */
    @media (min-width: 1100px) and (min-height: 720px) {
      .card { position: sticky; top: 24px; }
      .card:nth-child(n + 2) { box-shadow: 0 -10px 24px rgb(0 0 0 / .28); }
      .card:nth-child(2) { top: 38px; }
      .card:nth-child(3) { top: 52px; }
    }
    @media (max-width: 900px) {
      .card { grid-template-columns: minmax(0, 1fr); }
      .about .links { padding-top: 22px; }
      .screen { height: auto; }
      .screen img { height: auto; }
      .screen iframe { height: 560px; }
      .dots { grid-template-columns: repeat(10, 1fr); gap: 8px; }
    }
    @media (max-width: 480px) { .switch { display: flex; } .switch button { flex: 1; padding-inline: 8px; } }
  `,
})
export class Work {
  protected readonly site = site;
  protected readonly selling = signal(false);
  protected readonly weather = signal(false);
  protected readonly correct = signal<35 | 83>(83);
  protected readonly dots = Array.from({ length: 100 }, (_, i) => i);
}
