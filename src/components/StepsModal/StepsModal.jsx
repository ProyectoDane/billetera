import React from 'react';
import { View, Modal, ScrollView, TouchableOpacity } from 'react-native';
import Text from '../Text';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import SignInIcon from '../../../assets/v2-raw/fi-rs-sign-in-alt.svg';
import UsdIcon from '../../../assets/v2-raw/Icons-usd.svg';
import ChevronRight from '../../../assets/v2-raw/chevron-right-blue.svg';
import styles from './styles';

/**
 * Modal que muestra los pasos del flujo de pago digital
 *
 * Props:
 * - visible: Controla la visibilidad del modal
 * - onClose: Función que se ejecuta al cerrar el modal
 * - onStepPress: Función que recibe el id del paso seleccionado
 * - steps: Array de objetos con la estructura { id, icon, title }
 * - description: Texto descriptivo que aparece arriba de los pasos
 */
const StepsModal = ({
  visible,
  onClose,
  onStepPress,
  steps = [],
  description = ''
}) => {
  const handleStepPress = (stepId) => {
    if (onStepPress) {
      onStepPress(stepId);
    }
  };

  const getIcon = (iconName) => {
    const icons = {
      'sign-in': SignInIcon,
      'usd': UsdIcon,
    };
    const IconComponent = icons[iconName] || SignInIcon;
    return <IconComponent width={24} height={24} />;
  };

  return (
    <>
      {visible && <View style={styles.overlayAbsolute} />}

      <Modal
        visible={visible}
        transparent={true}
        animationType="slide"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={onClose}
      >
        <SafeAreaProvider>
          <SafeAreaView style={styles.safeArea} edges={['top']}>
            <TouchableOpacity
              style={styles.overlay}
              activeOpacity={1}
              onPress={onClose}
            >
              <SafeAreaView
                style={styles.modalContainer}
                edges={['bottom', 'left', 'right']}
                testID="steps-modal-sheet"
              >
                <ScrollView style={styles.scroll}>
                  <TouchableOpacity activeOpacity={1}>
                    <View style={styles.modalContent}>
                      {/* Descripción */}
                      {description && (
                        <Text style={styles.description}>{description}</Text>
                      )}

                      {/* Lista de pasos */}
                      <View style={styles.stepsContainer}>
                        {steps.map((step, index) => (
                          <TouchableOpacity
                            key={step.id || index}
                            testID={`steps-modal-step-${step.id}`}
                            style={styles.stepItem}
                            onPress={() => handleStepPress(step.id)}
                            activeOpacity={0.7}
                          >
                            <View style={styles.stepContent}>
                              <View style={styles.stepIconText}>
                                {getIcon(step.icon)}
                                <Text style={styles.stepTitle}>{step.title}</Text>
                              </View>
                              <ChevronRight width={24} height={24} />
                            </View>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  </TouchableOpacity>
                </ScrollView>
              </SafeAreaView>
            </TouchableOpacity>
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>
    </>
  );
};

export default StepsModal;
