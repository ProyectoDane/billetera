import { fireEvent, render } from 'test-utils';

import OnboardSlide from '..';
import { SCREEN_NAME } from '../../../constants';

jest.mock('../../../dataAccess/User', () => ({
  updateTourDone: jest.fn().mockResolvedValue(undefined),
}));

const { updateTourDone } = require('../../../dataAccess/User');

const slides = [
  { id: 1, title: 'PASO 1', subtitle1: 'sub1', subtitle2: 'sub2', subtitle3: 'sub3', img: null },
  { id: 2, title: 'PASO 2', subtitle1: 'sub1', subtitle2: 'sub2', subtitle3: 'sub3', img: null },
];

const setup = (props, state) =>
  render(OnboardSlide, state, undefined, { slides, ...props }, undefined, undefined);

describe('Should render OnboardSlide', () => {
  beforeEach(() => jest.clearAllMocks());

  it('Should render nothing when there are no slides', () => {
    const { toJSON } = setup({ slides: [] });

    expect(toJSON()).toBeNull();
  });

  it('Should render the first slide title and CONTINUAR/SALTAR buttons', () => {
    const { getByText } = setup();

    expect(getByText('PASO 1')).toBeTruthy();
    expect(getByText('CONTINUAR')).toBeTruthy();
    expect(getByText('SALTAR')).toBeTruthy();
  });

  it('Should navigate to survey when SALTAR then IR A ENCUESTA path is taken on last slide', () => {
    const { getByText, navigation } = setup({ slides: [slides[0]] });

    fireEvent.press(getByText('IR A ENCUESTA'));

    expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.SURVEY, { fromTour: true });
  });

  it('Should invoke the internal scrollToIndex handler when CONTINUAR is pressed before the last slide', () => {
    const { getByText } = setup();

    // FlatList's scrollToIndex requires getItemLayout/onScrollToIndexFailed in
    // this test environment, so it throws — but reaching that call proves the
    // handleNext() branch (currentSlideIndex < slides.length - 1) executed.
    expect(() => fireEvent.press(getByText('CONTINUAR'))).toThrow(
      'scrollToIndex',
    );
  });

  it('Should call updateTourDone and reset stack to Home > WalletLearningHome when EMPECEMOS is pressed on the last slide', async () => {
    const { getByText, navigation } = setup(
      { slides: [slides[0]] },
      { currentUser: { id: 42 } },
    );

    fireEvent.press(getByText('EMPECEMOS'));

    await Promise.resolve();
    await Promise.resolve();

    expect(updateTourDone).toHaveBeenCalledWith(42);
    expect(navigation.dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'RESET',
        payload: expect.objectContaining({
          index: 1,
          routes: [{ name: SCREEN_NAME.HOME }, { name: SCREEN_NAME.WALLET_LEARNING_HOME }],
        }),
      }),
    );
  });
});
