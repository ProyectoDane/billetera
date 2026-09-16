export const executeWrite = jest.fn().mockResolvedValue(undefined);
export const executeSelectOne = jest.fn().mockResolvedValue(null);
export const executeSelect = jest.fn().mockResolvedValue([]);
export const initialization = jest.fn().mockResolvedValue(undefined);
export const executeTransaction = jest.fn(async (work) => work());
