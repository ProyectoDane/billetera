const quantitiesById = (holdings) => new Map(holdings.map(({ id, quantity }) => [id, quantity]));

export const diffHoldings = (initial, draft) => {
  const before = quantitiesById(initial);
  const added = [];
  const removed = [];

  for (const { id, quantity } of draft) {
    const delta = quantity - (before.get(id) ?? 0);
    if (delta > 0) added.push({ money_id: id, quantity: delta });
    if (delta < 0) removed.push({ money_id: id, quantity: -delta });
  }

  return { added, removed };
};

export const hasChanges = (initial, draft) => {
  const { added, removed } = diffHoldings(initial, draft);
  return added.length > 0 || removed.length > 0;
};

export const sumHoldings = (holdings) => holdings.reduce((total, { amount, quantity }) => total + amount * quantity, 0);

export const withQuantity = (holdings, id, delta) =>
  holdings.map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item));
