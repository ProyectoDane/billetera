import React from 'react';
import { View } from 'react-native';
import { fireEvent, render, waitFor, act } from '../../../../utils/test-utils';
import { navigation as navigationMock } from '../../../../utils/mockNavigation/mocks/navigation';

import Survey from '../index';
import * as UserDataAccess from '../../../../dataAccess/User';
import { labels } from '../../../../constants';

const mockUseIsFocused = jest.fn(() => true);

jest.mock('expo-router/react-navigation', () => {
  const actual = jest.requireActual('expo-router/react-navigation');
  return {
    ...actual,
    useIsFocused: () => mockUseIsFocused(),
  };
});

jest.mock('react-native-webview', () => {
  const ReactMock = require('react');
  const { View: ViewMock } = require('react-native');
  return {
    WebView: ReactMock.forwardRef((props, ref) => {
      ReactMock.useImperativeHandle(ref, () => ({ stopLoading: jest.fn() }));
      return (
        <ViewMock
          testID={props.testID}
          onNavigationStateChange={props.onNavigationStateChange}
          onError={props.onError}
          renderLoading={props.renderLoading}
        />
      );
    }),
  };
});

const setup = (params) => render(Survey, undefined, params);

const getBlurListener = () => {
  const call = navigationMock.addListener.mock.calls
    .filter(([eventName]) => eventName === 'blur')
    .pop();
  return call[1];
};

describe('Survey screen', () => {
  beforeEach(() => {
    jest.spyOn(UserDataAccess, 'surveyDone').mockResolvedValue(false);
    jest.spyOn(UserDataAccess, 'updateSurveyDone').mockResolvedValue();
    mockUseIsFocused.mockReturnValue(true);
  });

  afterEach(() => {
    UserDataAccess.surveyDone.mockRestore();
    UserDataAccess.updateSurveyDone.mockRestore();
    jest.clearAllMocks();
    mockUseIsFocused.mockReturnValue(true);
  });

  it('should render the survey WebView', async () => {
    const { getByTestId } = setup();

    const webview = getByTestId('survey-web-view');
    expect(webview).toBeTruthy();

    await waitFor(() =>
      expect(UserDataAccess.updateSurveyDone).toHaveBeenCalled(),
    );
  });

  it('should show a completion message when the form is submitted', async () => {
    const { getByTestId, getByText } = setup();

    const webview = getByTestId('survey-web-view');
    fireEvent(webview, 'onNavigationStateChange', { canGoBack: true });

    await waitFor(() => {
      expect(getByText(labels.surveyScreen.complete)).toBeTruthy();
    });
  });

  it('should allow retaking the survey from the completion screen', async () => {
    const { getByTestId, getByText, queryByTestId } = setup();

    const webview = getByTestId('survey-web-view');
    fireEvent(webview, 'onNavigationStateChange', { canGoBack: true });

    await waitFor(() =>
      expect(getByText(labels.surveyScreen.completeAgain)).toBeTruthy(),
    );

    fireEvent.press(getByText(labels.surveyScreen.completeAgain));

    await waitFor(() => expect(queryByTestId('survey-web-view')).toBeTruthy());
  });

  it('should navigate to Home when leaving the survey after coming from the tour', async () => {
    const { getByTestId } = setup({ fromTour: true });

    // Ensure the screen mounted before grabbing the registered blur listener.
    expect(getByTestId('survey-web-view')).toBeTruthy();

    const blurListener = getBlurListener();
    blurListener();

    expect(navigationMock.popToTop).toHaveBeenCalled();
    expect(navigationMock.navigate).toHaveBeenCalledWith('Home');
  });

  it('should navigate back automatically when the survey is not done and the screen loses focus', async () => {
    mockUseIsFocused.mockReturnValue(false);
    setup();

    await waitFor(() => expect(navigationMock.goBack).toHaveBeenCalled());
  });

  it('should mark the survey done and navigate home after a delay on first-time completion', async () => {
    jest.useFakeTimers();
    const { getByTestId } = setup({ firstTime: true });

    const webview = getByTestId('survey-web-view');
    await act(async () => {
      fireEvent(webview, 'onNavigationStateChange', { canGoBack: true });
    });

    await act(async () => {
      jest.advanceTimersByTime(1000);
    });

    expect(navigationMock.popToTop).toHaveBeenCalled();
    expect(navigationMock.navigate).toHaveBeenCalledWith('Home');

    jest.useRealTimers();
  });

  it('should invoke renderLoading and onError render-prop callbacks without crashing', () => {
    const { getByTestId } = setup();

    const webview = getByTestId('survey-web-view');
    expect(() => webview.props.renderLoading()).not.toThrow();
    expect(() => webview.props.onError({})).not.toThrow();
  });
});
