import React, { useState } from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import LockIcon from '../../../../assets/v2-raw/fi-rs-lock.svg';
import styles from './styles';
const PinEntry = ({ navigation }) => {
  const [pin, setPin] = useState('');
  const PIN_LENGTH = 4;
  const handleContinue = () => {
    if (pin.length === PIN_LENGTH) {
      console.log('PIN ingresado:', pin);
      navigation.goBack();
    }
  };
  const handleNumberPress = (number) => {
    if (pin.length < PIN_LENGTH) {
      setPin(pin + number);
    }
  };
  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };
  const numbers = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', 'delete']
  ];
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header 
        title="INGRESAR PIN" 
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {}
        <View style={styles.iconContainer}>
          <LockIcon width={48} height={48} />
        </View>
        {}
        <Text style={styles.title}>
          Ingresá tu PIN
        </Text>
        {}
        <View style={styles.pinIndicators}>
          {[...Array(PIN_LENGTH)].map((_, index) => (
            <View 
              key={index} 
              style={styles.pinDot}
            >
              {index < pin.length && (
                <Text style={styles.pinAsterisk}>*</Text>
              )}
            </View>
          ))}
        </View>
        {}
        <View style={styles.keyboard}>
          {numbers.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.keyboardRow}>
              {row.map((number, colIndex) => {
                if (number === '') {
                  return <View key={colIndex} style={styles.keyEmpty} />;
                }
                if (number === 'delete') {
                  return (
                    <TouchableOpacity
                      key={colIndex}
                      style={styles.keyButton}
                      onPress={handleDelete}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.deleteText}>⌫</Text>
                    </TouchableOpacity>
                  );
                }
                return (
                  <TouchableOpacity
                    key={colIndex}
                    style={styles.keyButton}
                    onPress={() => handleNumberPress(number)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.keyText}>{number}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
        {}
        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="ACCEDER"
            onPress={handleContinue}
            disabled={pin.length !== PIN_LENGTH}
            fullWidth={false}
          />
          <ActionButton
            variant="tertiary"
            text="CERRAR"
            onPress={() => navigation.goBack()}
            fullWidth={false}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default PinEntry;
