import React from 'react';
import { render } from '@testing-library/react-native';
import { Path } from 'react-native-svg';

import SvgInformation from '../SvgInformation';

describe('SvgInformation', () => {
  it('renders using its default size, color and style', () => {
    const { UNSAFE_getAllByType } = render(<SvgInformation />);

    expect(UNSAFE_getAllByType(Path).length).toBeGreaterThan(0);
  });

  it('renders using custom size, color and style props', () => {
    const { UNSAFE_getAllByType } = render(
      <SvgInformation size={40} color="#ff0000" style={{ margin: 5 }} />,
    );

    expect(UNSAFE_getAllByType(Path).length).toBeGreaterThan(0);
  });
});
