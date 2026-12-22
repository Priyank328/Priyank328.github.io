import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { site } from './site';

describe('Portfolio', () => {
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

  it('always has a link back to the home page', async () => {
    const fixture = TestBed.createComponent(App);
    const homeLink = () => fixture.nativeElement.querySelector('a.name') as HTMLAnchorElement;
    await fixture.whenStable();
    expect(homeLink().getAttribute('aria-label')).toBe('Home');
    expect(homeLink().textContent!.trim()).toBe('');

    await TestBed.inject(Router).navigateByUrl('/inventoryhub');
    await fixture.whenStable();
    expect(homeLink().textContent!.trim()).toBe('Priyank Mistry');
    expect(homeLink().getAttribute('href')).toBe('/');
  });
});
