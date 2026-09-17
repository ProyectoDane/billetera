import { createHoldingAccess } from './moneyHolding';
import { HOLDING_KIND } from '../db/schema';

export const HOLDINGS = {
  WALLET: 'wallet',
  SAVINGS: 'savings',
};

export const holdingsAccess = {
  [HOLDINGS.WALLET]: createHoldingAccess(HOLDING_KIND.WALLET),
  [HOLDINGS.SAVINGS]: createHoldingAccess(HOLDING_KIND.SAVING),
};
