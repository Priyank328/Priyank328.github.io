import { Component, computed, signal } from '@angular/core';

/** Pick a skill to see where it was actually used. */
@Component({
  selector: 'app-skill-explorer',
  template: `
    <div class="skills" role="group" aria-label="Choose a skill">
      @for (skill of skills; track skill.name; let i = $index) {
        <button type="button" [attr.aria-pressed]="index() === i" (click)="index.set(i)">{{ skill.name }}</button>
      }
    </div>
    <div class="uses" aria-live="polite">
      <h3>Where I've used {{ current().name }}</h3>
      <dl>
        @for (use of current().uses; track use.where) {
          <div><dt>{{ use.where }}</dt><dd>{{ use.how }}</dd></div>
        }
      </dl>
    </div>
  `,
  styles: `
    :host { display: block; }
    .skills { display: flex; flex-wrap: wrap; gap: 8px; }
    button { min-height: 44px; padding: 8px 16px; background: #fff; color: #000; border: 1px solid #8a8a8a; font: inherit; cursor: pointer; transition: background-color .15s, color .15s; }
    button:hover { border-color: #000; }
    button[aria-pressed=true] { background: #000; color: #fff; border-color: #000; }
    .uses { margin-top: 32px; min-height: 236px; }
    dl { margin: 16px 0 0; }
    dl div { display: grid; grid-template-columns: 1fr 2fr; gap: 4px 24px; padding-block: 16px; border-top: 1px solid var(--line); }
    dt { font-weight: 600; }
    dd { margin: 0; }
    @media (max-width: 560px) { dl div { grid-template-columns: 1fr; } .uses { min-height: 300px; } }
  `,
})
export class SkillExplorer {
  protected readonly skills = [
    { name: 'C# and .NET', uses: [{ where: 'DUCEM', how: 'REST APIs for HR software, including leave requests and employee profiles.' }, { where: 'InventoryHub', how: 'The ASP.NET Core 8 API: stock rules, purchase orders and sign-in.' }] },
    { name: 'SQL Server', uses: [{ where: 'DUCEM', how: 'Queries and stored procedures. Tuning them cut execution time by 25–45%.' }, { where: 'InventoryHub', how: 'The database, and the version check that stops two people buying the last item.' }] },
    { name: 'Angular', uses: [{ where: 'DUCEM', how: 'HR screens and reusable components, in both of my roles.' }, { where: 'InventoryHub', how: 'The whole front end.' }, { where: 'This website', how: 'Built in Angular and published as static pages.' }] },
    { name: 'TypeScript', uses: [{ where: 'DUCEM', how: 'Every Angular feature I build.' }, { where: 'InventoryHub and this site', how: 'All the front-end code.' }] },
    { name: 'RxJS and NgRx', uses: [{ where: 'DUCEM', how: 'Handling data and state in Angular screens.' }, { where: 'InventoryHub', how: 'RxJS search that waits for a pause in typing.' }] },
    { name: 'MySQL', uses: [{ where: 'DUCEM', how: 'Table design, stored procedures and everyday data operations.' }] },
    { name: 'GitHub Actions', uses: [{ where: 'DUCEM', how: 'Coordinating releases with a team in India.' }, { where: 'This website', how: 'Every change is tested before it goes live.' }] },
    { name: 'Flutter', uses: [{ where: 'DUCEM', how: 'Mobile features for Android and iOS.' }] },
    { name: 'Python', uses: [{ where: 'Skin disease classifier', how: 'An academic project with TensorFlow, Keras and a Flask web app.' }] },
  ];
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.skills[this.index()]);
}
