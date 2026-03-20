import React, { useState } from 'react';
import { View, Text, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import LearnIcon from '../../../../assets/v2-raw/Frame 124.svg';
import PracticeIcon from '../../../../assets/v2-raw/Frame 125.svg';
import ChevronRight from '../../../../assets/v2-raw/chevron-right-blue.svg';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import StepsModal from '../../../components/StepsModal';
import styles from './styles';
const ModeSelection = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const learnSteps = [
    { id: 'sign-in', icon: 'sign-in', title: 'INGRESAR A LA APP' },
    { id: 'pay', icon: 'usd', title: 'PAGAR' },
  ];
  const handleLearn = () => {
    setModalVisible(true);
  };
  const handlePractice = () => {
    console.log('Navegar a practicar');
  };
  const handleStepPress = (stepId) => {
    console.log('Paso seleccionado:', stepId);
    setModalVisible(false);
    if (stepId === 'sign-in') {
      navigation.navigate('MethodSelection');
    } else if (stepId === 'pay') {
      navigation.navigate('PaymentMethodSelection');
    }
  };
  const handleCloseModal = () => {
    setModalVisible(false);
  };
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="PAGO DIGITAL" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {}
        <Text style={styles.title}>SELECCIONA QUE DESEAS HACER</Text>
        {}
        <View style={styles.optionsContainer}>
          {}
          <LinearGradient
            colors={['#c8e6f0', '#a0cfe7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.optionCard}
          >
            <View style={styles.iconContainer}>
              <LearnIcon width={99} height={99} />
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>QUIERO APRENDER</Text>
              <ActionButton
                variant="primary"
                text="COMENZAR"
                onPress={handleLearn}
                iconRight={<ChevronRight width={24} height={24} />}
                fullWidth={true}
              />
            </View>
          </LinearGradient>
          {}
          <LinearGradient
            colors={['#c8e6f0', '#a0cfe7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.optionCard}
          >
            <View style={styles.iconContainer}>
              <PracticeIcon width={99} height={99} />
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>QUIERO PRACTICAR</Text>
              <ActionButton
                variant="primary"
                text="COMENZAR"
                onPress={handlePractice}
                iconRight={<ChevronRight width={24} height={24} />}
                fullWidth={true}
              />
            </View>
          </LinearGradient>
        </View>
      </ScrollView>
      {}
      <StepsModal
        visible={modalVisible}
        onClose={handleCloseModal}
        onStepPress={handleStepPress}
        steps={learnSteps}
        description="TE ENSEÑAMOS COMO PAGAR A TRAVÉS DE UNA APLICACIÓN EN TU CELULAR."
      />
    </SafeAreaView>
  );
};
export default ModeSelection;
