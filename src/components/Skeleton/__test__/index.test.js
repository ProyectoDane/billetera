import { render } from 'test-utils';
import Animated from 'react-native-reanimated';

import Skeleton from '..';

describe('Should render Skeleton', () => {
  it('Should render with default width, height and borderRadius', () => {
    const { UNSAFE_getByType } = render(Skeleton, undefined, undefined, {});

    const view = UNSAFE_getByType(Animated.View);
    const flatStyle = [].concat(view.props.style).reduce((acc, s) => ({ ...acc, ...s }), {});

    expect(flatStyle.width).toBe('100%');
    expect(flatStyle.height).toBe(16);
    expect(flatStyle.borderRadius).toBe(8);
  });

  it('Should accept custom dimensions and style', () => {
    const { UNSAFE_getByType } = render(Skeleton, undefined, undefined, {
      width: 50,
      height: 50,
      borderRadius: 25,
      style: { marginTop: 5 },
    });

    const view = UNSAFE_getByType(Animated.View);
    const flatStyle = [].concat(view.props.style).reduce((acc, s) => ({ ...acc, ...s }), {});

    expect(flatStyle.width).toBe(50);
    expect(flatStyle.height).toBe(50);
    expect(flatStyle.borderRadius).toBe(25);
    expect(flatStyle.marginTop).toBe(5);
  });
});
