import { render, fireEvent } from '@testing-library/react-native';
import { TouchableOpacity } from 'react-native';

import { formatAmount } from '../../../../utils/functions/formatNum';
import WalletCarrousel from '../WalletCarrousel';

describe('WalletCarrousel', () => {
  it('should render the empty state message when there is no data', () => {
    const { getByText } = render(<WalletCarrousel moneyType="billetes" dataCarrousel={[]} />);

    expect(getByText('AÚN NO SE HAN AGREGADO BILLETES')).toBeTruthy();
  });

  it('should render a single item without navigation arrows when there is only one', () => {
    const dataCarrousel = [{ image: 'bill1', amount: 100, quantity: 2 }];
    const { getByText, UNSAFE_queryAllByType } = render(
      <WalletCarrousel moneyType="billetes" dataCarrousel={dataCarrousel} />,
    );

    expect(getByText(formatAmount(200, 200 < 1000))).toBeTruthy();
    expect(UNSAFE_queryAllByType(TouchableOpacity).length).toBe(0);
  });

  it('should cycle forward through items and wrap around to the first one', () => {
    const dataCarrousel = [
      { image: 'bill1', amount: 100, quantity: 1 },
      { image: 'bill2', amount: 200, quantity: 1 },
      { image: 'bill3', amount: 300, quantity: 1 },
    ];
    const { getByText, getAllByText, UNSAFE_getAllByType } = render(
      <WalletCarrousel moneyType="billetes" dataCarrousel={dataCarrousel} />,
    );

    expect(getByText('1')).toBeTruthy();

    const [prevButton, nextButton] = UNSAFE_getAllByType(TouchableOpacity);

    fireEvent.press(nextButton);
    expect(getAllByText(formatAmount(200, 200 < 1000)).length).toBeGreaterThan(0);

    fireEvent.press(nextButton);
    expect(getAllByText(formatAmount(300, 300 < 1000)).length).toBeGreaterThan(0);

    // Wraps back around to the first item.
    fireEvent.press(nextButton);
    expect(getAllByText(formatAmount(100, 100 !== 1000)).length).toBeGreaterThan(0);

    // Going backwards from the first item wraps to the last one.
    fireEvent.press(prevButton);
    expect(getAllByText(formatAmount(300, 300 < 1000)).length).toBeGreaterThan(0);

    fireEvent.press(prevButton);
    expect(getAllByText(formatAmount(200, 200 < 1000)).length).toBeGreaterThan(0);
  });
});
