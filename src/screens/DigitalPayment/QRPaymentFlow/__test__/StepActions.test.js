import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import StepActions from '../StepActions';

describe('StepActions component', () => {
  it('should render only a CONTINUAR button on the first step', () => {
    const onContinue = jest.fn();
    const onBack = jest.fn();
    const { getByText, queryByText } = render(
      <StepActions
        isFirstStep
        isLastStep={false}
        onContinue={onContinue}
        onBack={onBack}
      />,
    );

    expect(getByText('CONTINUAR')).toBeTruthy();
    expect(queryByText('VOLVER AL PASO ANTERIOR')).toBeNull();

    fireEvent.press(getByText('CONTINUAR'));
    expect(onContinue).toHaveBeenCalledTimes(1);
    expect(onBack).not.toHaveBeenCalled();
  });

  it('should render both CONTINUAR and VOLVER AL PASO ANTERIOR buttons on a middle step', () => {
    const onContinue = jest.fn();
    const onBack = jest.fn();
    const { getByText } = render(
      <StepActions
        isFirstStep={false}
        isLastStep={false}
        onContinue={onContinue}
        onBack={onBack}
      />,
    );

    expect(getByText('CONTINUAR')).toBeTruthy();
    expect(getByText('VOLVER AL PASO ANTERIOR')).toBeTruthy();

    fireEvent.press(getByText('VOLVER AL PASO ANTERIOR'));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('should render FINALIZAR instead of CONTINUAR on the last step', () => {
    const onContinue = jest.fn();
    const { getByText, queryByText } = render(
      <StepActions
        isFirstStep={false}
        isLastStep
        onContinue={onContinue}
        onBack={jest.fn()}
      />,
    );

    expect(getByText('FINALIZAR')).toBeTruthy();
    expect(queryByText('CONTINUAR')).toBeNull();
    expect(getByText('VOLVER AL PASO ANTERIOR')).toBeTruthy();

    fireEvent.press(getByText('FINALIZAR'));
    expect(onContinue).toHaveBeenCalledTimes(1);
  });

  it('should disable the continue button when continueDisabled is true', () => {
    const onContinue = jest.fn();
    const { getByText } = render(
      <StepActions
        isFirstStep
        isLastStep={false}
        onContinue={onContinue}
        onBack={jest.fn()}
        continueDisabled
      />,
    );

    fireEvent.press(getByText('CONTINUAR'));
    expect(onContinue).not.toHaveBeenCalled();
  });
});
