import { render } from '../../../../utils/test-utils';

import SignLanguage from '../index';

describe('Should render SignLanguage screen', () => {
  it('Should render title and coming soon text', () => {
    const { getByText } = render(SignLanguage);

    expect(getByText('VIDEO EN LENGUAJE DE SEÑAS')).toBeTruthy();
    expect(getByText('PROXIMAMENTE')).toBeTruthy();
  });
});
