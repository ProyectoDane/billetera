import { render } from 'test-utils';

import NavTitle from '..';
import { colors } from '../../../theme';

describe('Should render NavTitle', () => {
  it('Should display the given title and icon', () => {
    const { getByText, UNSAFE_getByProps } = render(NavTitle, undefined, undefined, {
      iconName: 'home',
      title: 'MI TITULO',
    });

    expect(getByText('MI TITULO')).toBeTruthy();
    expect(UNSAFE_getByProps({ name: 'home' })).toBeTruthy();
  });

  it('Should use default color when color prop is not provided', () => {
    const { getByText } = render(NavTitle, undefined, undefined, {
      iconName: 'home',
      title: 'DEFAULT COLOR',
    });

    const text = getByText('DEFAULT COLOR');
    expect(text.props.style.color).toBe(colors.textSecondary);
  });

  it('Should use custom color when provided', () => {
    const { getByText } = render(NavTitle, undefined, undefined, {
      iconName: 'home',
      title: 'CUSTOM COLOR',
      color: colors.highlight,
    });

    const text = getByText('CUSTOM COLOR');
    expect(text.props.style.color).toBe(colors.highlight);
  });
});
