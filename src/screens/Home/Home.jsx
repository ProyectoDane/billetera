import React, { useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Layout from '../../components/Layout';
import { SCREEN_NAME } from '../../constants';
import { AddRemoveContext } from '../WalletLearning/AddRemove/AddRemoveContext';
import styles from './styles';

// Importar las ilustraciones SVG
import PagoDigitalIllustration from '../../../assets/v2-raw/Frame 118.svg';
import AprenderDineroIllustration from '../../../assets/v2-raw/Frame 117.svg';
import ProfileImage from '../../../assets/v2-raw/Ellipse 3.svg';

const Home = () => {
  const navigation = useNavigation();
  const { currentUser } = useContext(AddRemoveContext);

  const handleDigitalPayment = () => {
    // Navegar a la pantalla de pagos digitales
    console.log('Navegar a pagos digitales');
  };

  const handleMoneyLearning = () => {
    // Navegar a la pantalla de aprender dinero (antiguo HomeScreen)
    navigation.navigate(SCREEN_NAME.WALLET_LEARNING_HOME);
  };

  const handleInfoPress = () => {
    // Navegar a Información → Sobre nosotros
    navigation.navigate(SCREEN_NAME.INFORMATION_NAV, {
      screen: SCREEN_NAME.ABOUT,
    });
  };

  const handleProfilePress = () => {
    // Navegar al perfil del usuario
    navigation.navigate(SCREEN_NAME.PROFILE);
  };

  return (
    <Layout>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header integrado */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.headerLeftContent}>
              <TouchableOpacity 
                style={styles.profileImageContainer}
                onPress={handleProfilePress}
                activeOpacity={0.7}
              >
                <ProfileImage width={41} height={41} />
              </TouchableOpacity>
              <View style={styles.headerTextContainer}>
                <Text style={styles.greetingText}>¡HOLA!</Text>
                <Text style={styles.nameText}>
                  {currentUser.name ? currentUser.name.toUpperCase() : 'USUARIO'}
                </Text>
              </View>
            </View>
            <TouchableOpacity 
              style={styles.infoButton}
              onPress={handleInfoPress}
              activeOpacity={0.7}
            >
              <Ionicons name="information-circle-outline" size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Extensión del fondo azul oscuro */}
        <View style={styles.darkBlueExtension} />

        {/* Fondo azul medio */}
        <View style={styles.blueBackground} />

        {/* Módulos */}
        <View style={styles.modulesContainer}>
          {/* Módulo Pago Digital */}
          <View style={styles.moduleCard}>
            <LinearGradient
              colors={['#f1f1f1', '#26d496']}
              start={{ x: 0.551, y: 0.693 }}
              end={{ x: 1.091, y: -0.231 }}
              style={styles.moduleBackground}
            >
              {/* Ilustración decorativa superior */}
              <View style={styles.illustrationContainer}>
                <PagoDigitalIllustration 
                  width="316" 
                  height="162"
                  preserveAspectRatio="xMidYMid slice"
                  style={{ position: 'absolute', left: 0, right: 0, top: 0 }}
                />
              </View>
              
              {/* Contenido del módulo */}
              <View style={styles.moduleContent}>
                <Text style={styles.moduleTitle}>
                  APRENDÉ A HACER {'\n'}PAGOS DIGITALES
                </Text>
                
                <TouchableOpacity 
                  style={styles.moduleButton}
                  onPress={handleDigitalPayment}
                  activeOpacity={0.8}
                >
                  <Text style={styles.moduleButtonText}>COMENZAR</Text>
                  <View style={styles.arrowIcon}>
                    <Ionicons name="arrow-forward" size={18} color="#ffffff" />
                  </View>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>

          {/* Módulo Aprender Dinero */}
          <View style={styles.moduleCard}>
            <LinearGradient
              colors={['#f1f1f1', '#26d496']}
              start={{ x: 0.551, y: 0.693 }}
              end={{ x: 1.091, y: -0.231 }}
              style={styles.moduleBackground}
            >
              {/* Ilustración decorativa superior */}
              <View style={styles.illustrationContainer}>
                <AprenderDineroIllustration 
                  width="316" 
                  height="162"
                  preserveAspectRatio="xMidYMid slice"
                  style={{ position: 'absolute', left: 0, right: 0, top: 0 }}
                />
              </View>
              
              {/* Contenido del módulo */}
              <View style={styles.moduleContent}>
                <Text style={styles.moduleTitle}>
                  APRENDÉ A {'\n'}USAR TU DINERO
                </Text>
                
                <TouchableOpacity 
                  style={styles.moduleButton}
                  onPress={handleMoneyLearning}
                  activeOpacity={0.8}
                >
                  <Text style={styles.moduleButtonText}>COMENZAR</Text>
                  <View style={styles.arrowIcon}>
                    <Ionicons name="arrow-forward" size={18} color="#ffffff" />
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
