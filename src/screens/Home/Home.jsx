import React from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import Text from '../../components/Text';
import { useNavigation } from 'expo-router/react-navigation';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Layout from '../../components/Layout';
import { SCREEN_NAME } from '../../constants';
import styles from './styles';
import PagoDigitalIllustration from '../../../assets/v2-raw/Frame 118.svg';
import AprenderDineroIllustration from '../../../assets/v2-raw/Frame 117.svg';
import ProfileImage from '../../../assets/v2-raw/Ellipse 3.svg';
import ChevronRight from '../../../assets/v2-raw/chevron-right.svg';
import { useUser } from '../../context/MoneyContext';
import { colors, gradients, layout } from '../../theme';

const Home = () => {
  const navigation = useNavigation();
  const { currentUser } = useUser();

  const handleDigitalPayment = () => {
    navigation.navigate(SCREEN_NAME.DIGITAL_PAYMENT);
  };
  const handleMoneyLearning = () => {
    navigation.navigate(SCREEN_NAME.WALLET_LEARNING_HOME);
  };
  const handleInfoPress = () => {
    navigation.navigate(SCREEN_NAME.INFORMATION_NAV, {
      screen: SCREEN_NAME.ABOUT,
    });
  };
  const handleProfilePress = () => {
    navigation.navigate(SCREEN_NAME.PROFILE);
  };

  return (
    <Layout style={styles.screen}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.headerLeftContent}>
              <TouchableOpacity style={styles.profileImageContainer} onPress={handleProfilePress} activeOpacity={0.7}>
                {currentUser.photo ? (
                  <Image source={{ uri: currentUser.photo }} style={styles.profileImage} />
                ) : (
                  <ProfileImage width={41} height={41} />
                )}
              </TouchableOpacity>
              <View style={styles.headerTextContainer}>
                <Text style={styles.greetingText}>¡HOLA!</Text>
                <Text style={styles.nameText}>{currentUser.name ? currentUser.name.toUpperCase() : 'USUARIO'}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.infoButton} onPress={handleInfoPress} activeOpacity={0.7}>
              <Ionicons name="information-circle-outline" size={24} color={colors.textOnBrand} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.darkBlueExtension} />
        <View style={styles.blueBackground} />
        <View style={styles.modulesContainer}>
          <View style={styles.moduleCard}>
            <LinearGradient
              colors={gradients.successCard}
              start={{ x: 0.551, y: 0.693 }}
              end={{ x: 1.091, y: -0.231 }}
              style={styles.moduleBackground}
            >
              <View style={styles.illustrationContainer}>
                <PagoDigitalIllustration
                  width="316"
                  height="162"
                  preserveAspectRatio="xMidYMid slice"
                  style={layout.absoluteTop}
                />
              </View>
              <View style={styles.moduleContent}>
                <Text style={styles.moduleTitle}>APRENDÉ A HACER {'\n'}PAGOS DIGITALES</Text>
                <TouchableOpacity testID="home-digital-payment-button" style={styles.moduleButton} onPress={handleDigitalPayment} activeOpacity={0.8}>
                  <Text style={styles.moduleButtonText}>COMENZAR</Text>
                  <View style={styles.arrowIcon}>
                    <ChevronRight width={11} height={20} />
                  </View>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
          <View style={styles.moduleCard}>
            <LinearGradient
              colors={gradients.successCard}
              start={{ x: 0.551, y: 0.693 }}
              end={{ x: 1.091, y: -0.231 }}
              style={styles.moduleBackground}
            >
              <View style={styles.illustrationContainer}>
                <AprenderDineroIllustration
                  width="316"
                  height="162"
                  preserveAspectRatio="xMidYMid slice"
                  style={layout.absoluteTop}
                />
              </View>
              <View style={styles.moduleContent}>
                <Text style={styles.moduleTitle}>APRENDÉ A {'\n'}USAR TU DINERO</Text>
                <TouchableOpacity
                  testID="home-money-learning-button"
                  style={styles.moduleButton}
                  onPress={handleMoneyLearning}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.moduleButtonText, { backgroundColor: 'red' }]} >
                    COMENZAR
                  </Text>
                  <View style={styles.arrowIcon}>
                    <ChevronRight width={11} height={20} />
                  </View>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        </View>
      </ScrollView>
    </Layout>
  );
};
export default Home;
