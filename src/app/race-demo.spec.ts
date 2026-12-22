import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RaceDemo } from './race-demo';

describe('RaceDemo', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  function play(button: 0 | 1): HTMLElement {
    const fixture = TestBed.createComponent(RaceDemo);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    el.querySelectorAll('button')[button].click();
    vi.advanceTimersByTime(6000);
    fixture.detectChanges();
    return el;
  }

  it('sells the last item twice without the check', () => {
    const el = play(0);
    expect([...el.querySelectorAll('strong')].map((s) => s.textContent)).toEqual(['Sold', 'Sold']);
    expect(el.querySelector('.result')!.textContent).toContain('two sales');
  });

  it('sells it once with the check', () => {
    const el = play(1);
    expect([...el.querySelectorAll('strong')].map((s) => s.textContent)).toEqual(['Sold', 'Out of stock']);
    expect(el.querySelector('.result')!.textContent).toContain('one sale');
  });
});
