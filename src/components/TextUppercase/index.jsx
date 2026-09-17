import React from 'react';
import { StyleSheet } from 'react-native';
import Text from '../Text';
import { colors, typography } from '../../theme';


const TextUppercase = ({ children, style, bold, paragraph }) => {
  return (
    <Text
      style={{
        ...styles.text,
        ...style,
        fontWeight: bold ? typography.weight.bold : typography.weight.regular,
      }}>
      {children}
      {paragraph ? '\n' : ''}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    textTransform: 'uppercase',
    color: colors.info,
  },
});

export default TextUppercase;
