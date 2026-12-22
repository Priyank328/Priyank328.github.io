import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { StackDemo } from './stack-demo';

describe('StackDemo', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  function setup() {
    const fixture = TestBed.createComponent(StackDemo);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const text = (selector: string) => el.querySelector(selector)!.textContent!;
    const click = (selector: string) => {
      el.querySelector<HTMLButtonElement>(selector)!.click();
      vi.advanceTimersByTime(5000);
      fixture.detectChanges();
    };
    return { el, text, click, fixture };
  }

  it('sells a unit and shows the same number in every layer', () => {
    const { text, click } = setup();
    click('.button');
    expect(text('.count')).toBe('2');
    expect(text('.api code')).toContain('quantityAfter: 2');
    expect(text('.sql code')).toContain('QuantityOnHand = 2');
  });

  it('refuses to oversell, then allows a restock', () => {
    const { text, click } = setup();
    for (let i = 0; i < 4; i++) click('.button');
    expect(text('.count')).toBe('0');
    expect(text('.api code')).toContain('409 Conflict');
    click('.restock');
    expect(text('.count')).toBe('3');
  });

  it('ignores clicks while a request is running', () => {
    const { el, text, fixture } = setup();
    const sell = el.querySelector<HTMLButtonElement>('.button')!;
    sell.click();
    sell.click();
    vi.advanceTimersByTime(5000);
    fixture.detectChanges();
    expect(text('.count')).toBe('2');
  });
});
