import React from 'react';
import { View, Modal, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Text from '../../../components/Text';
import QuickTipIcon from '../../../../assets/v2-raw/quick-tip.svg';
import IconClose from '../../../components/IconClose/IconClose';
import { colors, typography, spacing, radii } from '../../../theme';

const HelpModal = ({ visible, onClose, methodTitle, helpContent }) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <SafeAreaProvider>
        <SafeAreaView style={styles.overlay} edges={['top']}>
          <SafeAreaView
            style={styles.modalContainer}
            edges={['bottom', 'left', 'right']}
            testID="help-modal-sheet"
          >
            <ScrollView style={styles.scroll} contentContainerStyle={styles.modalContent}>
              {/* Header */}
              <View style={styles.header}>
                <Text style={styles.headerTitle}>AYUDA</Text>
                <TouchableOpacity onPress={onClose} activeOpacity={0.7}>
                  <View style={styles.closeButton}>
                    <IconClose width={24} height={24} />
                  </View>
                </TouchableOpacity>
              </View>

              {/* Content */}
              <View style={styles.content}>
                <View style={styles.iconCircle}>
                  <QuickTipIcon width={29.83} height={27.53} />
                </View>
                <Text style={styles.helpText}>{helpContent}</Text>
              </View>

              {/* Button */}
              <TouchableOpacity
                style={styles.button}
                onPress={onClose}
                activeOpacity={0.7}
              >
                <Text style={styles.buttonText}>ENTENDIDO</Text>
              </TouchableOpacity>
            </ScrollView>
          </SafeAreaView>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '100%',
    backgroundColor: colors.surface,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    overflow: 'hidden',
    maxHeight: '100%',
  },
  scroll: {
    flexGrow: 0,
  },
  modalContent: {
    padding: spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  headerTitle: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    lineHeight: 24,
    color: colors.black,
  },
  closeButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.successSoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  helpText: {
    flex: 1,
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    lineHeight: 24,
    color: colors.text,
  },
  button: {
    backgroundColor: colors.brand,
    borderRadius: 57.59,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    lineHeight: 27.64,
    color: colors.textOnBrand,
  },
});

export default HelpModal;
