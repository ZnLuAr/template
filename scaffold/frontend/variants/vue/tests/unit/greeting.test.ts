import { describe, expect, it } from 'vitest';
import {
  greetingFor,
  InvalidHourError,
} from '../../src/features/greeting/greeting';

describe('greetingFor', () => {
  it('按时段生成问候语', () => {
    expect(greetingFor(9, 'Ada')).toBe('Good morning, Ada.');
    expect(greetingFor(14, 'Ada')).toBe('Good afternoon, Ada.');
    expect(greetingFor(20, 'Ada')).toBe('Good evening, Ada.');
    expect(greetingFor(23, 'Ada')).toBe('Good night, Ada.');
  });

  it('hour 越界抛 InvalidHourError', () => {
    expect(() => greetingFor(24, 'Ada')).toThrow(InvalidHourError);
    expect(() => greetingFor(-1, 'Ada')).toThrow(InvalidHourError);
  });
});
