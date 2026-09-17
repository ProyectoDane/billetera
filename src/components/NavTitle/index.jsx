import React from 'react';
import { useWindowDimensions, View } from 'react-native';
import Text from '../Text';
import { FontAwesome5 } from '@expo/vector-icons';
import { styles } from './styles';
import { colors } from '../../theme';


const NavTitle = ({ iconName, title, color = colors.textSecondary }) => {
  const screenWidth = useWindowDimensions().width;

  return (
    <View style={{ ...styles.view, color: color, width: screenWidth - 90 }}>
      <FontAwesome5 name={iconName} size={16}/>
      <Text style={{ ...styles.text, color: color }}>{title}</Text>
    </View>
  );
};


export default NavTitle;
