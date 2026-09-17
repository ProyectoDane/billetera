import React, { useRef, useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import Text from '../../../components/Text';
import ActionButton from '../../../components/ActionButton';
import { AUTH_METHODS, AUTH_METHOD_BY_ID, capitalize } from '../authMethods';
import HelpIcon from '../../../../assets/v2-raw/help-icon.svg';
import HelpModal from './HelpModal';
import styles from './styles';
import { spacing } from '../../../theme';
import DigitalScreen from '../../../components/DigitalScreen';

const CHIP_ICON_SIZE = 18;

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

  const currentMethod = AUTH_METHOD_BY_ID[selectedMethod] ?? AUTH_METHOD_BY_ID.pin;

  const handleMethodFilter = (methodId) => {
    // Navegar a la misma pantalla pero con diferente método
    setSelectedMethod(methodId);
  };

  const handleContinue = () => {
    navigation.navigate(currentMethod.learnScreen);
  };

  const handleHelp = () => {
    setModalVisible(true);
  };

  return (
    <DigitalScreen title="INGRESAR A LA APP" muted={false}>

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
          {AUTH_METHODS.map((method) => {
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
                  <method.icon width={CHIP_ICON_SIZE} height={CHIP_ICON_SIZE} />
                </View>
                <Text style={[
                  styles.filterText,
                  isSelected && styles.filterTextSelected
                ]}>
                  {capitalize(method.title)}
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
              <currentMethod.illustration width={316} height={currentMethod.illustrationHeight} preserveAspectRatio="xMidYMid meet" />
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
    </DigitalScreen>
  );
};

export default MethodInfo;
