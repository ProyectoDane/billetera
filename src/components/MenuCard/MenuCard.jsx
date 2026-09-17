import React from 'react';
import { View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

import Card from '../Card/Card';
import CardSection from '../Card/CardSection';
import CardText from '../Card/CardText';
import { colors } from '../../theme';
import { styles } from './styles';

const MenuCard = ({ icon, label, onPress, testID, children }) => (
  <View style={styles.row}>
    <Card containerStyle={styles.card}>
      <CardSection testID={testID} onPress={onPress}>
        <View style={styles.body}>
          <View style={styles.icon}>{children ?? <FontAwesome5 name={icon} size={24} color={colors.primary} />}</View>
          <CardText style={styles.label}>{label}</CardText>
        </View>
      </CardSection>
    </Card>
  </View>
);

export default MenuCard;
