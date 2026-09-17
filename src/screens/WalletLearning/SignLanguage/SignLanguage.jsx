import React from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignLanguage = () => {
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center' }} edges={['bottom', 'left', 'right']}>
      <Text style={{ textAlign: 'center' }}>VIDEO EN LENGUAJE DE SEÑAS</Text>
      <Text style={{ textAlign: 'center' }}>PROXIMAMENTE</Text>
    </SafeAreaView>
  );
};

export default SignLanguage;
