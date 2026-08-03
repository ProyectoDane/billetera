import { render } from 'test-utils';

import TipMessage from '..';

describe('Should render TipMessage', () => {
  it('Should render nothing when message is not provided', () => {
    const { toJSON } = render(TipMessage, undefined, undefined, {});

    expect(toJSON()).toBeNull();
  });

  it('Should render the default title and given message', () => {
    const { getByText } = render(TipMessage, undefined, undefined, {
      message: 'Este es un consejo',
    });

    expect(getByText('¿NECESITAS AYUDA?')).toBeTruthy();
    expect(getByText('Este es un consejo')).toBeTruthy();
  });

  it('Should render a custom title when provided', () => {
    const { getByText } = render(TipMessage, undefined, undefined, {
      title: 'TITULO PERSONALIZADO',
      message: 'mensaje',
    });

    expect(getByText('TITULO PERSONALIZADO')).toBeTruthy();
  });
});
