/**
 * Flow 1 — Onboarding / Survey.
 *
 * Coverage:
 * - The app launches and the "APRENDÉ A USAR TU DINERO" module on the Home
 *   screen is reachable.
 * - Because every fresh install seeds `User.tourDone = 0` (see
 *   src/constants/bdStructure.js), entering the money-learning module for
 *   the first time always redirects to the onboarding carousel
 *   (src/screens/WalletLearning/Onboarding).
 * - The onboarding carousel can be driven end-to-end via taps
 *   (CONTINUAR/SALTAR/EMPECEMOS/IR A ENCUESTA) using the testIDs added to
 *   `OnboardSlide`'s `Button` component.
 * - Reaching the survey step renders the real WebView
 *   (`testID="survey-web-view"`, already present in Survey.jsx). Fully
 *   driving the live Google Forms survey isn't practical/robust from Detox,
 *   so this suite only verifies it renders — which is also enough to mark
 *   the survey as done for the user (Survey.jsx calls `updateSurveyDone`
 *   as soon as the screen is focused).
 */
describe('Onboarding flow', () => {
  beforeAll(async () => {
    await device.launchApp({ delete: true, newInstance: true });
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('shows the Home screen with the money-learning module', async () => {
    // reloadReactNative()/launchApp() resolve as soon as the reload command
    // is acknowledged, not once the first JS render has actually landed on
    // screen, so the very first assertion in a test must tolerate a short
    // settle delay via waitFor rather than a bare (immediate) expect.
    await waitFor(element(by.id('home-money-learning-button')))
      .toBeVisible()
      .withTimeout(15000);
    await expect(element(by.id('home-digital-payment-button'))).toBeVisible();
  });

  it('redirects a first-time user to the onboarding carousel', async () => {
    await waitFor(element(by.id('home-money-learning-button')))
      .toBeVisible()
      .withTimeout(15000);
    await element(by.id('home-money-learning-button')).tap();

    await waitFor(element(by.id('onboarding-continue-button')))
      .toBeVisible()
      .withTimeout(10000);
    await expect(element(by.text('BIENVENIDO A'))).toBeVisible();
    await expect(element(by.id('onboarding-skip-button'))).toBeVisible();
  });

  it('advances through the onboarding slides using CONTINUAR', async () => {
    await waitFor(element(by.id('home-money-learning-button')))
      .toBeVisible()
      .withTimeout(15000);
    await element(by.id('home-money-learning-button')).tap();

    await waitFor(element(by.id('onboarding-continue-button')))
      .toBeVisible()
      .withTimeout(10000);

    // Slide 1 -> 2
    await element(by.id('onboarding-continue-button')).tap();
    await expect(element(by.text('CARGA TU BILLETERA'))).toBeVisible();

    // Slide 2 -> 3 (last slide)
    await element(by.id('onboarding-continue-button')).tap();
    await waitFor(element(by.id('onboarding-start-button')))
      .toBeVisible()
      .withTimeout(10000);
    await expect(element(by.text('HACE TU'))).toBeVisible();
    await expect(element(by.id('onboarding-go-to-survey-button'))).toBeVisible();
  });

  it('can jump straight to the last slide using SALTAR', async () => {
    await waitFor(element(by.id('home-money-learning-button')))
      .toBeVisible()
      .withTimeout(15000);
    await element(by.id('home-money-learning-button')).tap();

    await waitFor(element(by.id('onboarding-skip-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('onboarding-skip-button')).tap();

    // SALTAR triggers an animated `scrollToEnd` on the slides FlatList
    // (see OnboardSlide.jsx's handleSkip), so the "last slide" buttons only
    // swap in once the scroll animation finishes and onViewableItemsChanged
    // fires - give this extra headroom vs. the (near-instant) CONTINUAR path.
    await waitFor(element(by.id('onboarding-start-button')))
      .toBeVisible()
      .withTimeout(20000);
    await expect(element(by.id('onboarding-go-to-survey-button'))).toBeVisible();
  });

  it('opens the survey WebView from the last onboarding slide', async () => {
    await waitFor(element(by.id('home-money-learning-button')))
      .toBeVisible()
      .withTimeout(15000);
    await element(by.id('home-money-learning-button')).tap();

    await waitFor(element(by.id('onboarding-skip-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('onboarding-skip-button')).tap();

    // See the "can jump straight to the last slide" test for why SALTAR
    // needs a longer settle window than CONTINUAR (animated scrollToEnd).
    await waitFor(element(by.id('onboarding-go-to-survey-button')))
      .toBeVisible()
      .withTimeout(20000);
    await element(by.id('onboarding-go-to-survey-button')).tap();

    await waitFor(element(by.id('survey-web-view')))
      .toBeVisible()
      .withTimeout(15000);
  });

  it('lets the user finish onboarding and land back on Home ("EMPECEMOS")', async () => {
    await waitFor(element(by.id('home-money-learning-button')))
      .toBeVisible()
      .withTimeout(15000);
    await element(by.id('home-money-learning-button')).tap();

    await waitFor(element(by.id('onboarding-skip-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('onboarding-skip-button')).tap();

    await waitFor(element(by.id('onboarding-start-button')))
      .toBeVisible()
      .withTimeout(20000);
    await element(by.id('onboarding-start-button')).tap();

    // "EMPECEMOS" marks the tour as done and navigates back to Home.
    await waitFor(element(by.id('home-money-learning-button')))
      .toBeVisible()
      .withTimeout(10000);
    await expect(element(by.id('home-digital-payment-button'))).toBeVisible();
  });
});
