import React from 'react';
import { StyleSheet, View } from 'react-native';

import Text from '../Text';
import { formatAmount } from '../../utils/functions/formatNum';
import { colors, typography } from '../../theme';

const Amount = ({ children, showDecimals = null, align = 'center', testID }) => (
  <View testID={testID} style={[styles.container, { alignItems: align }]}>
    <Text style={styles.amount}>{formatAmount(children, showDecimals, showDecimals)}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  amount: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    color: colors.highlight,
  },
});

export default Amount;
