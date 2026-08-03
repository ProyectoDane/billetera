import { fireEvent, render } from 'test-utils';

import StepsModal from '..';

const steps = [
  { id: 'step-1', icon: 'sign-in', title: 'INICIAR SESIÓN' },
  { id: 'step-2', icon: 'usd', title: 'REALIZAR PAGO' },
  { id: 'step-3', title: 'CONFIRMAR' },
];

describe('Should render StepsModal', () => {
  it('Should not render its content when visible is false', () => {
    const { queryByText } = render(StepsModal, undefined, undefined, {
      visible: false,
      steps,
    });

    expect(queryByText('INICIAR SESIÓN')).toBeNull();
  });

  it('Should render steps and description when visible', () => {
    const { getByText } = render(StepsModal, undefined, undefined, {
      visible: true,
      steps,
      description: 'Seguí estos pasos',
    });

    expect(getByText('Seguí estos pasos')).toBeTruthy();
    expect(getByText('INICIAR SESIÓN')).toBeTruthy();
    expect(getByText('REALIZAR PAGO')).toBeTruthy();
    expect(getByText('CONFIRMAR')).toBeTruthy();
  });

  it('Should not render description when not provided', () => {
    const { queryByText } = render(StepsModal, undefined, undefined, {
      visible: true,
      steps: [],
    });

    expect(queryByText('Seguí estos pasos')).toBeNull();
  });

  it('Should call onStepPress with the step id when a step is pressed', () => {
    const onStepPress = jest.fn();
    const { getByText } = render(StepsModal, undefined, undefined, {
      visible: true,
      steps,
      onStepPress,
    });

    fireEvent.press(getByText('INICIAR SESIÓN'));
    expect(onStepPress).toHaveBeenCalledWith('step-1');
  });

  it('Should not throw when a step is pressed without onStepPress', () => {
    const { getByText } = render(StepsModal, undefined, undefined, {
      visible: true,
      steps,
    });

    expect(() => fireEvent.press(getByText('INICIAR SESIÓN'))).not.toThrow();
  });

  it('Should call onClose when the overlay is pressed', () => {
    const onClose = jest.fn();
    const { UNSAFE_getAllByType } = render(StepsModal, undefined, undefined, {
      visible: true,
      steps,
      onClose,
    });
    const { TouchableOpacity } = require('react-native');

    const [overlay] = UNSAFE_getAllByType(TouchableOpacity);
    fireEvent.press(overlay);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
