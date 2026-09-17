import React, { Fragment } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Text from '../../../components/Text';
import ItemMoney from '../AddRemove/components/ItemMoney';
import { colors } from '../../../theme';
import { formatAmount } from '../../../utils/functions/formatNum';
import { styles } from './WalletCarouselItemStyles';

export default function WalletCarouselItem({ itemInfo, nextStep, prevStep, oneStep }) {
  const { image, quantity, amount } = itemInfo;
  const total = amount * quantity;
  return (
    <Fragment>
      <View style={styles.wrapperMoney}>
        {oneStep ? null : (
          <TouchableOpacity onPress={prevStep} style={styles.arrow}>
            <Ionicons name="chevron-back-circle" size={34} color={colors.info} />
          </TouchableOpacity>
        )}
        <ItemMoney image={image} style={styles.money} />
        {oneStep ? null : (
          <TouchableOpacity onPress={nextStep} style={styles.arrow}>
            <Ionicons style={styles.horizontalReverse} name="chevron-back-circle" size={34} color={colors.info} />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.wrapperValues}>
        <View style={styles.columnText}>
          <Text style={styles.value}>VALOR</Text>
          <Text style={styles.figure}>{formatAmount(amount, amount !== 1000)}</Text>
        </View>
        <View style={[styles.columnText, styles.columnWide]}>
          <Text style={styles.value}>CANTIDAD</Text>
          <Text style={styles.figure}>{quantity}</Text>
        </View>
        <View style={styles.columnText}>
          <Text style={styles.value}>TOTAL</Text>
          <Text style={styles.figure}>{formatAmount(total, total < 1000)}</Text>
        </View>
      </View>
    </Fragment>
  );
}
