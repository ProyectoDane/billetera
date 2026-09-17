import React, { useState } from 'react';
import { View, TextInput } from 'react-native';

import { styles } from './styles';
import { colors, layout } from '../../theme';

const Input = ({ text, placeholder, onFinish, style }) => {
  const [insideText, setInsideText] = useState(text);
  const [prevText, setPrevText] = useState(text);

  if (text !== prevText) {
    setPrevText(text);
    setInsideText(text);
  }

  const endEditingHandler = (e) => onFinish(e.nativeEvent.text);

  return (
    <View style={layout.row}>
      <TextInput
        style={{ ...styles.text, ...style }}
        autoCapitalize="characters"
        placeholderTextColor={colors.placeholder}
        value={insideText}
        onChangeText={setInsideText}
        onEndEditing={endEditingHandler}
        maxLength={50}
        multiline={false}
        placeholder={placeholder.toUpperCase()}
      />
    </View>
  );
};

export default Input;
