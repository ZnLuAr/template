import { act, renderHook } from '@testing-library/react';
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
    const { result } = renderHook(() => useGreeting(new FakeClock(20)));
    act(() => result.current.setName('Ada'));
    expect(result.current.message).toBe('Good evening, Ada.');
  });
});
