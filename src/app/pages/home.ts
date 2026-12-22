import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { describePage } from '../seo';
import { site } from '../site';
import { Hero } from '../hero';
import { SkillExplorer } from '../skill-explorer';
import { Work } from '../work';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Hero, SkillExplorer, Work],
  template: `
    <app-hero />
    <div class="dark">
      <div class="panel-white band"><div class="wrap">
      <section id="about" class="split">
        <h2>About me</h2>
        <div>
          <p class="big">I build features end to end for enterprise HR software: tuning SQL Server queries, building .NET REST APIs, and creating the Angular screens people use.</p>
          <p>I started at DUCEM Technologies as an intern while I was still in college, training in SQL Server, ASP.NET Core and Angular before working on a live project. In 2023 I was hired as a junior software engineer. I began on the HRMS web app by writing the SQL queries for planned features. Step by step, I learned to build the APIs, merge my work into the team's code, and connect it to the Angular screens.</p>
          <p>In 2024 I moved to Canada for a Master of Engineering at the University of Guelph. After graduating in 2025, I rejoined DUCEM as a software engineer, and I work remotely from Guelph with the engineering team in India.</p>
          <div class="looking">
            <h3>What I'm looking for</h3>
            <p>A full stack, .NET or Angular developer role. I live in Guelph, Ontario, and I'm open to relocating.</p>
            <p class="links"><a class="button" routerLink="/" fragment="contact">Get in touch</a></p>
          </div>
          <dl class="facts">
            <div><dt>Based in</dt><dd>Guelph, Ontario</dd></div>
            <div><dt>Now</dt><dd>Software Engineer, DUCEM</dd></div>
            <div><dt>Studied</dt><dd>MEng, University of Guelph</dd></div>
            <div><dt>Open to</dt><dd>On-site, hybrid or remote</dd></div>
          </dl>
        </div>
      </section>
      </div></div>

      <div class="band"><div class="wrap">
      <section class="split">
        <h2>What I do</h2>
        <div class="rows">
          <article><h3>Whole features</h3><p>I've taken 10+ features from requirements to release, including leave requests and employee profiles.</p></article>
          <article><h3>Faster databases</h3><p>I cut query execution time by 25–45% by profiling SQL Server and rewriting stored procedures.</p></article>
          <article><h3>Screens people reuse</h3><p>I build Angular components that other developers can use across the product, with RxJS and NgRx behind them.</p></article>
          <article><h3>Steady releases</h3><p>I review pull requests and coordinate releases through GitHub Actions with a team in India.</p></article>
        </div>
      </section>
      </div></div>

      <div class="panel-white band"><div class="wrap">
      <section id="work">
        <h2>Work</h2>
        <p class="soft hint">Three projects. Each one has something to try.</p>
        <app-work />
      </section>
      </div></div>

      <div class="band"><div class="wrap">
      <section id="experience" class="split">
        <h2>Experience</h2>
        <ol class="timeline">
          <li class="step">
            <p class="when">Sep 2025 to present</p>
            <div class="what">
            <h3>Software Engineer</h3>
            <p class="soft">DUCEM Technologies, remote from Canada</p>
            <ul>
              <li>Build HR modules end to end: SQL Server queries, REST APIs and the Angular screens that use them.</li>
              <li>Built the leave request workflow and employee profile management.</li>
              <li>Review pull requests and coordinate releases with a team in India.</li>
            </ul>
            </div>
          </li>
          <li class="step">
            <p class="when">2024 to 2025</p>
            <div class="what">
            <h3>Master of Engineering</h3>
            <p class="soft">University of Guelph, Canada</p>
            </div>
          </li>
          <li class="step">
            <p class="when">2023 to Jul 2024</p>
            <div class="what">
            <h3>Junior Software Engineer</h3>
            <p class="soft">DUCEM Technologies</p>
            <ul>
              <li>Delivered 10+ features from requirements to release in .NET, Angular and SQL Server.</li>
              <li>Built reusable Angular components, and mobile features in Flutter.</li>
              <li>Helped move the product from desktop to web and mobile.</li>
            </ul>
            </div>
          </li>
          <li class="step">
            <p class="when">2023</p>
            <div class="what">
            <h3>Bachelor of Engineering, Information Technology</h3>
            <p class="soft">Gujarat Technological University, India</p>
            </div>
          </li>
          <li class="step">
            <p class="when">From 2022</p>
            <div class="what">
            <h3>Software Development Intern</h3>
            <p class="soft">DUCEM Technologies, during college</p>
            <ul>
              <li>Built and tested API methods for a missed punch request feature.</li>
              <li>Trained in SQL Server, ASP.NET Core and Angular, then worked on a live project.</li>
            </ul>
            </div>
          </li>
        </ol>
      </section>
      </div></div>

      <div class="panel-white band"><div class="wrap">
      <section class="split">
        <h2>Skills</h2>
        <app-skill-explorer />
      </section>
      </div></div>
    </div>
  `,
  styles: `
    #about p { margin-top: 20px; font-size: 1.1875rem; }
    #about .big { margin-top: 0; font-size: clamp(1.5rem, 2.5vw, 2.125rem); font-weight: 500; line-height: 1.25; letter-spacing: -.03em; max-width: 26em; }
    .looking { margin-top: 36px; padding: clamp(22px, 2.4vw, 32px); border: 1px solid #000; border-radius: 16px; }
    #about .looking p { margin-top: 8px; }
    #about .looking .links { margin-top: 18px; }
    .facts { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 40px 0 0; padding-top: 24px; border-top: 1px solid var(--line); }
    .facts dt { font-weight: 600; }
    .facts dd { margin: 4px 0 0; color: var(--soft); }
    .rows article { padding-block: 24px; border-top: 1px solid var(--line); }
    .rows article:first-child { padding-top: 0; border-top: 0; }
    .rows p { margin-top: 6px; }
    .timeline { --gap: clamp(20px, 2.4vw, 32px); position: relative; list-style: none; margin: 0; padding: 0; }
    .timeline::before, .timeline::after { content: ''; position: absolute; top: 12px; bottom: 0; left: 186px; width: 2px; background: var(--line); }
    .timeline::after { background: #fff; transform-origin: top; }
    .step { position: relative; display: grid; grid-template-columns: 170px 1fr; column-gap: calc(var(--gap) + 34px); padding-bottom: clamp(48px, 5vw, 72px); }
    .step:last-child { padding-bottom: 8px; }
    .step::before { content: ''; position: absolute; z-index: 1; top: 6px; left: 180px; width: 14px; height: 14px; border: 2px solid #fff; border-radius: 50%; background: #fff; }
    .step .when { margin: 0; font-weight: 550; line-height: 1.6; text-align: right; }
    .step h3 { font-size: 1.375rem; }
    .step .soft { margin-top: 4px; }
    .step ul { margin: 14px 0 0; padding-left: 20px; list-style: disc; }
    .step li + li { margin-top: 8px; }
    @media (max-width: 860px) {
      .timeline::before, .timeline::after { left: 6px; }
      .step { grid-template-columns: 1fr; padding-left: 36px; }
      .step::before { left: 0; }
      .step .when { text-align: left; color: var(--soft); }
    }
    /* The line fills, and each step appears, as they pass a point 70% down the screen.
       Browsers without scroll animations, and people who prefer less motion, see the finished timeline. */
    @supports (animation-timeline: view()) {
      @media (prefers-reduced-motion: no-preference) {
        .timeline::after { animation: fill linear both; animation-timeline: view(70% 30%); }
        .step::before { animation: reach linear both; animation-timeline: view(68% 30%); }
        .step > * { animation: appear linear both; animation-timeline: view(); animation-range: entry 0% cover 30%; }
      }
      @keyframes fill { from { transform: scaleY(0); } }
      @keyframes reach { from { background: var(--night); border-color: #5b5f67; } }
      @keyframes appear { from { opacity: 0; transform: translateY(48px); } }
    }
    .hint { margin: 14px 0 clamp(32px, 4vw, 56px); font-size: 1.1875rem; }
  `,
})
export class Home {
  protected readonly site = site;

  constructor() {
    describePage(
      'Priyank Mistry | Full Stack Software Engineer',
      'Full stack software engineer in Guelph, Ontario. C#, .NET, Angular, TypeScript and SQL Server. See projects and experience.',
      '/',
    );
  }
}
