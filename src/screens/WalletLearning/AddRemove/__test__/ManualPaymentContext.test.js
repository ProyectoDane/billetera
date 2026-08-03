import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { ManualPaymentContext, ManualPaymentProvider } from '../ManualPaymentContext';

const wrapper = ({ children }) => <ManualPaymentProvider>{children}</ManualPaymentProvider>;

const setup = () => renderHook(() => React.useContext(ManualPaymentContext), { wrapper });

describe('ManualPaymentContext / ManualPaymentProvider', () => {
  it('provides expected default values', () => {
    const { result } = setup();

    expect(result.current.totalPaymentWallet).toBe(0);
    expect(result.current.totalPaymentSavings).toBe(0);
  });

  it('setTotalPaymentWallet updates totalPaymentWallet', () => {
    const { result } = setup();

    act(() => result.current.setTotalPaymentWallet(150));

    expect(result.current.totalPaymentWallet).toBe(150);
  });

  it('setTotalPaymentSavings updates totalPaymentSavings', () => {
    const { result } = setup();

    act(() => result.current.setTotalPaymentSavings(300));

    expect(result.current.totalPaymentSavings).toBe(300);
  });

  it('setters are independent of each other', () => {
    const { result } = setup();

    act(() => {
      result.current.setTotalPaymentWallet(100);
      result.current.setTotalPaymentSavings(200);
    });

    expect(result.current.totalPaymentWallet).toBe(100);
    expect(result.current.totalPaymentSavings).toBe(200);
  });
});
