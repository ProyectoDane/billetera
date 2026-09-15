import { renderHook, act } from '@testing-library/react-native';

import { useCalculator } from '../useCalculator';
import { evaluateArithmetic } from '../../../../../utils/functions/evaluateArithmetic';

jest.mock('../../../../../utils/functions/evaluateArithmetic', () => {
  const actual = jest.requireActual('../../../../../utils/functions/evaluateArithmetic');
  return { evaluateArithmetic: jest.fn(actual.evaluateArithmetic) };
});

describe('useCalculator', () => {
  const press = (result, button) => act(() => result.current.handleInput(button));

  it('should expose the full list of calculator buttons', () => {
    const { result } = renderHook(() => useCalculator());

    expect(result.current.buttons).toEqual([
      'C', 'DEL', '/', '7', '8', '9', 'x', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '=',
    ]);
  });

  it('should not append a leading 0 twice', () => {
    const { result } = renderHook(() => useCalculator());

    press(result, '0');
    press(result, '0');

    expect(result.current.currentNumber).toBe('0');
  });

  it('should not allow x or / as the very first character', () => {
    const { result } = renderHook(() => useCalculator());

    press(result, 'x');
    expect(result.current.currentNumber).toBe('');

    press(result, '/');
    expect(result.current.currentNumber).toBe('');
  });

  it('should not allow x or / right after a leading + or -', () => {
    const { result } = renderHook(() => useCalculator());

    press(result, '+');
    press(result, 'x');
    expect(result.current.currentNumber).toBe('+');

    press(result, 'DEL');
    press(result, '-');
    press(result, '/');
    expect(result.current.currentNumber).toBe('-');
  });

  it('should not allow an operator right after a "."', () => {
    const { result } = renderHook(() => useCalculator());

    press(result, '5');
    press(result, '.');
    press(result, '+');

    expect(result.current.currentNumber).toBe('5.');
  });

  it('should not allow more than one "." within the same term', () => {
    const { result } = renderHook(() => useCalculator());

    press(result, '5');
    press(result, '.');
    press(result, '2');
    press(result, '.');

    expect(result.current.currentNumber).toBe('5.2');
  });

  it('should allow a new "." after an operator starts a new term', () => {
    const { result } = renderHook(() => useCalculator());

    press(result, '5');
    press(result, '.');
    press(result, '2');
    press(result, '+');
    press(result, '3');
    press(result, '.');
    press(result, '1');

    expect(result.current.currentNumber).toBe('5.2+3.1');
  });

  it('should ignore "=" when the current number is empty', () => {
    const { result } = renderHook(() => useCalculator());

    press(result, '=');

    expect(result.current.currentNumber).toBe('');
  });

  it('should reset lastNumber and currentNumber after DEL while showing ERROR', () => {
    evaluateArithmetic.mockImplementationOnce(() => {
      throw new Error('boom');
    });
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const { result } = renderHook(() => useCalculator());

    press(result, '5');
    press(result, '+');
    press(result, '3');
    press(result, '=');

    expect(result.current.currentNumber).toBe('ERROR');

    press(result, 'DEL');

    expect(result.current.currentNumber).toBe('');
    expect(result.current.lastNumber).toBe('');

    errorSpy.mockRestore();
  });

  it('should remove the last character with DEL when not in an ERROR state', () => {
    const { result } = renderHook(() => useCalculator());

    press(result, '1');
    press(result, '2');
    press(result, '3');
    press(result, 'DEL');

    expect(result.current.currentNumber).toBe('12');
  });

  it('should reset both numbers when C is pressed', () => {
    const { result } = renderHook(() => useCalculator());

    press(result, '9');
    press(result, '+');
    press(result, '1');
    press(result, '=');
    press(result, 'C');

    expect(result.current.currentNumber).toBe('');
    expect(result.current.lastNumber).toBe('');
  });
});
