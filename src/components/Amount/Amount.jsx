import React from 'react';
import { Text, View } from 'react-native';
import { colors } from '../../constants';
import { formatAmount as formatAmount } from '../../utils/functions/formatNum';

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
          color: colors.orange2,
        }}>
        {formatAmount(children, withDecimals, withDecimals)}
      </Text>
    </View>
  );
};

export default Amount;
