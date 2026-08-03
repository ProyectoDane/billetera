import { render } from '@testing-library/react-native';
import { Path } from 'react-native-svg';

import CheckmarkIcon from '../CheckmarkIcon';

describe('CheckmarkIcon', () => {
  it('should render with default width, height, and color', () => {
    const { UNSAFE_getByType } = render(<CheckmarkIcon />);

    const path = UNSAFE_getByType(Path);
    expect(path.props.fill).toBe('#ffffff');
  });

  it('should render with custom width, height, and color', () => {
    const { UNSAFE_getByType } = render(<CheckmarkIcon width={30} height={24} color="#123456" />);

    const path = UNSAFE_getByType(Path);
    expect(path.props.fill).toBe('#123456');
  });
});
