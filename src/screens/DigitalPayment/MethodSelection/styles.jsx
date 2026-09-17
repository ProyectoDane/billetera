import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
  },
  title: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.regular,
    color: colors.text,
    lineHeight: 24,
    textAlign: 'left',
    marginTop: spacing.xxl,
    marginBottom: spacing.xxl,
    paddingHorizontal: spacing.xxl,
  },
  methodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
    justifyContent: 'center',
  },
  methodCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    width: '46%',
    maxWidth: 170,
    aspectRatio: 150 / 169,
    justifyContent: 'center',
    alignItems: 'center',
  },
  methodCardDisabled: {
    opacity: 0.5,
  },
  comingSoonBadge: {
    fontSize: typography.size.xs,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.medium,
    color: colors.textMuted,
    letterSpacing: 0.3,
  },
  methodContent: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  iconContainer: {
    width: 57,
    height: 57,
    justifyContent: 'center',
    alignItems: 'center',
  },
  patternContainer: {
    gap: spacing.md,
  },
  patternRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  patternDot: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: colors.brand,
  },
  methodTitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.medium,
    color: colors.brand,
    lineHeight: 24,
    paddingHorizontal: spacing.sm,
  },
  tip: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xxl,
    marginBottom: spacing.xxxl,
  },
});

export default styles;
