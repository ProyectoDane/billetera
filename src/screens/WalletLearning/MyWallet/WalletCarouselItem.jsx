import React, { Fragment } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Text from '../../../components/Text';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../../../theme';

import { styles } from './WalletCarouselItemStyles';
import ItemMoney from '../AddRemove/components/ItemMoney';
import { formatAmount } from '../../../utils/functions/formatNum';

export default function WalletCarouselItem({ itemInfo, nextStep, prevStep, oneStep }) {
  const { image, quantity, amount } = itemInfo;
  const total = amount * quantity;
  return (
    <Fragment>
      <View style={styles.wrapperMoney}>
        {oneStep ? null : (
          <TouchableOpacity onPress={prevStep}>
            <Ionicons name="chevron-back-circle" size={34} color={colors.info} />
          </TouchableOpacity>
        )}
        <ItemMoney image={image} style={{ width: 200, aspectRatio: 2.4 / 1 }} />
        {oneStep ? null : (
          <TouchableOpacity onPress={nextStep}>
            <Ionicons style={styles.horizontalReverse} name="chevron-back-circle" size={34} color={colors.info} />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.wrapperValues}>
        <View style={[styles.columnText, { flex: 1 }]}>
          <Text style={styles.value}>VALOR</Text>
          <Text style={{ lineHeight: 24, fontWeight: typography.weight.bold }}>{formatAmount(amount, amount !== 1000)}</Text>
        </View>
        <View style={[styles.columnText, { flex: 2 }]}>
          <Text style={styles.value}>CANTIDAD</Text>
          <Text style={{ lineHeight: 24, fontWeight: typography.weight.bold }}>{quantity}</Text>
        </View>
        <View style={(styles.columnText, { flex: 1 })}>
          <Text style={styles.value}>TOTAL</Text>
          <Text style={{ lineHeight: 24, fontWeight: typography.weight.bold }}>{formatAmount(total, total < 1000)}</Text>
        </View>
      </View>
    </Fragment>
  );
}
