import React from 'react';
import { View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

import Text from '../Text';
import { colors } from '../../theme';
import { styles } from './styles';

const NavTitle = ({ iconName, title, color = colors.textSecondary }) => (
  <View style={styles.view}>
    <FontAwesome5 name={iconName} size={16} color={color} />
    <Text style={[styles.text, { color }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
      {title}
    </Text>
  </View>
);

export default NavTitle;
