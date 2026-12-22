import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { describePage } from '../seo';
import { site } from '../site';
import { NameDots } from '../name-dots';
import { SkillExplorer } from '../skill-explorer';
import { StackDemo } from '../stack-demo';

@Component({
  selector: 'app-home',
  imports: [RouterLink, NameDots, SkillExplorer, StackDemo],
  template: `
    <section class="hero">
      <div class="wrap">
        <app-name-dots />
        <div class="intro">
          <h1>Full stack software engineer</h1>
          <p>For 2+ years I've built HR software for organizations of 500 to 50,000 people, from the SQL Server queries to the .NET APIs and the Angular screens. I live in Guelph, Ontario.</p>
        </div>
      </div>
    </section>
    <div class="wrap">

      <section class="split">
        <h2>What I do</h2>
        <div class="rows">
          <article><h3>Whole features</h3><p>I've taken 10+ features from requirements to release, including leave requests and employee profiles.</p></article>
          <article><h3>Faster databases</h3><p>I cut query execution time by 25–45% by profiling SQL Server and rewriting stored procedures.</p></article>
          <article><h3>Screens people reuse</h3><p>I build Angular components that other developers can use across the product, with RxJS and NgRx behind them.</p></article>
          <article><h3>Steady releases</h3><p>I review pull requests and coordinate releases through GitHub Actions with a team in India.</p></article>
        </div>
      </section>

      <section id="work" class="split">
        <h2>Work</h2>
        <div class="projects">
          <article>
            <a routerLink="/inventoryhub" class="shot" aria-label="InventoryHub case study"><img class="quiet" src="images/dashboard.jpg" width="1008" height="768" loading="lazy" alt="InventoryHub dashboard with stock counts and a 30-day chart" /></a>
            <h3>InventoryHub</h3>
            <p>Inventory and purchasing for a small business. Stock can't go below zero, every change is logged, and a delivery updates all its products together.</p>
            <p class="soft">ASP.NET Core 8, Entity Framework Core, SQL Server, Angular 22</p>
            <p class="links">
              <a routerLink="/inventoryhub">Read the case study</a>
              @if (site.inventoryHubDemo; as url) { <a [href]="url">Live demo</a> }
              @if (site.inventoryHubCode; as url) { <a [href]="url">Code</a> }
            </p>
            <h4>Try one sale</h4>
            <app-stack-demo />
          </article>
          <div class="pair">
            <article>
              <a [href]="site.nimbusDemo" class="shot" aria-label="Nimbus live demo"><img class="quiet" src="images/nimbus.jpg" width="1264" height="800" loading="lazy" alt="Nimbus showing 4 degrees and clear sky in Toronto, with advice on what to wear" /></a>
              <h3>Nimbus</h3>
              <p>A weather app that changes with the sky and tells you what to wear.</p>
              <p class="soft">HTML, CSS, JavaScript, Open-Meteo API</p>
              <p class="links"><a [href]="site.nimbusDemo">Live demo</a><a [href]="site.nimbusCode">Code</a></p>
            </article>
            <article>
              <div class="dots" role="img" aria-label="100 dots: 35 correct in the first version, 83 after the changes">
                @for (d of dots; track d) { <i [class.first]="d < 35" [class.gained]="d >= 35 && d < 83"></i> }
              </div>
              <h3>Skin disease classifier</h3>
              <p>A neural network that went from 35 correct images in every 100 (black) to 83 (with grey). An academic project, not a medical tool.</p>
              <p class="soft">Python, TensorFlow, Keras, Flask</p>
            </article>
          </div>
        </div>
      </section>

      <section id="experience" class="split">
        <h2>Experience</h2>
        <div class="jobs">
          <details open>
            <summary><span><strong>Software Engineer</strong><span class="soft">DUCEM Technologies, remote from Canada</span></span><span class="soft when">Sep 2025 to present</span></summary>
            <ul>
              <li>Build HR modules end to end: SQL Server queries, REST APIs and the Angular screens that use them.</li>
              <li>Built the leave request workflow and employee profile management.</li>
              <li>Review pull requests and coordinate releases with a team in India.</li>
            </ul>
          </details>
          <details>
            <summary><span><strong>Junior Software Engineer</strong><span class="soft">DUCEM Technologies</span></span><span class="soft when">May 2023 to Jul 2024</span></summary>
            <ul>
              <li>Delivered 10+ features from requirements to release in .NET, Angular and SQL Server.</li>
              <li>Built reusable Angular components, and mobile features in Flutter.</li>
              <li>Helped move the product from desktop to web and mobile.</li>
            </ul>
          </details>
          <details>
            <summary><span><strong>Software Development Intern</strong><span class="soft">DUCEM Technologies, two college internships</span></span><span class="soft when">Summer 2022, and Feb to Apr 2023</span></summary>
            <ul>
              <li>Built and tested API methods for a missed punch request feature.</li>
              <li>Trained in SQL Server, ASP.NET Core and Angular, then worked on a live project.</li>
            </ul>
          </details>
          <details>
            <summary><span><strong>Education</strong><span class="soft">Two engineering degrees</span></span><span class="soft when">2023 and 2025</span></summary>
            <ul>
              <li>Master of Engineering, University of Guelph, 2025</li>
              <li>Bachelor of Engineering in Information Technology, Gujarat Technological University, 2023</li>
            </ul>
          </details>
        </div>
      </section>

      <section class="split">
        <h2>Skills</h2>
        <app-skill-explorer />
      </section>
    </div>
  `,
  styles: `
    .hero { background: #000; color: #fff; padding-block: 12px clamp(56px, 7vw, 104px); }
    .intro { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 8fr); gap: 20px clamp(32px, 5vw, 80px); margin-top: clamp(48px, 6vw, 88px); }
    .intro h1 { font-size: clamp(2.25rem, 3.8vw, 3.5rem); letter-spacing: -.045em; line-height: 1; }
    .intro p { margin: 0; font-size: clamp(1.25rem, 2vw, 1.625rem); line-height: 1.35; letter-spacing: -.02em; max-width: 34em; }
    .split { margin-top: clamp(88px, 11vw, 168px); }
    .rows article { padding-block: 24px; border-top: 1px solid var(--line); }
    .rows article:first-child { padding-top: 0; border-top: 0; }
    .rows p { margin-top: 6px; }
    .jobs details { border-top: 1px solid var(--line); }
    .jobs details:last-child { border-bottom: 1px solid var(--line); }
    summary { display: grid; grid-template-columns: 1fr auto 20px; align-items: start; gap: 4px 24px; padding-block: 22px; cursor: pointer; list-style: none; }
    summary::-webkit-details-marker { display: none; }
    summary strong { display: block; font-size: 1.375rem; font-weight: 500; letter-spacing: -.02em; line-height: 1.25; }
    summary:hover strong { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
    summary::after { content: ''; width: 11px; height: 11px; margin: 5px 4px 0; border: solid #000; border-width: 0 2px 2px 0; rotate: 45deg; transition: rotate .2s; }
    details[open] summary::after { rotate: 225deg; margin-top: 11px; }
    summary:focus-visible { outline: 2px solid #000; outline-offset: 2px; }
    .jobs ul { margin: 0; padding: 0 44px 28px 20px; }
    .jobs li + li { margin-top: 8px; }
    h4 { margin: 40px 0 16px; font-size: 1.375rem; font-weight: 500; letter-spacing: -.02em; }
    .projects { display: grid; gap: 72px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 48px 24px; }
    .pair article { min-width: 0; }
    .shot, .dots { display: block; margin-bottom: 20px; }
    .shot { overflow: hidden; border: 1px solid var(--line); }
    .shot img { display: block; width: 100%; height: auto; }
    .pair .shot, .dots { aspect-ratio: 4 / 3; }
    .pair .shot img { height: 100%; object-fit: cover; object-position: left top; }
    .dots { display: grid; grid-template-columns: repeat(10, 1fr); align-content: space-between; gap: 3%; padding: 8% 20.5%; border: 1px solid var(--line); }
    .dots i { aspect-ratio: 1; border-radius: 50%; border: 1px solid #b5b5b5; }
    .dots .first { background: #000; border-color: #000; }
    .dots .gained { background: #9b9b9b; border-color: #9b9b9b; }
    @media (max-width: 860px) {
      .intro { grid-template-columns: minmax(0, 1fr); }
      .projects { gap: 56px; }
    }
    @media (max-width: 560px) {
      .pair { grid-template-columns: minmax(0, 1fr); }
      .pair { gap: 56px; }
      summary { grid-template-columns: 1fr 20px; }
      .when { grid-row: 2; }
      summary::after { grid-area: 1 / 2; }
    }
  `,
})
export class Home {
  protected readonly site = site;
  protected readonly dots = Array.from({ length: 100 }, (_, i) => i);

  constructor() {
    describePage(
      'Priyank Mistry | Full Stack Software Engineer',
      'Full stack software engineer in Guelph, Ontario. C#, .NET, Angular, TypeScript and SQL Server. See projects and experience.',
      '/',
    );
  }
}
