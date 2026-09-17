import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

import Text from '../../Text';
import { colors } from '../../../theme';
import styles from './styles';

const Button = ({ title, icon, mode = 'contained', onPress, testID }) => {
  const outlined = mode === 'outlined';
  const contentColor = outlined ? colors.accent : colors.white;
  return (
    <TouchableOpacity testID={testID} activeOpacity={0.6} onPress={onPress}>
      <View style={[styles.viewContainer, outlined ? styles.outlined : styles.contained]}>
        <Text style={[styles.text, { color: contentColor }]}>{title}</Text>
        {icon && <FontAwesome5 style={styles.icon} name={icon} size={23} color={contentColor} />}
      </View>
    </TouchableOpacity>
  );
};

export default Button;
