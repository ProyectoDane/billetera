import React, { useContext, useState } from 'react';
import { View, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import CheckAnimation from '../../../components/CheckAnimation';
import LockIcon from '../../../../assets/v2-raw/fi-rs-lock.svg';
import { PracticeContext } from '../Practice/PracticeContext';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

const PIN_LENGTH = 4;
const MAX_ATTEMPTS = 3;

const PinEntry = ({ navigation, route }) => {
  const mode = route?.params?.mode || 'learn';
  const { pin: storedPin, setPin: setStoredPin } = useContext(PracticeContext);

  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [verified, setVerified] = useState(false);
  const [showContinue, setShowContinue] = useState(false);

  const numbers = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', 'delete']
  ];

  const handleNumberPress = (number) => {
    if (error) setError(false);
    if (pin.length < PIN_LENGTH) {
      setPin(pin + number);
    }
  };

  const handleDelete = () => {
    if (error) setError(false);
    setPin(pin.slice(0, -1));
  };

  const handleContinueLearn = () => {
    if (pin.length === PIN_LENGTH) {
      console.log('PIN ingresado:', pin);
      navigation.goBack();
    }
  };

  const handleContinueDefine = () => {
    if (pin.length !== PIN_LENGTH) return;
    setStoredPin(pin);
    // `navigation.navigate` reutiliza esta misma instancia de pantalla al
    // pasar a mode="verify" (ya está en el stack), así que limpiamos acá los
    // dígitos y el mensaje de error para que la pantalla de verificación
    // arranque en blanco.
    setPin('');
    setError(false);
    setAttempts(0);
    navigation.navigate(SCREEN_NAME.PIN_ENTRY, { mode: 'verify' });
  };

  const handleContinueVerify = () => {
    if (pin.length !== PIN_LENGTH) return;
    if (pin === storedPin) {
      setVerified(true);
      return;
    }
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setPin('');
    if (nextAttempts >= MAX_ATTEMPTS) {
      navigation.replace(SCREEN_NAME.PRACTICE_RESULT, { method: 'pin', outcome: 'locked' });
      return;
    }
    setError(true);
  };

  const handleContinue = () => {
    if (mode === 'define') return handleContinueDefine();
    if (mode === 'verify') return handleContinueVerify();
    return handleContinueLearn();
  };

  const handleCheckDone = () => setShowContinue(true);

  const handleGoToResult = () => {
    navigation.replace(SCREEN_NAME.PRACTICE_RESULT, { method: 'pin', outcome: 'success' });
  };

  const headerTitle = mode === 'define' ? 'CREAR PIN' : 'INGRESAR PIN';
  const bodyTitle = mode === 'define' ? 'Creá tu PIN de 4 dígitos' : 'Ingresá tu PIN';
  const continueLabel = mode === 'define' ? 'SIGUIENTE' : 'ACCEDER';

  if (mode === 'verify' && verified) {
    return (
      <SafeAreaView style={layout.fillSurface} edges={['bottom', 'left', 'right']}>
        <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
        <Header
          title={headerTitle}
          showBackButton={true}
          onBackPress={() => navigation.goBack()}
        />
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.checkContainer}>
            <CheckAnimation onDone={handleCheckDone} />
          </View>
          <Text style={styles.title}>¡PIN correcto!</Text>
          {showContinue && (
            <View style={styles.buttonWrapper}>
              <ActionButton
                variant="primaryFull"
                text="CONTINUAR"
                onPress={handleGoToResult}
                fullWidth={false}
              />
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={layout.fillSurface} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header
        title={headerTitle}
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
          {bodyTitle}
        </Text>
        {}
        <View style={styles.pinIndicators}>
          {[...Array(PIN_LENGTH)].map((_, index) => (
            <View
              key={index}
              style={styles.pinDot}
            >
              {index < pin.length && (
                <Text style={styles.pinAsterisk}>
                  {mode === 'define' ? pin[index] : '*'}
                </Text>
              )}
            </View>
          ))}
        </View>
        {mode === 'verify' && error && (
          <Text style={styles.errorText}>PIN incorrecto, intente otra vez</Text>
        )}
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
            text={continueLabel}
            onPress={handleContinue}
            disabled={pin.length !== PIN_LENGTH}
            grow
          />
          <ActionButton
            variant="tertiary"
            text="CERRAR"
            grow
            onPress={() => navigation.goBack()}
            fullWidth={false}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default PinEntry;
