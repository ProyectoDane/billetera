import React from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import PasswordIcon from '../../../../assets/v2-raw/fi-rs-password.svg';
import PatternIcon from '../../../../assets/v2-raw/pattern-icon.svg';
import FingerprintIcon from '../../../../assets/v2-raw/huella-digital.svg';
import FaceIcon from '../../../../assets/v2-raw/fi-rs-smile.svg';
import QuickTipIcon from '../../../../assets/v2-raw/quick-tip.svg';
import Header from '../../../components/Header';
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
    <View style={{ flex: 1 }}>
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

        {/* Ayuda */}
        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>¿NECESITAS AYUDA?</Text>
          <View style={styles.helpCard}>
            <View style={styles.helpContent}>
              <View style={styles.tipIconContainer}>
                <QuickTipIcon width={37} height={35} />
              </View>
              <Text style={styles.helpText}>
                RECUERDA EL MÉTODO DE INGRESO QUE ELEGISTE AL DAR DE ALTA EL USUARIO.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default MethodSelection;
