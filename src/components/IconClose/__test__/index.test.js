import { render } from 'test-utils';

import IconClose from '../IconClose';

describe('Should render IconClose', () => {
  it('Should render with default width, height and stroke', () => {
    const { UNSAFE_getByProps } = render(IconClose, undefined, undefined, {});

    const line = UNSAFE_getByProps({ x1: '5.5', y1: '5.5', x2: '18.5', y2: '18.5' });
    expect(line.props.stroke).toBe('#0c0c0c');
  });

  it('Should accept custom width, height and stroke props', () => {
    const { UNSAFE_getByProps } = render(IconClose, undefined, undefined, {
      width: 32,
      height: 32,
      stroke: '#ffffff',
    });

    const line = UNSAFE_getByProps({ x1: '5.5', y1: '5.5', x2: '18.5', y2: '18.5' });
    expect(line.props.stroke).toBe('#ffffff');
  });
});
