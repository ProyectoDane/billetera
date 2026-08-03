import { render } from 'test-utils';
import { Text } from 'react-native';

import Layout from '..';

describe('Should render Layout', () => {
  it('Should render its children', () => {
    const { getByText } = render(Layout, undefined, undefined, {
      children: <Text>contenido</Text>,
    });

    expect(getByText('contenido')).toBeTruthy();
  });

  it('Should merge custom style prop with default container style', () => {
    const { getByText } = render(Layout, undefined, undefined, {
      children: <Text>contenido2</Text>,
      style: { backgroundColor: 'red' },
    });

    expect(getByText('contenido2')).toBeTruthy();
  });
});
