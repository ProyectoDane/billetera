import { HOLDINGS, holdingsAccess } from './holdings';

const wallet = holdingsAccess[HOLDINGS.WALLET];

export const getDineroWallet = wallet.getDinero;
export const insertMoneyToWallet = wallet.insertDinero;
export const deleteMoneyWallet = wallet.deleteDinero;
export const applyWalletChanges = wallet.applyChanges;
