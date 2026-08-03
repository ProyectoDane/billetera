import { render } from '@testing-library/react-native';

import Money from '../Money';

describe('Money', () => {
  it('should render the given name and image source', () => {
    const { getByText, UNSAFE_getByType } = render(
      <Money src={{ uri: 'some-image.png' }} name="$100" />,
    );

    expect(getByText('$100')).toBeTruthy();
    const image = UNSAFE_getByType(require('react-native').Image);
    expect(image.props.source).toEqual({ uri: 'some-image.png' });
  });
});
