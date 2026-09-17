import React from 'react';
import { View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

import Touchable from '../Touchable';

import { styles } from './styles';

const MIN_TARGET = 44;

const IconButton = ({ icon, sizeIcon, color, backgroundColor, onPress }) => {
  const side = Math.max(2 * sizeIcon, MIN_TARGET);
  return (
    <View accessibilityRole="button" style={[styles.wrapper, { borderRadius: side / 2 }]}>
      <Touchable onPress={onPress}>
        <View style={[styles.target, { width: side, height: side, backgroundColor }]}>
          <FontAwesome5 style={styles.icon} name={icon} size={sizeIcon} color={color} />
        </View>
      </Touchable>
    </View>
  );
};

export default IconButton;
