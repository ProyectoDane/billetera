import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.xxl,
  },
  title: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.text,
    marginVertical: spacing.xxl,
    textAlign: 'left',
    letterSpacing: 0.5,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xxl,
    gap: spacing.lg,
  },
  optionCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 0,
    borderColor: colors.border,
    overflow: 'hidden',
    shadowColor: colors.brand,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  optionCardPressed: {
    transform: [{ scale: 0.97 }],
  },
  option: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 36,
    minWidth: 150,
    height: 165,
    gap: spacing.lg,
  },
  optionTitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  helpBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.successSoft,
    borderRadius: radii.sm,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
    marginBottom: spacing.xxxl,
  },
  helpIcon: {
    fontSize: typography.size.h2,
  },
  helpText: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.semibold,
    color: colors.brand,
    letterSpacing: 0.5,
  },
});

export default styles;

