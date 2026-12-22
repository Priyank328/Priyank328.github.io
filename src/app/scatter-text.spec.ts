import { moveDot } from './scatter-text';

describe('moveDot', () => {
  const dotAt = (x: number, y: number) => ({ x, y, speedX: 0, speedY: 0, homeX: 100, homeY: 100 });

  it('brings a dot home and stops it there', () => {
    const dot = dotAt(500, 0);
    for (let i = 0; i < 300; i++) moveDot(dot, null);
    expect(dot.x).toBeCloseTo(100, 1);
    expect(dot.y).toBeCloseTo(100, 1);
  });

  it('pushes a nearby dot away from the pointer', () => {
    const dot = dotAt(100, 100);
    moveDot(dot, { x: 90, y: 100 });
    expect(dot.x).toBeGreaterThan(100);
  });

  it('ignores a pointer that is far away', () => {
    const dot = dotAt(100, 100);
    moveDot(dot, { x: 400, y: 100 });
    expect(dot.x).toBe(100);
  });
});
