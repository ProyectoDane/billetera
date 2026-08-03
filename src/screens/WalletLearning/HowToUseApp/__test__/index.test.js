import { render } from '../../../../utils/test-utils';

import HowToUseApp from '../index';

describe('Should render HowToUseApp screen', () => {
  it('Should render title and coming soon text', () => {
    const { getByText } = render(HowToUseApp);

    expect(getByText('¿ COMO USAR LA APP ?')).toBeTruthy();
    expect(getByText('PROXIMAMENTE')).toBeTruthy();
  });
});
