import { useCallback, useState } from 'react';

import { useHoldings } from '../../../../context/MoneyContext';
import { hasChanges, withQuantity } from '../../../../utils/functions/diffHoldings';

export const useHoldingsDraft = (kind) => {
  const snapshot = useHoldings(kind);
  const [draft, setDraft] = useState(snapshot);
  const [seen, setSeen] = useState(snapshot);

  if (snapshot !== seen) {
    setSeen(snapshot);
    setDraft(snapshot);
  }

  const change = useCallback(
    (group) => (id, delta) => setDraft((current) => ({ ...current, [group]: withQuantity(current[group], id, delta) })),
    [],
  );

  const all = (holdings) => [...holdings.bills, ...holdings.coins];
  const dirty = hasChanges(all(snapshot), all(draft));

  return { snapshot, draft, dirty, change };
};
