import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

import Text from '../Text';
import Spinner from '../Spinner/Spinner';

import { colors } from '../../theme';
import { styles } from './styles';

const SingleButton = ({
  style,
  icon,
  label,
  sizeIcon,
  onPress,
  disabled,
  isLoading,
  testID,
  variant = 'primary',
  fullWidth = false,
}) => {
  const buttonStyle = [
    styles.baseBtn,
    variant === 'outline' && styles.outlineBtn,
    fullWidth && styles.fullWidth,
    style,
    disabled && !isLoading && styles.disabled,
  ];
  const contentColor = style?.color ?? (variant === 'outline' ? colors.primary : colors.white);

  return (
    <TouchableOpacity testID={testID} style={buttonStyle} onPress={onPress} disabled={disabled}>
      {isLoading ? (
        <Spinner color={contentColor} size={26} />
      ) : (
        <View style={styles.textContainer}>
          {icon ? <FontAwesome5 style={styles.icon} name={icon} size={sizeIcon} color={contentColor} /> : null}
          {label ? <Text style={[styles.text, { color: contentColor }]}>{label}</Text> : null}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default SingleButton;
