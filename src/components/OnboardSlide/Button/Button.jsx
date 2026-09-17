import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Text from '../../Text';
import { FontAwesome5 } from '@expo/vector-icons';
import { colors } from '../../../theme';

import styles from './styles';

const Button = ({ title, icon, mode = 'contained', onPress, testID }) => {
  return (
    <TouchableOpacity testID={testID} activeOpacity={0.6} onPress={onPress}>
      <View
        style={[
          styles.viewContainer,
          {
            backgroundColor: mode === 'contained' ? colors.accent : colors.white,
            borderColor: mode === 'outlined' ? colors.accent : undefined,
            borderWidth: mode === 'outlined' ? 2 : 0,
          },
        ]}>
        <Text style={[styles.text, { color: mode === 'contained' ? colors.white : colors.accent }]}>{title}</Text>
        {icon && (
          <FontAwesome5
            style={styles.icon}
            name={icon}
            size={23}
            color={mode === 'contained' ? colors.white : colors.accent}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default Button;
