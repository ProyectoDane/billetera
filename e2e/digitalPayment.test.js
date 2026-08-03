/**
 * Flow 4 — Digital payment simulation (manual transfer, no camera needed).
 *
 * Navigation path exercised (all screens under src/screens/DigitalPayment):
 *   Home ("home-digital-payment-button")
 *     -> ModeSelection ("mode-selection-practice-button" -> "QUIERO PRACTICAR")
 *       -> StepsModal ("steps-modal-step-pay" -> "REALIZAR UN PAGO")
 *         -> PaymentMethodSelection ("payment-method-transfer-option")
 *           -> TransferAliasEntry (alias input, "transfer-alias-next-button")
 *             -> TransferRecipient ("transfer-recipient-next-button")
 *               -> TransferAmount (amount input, "transfer-amount-next-button")
 *                 -> TransferPaymentSource/PaymentSourceSelector
 *                    (default "Caja de ahorro" selected, "payment-source-next-button")
 *                   -> TransferConfirmation ("transfer-confirm-button")
 *                     -> TransferProcessing (auto, ~4s)
 *                       -> TransferSuccess ("transfer-success-title")
 *
 * "QUIERO PRACTICAR" + "PAGAR" with practiceMode navigates straight to
 * TransferAliasEntry (src/screens/DigitalPayment/PaymentMethodSelection.jsx),
 * which is a fully form-driven simulation — no camera/QR scanning involved,
 * so it can be completely driven with taps and text input.
 */

describe('Digital payment simulation (manual transfer)', () => {
  beforeAll(async () => {
    await device.launchApp({ delete: true, newInstance: true });
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('reaches the payment method selection screen via "QUIERO PRACTICAR"', async () => {
    await waitFor(element(by.id('home-digital-payment-button')))
      .toBeVisible()
      .withTimeout(15000);
    await element(by.id('home-digital-payment-button')).tap();

    await waitFor(element(by.id('mode-selection-practice-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('mode-selection-practice-button')).tap();

    await waitFor(element(by.id('steps-modal-step-pay')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('steps-modal-step-pay')).tap();

    await waitFor(element(by.id('payment-method-transfer-option')))
      .toBeVisible()
      .withTimeout(10000);
    await expect(element(by.id('payment-method-qr-option'))).toBeVisible();
  });

  it('completes a full practice transfer end-to-end', async () => {
    await waitFor(element(by.id('home-digital-payment-button')))
      .toBeVisible()
      .withTimeout(15000);
    await element(by.id('home-digital-payment-button')).tap();

    await waitFor(element(by.id('mode-selection-practice-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('mode-selection-practice-button')).tap();

    await waitFor(element(by.id('steps-modal-step-pay')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('steps-modal-step-pay')).tap();

    await waitFor(element(by.id('payment-method-transfer-option')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('payment-method-transfer-option')).tap();

    // Step 1: CBU/alias entry.
    await waitFor(element(by.id('transfer-alias-input')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('transfer-alias-input')).typeText('mi.alias.practica');
    await element(by.id('transfer-alias-next-button')).tap();

    // ~2s simulated "processing" while resolving recipient data.
    await waitFor(element(by.id('transfer-recipient-next-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('transfer-recipient-next-button')).tap();

    // Step 3: amount to transfer.
    await waitFor(element(by.id('transfer-amount-input')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('transfer-amount-input')).typeText('1000');
    await element(by.id('transfer-amount-next-button')).tap();

    // Step 3.5: payment source (defaults to "Caja de ahorro", $100.000
    // configured balance is enough for this $1000 practice transfer).
    await waitFor(element(by.id('payment-source-next-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('payment-source-next-button')).tap();

    // Step 4: confirmation.
    await waitFor(element(by.id('transfer-confirm-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('transfer-confirm-button')).tap();

    // Step 5: processing (~4-4.5s) then success.
    await waitFor(element(by.id('transfer-success-title')))
      .toBeVisible()
      .withTimeout(15000);
    await expect(element(by.text('¡LO LOGRASTE!'))).toBeVisible();
    await expect(element(by.id('transfer-success-exit-button'))).toBeVisible();
  });

  it('returns to the app Home from the success screen', async () => {
    await waitFor(element(by.id('home-digital-payment-button')))
      .toBeVisible()
      .withTimeout(15000);
    await element(by.id('home-digital-payment-button')).tap();

    await waitFor(element(by.id('mode-selection-practice-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('mode-selection-practice-button')).tap();

    await waitFor(element(by.id('steps-modal-step-pay')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('steps-modal-step-pay')).tap();

    await waitFor(element(by.id('payment-method-transfer-option')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('payment-method-transfer-option')).tap();

    await waitFor(element(by.id('transfer-alias-input')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('transfer-alias-input')).typeText('mi.alias.practica');
    await element(by.id('transfer-alias-next-button')).tap();

    await waitFor(element(by.id('transfer-recipient-next-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('transfer-recipient-next-button')).tap();

    await waitFor(element(by.id('transfer-amount-input')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('transfer-amount-input')).typeText('500');
    await element(by.id('transfer-amount-next-button')).tap();

    await waitFor(element(by.id('payment-source-next-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('payment-source-next-button')).tap();

    await waitFor(element(by.id('transfer-confirm-button')))
      .toBeVisible()
      .withTimeout(10000);
    await element(by.id('transfer-confirm-button')).tap();

    await waitFor(element(by.id('transfer-success-exit-button')))
      .toBeVisible()
      .withTimeout(15000);
    await element(by.id('transfer-success-exit-button')).tap();

    await waitFor(element(by.id('home-digital-payment-button')))
      .toBeVisible()
      .withTimeout(10000);
    await expect(element(by.id('home-money-learning-button'))).toBeVisible();
  });
});
