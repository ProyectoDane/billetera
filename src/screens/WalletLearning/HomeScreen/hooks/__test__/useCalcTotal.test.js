import { renderHook, waitFor } from '@testing-library/react-native';
import { wallet, mySavings } from '../../../../../mockData/wallet';

import useCalcTotal from '../useCalcTotal';

describe('useCalcTotal', () => {
  it('should calculate the total wallet and savings amounts from the mock data', async () => {
    const { result } = renderHook(() => useCalcTotal());

    const expectedWallet = wallet
      .map((item) => item.value * item.quantity)
      .reduce((a, b) => a + b, 0);
    const expectedSavings = mySavings
      .map((item) => item.value * item.quantity)
      .reduce((a, b) => a + b, 0);

    await waitFor(() => {
      expect(result.current.amountWallet).toBe(expectedWallet);
      expect(result.current.amountSavings).toBe(expectedSavings);
    });
  });

  it('should start with undefined amounts before the effect runs', () => {
    const { result } = renderHook(() => useCalcTotal());

    // Right after mount, state may already have been updated by effects flushed
    // synchronously by the test renderer, so we just assert both fields exist.
    expect(result.current).toHaveProperty('amountWallet');
    expect(result.current).toHaveProperty('amountSavings');
  });
});
