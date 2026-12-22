import { afterNextRender, Component, DestroyRef, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/** The menu: a bar down the left side, or along the bottom on small screens. The section on screen lights up. */
@Component({
  selector: 'app-nav-rail',
  imports: [RouterLink],
  template: `
    <nav aria-label="Main">
      @for (item of items; track item.label) {
        <a routerLink="/" [fragment]="item.section" [replaceUrl]="onHome()" [class.lit]="lit() === item.section" [attr.aria-current]="lit() === item.section ? 'location' : null">
          <span class="icon">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path [attr.d]="item.icon" /></svg>
          </span>
          {{ item.label }}
        </a>
      }
    </nav>
  `,
  styles: `
    :host { position: fixed; z-index: 10; inset: 0 auto 0 0; width: 96px; background: var(--night); color: #fff; }
    nav { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding-block: 24px; }
    /* The thin lines above and below the menu. */
    nav::before, nav::after { content: ''; flex: 1; width: 1px; min-height: 0; background: linear-gradient(transparent, #4a4e57); }
    nav::after { background: linear-gradient(#4a4e57, transparent); }
    a { display: grid; justify-items: center; gap: 5px; width: 88px; color: #989da7; font-size: .8125rem; line-height: 1.2; text-decoration: none; transition: color .25s; }
    a:hover, a.lit { color: #fff; }
    .icon { display: grid; place-items: center; width: 44px; height: 44px; border: 1px solid #3a3e47; border-radius: 50%; transition: background-color .25s, color .25s, border-color .25s, box-shadow .25s; }
    a:hover .icon { border-color: #fff; }
    .lit .icon { background: #fff; color: #000; border-color: #fff; box-shadow: 0 0 22px rgb(255 255 255 / .35); }
    @media (min-width: 1001px) and (max-height: 520px) { nav { gap: 6px; } nav::before, nav::after { display: none; } }

    @media (max-width: 1000px) {
      :host { inset: auto 0 0 0; width: auto; border-top: 1px solid #2b2e34; padding-bottom: env(safe-area-inset-bottom); }
      nav { flex-direction: row; gap: 0; padding: 6px 4px; }
      nav::before, nav::after { display: none; }
      a { flex: 1; width: auto; gap: 2px; font-size: .75rem; }
      .icon { width: 44px; height: 32px; border-color: transparent; border-radius: 999px; }
    }
  `,
})
export class NavRail {
  readonly onHome = input.required<boolean>();
  protected readonly items: { label: string; section?: string; icon: string }[] = [
    { label: 'Home', icon: 'M3 11 12 3.5 21 11v9.5h-6V14H9v6.5H3z' },
    { label: 'About', section: 'about', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20.5c.6-4 3.8-6 8-6s7.4 2 8 6' },
    { label: 'Work', section: 'work', icon: 'M3 8h18v12H3zM8.5 8V4.5h7V8M3 13h18' },
    { label: 'Experience', section: 'experience', icon: 'M7 3v18M7 6h12M7 12h9M7 18h12' },
    { label: "Let's talk", section: 'contact', icon: 'M3 5h18v14H3zM3.5 6l8.5 7 8.5-7' },
  ];
  private readonly current = signal<string | undefined>(undefined);

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const update = () => this.current.set(sectionOnScreen());
      update();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      destroy.onDestroy(() => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      });
    });
  }

  /** The case study is part of Work, so Work stays lit there until the contact details appear. */
  protected lit(): string | undefined {
    return this.onHome() || this.current() === 'contact' ? this.current() : 'work';
  }
}

/** The last section whose top has passed the middle of the screen. None means we are still at the top. */
export function sectionOnScreen(): string | undefined {
  const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atBottom) return 'contact';
  return ['contact', 'experience', 'work', 'about'].find((id) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    return top !== undefined && top <= window.innerHeight / 2;
  });
}
