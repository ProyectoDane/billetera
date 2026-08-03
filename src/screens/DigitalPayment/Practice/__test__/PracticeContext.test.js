import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { PracticeContext, PracticeProvider } from '../PracticeContext';

const wrapper = ({ children }) => <PracticeProvider>{children}</PracticeProvider>;

const setup = () => renderHook(() => React.useContext(PracticeContext), { wrapper });

describe('PracticeContext / PracticeProvider', () => {
  it('provides expected default values when used within a PracticeProvider', () => {
    const { result } = setup();

    expect(result.current.pin).toBeNull();
    expect(result.current.pattern).toBeNull();
  });

  it('exposes default no-op setters and null values on the raw context (no provider)', () => {
    const { result } = renderHook(() => React.useContext(PracticeContext));

    expect(result.current.pin).toBeNull();
    expect(result.current.pattern).toBeNull();
    expect(typeof result.current.setPin).toBe('function');
    expect(typeof result.current.setPattern).toBe('function');
    // Default no-op setters should not throw when called.
    expect(() => result.current.setPin('1234')).not.toThrow();
    expect(() => result.current.setPattern([1, 2, 3])).not.toThrow();
  });

  it('setPin updates the pin value', () => {
    const { result } = setup();

    act(() => result.current.setPin('1234'));

    expect(result.current.pin).toBe('1234');
  });

  it('setPattern updates the pattern value', () => {
    const { result } = setup();

    act(() => result.current.setPattern([1, 2, 3, 4]));

    expect(result.current.pattern).toEqual([1, 2, 3, 4]);
  });

  it('pin and pattern state are independent', () => {
    const { result } = setup();

    act(() => {
      result.current.setPin('0000');
      result.current.setPattern([5, 6, 7]);
    });

    expect(result.current.pin).toBe('0000');
    expect(result.current.pattern).toEqual([5, 6, 7]);
  });
});
