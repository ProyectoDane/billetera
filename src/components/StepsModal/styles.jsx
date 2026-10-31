import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../theme';

const styles = StyleSheet.create({
  overlayAbsolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.overlaySoft,
    zIndex: 999,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    flexGrow: 0,
  },
  modalContainer: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingTop: 35,
    paddingBottom: 0,
    paddingHorizontal: spacing.xxl,
    maxHeight: '80%',
  },
  modalContent: {
    gap: 17,
  },
  description: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.regular,
    color: colors.text,
    lineHeight: 24,
    textAlign: 'left',
  },
  stepsContainer: {
    gap: 13,
    marginBottom: 63,
  },
  stepItem: {
    backgroundColor: colors.brandSoft,
    borderRadius: radii.sm,
    paddingVertical: 13,
    paddingHorizontal: spacing.lg,
  },
  stepContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepIconText: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  stepTitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.medium,
    color: colors.brand,
    lineHeight: 24,
  },
});

export default styles;
