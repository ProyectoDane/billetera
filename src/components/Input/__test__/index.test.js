import { fireEvent, render } from 'test-utils';

import Input from '..';

describe('Should render Input', () => {
  it('Should render with initial text uppercased placeholder', () => {
    const { getByPlaceholderText } = render(Input, undefined, undefined, {
      text: 'hola',
      placeholder: 'escribe aqui',
      onFinish: jest.fn(),
    });

    expect(getByPlaceholderText('ESCRIBE AQUI')).toBeTruthy();
  });

  it('Should update the displayed value while typing', () => {
    const { getByPlaceholderText } = render(Input, undefined, undefined, {
      text: '',
      placeholder: 'placeholder',
      onFinish: jest.fn(),
    });

    const input = getByPlaceholderText('PLACEHOLDER');
    fireEvent.changeText(input, 'nuevo texto');

    expect(input.props.value).toBe('nuevo texto');
  });

  it('Should call onFinish with the final text on end editing', () => {
    const onFinish = jest.fn();
    const { getByPlaceholderText } = render(Input, undefined, undefined, {
      text: '',
      placeholder: 'placeholder',
      onFinish,
    });

    const input = getByPlaceholderText('PLACEHOLDER');
    fireEvent(input, 'onEndEditing', { nativeEvent: { text: 'texto final' } });

    expect(onFinish).toHaveBeenCalledWith('texto final');
  });

  it('Should sync internal state when the text prop changes', () => {
    const { getByPlaceholderText, rerender } = render(Input, undefined, undefined, {
      text: 'inicial',
      placeholder: 'placeholder',
      onFinish: jest.fn(),
    });

    expect(getByPlaceholderText('PLACEHOLDER').props.value).toBe('inicial');

    rerender(<Input text="actualizado" placeholder="placeholder" onFinish={jest.fn()} />);

    expect(getByPlaceholderText('PLACEHOLDER').props.value).toBe('actualizado');
  });
});
