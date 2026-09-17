import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import Text from '../../../../components/Text';
import { MoneyListItem } from './MoneyListItem';
import { colors, spacing } from '../../../../theme';

const quantityOf = (list, id) => list.find((item) => item.id === id)?.quantity ?? 0;

const MoneyList = ({ items, initial = items, mode = 'edit', kind = 'bills', onChange }) => {
  const paying = mode === 'pay';
  const visible = paying ? items.filter((item) => quantityOf(initial, item.id) > 0) : items;
  const kindAsText = kind === 'bills' ? 'BILLETES' : 'MONEDAS';

  return (
    <ScrollView contentContainerStyle={styles.list}>
      {visible.map((item) => {
        const owned = quantityOf(initial, item.id);
        const paid = owned - item.quantity;
        return (
          <MoneyListItem
            key={item.id}
            id={item.id}
            image={item.image}
            quantity={paying ? paid : item.quantity}
            remaining={paying ? item.quantity : null}
            canAdd={paying ? item.quantity > 0 : true}
            canSub={paying ? paid > 0 : item.quantity > 0}
            onChange={(id, delta) => onChange(id, paying ? -delta : delta)}
          />
        );
      })}
      {visible.length === 0 ? <Text style={styles.empty}>NO TENES {kindAsText}</Text> : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  list: {
    padding: spacing.sm,
  },
  empty: {
    marginTop: spacing.xl,
    textAlign: 'center',
    color: colors.textSecondary,
  },
});

export default MoneyList;
