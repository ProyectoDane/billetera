import React, { useState } from 'react';
import { View, ScrollView, StatusBar } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import LearnIcon from '../../../../assets/v2-raw/Frame 124.svg';
import PracticeIcon from '../../../../assets/v2-raw/Frame 125.svg';
import ChevronRight from '../../../../assets/v2-raw/chevron-right-blue.svg';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import StepsModal from '../../../components/StepsModal';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, gradients, layout } from '../../../theme';
const ModeSelection = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [practiceModalVisible, setPracticeModalVisible] = useState(false);
  const learnSteps = [
    { id: 'sign-in', icon: 'sign-in', title: 'INGRESAR A LA APP' },
    { id: 'pay', icon: 'usd', title: 'PAGAR' },
  ];
  const practiceSteps = [
    { id: 'sign-in', icon: 'sign-in', title: 'INGRESAR A LA APP' },
    { id: 'pay', icon: 'usd', title: 'REALIZAR UN PAGO' },
  ];
  const handleLearn = () => {
    setModalVisible(true);
  };
  const handlePractice = () => {
    setPracticeModalVisible(true);
  };
  const handleStepPress = (stepId) => {
    setModalVisible(false);
    if (stepId === 'sign-in') {
      navigation.navigate(SCREEN_NAME.METHOD_SELECTION);
    } else if (stepId === 'pay') {
      navigation.navigate(SCREEN_NAME.PAYMENT_METHOD_SELECTION);
    }
  };
  const handlePracticeStepPress = (stepId) => {
    setPracticeModalVisible(false);
    if (stepId === 'sign-in') {
      navigation.navigate(SCREEN_NAME.PRACTICE_NAVIGATION);
    } else if (stepId === 'pay') {
      navigation.navigate(SCREEN_NAME.PAYMENT_METHOD_SELECTION, { practiceMode: true });
    }
  };
  const handleCloseModal = () => {
    setModalVisible(false);
  };
  const handleClosePracticeModal = () => {
    setPracticeModalVisible(false);
  };
  return (
    <SafeAreaView style={layout.fillMuted} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header title="PAGO DIGITAL" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>SELECCIONA QUE DESEAS HACER</Text>
        <View style={styles.optionsContainer}>
          <LinearGradient
            colors={gradients.skyCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.optionCard}
          >
            <View style={styles.iconContainer}>
              <LearnIcon width={99} height={99} />
            </View>
            <View style={styles.optionContent}>
              <Text
                style={styles.optionTitle}
                numberOfLines={2}
                adjustsFontSizeToFit
                minimumFontScale={0.8}
              >
                QUIERO APRENDER
              </Text>
              <ActionButton
                variant="primary"
                text="COMENZAR"
                testID="mode-selection-learn-button"
                onPress={handleLearn}
                iconRight={<ChevronRight width={24} height={24} />}
                fullWidth={true}
              />
            </View>
          </LinearGradient>
          <LinearGradient
            colors={gradients.skyCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.optionCard}
          >
            <View style={styles.iconContainer}>
              <PracticeIcon width={99} height={99} />
            </View>
            <View style={styles.optionContent}>
              <Text
                style={styles.optionTitle}
                numberOfLines={2}
                adjustsFontSizeToFit
                minimumFontScale={0.8}
              >
                QUIERO PRACTICAR
              </Text>
              <ActionButton
                variant="primary"
                text="COMENZAR"
                testID="mode-selection-practice-button"
                onPress={handlePractice}
                iconRight={<ChevronRight width={24} height={24} />}
                fullWidth={true}
              />
            </View>
          </LinearGradient>
        </View>
      </ScrollView>
      <StepsModal
        visible={modalVisible}
        onClose={handleCloseModal}
        onStepPress={handleStepPress}
        steps={learnSteps}
        description="TE ENSEÑAMOS COMO PAGAR A TRAVÉS DE UNA APLICACIÓN EN TU CELULAR."
      />
      <StepsModal
        visible={practiceModalVisible}
        onClose={handleClosePracticeModal}
        onStepPress={handlePracticeStepPress}
        steps={practiceSteps}
        description="ELEGÍ QUÉ QUERÉS SIMULAR."
      />
    </SafeAreaView>
  );
};
export default ModeSelection;
