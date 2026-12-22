import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Work } from './work';

describe('Work', () => {
  function setup() {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Work);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const press = (label: string) => {
      [...el.querySelectorAll('button')].find((b) => b.textContent === label)!.click();
      fixture.detectChanges();
    };
    return { el, press };
  }

  it('loads the live weather app only when asked', () => {
    const { el, press } = setup();
    expect(el.querySelector('iframe')).toBeNull();
    press('Use it here');
    expect(el.querySelector('iframe')).not.toBeNull();
  });

  it('switches InventoryHub from the screenshot to the sale demo', () => {
    const { el, press } = setup();
    press('Try a sale');
    expect(el.querySelector('app-stack-demo')).not.toBeNull();
  });

  it('lights as many dots as images sorted correctly', () => {
    const { el, press } = setup();
    expect(el.querySelectorAll('.dots .on').length).toBe(83);
    press('First version');
    expect(el.querySelectorAll('.dots .on').length).toBe(35);
  });
});
