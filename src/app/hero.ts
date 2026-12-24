import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScatterText } from './scatter-text';

/** The opening: the first name behind the cartoon portrait, the last name across it, and the face between them. */
@Component({
  selector: 'app-hero',
  imports: [RouterLink, ScatterText],
  host: { class: 'dark' },
  template: `
    <div class="stage">
      <div class="figure">
        <h1><app-scatter-text class="first" text="Priyank" /> <app-scatter-text class="last" text="Mistry" /></h1>
        <img src="images/avatar.webp" width="1000" height="1492" fetchpriority="high" alt="Cartoon version of Priyank Mistry in a dark suit, smiling with arms crossed" />
      </div>
      <div class="wrap text">
        <div>
          <p class="role">Full stack software engineer</p>
          <p>Guelph, Ontario. Open to new roles.</p>
        </div>
        <div>
          <p>I build HR software used by organizations of 500 to 50,000 people, from the SQL Server queries to the Angular screens.</p>
          <p class="links"><a class="button" routerLink="/" fragment="work">See my work</a><a routerLink="/" fragment="about">About me</a></p>
        </div>
      </div>
    </div>
  `,
  styles: `
    :host { display: block; background: var(--night); color: #fff; overflow: hidden; container-type: inline-size; }
    .stage { position: relative; isolation: isolate; height: clamp(640px, 100svh, 980px); background: radial-gradient(ellipse 34% 56% at 50% 60%, #33363d, var(--night)); }
    .figure { position: absolute; bottom: 0; left: 50%; translate: -50% 0; height: 80%; aspect-ratio: 1000 / 1492; }

    /* Both lines are placed against the portrait, so the face stays between them at every size. */
    h1 { font-size: min(16.2cqw, 31svh, 280px); line-height: .72; letter-spacing: -.02em; text-transform: uppercase; }
    h1 app-scatter-text { position: absolute; left: 50%; translate: -50% 0; white-space: nowrap; }
    .first { bottom: 83.8%; }
    .last { top: 38%; z-index: 2; text-shadow: 0 0 .03em rgb(0 0 0 / .55), 0 .02em .16em rgb(0 0 0 / .6); } /* the shadow keeps the letters clear of the white shirt */
    img { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; mask-image: linear-gradient(#000 70%, transparent 98%); }

    .text { position: absolute; left: 0; right: 0; bottom: clamp(28px, 5svh, 56px); z-index: 3; display: grid; grid-template-columns: 1fr clamp(260px, 28cqw, 420px) 1fr; align-items: end; }
    .text > :last-child { grid-column: 3; }
    .text p { margin: 8px 0 0; line-height: 1.45; }
    .text .role { margin: 0; font-size: 1.375rem; font-weight: 550; letter-spacing: -.02em; line-height: 1.2; max-width: 12em; }
    .text .links { margin-top: 20px; }

    @media (max-width: 1000px) {
      .stage { height: auto; padding: 15cqw 0 48px; background: radial-gradient(ellipse 70% 40% at 50% 38%, #33363d, var(--night)); }
      .figure { position: relative; bottom: auto; height: auto; width: min(86cqw, 520px); }
      .first { bottom: 93.5%; }
      .text { position: relative; bottom: auto; grid-template-columns: minmax(0, 1fr); gap: 14px; margin-top: -64px; }
      .text > :last-child { grid-column: 1; }
      .text .role { max-width: none; }
    }
  `,
})
export class Hero {}
