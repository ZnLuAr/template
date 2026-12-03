import { describe, expect, it } from 'vitest';
import type { Clock } from '../../src/features/greeting/clock';
import { Greeter } from '../../src/features/greeting/greeter';

class FakeClock implements Clock {
  constructor(private readonly hour: number) {}
  currentHour(): number {
    return this.hour;
  }
}

describe('Greeter', () => {
  it('注入 fake clock 产生期望问候', () => {
    expect(new Greeter(new FakeClock(9)).greet('Ada')).toBe(
      'Good morning, Ada.',
    );
  });
});
