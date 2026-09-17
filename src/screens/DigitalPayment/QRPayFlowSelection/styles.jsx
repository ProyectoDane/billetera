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
    gap: spacing.lg,
    marginBottom: spacing.xxl,
  },
  optionCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    overflow: 'hidden',
    shadowColor: colors.brand,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  optionCardPressed: {
    transform: [{ scale: 0.98 }],
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  optionTextWrapper: {
    flex: 1,
  },
  optionTitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    letterSpacing: 0.5,
  },
  optionSubtitle: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
});

export default styles;
