import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { AntDesign } from '@expo/vector-icons';

import Text from '../../../../components/Text';
import ItemMoney from './ItemMoney';
import { colors, spacing, typography } from '../../../../theme';

const BUTTON_FONT_SIZE = 25;

export const MoneyListItem = React.memo(({ id, image, quantity, remaining = null, canAdd, canSub, onChange }) => (
  <View style={styles.row}>
    <View style={styles.money}>
      <ItemMoney image={image} style={styles.moneyImage} />
      {remaining !== null && (
        <Text style={[styles.remaining, remaining === 0 && styles.remainingEmpty]}>
          {`TENES ${remaining} EN LA BILLETERA`}
        </Text>
      )}
    </View>
    <View style={styles.stepper}>
      <TouchableOpacity testID={`money-item-sub-${image}`} style={styles.stepButton} disabled={!canSub} onPress={() => onChange(id, -1)}>
        <AntDesign name="minus-circle" size={BUTTON_FONT_SIZE} color={canSub ? colors.accent : colors.accentSoft} />
      </TouchableOpacity>
      <Text style={styles.quantity}>{quantity}</Text>
      <TouchableOpacity testID={`money-item-add-${image}`} style={styles.stepButton} disabled={!canAdd} onPress={() => onChange(id, 1)}>
        <AntDesign name="plus-circle" size={BUTTON_FONT_SIZE} color={canAdd ? colors.accent : colors.accentSoft} />
      </TouchableOpacity>
    </View>
  </View>
));

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  money: {
    flex: 6,
    marginRight: spacing.lg,
  },
  moneyImage: {
    width: 'auto',
  },
  remaining: {
    color: colors.textSecondary,
  },
  remainingEmpty: {
    color: colors.highlight,
  },
  stepper: {
    flex: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButton: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontSize: typography.size.xxl,
    paddingHorizontal: spacing.sm,
    fontVariant: ['tabular-nums'],
  },
});
