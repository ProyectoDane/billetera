import { evaluateArithmetic } from '../evaluateArithmetic';

describe('evaluateArithmetic', () => {
  it('adds two numbers', () => {
    expect(evaluateArithmetic([2, '+', 3])).toBe(5);
  });

  it('respects * and / over + and -', () => {
    expect(evaluateArithmetic([2, '+', 3, '*', 4])).toBe(14);
    expect(evaluateArithmetic([10, '/', 2, '+', 3])).toBe(8);
  });

  it('evaluates left to right within the same precedence level', () => {
    expect(evaluateArithmetic([10, '-', 2, '+', 3])).toBe(11);
    expect(evaluateArithmetic([100, '/', 10, '*', 2])).toBe(20);
  });

  it('returns the single value when there are no operators', () => {
    expect(evaluateArithmetic([42])).toBe(42);
  });
});
