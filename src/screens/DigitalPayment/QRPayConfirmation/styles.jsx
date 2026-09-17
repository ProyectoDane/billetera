import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.xxl,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.xl,
    marginTop: spacing.xxl,
    shadowColor: colors.brand,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  rowLabel: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.textMuted,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  rowValue: {
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.text,
  },
  amountValue: {
    fontSize: typography.size.display,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.brand,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginTop: spacing.xl,
  },
  buttonWrapper: {
    marginTop: spacing.xxxl,
    marginBottom: spacing.xxl,
    gap: spacing.md,
  },
});
