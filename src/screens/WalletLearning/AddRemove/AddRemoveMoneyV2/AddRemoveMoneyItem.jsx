import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { AntDesign } from '@expo/vector-icons';

import Text from '../../../../components/Text';
import ItemMoney from '../components/ItemMoney';
import { colors, spacing, typography } from '../../../../theme';

const BUTTON_FONT_SIZE = 25;

export const AddRemoveMoneyItem = React.memo(
  ({ quantity, onSub, onAdd, image, amount, isPayment = false, remaining = null }) => {
    const handleAdd = () => onAdd(image, amount);
    const handleSub = () => onSub(image, amount);
    const disabledAdd = isPayment && remaining <= 0;
    const disabledSub = quantity === 0;
    return (
      <View style={styles.row}>
        <View style={styles.money}>
          <ItemMoney image={image} style={styles.moneyImage} />
          {isPayment && (
            <Text style={[styles.remaining, remaining === 0 && styles.remainingEmpty]}>
              {`TENES ${remaining} EN LA BILLETERA`}
            </Text>
          )}
        </View>
        <View style={styles.stepper}>
          <TouchableOpacity testID={`money-item-sub-${image}`} style={styles.stepButton} disabled={disabledSub} onPress={handleSub}>
            <AntDesign name="minus-circle" size={BUTTON_FONT_SIZE} color={disabledSub ? colors.accentSoft : colors.accent} />
          </TouchableOpacity>
          <Text style={styles.quantity}>{quantity}</Text>
          <TouchableOpacity testID={`money-item-add-${image}`} style={styles.stepButton} disabled={disabledAdd} onPress={handleAdd}>
            <AntDesign name="plus-circle" size={BUTTON_FONT_SIZE} color={disabledAdd ? colors.accentSoft : colors.accent} />
          </TouchableOpacity>
        </View>
      </View>
    );
  },
);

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
