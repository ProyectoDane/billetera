import { render, act } from 'test-utils';

import StepperLine from '..';

const steps = [{ label: 'PASO 1' }, { label: 'PASO 2' }, { label: 'PASO 3' }];

describe('Should render StepperLine', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
  });

  it('Should render the title and each step label', () => {
    const { getByText } = render(StepperLine, undefined, undefined, { steps, currentStep: 1 });

    expect(getByText('SEGUÍ LOS SIGUIENTES PASOS:')).toBeTruthy();
    steps.forEach((step) => expect(getByText(step.label)).toBeTruthy());
  });

  it('Should render without crashing when steps is empty', () => {
    const { getByText } = render(StepperLine, undefined, undefined, { steps: [] });

    expect(getByText('SEGUÍ LOS SIGUIENTES PASOS:')).toBeTruthy();
  });

  it('Should render without crashing for the last step (checkmark shown)', () => {
    const { getByText } = render(StepperLine, undefined, undefined, {
      steps,
      currentStep: steps.length,
    });

    expect(getByText('PASO 3')).toBeTruthy();
  });

  it('Should default currentStep to 1 when not provided', () => {
    const { getByText } = render(StepperLine, undefined, undefined, { steps });

    expect(getByText('PASO 1')).toBeTruthy();
  });
});
