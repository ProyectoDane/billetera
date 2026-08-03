import { render } from 'test-utils';

import Spinner from '..';

describe('Should render Spinner', () => {
  it('Should render an ActivityIndicator with given size and color', () => {
    const { UNSAFE_getByType } = render(Spinner, undefined, undefined, {
      size: 26,
      color: '#ffffff',
    });

    const { ActivityIndicator } = require('react-native');
    const indicator = UNSAFE_getByType(ActivityIndicator);

    expect(indicator.props.size).toBe(26);
    expect(indicator.props.color).toBe('#ffffff');
    expect(indicator.props.accessibilityHint).toBe('loading');
  });
});
