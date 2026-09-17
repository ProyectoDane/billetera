import { HOLDINGS, holdingsAccess } from './holdings';

const saving = holdingsAccess[HOLDINGS.SAVINGS];

export const getDineroSaving = saving.getDinero;
export const insertMoneyToSaving = saving.insertDinero;
export const deleteMoneySaving = saving.deleteDinero;
export const applySavingChanges = saving.applyChanges;
