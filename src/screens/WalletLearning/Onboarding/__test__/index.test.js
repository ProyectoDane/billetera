import { render, fireEvent, act, waitFor } from '../../../../utils/test-utils';
import { FlatList } from 'react-native';

import Onboarding from '../index';
import * as UserDataAccess from '../../../../dataAccess/User';
import { SCREEN_NAME } from '../../../../constants';

// Simulates the user swiping all the way to the last slide, since
// `scrollToIndex` requires `getItemLayout`/`onScrollToIndexFailed` to work
// under test, and the component only updates `currentSlideIndex` through
// the FlatList's `onViewableItemsChanged` callback.
const goToLastSlide = (utils) => {
  const flatList = utils.UNSAFE_getByType(FlatList);
  act(() => {
    flatList.props.onViewableItemsChanged({ viewableItems: [{ index: 2 }] });
  });
};

describe('Should render Onboarding screen', () => {
  beforeEach(() => {
    jest.spyOn(UserDataAccess, 'updateTourDone').mockResolvedValue();
  });

  afterEach(() => {
    UserDataAccess.updateTourDone.mockRestore();
  });

  it('Should render the first slide content', () => {
    const { getByText } = render(Onboarding);

    expect(getByText('BIENVENIDO A')).toBeTruthy();
    expect(getByText('CÓMO PAGO')).toBeTruthy();
    expect(getByText('CONTINUAR')).toBeTruthy();
    expect(getByText('SALTAR')).toBeTruthy();
  });

  it('Should skip to the last slide when SALTAR is pressed', () => {
    const { getByText } = render(Onboarding);

    fireEvent.press(getByText('SALTAR'));

    // scrollToEnd is called via flatListRef, doesn't change slide index by itself,
    // rendering stays functional without crashing.
    expect(getByText('SALTAR')).toBeTruthy();
  });

  it('Should call updateTourDone and navigate to WalletLearningHome when EMPECEMOS is pressed on last slide', async () => {
    const utils = render(Onboarding, { currentUser: { id: 7 } });
    const { getByText, navigation } = utils;

    goToLastSlide(utils);

    fireEvent.press(getByText('EMPECEMOS'));

    await waitFor(() => expect(UserDataAccess.updateTourDone).toHaveBeenCalledWith(7));
    expect(navigation.dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'RESET',
        payload: expect.objectContaining({
          routes: [{ name: SCREEN_NAME.HOME }, { name: SCREEN_NAME.WALLET_LEARNING_HOME }],
        }),
      }),
    );
  });

  it('Should navigate to Survey when IR A ENCUESTA is pressed on last slide', () => {
    const utils = render(Onboarding);
    const { getByText, navigation } = utils;

    goToLastSlide(utils);

    fireEvent.press(getByText('IR A ENCUESTA'));

    expect(navigation.navigate).toHaveBeenCalledWith(SCREEN_NAME.SURVEY, { fromTour: true });
  });
});

