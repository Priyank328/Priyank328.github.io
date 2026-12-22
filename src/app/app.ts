import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { site } from './site';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <header><div class="wrap site-head">
      <!-- The home page already opens with the name, so this link only shows on other pages. -->
      @if (!onHome()) { <a routerLink="/" class="name">Priyank Mistry</a> }
      <nav aria-label="Main">
        <a routerLink="/" fragment="work" class="wide">Work</a>
        <a routerLink="/" fragment="experience" class="wide">Experience</a>
        <a routerLink="/" fragment="contact" class="button">Let's talk</a>
      </nav>
    </div></header>
    <main><router-outlet /></main>
    <footer id="contact">
      <div class="wrap">
        <h2>Let's talk</h2>
        <a class="mail" [href]="'mailto:' + site.email">{{ site.email }}</a>
        <div class="end">
          <p>Open to full stack, .NET and Angular roles. On-site, hybrid or remote from Guelph, Ontario.</p>
          <p class="links"><a [href]="site.linkedin">LinkedIn</a><a [href]="site.github">GitHub</a></p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    header { background: #000; color: #fff; }
    header .button { background: #fff; color: #000; border-color: #fff; }
    header .button:hover { background: #000; color: #fff; }
    .site-head { display: flex; justify-content: space-between; align-items: center; gap: 24px; padding-block: 24px; }
    .name { font-size: 1.375rem; font-weight: 500; letter-spacing: -.03em; text-decoration: none; }
    nav { margin-left: auto; display: flex; align-items: center; gap: 28px; }
    nav a { text-decoration: none; }
    nav .wide { padding-block: 10px; }
    nav .wide:hover { text-decoration: underline; }
    footer { background: #000; color: #fff; padding-block: clamp(72px, 9vw, 128px) 48px; margin-top: clamp(96px, 12vw, 176px); }
    .mail { display: inline-block; margin-top: 32px; font-size: clamp(1.45rem, 6.4vw, 5.75rem); font-weight: 500; letter-spacing: -.05em; line-height: 1.1; text-decoration-thickness: 1px; text-underline-offset: .14em; }
    .end { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 16px 48px; margin-top: clamp(72px, 9vw, 128px); }
    .end p { margin: 0; }
    @media (max-width: 560px) { nav .wide { display: none; } }
  `,
})
export class App {
  protected readonly site = site;
  protected readonly onHome = toSignal(
    inject(Router).events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects.split(/[?#]/)[0] === '/'),
    ),
    { initialValue: true },
  );
}
