import { render, act } from 'test-utils';

import CheckAnimation from '..';

describe('Should render CheckAnimation', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('Should render without crashing with default size', () => {
    const { toJSON } = render(CheckAnimation, undefined, undefined, {});

    expect(toJSON()).toBeTruthy();
  });

  it('Should call onDone after ~450ms', () => {
    const onDone = jest.fn();
    render(CheckAnimation, undefined, undefined, { onDone });

    expect(onDone).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(450);
    });

    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('Should not crash when onDone is not provided', () => {
    render(CheckAnimation, undefined, undefined, {});

    expect(() => act(() => jest.advanceTimersByTime(450))).not.toThrow();
  });

  it('Should clear the timeout on unmount', () => {
    const onDone = jest.fn();
    const { unmount } = render(CheckAnimation, undefined, undefined, { onDone });

    unmount();

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(onDone).not.toHaveBeenCalled();
  });
});
