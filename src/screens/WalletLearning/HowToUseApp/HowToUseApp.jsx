import React from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HowToUseApp = () => {
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center' }} edges={['bottom', 'left', 'right']}>
      <Text style={{ textAlign: 'center' }}>¿ COMO USAR LA APP ?</Text>
      <Text style={{ textAlign: 'center' }}>PROXIMAMENTE</Text>
    </SafeAreaView>
  );
};

export default HowToUseApp;
