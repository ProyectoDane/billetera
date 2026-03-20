import React from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PasswordIcon from '../../../../assets/v2-raw/fi-rs-password.svg';
import PatternIcon from '../../../../assets/v2-raw/pattern-icon.svg';
import FingerprintIcon from '../../../../assets/v2-raw/huella-digital.svg';
import FaceIcon from '../../../../assets/v2-raw/fi-rs-smile.svg';
import Header from '../../../components/Header';
import TipMessage from '../../../components/TipMessage';
import styles from './styles';

const MethodSelection = ({ navigation }) => {

  const handleMethodSelect = (method) => {
    console.log('Método seleccionado:', method);
    navigation.navigate('MethodInfo', { selectedMethod: method });
  };

  const methods = [
    { id: 'pin', icon: PasswordIcon, title: 'PIN', iconSize: { width: 57, height: 57 } },
    { id: 'pattern', icon: PatternIcon, title: 'PATRÓN', iconSize: { width: 57, height: 57 } },
    { id: 'fingerprint', icon: FingerprintIcon, title: 'HUELLA', iconSize: { width: 57, height: 57 } },
    { id: 'face', icon: FaceIcon, title: 'ROSTRO', iconSize: { width: 57, height: 57 } },
  ];

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header 
        title="INGRESAR A LA APP" 
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Título */}
        <Text style={styles.title}>
          SELECCIONÁ EL MÉTODO CON EL QUE DESEAS INGRESAR:
        </Text>

        {/* Grid de métodos */}
        <View style={styles.methodsGrid}>
          {methods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={styles.methodCard}
              onPress={() => handleMethodSelect(method.id)}
              activeOpacity={0.7}
            >
              <View style={styles.methodContent}>
                <View style={styles.iconContainer}>
                  <method.icon {...method.iconSize} />
                </View>
                <Text style={styles.methodTitle}>{method.title}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TipMessage 
          title="¿NECESITAS AYUDA?"
          message="RECUERDA EL MÉTODO DE INGRESO QUE ELEGISTE AL DAR DE ALTA EL USUARIO."
          containerStyle={{ paddingHorizontal: 22, marginTop: 25, marginBottom: 30 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default MethodSelection;
