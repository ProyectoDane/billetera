/**
 * This is used like navigation recived from props.
 * you can do assertions from this functions.
 */
export const navigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  dispatch: jest.fn(),
  closeDrawer: jest.fn(),
  pop: jest.fn(),
  popTo: jest.fn(),
  popToTop: jest.fn(),
  isFocused: jest.fn().mockReturnValue(true),
  addListener: jest.fn(() => jest.fn(() => true)),
  setOptions: jest.fn(),
  setParams: jest.fn(),
  canGoBack: jest.fn().mockReturnValue(true),
};
