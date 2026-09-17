import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';

import { MoneyListItem } from '../MoneyListItem';

const setup = (props) => {
  const onChange = jest.fn();
  const utils = render(<MoneyListItem id={1} image="100" quantity={2} canAdd canSub onChange={onChange} {...props} />);
  return { onChange, ...utils };
};

describe('MoneyListItem', () => {
  it('hides the remaining hint outside payment mode', () => {
    const { queryByText } = setup();

    expect(queryByText(/TENES/)).toBeNull();
  });

  it('shows how many are left in the wallet while paying', () => {
    const { getByText } = setup({ remaining: 0 });

    expect(getByText('TENES 0 EN LA BILLETERA')).toBeTruthy();
  });

  it('reports +1 and -1 through onChange with the item id', () => {
    const { getByTestId, onChange } = setup();

    fireEvent.press(getByTestId('money-item-add-100'));
    fireEvent.press(getByTestId('money-item-sub-100'));

    expect(onChange).toHaveBeenNthCalledWith(1, 1, 1);
    expect(onChange).toHaveBeenNthCalledWith(2, 1, -1);
  });

  it('ignores presses on disabled steppers', () => {
    const { getByTestId, onChange } = setup({ canAdd: false, canSub: false });

    fireEvent.press(getByTestId('money-item-add-100'));
    fireEvent.press(getByTestId('money-item-sub-100'));

    expect(onChange).not.toHaveBeenCalled();
  });
});
