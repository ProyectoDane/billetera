import { render } from 'test-utils';

import Amount from '../Amount';

describe('Should render Amount', () => {
  it('Should format and display the amount with no decimals by default for small integers', () => {
    const { getByText } = render(Amount, undefined, undefined, { children: 1000 });

    expect(getByText('$1000')).toBeTruthy();
  });

  it('Should show decimals when showDecimals is true', () => {
    const { getByText } = render(Amount, undefined, undefined, {
      children: 1000,
      showDecimals: true,
    });

    expect(getByText('$1.000,00')).toBeTruthy();
  });

  it('Should hide decimals when showDecimals is false even for decimal values', () => {
    const { getByText } = render(Amount, undefined, undefined, {
      children: 1000.5,
      showDecimals: false,
    });

    expect(getByText('$1001')).toBeTruthy();
  });

  it('Should accept an align prop without crashing', () => {
    const { getByText } = render(Amount, undefined, undefined, {
      children: 500,
      align: 'flex-start',
    });

    expect(getByText(/\$500/)).toBeTruthy();
  });
});
