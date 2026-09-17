import React, { useState } from 'react';
import { View } from 'react-native';
import Text from '../../../components/Text';
import { FontAwesome5 } from '@expo/vector-icons';
import { colors } from '../../../theme';

import WalletCarouselItem from './WalletCarouselItem';
import { styles } from './WalletCarouselStyles';

export default function WalletCarousel({ moneyType, dataCarousel }) {
  const [step, setStep] = useState(0);
  const [item, setItem] = useState(dataCarousel ? dataCarousel[step] : []);

  const lastStep =
    dataCarousel && dataCarousel.length === 1 ? 1 : dataCarousel.length > 0 ? dataCarousel.length - 1 : 0;

  const firstStep = 0;

  const calculateStep = (sign) => (sign === '+' ? step + 1 : step - 1);

  const nextStep = () =>
    step === lastStep
      ? (setItem(dataCarousel[firstStep]), setStep(firstStep))
      : (setItem(dataCarousel[calculateStep('+')]), setStep(calculateStep('+')));

  const prevStep = () =>
    step === firstStep
      ? (setItem(dataCarousel[lastStep]), setStep(lastStep))
      : (setItem(dataCarousel[calculateStep('-')]), setStep(calculateStep('-')));

  return (
    <View style={styles.carrouselItem}>
      {lastStep ? (
        <WalletCarouselItem
          itemInfo={item}
          oneStep={dataCarousel.length === 1 ? true : false}
          nextStep={nextStep}
          prevStep={prevStep}
        />
      ) : (
        <View style={styles.viewWithoutMoney}>
          <FontAwesome5 accessibilityLabel="Info icon" name="info-circle" size={22} color={colors.info} />
          <Text style={styles.textWithoutMoney} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
            AÚN NO SE HAN AGREGADO {moneyType.toUpperCase()}
          </Text>
        </View>
      )}
    </View>
  );
}
