import React from 'react';
import { useWindowDimensions, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

import Text from '../Text';
import { colors } from '../../theme';
import { styles } from './styles';

const HEADER_CHROME_WIDTH = 120;

const NavTitle = ({ iconName, title, color = colors.textSecondary }) => {
  const { width } = useWindowDimensions();
  return (
    <View style={[styles.view, { width: width - HEADER_CHROME_WIDTH }]}>
      <FontAwesome5 name={iconName} size={16} color={color} />
      <Text style={[styles.text, { color }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
        {title}
      </Text>
    </View>
  );
};

export default NavTitle;
