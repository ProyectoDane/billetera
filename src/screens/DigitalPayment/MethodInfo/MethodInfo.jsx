import React, { useRef, useState } from 'react';
import { View, ScrollView, StatusBar, TouchableOpacity, Image } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import PasswordIcon from '../../../../assets/v2-raw/fi-rs-password.svg';
import PatternIcon from '../../../../assets/v2-raw/pattern-icon.svg';
import FingerprintIcon from '../../../../assets/v2-raw/huella-digital.svg';
import FaceIcon from '../../../../assets/v2-raw/fi-rs-smile.svg';
import PinIllustration from '../../../../assets/v2-raw/Ilustracion (2).svg';
import PatternIllustration from '../../../../assets/v2-raw/Ilustracion (3).svg';
import FingerprintIllustration from '../../../../assets/v2-raw/Ilustracion (4).svg';
import FaceIllustration from '../../../../assets/v2-raw/Ilustracion (5).svg';
import HelpIcon from '../../../../assets/v2-raw/help-icon.svg';
import HelpModal from './HelpModal';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout, spacing } from '../../../theme';

const MethodInfo = ({ navigation, route }) => {
  const [selectedMethod, setSelectedMethod] = useState(route?.params?.selectedMethod ?? 'pin');
  const [modalVisible, setModalVisible] = useState(false);
  const filtersRef = useRef(null);
  const chipOffsets = useRef({});

  const revealChip = (id) => {
    const x = chipOffsets.current[id];
    if (x === undefined) return;
    filtersRef.current?.scrollTo({ x: Math.max(0, x - spacing.xl), animated: false });
  };

  const methodsConfig = {
    pin: {
      id: 'pin',
      title: 'PIN',
      headerTitle: 'INGRESAR CON PIN',
      description: 'ESCRIBÍ EL NÚMERO DE TU PIN.',
      illustration: PinIllustration,
      helpText: '¡LO PODES RECUPERAR SI LO OLVIDAS!',
      helpContent: 'ESTE NÚMERO ES EL QUE UTILIZÁS PARA INGRESAR EN TU CELULAR O EL QUE CREASTE CON EL USUARIO.',
      nextScreen: SCREEN_NAME.PIN_ENTRY,
      icon: PasswordIcon,
      iconSize: { width: 18, height: 18 }
    },
    pattern: {
      id: 'pattern',
      title: 'PATRÓN',
      headerTitle: 'INGRESAR CON PATRÓN',
      description: 'DIBUJÁ EL PATRÓN EN LA PANTALLA.',
      illustration: PatternIllustration,
      helpText: '¡NO DESPEGUES EL DEDO DE LA PANTALLA MIENTRAS DIBUJAS!',
      helpContent: 'RECORDÁ EMPEZAR SIEMPRE EN EL MISMO PUNTO Y DIBUJAR EN EL MISMO ORDEN QUE ELEGISTE.',
      nextScreen: SCREEN_NAME.PATTERN_ENTRY,
      icon: PatternIcon,
      iconSize: { width: 18, height: 18 }
    },
    fingerprint: {
      id: 'fingerprint',
      title: 'HUELLA',
      headerTitle: 'INGRESAR CON TU HUELLA',
      description: 'APOYÁ EL DEDO QUE HAYAS ELEGIDO EN EL SENSOR DE LA HUELLA DACTILAR.',
      illustration: FingerprintIllustration,
      helpText: '¡UTILIZÁ SIEMPRE EL MISMO DEDO!',
      helpContent: '',
      nextScreen: SCREEN_NAME.FINGERPRINT_ENTRY,
      icon: FingerprintIcon,
      iconSize: { width: 18, height: 18 }
    },
    face: {
      id: 'face',
      title: 'ROSTRO',
      headerTitle: 'INGRESAR CON RECONOCIMIENTO FACIAL',
      description: 'POSICIONA TU ROSTRO DENTRO DEL RECUADRO DE LA CÁMARA.',
      illustration: FaceIllustration,
      helpText: '¡BUSCÁ UN ESPACIO ILUMINADO PARA QUE SE VEA BIEN TU CARA!',
      helpContent: 'EVITÁ SONREÍR O ABRIR LA BOCA POR UNOS SEGUNDOS. intentá TENER TU CARA DESCUBIERTA.',
      nextScreen: SCREEN_NAME.FACE_ENTRY,
      icon: FaceIcon,
      iconSize: { width: 18, height: 18 }
    }
  };

  const methods = [
    { id: 'pin', icon: PasswordIcon, title: 'Pin', iconSize: { width: 18, height: 18 } },
    { id: 'pattern', icon: PatternIcon, title: 'Patrón', iconSize: { width: 18, height: 18 } },
    { id: 'fingerprint', icon: FingerprintIcon, title: 'Huella', iconSize: { width: 18, height: 18 } },
    { id: 'face', icon: FaceIcon, title: 'Rostro', iconSize: { width: 18, height: 18 } },
  ];

  const currentMethod = methodsConfig[selectedMethod] || methodsConfig.pin;

  const handleMethodFilter = (methodId) => {
    // Navegar a la misma pantalla pero con diferente método
    setSelectedMethod(methodId);
  };

  const handleContinue = () => {
    navigation.navigate(currentMethod.nextScreen);
  };

  const handleHelp = () => {
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={layout.fillSurface} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <Header
        title="INGRESAR A LA APP"
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />

      <HelpModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        methodTitle={currentMethod.title}
        helpContent={currentMethod.helpContent}
      />

      {/* Filtros de métodos */}
      <View style={styles.filtersContainer}>
        <ScrollView
          ref={filtersRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContent}
        >
          {methods.map((method) => {
            const isSelected = method.id === selectedMethod;
            return (
              <TouchableOpacity
                key={method.id}
                onLayout={(e) => {
                  chipOffsets.current[method.id] = e.nativeEvent.layout.x;
                  if (isSelected) revealChip(method.id);
                }}
                style={[
                  styles.filterChip,
                  isSelected && styles.filterChipSelected
                ]}
                onPress={() => handleMethodFilter(method.id)}
                activeOpacity={0.7}
              >
                <View style={styles.filterIcon}>
                  <method.icon {...method.iconSize} />
                </View>
                <Text style={[
                  styles.filterText,
                  isSelected && styles.filterTextSelected
                ]}>
                  {method.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Título y descripción */}
        <View style={styles.textSection}>
          <Text style={styles.title}>{currentMethod.headerTitle}</Text>
          <Text style={styles.description}>{currentMethod.description}</Text>
        </View>

        {/* Ilustración y Ayuda */}
        <View style={styles.illustrationAndHelpWrapper}>
          {/* Contenido sobre el fondo */}
          <View style={styles.illustrationAndHelpContent}>
            <View style={styles.illustrationSection}>
              {currentMethod.illustration ? (
                typeof currentMethod.illustration === 'function' ||
                currentMethod.illustration.default ? (
                    <currentMethod.illustration
                      width={316}
                      height={currentMethod.id === 'face' ? 351 : 333}
                      preserveAspectRatio="xMidYMid meet"
                    />
                  ) : (
                    <Image
                      source={currentMethod.illustration}
                      style={styles.illustrationImage}
                      resizeMode="contain"
                    />
                  )
              ) : (
                <View style={styles.illustrationPlaceholder}>
                  <Text style={styles.illustrationPlaceholderText}>
                    Ilustración del método {currentMethod.title}
                  </Text>
                </View>
              )}
            </View>

            {/* Sección de ayuda: mostrar solo si helpContent tiene contenido */}
            <View style={styles.helpSection}>
              <Text style={styles.helpText}>{currentMethod.helpText}</Text>
              {currentMethod.helpContent && currentMethod.helpContent.trim() !== '' && (
                <TouchableOpacity
                  style={styles.helpButton}
                  onPress={handleHelp}
                  activeOpacity={0.7}
                >
                  <HelpIcon width={19.35} height={19.35} />
                  <Text style={styles.helpButtonText}>AYUDA</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* Botón probar */}
        <View style={styles.buttonWrapper}>
          <ActionButton
            text="PROBAR"
            onPress={handleContinue}
            variant="outline"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MethodInfo;
