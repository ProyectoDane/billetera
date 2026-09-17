/**
 * Flow 3 — Create a wish and save toward it until it can be fulfilled.
 *
 * Navigation path exercised:
 *   Home ("home-money-learning-button")
 *     -> WalletLearningHome ("home-wishes-card")
 *       -> WishesHome ("wishes-home-my-wishes-card")
 *         -> MyWishes ("add-wish-button")
 *           -> NewWish (name/value inputs, "new-wish-submit-button")
 *   Home ("home-money-learning-button" -> "home-savings-add-remove-button")
 *     -> AddRemoveSavings (add a $100 bill, "add-remove-save-button")
 *   Home -> "home-wishes-card" -> "wishes-home-my-wishes-card" -> MyWishes
 *     -> "fulfill-wish-1" (confirms the native Alert) -> WishesFulfilled.
 *
 * As with the other flows, the first entry into the money-learning module
 * triggers onboarding + the first-time survey redirect, so
 * `goThroughOnboardingIfNeeded` drives past both before continuing.
 *
 * NOTE: navigating "back to Home" (from EMPECEMOS, from the Survey back
 * press, or after saving in AddRemove) appears to push a *new* Home screen
 * instance onto the stack rather than popping back to the existing one -
 * so, after a few round trips, more than one element with the same testID
 * can be mounted simultaneously. Every lookup below therefore uses
 * `.atIndex(0)` (via the `el()` helper) to disambiguate rather than a bare
 * `by.id(...)`/`by.text(...)` match.
 *
 * The whole scenario lives inside a single `it` (with `beforeAll`, not
 * `beforeEach`, launching the app) since later steps depend on the wish and
 * the savings balance created by earlier steps within the same on-device
 * SQLite database.
 */

const WISH_NAME = 'Bicicleta';
const WISH_VALUE = '100';
const SAVINGS_BILL_IMAGE = '100Eva.png'; // $100 bill, matches WISH_VALUE exactly.
const WISH_ID = 1; // First wish ever inserted in a fresh DB (autoincrement starts at 1).

// Disambiguated element lookup - always picks the first (topmost) match.
const el = (id) => element(by.id(id)).atIndex(0);
const byTextEl = (text) => element(by.text(text)).atIndex(0);

// Tries to find one of several elements within a short timeout, returning
// the id of whichever one showed up first (or null if none did). Used to
// figure out which screen we landed on after each step of the redirect
// dance below, without relying on a single expected element/timing.
const waitForAny = async (ids, timeout = 4000) => {
  const perId = Math.max(500, Math.floor(timeout / ids.length));
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    for (const id of ids) {
      try {
        await waitFor(el(id)).toBeVisible().withTimeout(perId);
        return id;
      } catch (_e) {
        // keep trying the next candidate
      }
    }
  }
  return null;
};

// Entering the money-learning module ("WalletLearningHome") for the first
// time on a fresh install can bounce through the onboarding carousel and/or
// the first-time survey redirect (see the `isDone` effect in
// HomeScreen.jsx) - and, in this environment, it can bounce through them
// more than once (e.g. if the tour/survey "done" flag hasn't been
// re-read by a fresh mount yet). Rather than hard-code an exact number of
// redirects, this drives a small state machine that keeps re-tapping
// "home-money-learning-button" and handling whichever intermediate screen
// shows up, until the real target (`home-wishes-card`) is visible or a max
// number of iterations is exceeded.
const goThroughOnboardingIfNeeded = async () => {
  await waitFor(el('home-money-learning-button'))
    .toBeVisible()
    .withTimeout(15000);
  await el('home-money-learning-button').tap();

  const TARGET = 'home-wishes-card';
  const MAX_ITERATIONS = 6;

  for (let i = 0; i < MAX_ITERATIONS; i += 1) {
    const found = await waitForAny(
      [TARGET, 'onboarding-continue-button', 'survey-web-view', 'home-money-learning-button'],
      6000,
    );

    if (found === TARGET) {
      return;
    }

    if (found === 'onboarding-continue-button') {
      // Onboarding carousel. NOTE: deliberately uses CONTINUAR (not
      // SALTAR) to reach the last slide - SALTAR calls
      // `flatListRef.current.scrollToEnd({ animated: true })`
      // (OnboardSlide.jsx), which does not reliably trigger the
      // FlatList's onViewableItemsChanged callback in this environment,
      // leaving the carousel stuck. Tapping CONTINUAR twice
      // (index-by-index scrollToIndex) is the reliable path.
      await el('onboarding-continue-button').tap();
      await el('onboarding-continue-button').tap();
      await waitFor(el('onboarding-start-button')).toBeVisible().withTimeout(5000);
      await el('onboarding-start-button').tap();

      // "EMPECEMOS" always lands back on the top-level Home screen.
      await waitFor(el('home-money-learning-button')).toBeVisible().withTimeout(5000);
      await el('home-money-learning-button').tap();
      continue;
    }

    if (found === 'survey-web-view') {
      // Survey.jsx marks the survey as done in SQLite as soon as it
      // mounts, regardless of any WebView interaction, so simply
      // visiting it once permanently clears the redirect for this user.
      // It's pushed directly onto the *root* stack (not on top of
      // WalletLearningHome locally), so a single hardware back lands
      // back on the top-level Home screen, not WalletLearningHome.
      await device.pressBack();
      await waitFor(el('home-money-learning-button')).toBeVisible().withTimeout(5000);
      await el('home-money-learning-button').tap();
      continue;
    }

    if (found === 'home-money-learning-button') {
      // Landed back on the top-level Home screen with nothing else
      // pending; re-enter the module and see what happens this time.
      await el('home-money-learning-button').tap();
      continue;
    }

    throw new Error(
      'goThroughOnboardingIfNeeded: none of the expected screens showed up',
    );
  }

  // Final check so a genuine failure still reports a clear assertion error.
  await waitFor(el(TARGET)).toBeVisible().withTimeout(10000);
};

describe('Create a wish and save toward it', () => {
  beforeAll(async () => {
    await device.launchApp({ delete: true, newInstance: true });
  });

  it('creates a new wish', async () => {
    await goThroughOnboardingIfNeeded();

    await el('home-wishes-card').tap();

    await waitFor(el('wishes-home-my-wishes-card')).toBeVisible().withTimeout(10000);
    await el('wishes-home-my-wishes-card').tap();

    await waitFor(el('add-wish-button')).toBeVisible().withTimeout(10000);
    await el('add-wish-button').tap();

    await waitFor(el('new-wish-name-input')).toBeVisible().withTimeout(10000);
    await el('new-wish-name-input').typeText(WISH_NAME);
    await el('new-wish-value-input').typeText(WISH_VALUE);
    await el('new-wish-submit-button').tap();

    await waitFor(el(`testId-itemWish-${WISH_ID}`)).toBeVisible().withTimeout(10000);
    await expect(byTextEl(WISH_NAME)).toBeVisible();
  });

  it('adds money to savings so the wish can be afforded', async () => {
    await device.pressBack();
    await device.pressBack();
    await waitFor(el('home-savings-add-remove-button')).toBeVisible().withTimeout(10000);

    await expect(el('home-savings-amount')).toBeVisible();
    await el('home-savings-add-remove-button').tap();

    await waitFor(el(`money-item-add-${SAVINGS_BILL_IMAGE}`)).toBeVisible().withTimeout(10000);
    await el(`money-item-add-${SAVINGS_BILL_IMAGE}`).tap();

    await el('add-remove-save-button').tap();

    // Saving navigates back to the top-level Home screen; re-enter the
    // money-learning module to see the updated savings total.
    await waitFor(el('home-money-learning-button')).toBeVisible().withTimeout(10000);
    await el('home-money-learning-button').tap();

    await waitFor(el('home-savings-amount')).toBeVisible().withTimeout(10000);
    await expect(byTextEl('$100')).toBeVisible();
  });

  it('fulfills the wish once enough money was saved', async () => {
    await el('home-wishes-card').tap();

    await waitFor(el('wishes-home-my-wishes-card')).toBeVisible().withTimeout(10000);
    await el('wishes-home-my-wishes-card').tap();

    await waitFor(el(`fulfill-wish-${WISH_ID}`)).toBeVisible().withTimeout(10000);
    await el(`fulfill-wish-${WISH_ID}`).tap();

    // Native confirmation Alert ("¡FELICIDADES!" / CANCELAR / CONTINUAR).
    await waitFor(byTextEl('CONTINUAR')).toBeVisible().withTimeout(5000);
    await byTextEl('CONTINUAR').tap();

    // Navigates to "Mis deseos cumplidos" showing the fulfilled wish.
    await waitFor(el(`testId-itemWish-${WISH_ID}`)).toBeVisible().withTimeout(10000);
    await expect(byTextEl(WISH_NAME)).toBeVisible();
  });
});
