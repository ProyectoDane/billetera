import { render } from '@testing-library/react-native';

import IconContainer from '../IconContainer';

describe('IconContainer', () => {
  it('should render the default "bicycle" icon', () => {
    const { UNSAFE_root } = render(<IconContainer />);

    const icon = UNSAFE_root.find((node) => node.props && node.props.name);
    expect(icon.props.name).toBe('bicycle');
  });

  it('should render a custom icon name', () => {
    const { UNSAFE_root } = render(<IconContainer iconName="car" />);

    const icon = UNSAFE_root.find((node) => node.props && node.props.name);
    expect(icon.props.name).toBe('car');
  });
});
