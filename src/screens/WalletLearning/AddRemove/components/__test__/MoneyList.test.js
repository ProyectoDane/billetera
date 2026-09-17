import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';

import MoneyList from '../MoneyList';

const bills = [
  { id: 1, image: 'bill1', amount: 100, quantity: 2 },
  { id: 2, image: 'bill2', amount: 200, quantity: 0 },
];

describe('MoneyList in edit mode', () => {
  it('lists every denomination, even the ones the user does not own', () => {
    const { getByTestId, getByText } = render(<MoneyList items={bills} onChange={jest.fn()} />);

    expect(getByTestId('money-item-add-bill1')).toBeTruthy();
    expect(getByTestId('money-item-add-bill2')).toBeTruthy();
    expect(getByText('2')).toBeTruthy();
  });

  it('forwards the delta untouched', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<MoneyList items={bills} onChange={onChange} />);

    fireEvent.press(getByTestId('money-item-add-bill1'));
    fireEvent.press(getByTestId('money-item-sub-bill1'));

    expect(onChange).toHaveBeenNthCalledWith(1, 1, 1);
    expect(onChange).toHaveBeenNthCalledWith(2, 1, -1);
  });

  it('never subtracts below zero', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<MoneyList items={bills} onChange={onChange} />);

    fireEvent.press(getByTestId('money-item-sub-bill2'));

    expect(onChange).not.toHaveBeenCalled();
  });

  it('shows the empty state for a kind with nothing to list', () => {
    const { getByText } = render(<MoneyList items={[]} kind="coins" onChange={jest.fn()} />);

    expect(getByText('NO TENES MONEDAS')).toBeTruthy();
  });
});

describe('MoneyList in pay mode', () => {
  const initial = bills;
  const draft = [
    { id: 1, image: 'bill1', amount: 100, quantity: 1 },
    { id: 2, image: 'bill2', amount: 200, quantity: 0 },
  ];

  it('only offers the money the user owns and counts what was handed over', () => {
    const { getByTestId, queryByTestId, getByText } = render(
      <MoneyList items={draft} initial={initial} mode="pay" onChange={jest.fn()} />,
    );

    expect(getByTestId('money-item-add-bill1')).toBeTruthy();
    expect(queryByTestId('money-item-add-bill2')).toBeNull();
    expect(getByText('1')).toBeTruthy();
    expect(getByText('TENES 1 EN LA BILLETERA')).toBeTruthy();
  });

  it('inverts the delta so paying one more lowers the draft', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<MoneyList items={draft} initial={initial} mode="pay" onChange={onChange} />);

    fireEvent.press(getByTestId('money-item-add-bill1'));
    fireEvent.press(getByTestId('money-item-sub-bill1'));

    expect(onChange).toHaveBeenNthCalledWith(1, 1, -1);
    expect(onChange).toHaveBeenNthCalledWith(2, 1, 1);
  });

  it('stops adding once nothing is left in the wallet', () => {
    const onChange = jest.fn();
    const spent = [{ id: 1, image: 'bill1', amount: 100, quantity: 0 }];
    const { getByTestId } = render(<MoneyList items={spent} initial={initial} mode="pay" onChange={onChange} />);

    fireEvent.press(getByTestId('money-item-add-bill1'));

    expect(onChange).not.toHaveBeenCalled();
  });
});
