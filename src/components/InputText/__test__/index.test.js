import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { fireEvent, render } from 'test-utils';

import InputText from '..';

// InputText relies on react-hook-form's Controller, which needs a
// FormProvider (useFormContext) above it in the tree.
const FormWrapper = ({ children, defaultValues, rules }) => {
  const methods = useForm({ defaultValues });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

const setup = (props, { defaultValues } = {}) =>
  render(
    ({ ...rest }) => (
      <FormWrapper defaultValues={defaultValues}>
        <InputText {...rest} />
      </FormWrapper>
    ),
    undefined,
    undefined,
    { name: 'campo', placeholder: 'ESCRIBA AQUI', ...props },
  );

describe('Should render InputText', () => {
  it('Should render the placeholder', () => {
    const { getByPlaceholderText } = setup();

    expect(getByPlaceholderText('ESCRIBA AQUI')).toBeTruthy();
  });

  it('Should render the label when provided', () => {
    const { getByText } = setup({ label: 'NOMBRE' });

    expect(getByText('NOMBRE')).toBeTruthy();
  });

  it('Should not render a label when not provided', () => {
    const { queryByText } = setup();

    expect(queryByText('NOMBRE')).toBeNull();
  });

  it('Should call onChange with typed text', () => {
    const { getByPlaceholderText } = setup();

    const input = getByPlaceholderText('ESCRIBA AQUI');
    fireEvent.changeText(input, 'hola');

    expect(input.props.value).toBe('hola');
  });

  it('Should respect the editable prop', () => {
    const { getByPlaceholderText } = setup({ editable: false });

    expect(getByPlaceholderText('ESCRIBA AQUI').props.editable).toBe(false);
  });

  it('Should pass the keyboardType prop through', () => {
    const { getByPlaceholderText } = setup({ keyboardType: 'numeric' });

    expect(getByPlaceholderText('ESCRIBA AQUI').props.keyboardType).toBe('numeric');
  });

  it('Should call onSubmitEditing when submitted', () => {
    const onSubmitEditing = jest.fn();
    const { getByPlaceholderText } = setup({ onSubmitEditing });

    fireEvent(getByPlaceholderText('ESCRIBA AQUI'), 'onSubmitEditing');

    expect(onSubmitEditing).toHaveBeenCalledTimes(1);
  });
});
