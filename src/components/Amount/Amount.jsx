import React from 'react';
import { Text, View } from 'react-native';
import { formatAmount as formatAmount } from '../../utils/functions/formatNum';
import { colors } from '../../theme';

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
          fontSize: 16,
          fontWeight: 'bold',
          color: colors.highlight,
        }}>
        {formatAmount(children, withDecimals, withDecimals)}
      </Text>
    </View>
  );
};

export default Amount;
