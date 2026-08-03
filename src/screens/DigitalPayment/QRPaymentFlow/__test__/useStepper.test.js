import { renderHook, act } from '@testing-library/react-native';

import { useStepper } from '../useStepper';

const steps = [{ label: 'Uno' }, { label: 'Dos' }, { label: 'Tres' }];

describe('useStepper', () => {
  it('should expose the first step state by default', () => {
    const { result } = renderHook(() => useStepper({ steps }));

    expect(result.current.currentStep).toBe(1);
    expect(result.current.currentStepIndex).toBe(0);
    expect(result.current.isFirstStep).toBe(true);
    expect(result.current.isLastStep).toBe(false);
    expect(result.current.totalSteps).toBe(3);
    expect(result.current.currentStepConfig).toEqual(steps[0]);
  });

  it('should advance to the next step with goToNextStep', () => {
    const { result } = renderHook(() => useStepper({ steps }));

    act(() => result.current.goToNextStep());

    expect(result.current.currentStepIndex).toBe(1);
    expect(result.current.isFirstStep).toBe(false);
  });

  it('should call onComplete instead of advancing when already on the last step', () => {
    const onComplete = jest.fn();
    const { result } = renderHook(() => useStepper({ steps, onComplete }));

    act(() => result.current.goToNextStep());
    act(() => result.current.goToNextStep());
    expect(result.current.isLastStep).toBe(true);

    act(() => result.current.goToNextStep());

    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(result.current.currentStepIndex).toBe(2);
  });

  it('should not throw when reaching the last step without an onComplete callback', () => {
    const { result } = renderHook(() => useStepper({ steps }));

    act(() => result.current.goToNextStep());
    act(() => result.current.goToNextStep());

    expect(() => act(() => result.current.goToNextStep())).not.toThrow();
  });

  it('should go back to the previous step with goToPreviousStep', () => {
    const { result } = renderHook(() => useStepper({ steps }));

    act(() => result.current.goToNextStep());
    act(() => result.current.goToPreviousStep());

    expect(result.current.currentStepIndex).toBe(0);
  });

  it('should call onCancel instead of going back when already on the first step', () => {
    const onCancel = jest.fn();
    const { result } = renderHook(() => useStepper({ steps, onCancel }));

    act(() => result.current.goToPreviousStep());

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(result.current.currentStepIndex).toBe(0);
  });

  it('should not throw when going back from the first step without an onCancel callback', () => {
    const { result } = renderHook(() => useStepper({ steps }));

    expect(() => act(() => result.current.goToPreviousStep())).not.toThrow();
  });

  it('should jump directly to a valid step with goToStep', () => {
    const { result } = renderHook(() => useStepper({ steps }));

    act(() => result.current.goToStep(2));

    expect(result.current.currentStepIndex).toBe(2);
  });

  it('should ignore goToStep calls with an out-of-range index', () => {
    const { result } = renderHook(() => useStepper({ steps }));

    act(() => result.current.goToStep(-1));
    expect(result.current.currentStepIndex).toBe(0);

    act(() => result.current.goToStep(10));
    expect(result.current.currentStepIndex).toBe(0);
  });

  it('should reset back to the first step', () => {
    const { result } = renderHook(() => useStepper({ steps }));

    act(() => result.current.goToStep(2));
    act(() => result.current.reset());

    expect(result.current.currentStepIndex).toBe(0);
  });
});
