import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '../Text';

import Spinner from '../Spinner/Spinner';

import { colors } from '../../theme';
import { styles } from './styles';
import { FontAwesome5 } from '@expo/vector-icons';

const SingleButton = ({
  style,
  icon,
  label,
  sizeIcon,
  onPress,
  disabled,
  isLoading,
  testID,
}) => {

  style = style || {};
  return (
    <TouchableOpacity
      testID={testID}
      style={{ ...styles.baseBtn, ...style, ...(disabled && !isLoading? { opacity: 0.4 } : {}) }}
      onPress={onPress}
      disabled={disabled}>
      {isLoading ? (
        <Spinner color={colors.white} size={26} />
      ) : (
        <View style={{ flex: 1,
          flexDirection: 'row',
          alignContent: 'center' }}
        >
          <View style={styles.textContainer}>
            <FontAwesome5
              style={styles.icon}
              name={icon}
              size={sizeIcon}
              color={style.color ? style.color : colors.white}
            />
            {label? (
              <Text style={{ ...styles.text, ...(style.color ? { color: style.color } : {}) }}>{label}</Text>
            ):null}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default SingleButton;
