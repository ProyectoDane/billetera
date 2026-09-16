import { createHoldingAccess } from './moneyHolding';
import { HOLDING_KIND } from '../db/schema';

const saving = createHoldingAccess(HOLDING_KIND.SAVING);

export const getDineroSaving = saving.getDinero;
export const insertMoneyToSaving = saving.insertDinero;
export const deleteMoneySaving = saving.deleteDinero;
export const applySavingChanges = saving.applyChanges;
