import { Location, ViewportScroller } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet, Scroll } from '@angular/router';
import { filter, map } from 'rxjs';
import { NavRail } from './nav-rail';
import { site } from './site';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavRail],
  template: `
    <app-nav-rail [onHome]="onHome()" />
    <main><router-outlet /></main>
    <footer id="contact">
      <div class="wrap">
        <h2>Let's talk</h2>
        <a class="mail" [href]="'mailto:' + site.email">{{ site.email }}</a>
        <p><button type="button" class="button" (click)="copyEmail()">{{ copied() ? 'Email copied' : 'Copy email' }}</button><span class="sr" role="status">{{ copied() ? 'Email copied' : '' }}</span></p>
        <div class="end">
          <p>Open to full stack, .NET and Angular roles: on-site, hybrid or remote. Based in Guelph, Ontario, and open to relocating.</p>
          <p class="links"><a [href]="site.linkedin">LinkedIn</a><a [href]="site.github">GitHub</a></p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    :host { display: block; }
    /* Room for the menu: beside the page on wide screens, under it on small ones. */
    :host { padding-left: 96px; background: var(--night); }
    @media (max-width: 1000px) { :host { padding-left: 0; padding-bottom: calc(68px + env(safe-area-inset-bottom)); } }
    footer { background: var(--night); color: #fff; padding-block: clamp(72px, 9vw, 128px) 48px; }
    .mail { display: inline-block; margin-top: 32px; font-size: clamp(1.45rem, 6.4vw, 5.75rem); font-weight: 500; letter-spacing: -.05em; line-height: 1.1; text-decoration-thickness: 1px; text-underline-offset: .14em; }
    footer .button { background: #fff; color: #000; border-color: #fff; margin-top: 16px; }
    footer .button:hover { background: #000; color: #fff; }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    .end { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 16px 48px; margin-top: clamp(72px, 9vw, 128px); }
    .end p { margin: 0; }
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
    // Leave a little space above a section when jumping to it.
    inject(ViewportScroller).setOffset([0, 48]);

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
