import React from 'react';
import { View } from 'react-native';
import Text from '../Text';
import { formatAmount as formatAmount } from '../../utils/functions/formatNum';
import { colors, typography } from '../../theme';

const Amount = ({ children, showDecimals = null, align = 'center', testID }) => {
  let withDecimals = showDecimals !== null ? showDecimals : null;
  return (
    <View
      testID={testID}
      style={{
        flex: 1,
        alignItems: align,
      }}>
      <Text
        style={{
          fontSize: typography.size.lg,
          fontWeight: typography.weight.bold,
          color: colors.highlight,
        }}>
        {formatAmount(children, withDecimals, withDecimals)}
      </Text>
    </View>
  );
};

export default Amount;
