import { diffHoldings, hasChanges, sumHoldings, withQuantity } from '../diffHoldings';

const initial = [
  { id: 1, amount: 100, quantity: 2 },
  { id: 2, amount: 50, quantity: 0 },
  { id: 3, amount: 10, quantity: 4 },
];

describe('diffHoldings', () => {
  it('returns nothing when the draft equals the snapshot', () => {
    expect(diffHoldings(initial, initial)).toEqual({ added: [], removed: [] });
    expect(hasChanges(initial, initial)).toBe(false);
  });

  it('splits increases and decreases per denomination', () => {
    const draft = [
      { id: 1, amount: 100, quantity: 5 },
      { id: 2, amount: 50, quantity: 1 },
      { id: 3, amount: 10, quantity: 1 },
    ];

    expect(diffHoldings(initial, draft)).toEqual({
      added: [
        { money_id: 1, quantity: 3 },
        { money_id: 2, quantity: 1 },
      ],
      removed: [{ money_id: 3, quantity: 3 }],
    });
    expect(hasChanges(initial, draft)).toBe(true);
  });

  it('treats denominations missing from the snapshot as owned zero', () => {
    expect(diffHoldings([], [{ id: 9, amount: 1, quantity: 2 }])).toEqual({
      added: [{ money_id: 9, quantity: 2 }],
      removed: [],
    });
  });

  it('matches by id, not by position', () => {
    const reordered = [initial[2], initial[0], { ...initial[1], quantity: 1 }];

    expect(diffHoldings(initial, reordered)).toEqual({ added: [{ money_id: 2, quantity: 1 }], removed: [] });
  });
});

describe('sumHoldings', () => {
  it('multiplies amount by quantity across the list', () => {
    expect(sumHoldings(initial)).toBe(240);
    expect(sumHoldings([])).toBe(0);
  });
});

describe('withQuantity', () => {
  it('adjusts one item and leaves the rest untouched', () => {
    const next = withQuantity(initial, 2, 3);

    expect(next[1]).toEqual({ id: 2, amount: 50, quantity: 3 });
    expect(next[0]).toBe(initial[0]);
    expect(initial[1].quantity).toBe(0);
  });
});
