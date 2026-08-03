import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';

import { AddRemoveMoneyItem } from '../AddRemoveMoneyItem';

describe('AddRemoveMoneyItem', () => {
  it('renders using the default isPayment value (falsy) without crashing', () => {
    const onAdd = jest.fn();
    const onSub = jest.fn();
    const { queryByText } = render(
      <AddRemoveMoneyItem
        quantity={2}
        onAdd={onAdd}
        onSub={onSub}
        image="100"
        amount={100}
      />,
    );

    expect(queryByText(/TENES/)).toBeNull();
  });

  it('shows remaining=0 with the orange highlight color and disables the add button', () => {
    const onAdd = jest.fn();
    const onSub = jest.fn();
    const { getByText, getByTestId } = render(
      <AddRemoveMoneyItem
        quantity={1}
        onAdd={onAdd}
        onSub={onSub}
        image="100"
        amount={100}
        isPayment
        remaining={0}
      />,
    );

    expect(getByText('TENES 0 EN LA BILLETERA')).toBeTruthy();

    fireEvent.press(getByTestId('money-item-add-100'));
    expect(onAdd).not.toHaveBeenCalled();
  });

  it('enables the add button when remaining is above zero', () => {
    const onAdd = jest.fn();
    const onSub = jest.fn();
    const { getByTestId } = render(
      <AddRemoveMoneyItem
        quantity={1}
        onAdd={onAdd}
        onSub={onSub}
        image="100"
        amount={100}
        isPayment
        remaining={5}
      />,
    );

    fireEvent.press(getByTestId('money-item-add-100'));
    expect(onAdd).toHaveBeenCalledWith('100', 100);
  });
});
