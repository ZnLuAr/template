import { describe, expect, it } from 'vitest';
import type { Clock } from '../../src/features/greeting/clock';
import { useGreeting } from '../../src/features/greeting/useGreeting';

class FakeClock implements Clock {
  constructor(private readonly hour: number) {}
  currentHour(): number {
    return this.hour;
  }
}

describe('useGreeting', () => {
  it('name 变化时 message 随之重算', () => {
    const { name, message } = useGreeting(new FakeClock(20));
    name.value = 'Ada';
    expect(message.value).toBe('Good evening, Ada.');
  });
});
