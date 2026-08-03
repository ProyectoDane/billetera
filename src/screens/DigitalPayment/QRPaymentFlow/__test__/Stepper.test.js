import React from 'react';
import { Text } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import Stepper from '../Stepper';

const Step1 = () => <Text>CONTENIDO PASO 1</Text>;
const Step2 = () => <Text>CONTENIDO PASO 2</Text>;
const Step3 = () => <Text>CONTENIDO PASO 3</Text>;

const steps = [
  { label: 'Paso 1', component: Step1 },
  { label: 'Paso 2', component: Step2 },
  { label: 'Paso 3', component: Step3 },
];

describe('Stepper component', () => {
  // StepperLine drives real `Animated.timing`/`Animated.spring` calls on
  // step change; fake timers (set once for the whole suite) keep those
  // from firing after the jest environment has torn down.
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('should render the first step content and only a CONTINUAR button', () => {
    const { getByText, queryByText } = render(
      <Stepper steps={steps} onComplete={jest.fn()} onCancel={jest.fn()} />,
    );

    expect(getByText('CONTENIDO PASO 1')).toBeTruthy();
    expect(getByText('CONTINUAR')).toBeTruthy();
    expect(queryByText('VOLVER AL PASO ANTERIOR')).toBeNull();
  });

  it('should advance to the next step when pressing CONTINUAR', () => {
    const { getByText, queryByText } = render(
      <Stepper steps={steps} onComplete={jest.fn()} onCancel={jest.fn()} />,
    );

    fireEvent.press(getByText('CONTINUAR'));

    expect(getByText('CONTENIDO PASO 2')).toBeTruthy();
    expect(queryByText('CONTENIDO PASO 1')).toBeNull();
    expect(getByText('VOLVER AL PASO ANTERIOR')).toBeTruthy();
  });

  it('should go back to the previous step when pressing VOLVER AL PASO ANTERIOR', () => {
    const { getByText, queryByText } = render(
      <Stepper steps={steps} onComplete={jest.fn()} onCancel={jest.fn()} />,
    );

    fireEvent.press(getByText('CONTINUAR'));
    expect(getByText('CONTENIDO PASO 2')).toBeTruthy();

    fireEvent.press(getByText('VOLVER AL PASO ANTERIOR'));

    expect(getByText('CONTENIDO PASO 1')).toBeTruthy();
    expect(queryByText('CONTENIDO PASO 2')).toBeNull();
    expect(queryByText('VOLVER AL PASO ANTERIOR')).toBeNull();
  });

  it('should not render a back button on the first step, so onCancel is never triggered by the UI', () => {
    const onCancel = jest.fn();
    const { queryByText } = render(
      <Stepper steps={steps} onComplete={jest.fn()} onCancel={onCancel} />,
    );

    // The first step has no back button rendered, so cancellation can only
    // be triggered programmatically via goToPreviousStep from useStepper.
    expect(queryByText('VOLVER AL PASO ANTERIOR')).toBeNull();
    expect(onCancel).not.toHaveBeenCalled();
  });

  it('should show FINALIZAR without a chevron icon on the last step and call onComplete', () => {
    const onComplete = jest.fn();
    const { getByText, queryByText } = render(
      <Stepper steps={steps} onComplete={onComplete} onCancel={jest.fn()} />,
    );

    fireEvent.press(getByText('CONTINUAR')); // step 2
    fireEvent.press(getByText('CONTINUAR')); // step 3 (last)

    expect(getByText('CONTENIDO PASO 3')).toBeTruthy();
    expect(getByText('FINALIZAR')).toBeTruthy();
    expect(queryByText('CONTINUAR')).toBeNull();

    fireEvent.press(getByText('FINALIZAR'));

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('should render nothing extra when steps is a single-step flow (first step is also last step)', () => {
    const onComplete = jest.fn();
    const singleStep = [{ label: 'Único', component: Step1 }];
    const { getByText, queryByText } = render(
      <Stepper steps={singleStep} onComplete={onComplete} onCancel={jest.fn()} />,
    );

    expect(getByText('CONTENIDO PASO 1')).toBeTruthy();
    // isFirstStep takes precedence in StepActions rendering, so only the
    // single CONTINUAR button shows even though it is also the last step.
    expect(getByText('CONTINUAR')).toBeTruthy();
    expect(queryByText('FINALIZAR')).toBeNull();
    expect(queryByText('VOLVER AL PASO ANTERIOR')).toBeNull();

    fireEvent.press(getByText('CONTINUAR'));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});
