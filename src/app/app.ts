import { Location, ViewportScroller } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet, Scroll } from '@angular/router';
import { filter, map } from 'rxjs';
import { site } from './site';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <header><div class="wrap site-head">
      <a routerLink="/" class="name" aria-label="Home" title="Home">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 11 12 3.5 21 11v9.5h-6V14H9v6.5H3z" />
        </svg>
        <!-- The home page already opens with the name, so it only shows here on other pages. -->
        @if (!onHome()) { <span>Priyank Mistry</span> }
      </a>
      <nav aria-label="Main">
        <a routerLink="/" fragment="work" [replaceUrl]="onHome()" class="wide">Work</a>
        <a routerLink="/" fragment="experience" [replaceUrl]="onHome()" class="wide">Experience</a>
        <a routerLink="/" fragment="contact" [replaceUrl]="onHome()" class="button">Let's talk</a>
      </nav>
    </div></header>
    <main><router-outlet /></main>
    <footer id="contact">
      <div class="wrap">
        <h2>Let's talk</h2>
        <a class="mail" [href]="'mailto:' + site.email">{{ site.email }}</a>
        <p><button type="button" class="button" (click)="copyEmail()">{{ copied() ? 'Email copied' : 'Copy email' }}</button><span class="sr" role="status">{{ copied() ? 'Email copied' : '' }}</span></p>
        <div class="end">
          <p>Open to full stack, .NET and Angular roles. On-site, hybrid or remote from Guelph, Ontario.</p>
          <p class="links"><a [href]="site.linkedin">LinkedIn</a><a [href]="site.github">GitHub</a></p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    :host { display: block; }
    header { background: #000; color: #fff; position: sticky; top: 0; z-index: 10; }
    header .button { background: #fff; color: #000; border-color: #fff; }
    header .button:hover { background: #000; color: #fff; }
    .site-head { display: flex; justify-content: space-between; align-items: center; gap: 24px; padding-block: 12px; }
    .name { display: flex; align-items: center; gap: 12px; min-width: 44px; min-height: 44px; font-size: 1.375rem; font-weight: 500; letter-spacing: -.03em; text-decoration: none; }
    nav { margin-left: auto; display: flex; align-items: center; gap: 28px; }
    nav a { text-decoration: none; }
    nav .wide { padding-block: 10px; }
    .name svg { transition: fill .15s; }
    .name:hover svg { fill: currentColor; }
    nav .wide:hover { text-decoration: underline; }
    footer { background: #000; color: #fff; padding-block: clamp(72px, 9vw, 128px) 48px; margin-top: clamp(96px, 12vw, 176px); }
    .mail { display: inline-block; margin-top: 32px; font-size: clamp(1.45rem, 6.4vw, 5.75rem); font-weight: 500; letter-spacing: -.05em; line-height: 1.1; text-decoration-thickness: 1px; text-underline-offset: .14em; }
    footer .button { background: #fff; color: #000; border-color: #fff; margin-top: 16px; }
    footer .button:hover { background: #000; color: #fff; }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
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

  protected readonly copied = signal(false);

  constructor() {
    // Leave room for the header, which stays at the top, when jumping to a section.
    inject(ViewportScroller).setOffset([0, 108]);

    // After jumping to a section, drop the "#work" part so the address stays clean.
    const location = inject(Location);
    inject(Router)
      .events.pipe(filter((event) => event instanceof Scroll && !!event.anchor), takeUntilDestroyed())
      .subscribe(() => location.replaceState(location.path(), '', location.getState()));
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(site.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    } catch {
      location.href = `mailto:${site.email}`; // copying was blocked, so open an email instead
    }
  }
}
