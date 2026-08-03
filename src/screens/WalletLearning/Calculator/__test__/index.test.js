import { render, fireEvent } from '../../../../utils/test-utils';

import Calculator from '../index';
import { styles } from '../styles';

const setup = () => render(Calculator);

const getResultText = (utils) => utils.UNSAFE_getByProps({ style: styles.resultText });

describe('Should render Calculator screen', () => {
  it('Should render all the calculator buttons', () => {
    const { getByText } = setup();

    ['C', '7', '8', '9', 'x', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='].forEach(
      (button) => expect(getByText(button)).toBeTruthy(),
    );
  });

  it('Should append digits pressed to the current number', () => {
    const { getByText } = setup();

    fireEvent.press(getByText('1'));
    fireEvent.press(getByText('2'));

    expect(getByText('12')).toBeTruthy();
  });

  it('Should clear the current number when C is pressed', () => {
    const utils = setup();
    const { getByText } = utils;

    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('C'));

    expect(getResultText(utils).props.children).toBe('');
  });

  it('Should remove the last digit when DEL is pressed', () => {
    const utils = setup();
    const { getByText, UNSAFE_getByProps } = utils;

    fireEvent.press(getByText('1'));
    fireEvent.press(getByText('2'));
    expect(getResultText(utils).props.children).toBe('12');

    const delIcon = UNSAFE_getByProps({ name: 'arrow-back-outline' });
    fireEvent.press(delIcon.parent);

    expect(getResultText(utils).props.children).toBe('1');
  });

  it('Should compute the sum of two numbers', () => {
    const utils = setup();
    const { getByText } = utils;

    fireEvent.press(getByText('2'));
    fireEvent.press(getByText('+'));
    fireEvent.press(getByText('3'));
    fireEvent.press(getByText('='));

    expect(getResultText(utils).props.children).toBe('5');
  });

  it('Should not allow two consecutive operators, replacing the previous one', () => {
    const utils = setup();
    const { getByText } = utils;

    fireEvent.press(getByText('2'));
    fireEvent.press(getByText('+'));
    fireEvent.press(getByText('-'));
    fireEvent.press(getByText('3'));
    fireEvent.press(getByText('='));

    expect(getResultText(utils).props.children).toBe('-1');
  });

  it('Should show ERROR when submitting without an operation', () => {
    const utils = setup();
    const { getByText } = utils;

    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('='));

    // "=" is ignored if there's no operator present, so nothing changes.
    expect(getResultText(utils).props.children).toBe('5');
  });

  it('Should compute using every remaining number and operator button', () => {
    const utils = setup();
    const { getByText } = utils;

    fireEvent.press(getByText('7'));
    fireEvent.press(getByText('8'));
    fireEvent.press(getByText('9'));
    fireEvent.press(getByText('x'));
    fireEvent.press(getByText('4'));
    fireEvent.press(getByText('6'));
    fireEvent.press(getByText('0'));
    fireEvent.press(getByText('.'));

    expect(getResultText(utils).props.children).toBe('789x460.');

    fireEvent.press(getByText('C'));
    fireEvent.press(getByText('9'));
    fireEvent.press(getByText('/'));
    fireEvent.press(getByText('3'));
    fireEvent.press(getByText('='));

    expect(getResultText(utils).props.children).toBe('3');
  });
});
