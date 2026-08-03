import { render } from '@testing-library/react-native';

import WalletBalance from '../WalletBalance';

describe('WalletBalance', () => {
  it('should render the wallet icon and total by default', () => {
    const { getByText, UNSAFE_root } = render(<WalletBalance total={1234} />);

    expect(getByText(' 1234')).toBeTruthy();
    const icon = UNSAFE_root.find((node) => node.props && node.props.name === 'wallet');
    expect(icon).toBeTruthy();
  });

  it('should render the piggy-bank icon when isWallet is false', () => {
    const { getByText, UNSAFE_root } = render(<WalletBalance total={500} isWallet={false} />);

    expect(getByText(' 500')).toBeTruthy();
    const icon = UNSAFE_root.find((node) => node.props && node.props.name === 'piggy-bank');
    expect(icon).toBeTruthy();
  });
});
