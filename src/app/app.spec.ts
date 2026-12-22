import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './app';
import { routes } from './app.routes';
import { sectionOnScreen } from './nav-rail';
import { site } from './site';

/** The test environment has no layout, so say how far down the screen each section is. */
function placeSections(tops: Record<string, number>) {
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    return { top: tops[this.id] ?? 0, left: 0, width: 0, height: 0 } as DOMRect;
  });
}

describe('Portfolio', () => {
  afterEach(() => vi.restoreAllMocks());

  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  it('shows contact links on every page', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = [...fixture.nativeElement.querySelectorAll('footer a')].map((a: HTMLAnchorElement) => a.getAttribute('href'));
    expect(links).toEqual([`mailto:${site.email}`, site.linkedin, site.github]);
  });

  for (const path of ['/', '/inventoryhub']) {
    it(`renders ${path} with one main heading and described images`, async () => {
      const harness = await RouterTestingHarness.create(path);
      const el = harness.routeNativeElement!;
      expect(el.querySelectorAll('h1').length).toBe(1);
      for (const img of el.querySelectorAll('img')) expect(img.alt).not.toBe('');
    });

    it(`has no empty links on ${path}`, async () => {
      const harness = await RouterTestingHarness.create(path);
      for (const a of harness.routeNativeElement!.querySelectorAll('a')) expect(a.getAttribute('href')).toBeTruthy();
    });
  }

  it('lights Home at the top of the page and Work on the case study', async () => {
    placeSections({ about: 900, work: 3000, experience: 5000, contact: 7000 });
    const fixture = TestBed.createComponent(App);
    const lit = () => fixture.nativeElement.querySelector('app-nav-rail .lit')?.textContent.trim();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    expect(lit()).toBe('Home');

    await TestBed.inject(Router).navigateByUrl('/inventoryhub');
    await fixture.whenStable();
    expect(lit()).toBe('Work');
  });

  it('lights the section that has reached the middle of the screen', () => {
    document.body.innerHTML = '<i id="about"></i><i id="work"></i><i id="experience"></i><i id="contact"></i>';
    placeSections({ about: -2000, work: 100, experience: 2500, contact: 4000 });
    expect(sectionOnScreen()).toBe('work');
    document.body.innerHTML = '';
  });

  it('links the menu to every section that exists on the home page', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const sections = [...el.querySelectorAll('app-nav-rail a')].map((a) => a.getAttribute('href')!.split('#')[1]).filter(Boolean);
    expect(sections).toEqual(['about', 'work', 'experience', 'contact']);
    for (const id of sections) expect(el.querySelector(`#${id}`)).not.toBeNull();
  });
});
