import { render } from 'test-utils';

import TextUppercase from '..';
import { typography } from '../../../theme';

describe('Should render TextUppercase', () => {
  it('Should render children text', () => {
    const { getByText } = render(TextUppercase, undefined, undefined, {
      children: 'hola mundo',
    });

    expect(getByText('hola mundo')).toBeTruthy();
  });

  it('Should apply bold font weight when bold is true', () => {
    const { getByText } = render(TextUppercase, undefined, undefined, {
      children: 'texto',
      bold: true,
    });

    const text = getByText('texto');
    expect(text.props.style.fontWeight).toBe(typography.weight.bold);
  });

  it('Should apply normal font weight when bold is falsy', () => {
    const { getByText } = render(TextUppercase, undefined, undefined, {
      children: 'texto',
    });

    const text = getByText('texto');
    expect(text.props.style.fontWeight).toBe(typography.weight.regular);
  });

  it('Should append a newline when paragraph is true', () => {
    const { getByText } = render(TextUppercase, undefined, undefined, {
      children: 'parrafo',
      paragraph: true,
    });

    expect(getByText('parrafo\n')).toBeTruthy();
  });

  it('Should merge custom style prop', () => {
    const { getByText } = render(TextUppercase, undefined, undefined, {
      children: 'estilo',
      style: { marginTop: 10 },
    });

    const text = getByText('estilo');
    expect(text.props.style.marginTop).toBe(10);
  });
});
