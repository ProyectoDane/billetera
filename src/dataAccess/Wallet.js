import { createHoldingAccess } from './moneyHolding';
import { HOLDING_KIND } from '../db/schema';

const wallet = createHoldingAccess(HOLDING_KIND.WALLET);

export const getDineroWallet = wallet.getDinero;
export const insertMoneyToWallet = wallet.insertDinero;
export const deleteMoneyWallet = wallet.deleteDinero;
export const applyWalletChanges = wallet.applyChanges;
