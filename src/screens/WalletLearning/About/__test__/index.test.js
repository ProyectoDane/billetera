import { Linking } from 'react-native';

import { render, fireEvent } from '../../../../utils/test-utils';

import About from '../About';
import { labels } from '../../../../constants';
import appJson from '../../../../../app.json';

describe('Should render About screen', () => {
  beforeEach(() => {
    jest.spyOn(Linking, 'openURL').mockResolvedValue();
  });

  afterEach(() => {
    Linking.openURL.mockRestore();
  });

  it('Should render main section titles', () => {
    const { getByText } = render(About);

    expect(getByText(labels.aboutScreen.dane)).toBeTruthy();
    expect(getByText(labels.aboutScreen.coordination)).toBeTruthy();
    expect(getByText(labels.aboutScreen.development)).toBeTruthy();
    expect(getByText(labels.aboutScreen.acknowledgment)).toBeTruthy();
    expect(getByText(labels.aboutScreen.license)).toBeTruthy();
  });

  it('Should render the description text', () => {
    const { getByText } = render(About);

    expect(getByText(labels.aboutScreen.descripton)).toBeTruthy();
  });

  it('Should render every team member name', () => {
    const { getByText } = render(About);

    expect(getByText(/Leandro Favre/)).toBeTruthy();
    expect(getByText(/Alexis Sukierman/)).toBeTruthy();
  });

  it('Should render every acknowledged member name', () => {
    const { getByText } = render(About);

    expect(getByText(/Graciela\s+Roldan Schuth/)).toBeTruthy();
    expect(getByText(/Ana Clara Razzetti/)).toBeTruthy();
  });

  it('Should open the license link when pressed', () => {
    const { getByText } = render(About);

    const licenseLink = getByText(labels.aboutScreen.licenseLink);
    fireEvent.press(licenseLink);

    expect(Linking.openURL).toHaveBeenCalledWith(labels.aboutScreen.licenseLink);
  });

  it('Should open a member linkedin link when pressed', () => {
    const { getByText } = render(About);

    const member = getByText(/Leandro Favre/);
    fireEvent.press(member);

    expect(Linking.openURL).toHaveBeenCalledWith(
      'https://www.linkedin.com/in/leandro-f-7a06a8171/',
    );
  });

  it('Should render the app version at the bottom', () => {
    const { getByText } = render(About);

    expect(
      getByText(`${labels.aboutScreen.version} ${appJson.expo.version}`),
    ).toBeTruthy();
  });
});
