import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Text from '../../../../components/Text';
import { colors } from '../../../../theme';

import { styles } from './styles';

const CalcBtn = ({ arrowBackIcon, style, styleText, button, onPress, isNumber }) => (
  <TouchableOpacity style={[styles.button, !isNumber && styles.operationButton, style]} onPress={onPress}>
    {arrowBackIcon ? (
      <Ionicons name="arrow-back-outline" size={30} color={colors.textMuted} />
    ) : (
      <Text style={[styles.textButton, styleText]}>{button}</Text>
    )}
  </TouchableOpacity>
);

export default CalcBtn;
