import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';

import AnimatedBox from '../AnimatedBox';

describe('AnimatedBox', () => {
  it('should render using the default open value when none is provided', () => {
    const { getByText } = render(
      <AnimatedBox>
        <Text>contenido default</Text>
      </AnimatedBox>,
    );

    expect(getByText('contenido default')).toBeTruthy();
  });

  it('should render when open is explicitly true', () => {
    const { getByText } = render(
      <AnimatedBox open>
        <Text>contenido abierto</Text>
      </AnimatedBox>,
    );

    expect(getByText('contenido abierto')).toBeTruthy();
  });
});
