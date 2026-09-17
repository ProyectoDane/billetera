import React from 'react';
import Text from '../Text';
import myStyles from './styles';

const CardText = ({ children, style }) => {
  return <Text style={[myStyles.label, style]}>{children}</Text>;
};

export default CardText;
