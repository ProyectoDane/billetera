import { renderHook, act } from '@testing-library/react-native';

import { useCarousel } from '../useCarousel';

describe('Should manage useCarousel hook state', () => {
  const list = ['a', 'b', 'c'];

  it('Should initialize with the first item', () => {
    const { result } = renderHook(() => useCarousel(list));

    expect(result.current.item).toBe('a');
  });

  it('Should advance to the next item on nextStep', () => {
    const { result } = renderHook(() => useCarousel(list));

    act(() => result.current.nextStep());
    expect(result.current.item).toBe('b');
  });

  it('Should wrap around to the first item after the last on nextStep', () => {
    const { result } = renderHook(() => useCarousel(list));

    act(() => result.current.nextStep());
    act(() => result.current.nextStep());
    act(() => result.current.nextStep());
    expect(result.current.item).toBe('a');
  });

  it('Should go to the previous item on prevStep', () => {
    const { result } = renderHook(() => useCarousel(list));

    act(() => result.current.nextStep());
    act(() => result.current.prevStep());
    expect(result.current.item).toBe('a');
  });

  it('Should wrap around to the last item when prevStep is called on the first item', () => {
    const { result } = renderHook(() => useCarousel(list));

    act(() => result.current.prevStep());
    expect(result.current.item).toBe('c');
  });
});
