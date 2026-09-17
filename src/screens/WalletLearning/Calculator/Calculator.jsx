import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Text from '../../../components/Text';
import CalcBtn from './components';

import { useCalculator } from './hooks/useCalculator';
import { styles } from './styles';

const KEYPAD = [
  [
    { key: 'C', flex: 3, isNumber: true },
    { key: 'DEL', flex: 3, isNumber: true, arrowBackIcon: true },
    { key: '/', flex: 2 },
  ],
  [{ key: '7', isNumber: true }, { key: '8', isNumber: true }, { key: '9', isNumber: true }, { key: 'x' }],
  [{ key: '4', isNumber: true }, { key: '5', isNumber: true }, { key: '6', isNumber: true }, { key: '-' }],
  [{ key: '1', isNumber: true }, { key: '2', isNumber: true }, { key: '3', isNumber: true }, { key: '+' }],
  [{ key: '0', flex: 2, isNumber: true }, { key: '.', isNumber: true }, { key: '=', isEquals: true }],
];

const Calculator = () => {
  const { lastNumber, currentNumber, handleInput } = useCalculator();

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <View style={styles.results}>
        <Text style={styles.historyText}>{lastNumber}</Text>
        <Text style={styles.resultText}>{currentNumber}</Text>
      </View>
      <View style={styles.keypad}>
        {KEYPAD.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map(({ key, flex = 1, isNumber, arrowBackIcon, isEquals }) => (
              <CalcBtn
                key={key}
                button={key}
                isNumber={isNumber}
                arrowBackIcon={arrowBackIcon}
                style={[{ flex }, isEquals && styles.equalsButton]}
                styleText={isEquals ? styles.equalsText : undefined}
                onPress={() => handleInput(key)}
              />
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
};

export default Calculator;
