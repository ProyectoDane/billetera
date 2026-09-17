import React from 'react';
import Text from '../Text';
import myStyles from './styles';

const CardText = ({ children, style, ...textProps }) => <Text style={[myStyles.label, style]} {...textProps}>{children}</Text>;

export default CardText;
