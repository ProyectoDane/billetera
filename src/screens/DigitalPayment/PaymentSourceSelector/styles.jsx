import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../../theme';

export const CARD_SPACING = 16;

// container padding (22*2) + peek margin, then the standard credit-card ratio
export const cardMetrics = (windowWidth) => {
  const width = windowWidth - 44 - 40;
  return { width, height: width / 1.586 };
};

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.xxl,
  },
  amountSummary: {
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
  amountSummaryLabel: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.textMuted,
  },
  amountSummaryValue: {
    fontSize: typography.size.h1,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.text,
    marginTop: spacing.xs,
  },
  sectionTitle: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.textMuted,
    marginTop: spacing.xxl,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  carouselWrapper: {
    marginTop: spacing.sm,
  },
  carouselCard: {
    borderRadius: radii.lg,
    padding: spacing.xl,
    marginRight: CARD_SPACING,
    justifyContent: 'space-between',
  },
  cardSelected: {
    borderWidth: 3,
    borderColor: colors.white,
  },
  cardDisabled: {
    opacity: 0.45,
  },
  insufficientBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceTranslucent,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginTop: spacing.sm,
  },
  insufficientBadgeText: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.danger,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardTitle: {
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.textOnBrand,
  },
  cardBrand: {
    fontSize: typography.size.xl,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.textOnBrand,
    fontStyle: 'italic',
  },
  cardSubtitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    color: colors.textOnBrandMuted,
  },
  cardNumber: {
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.textOnBrand,
    letterSpacing: 2,
  },
  dotsWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radii.xs,
    backgroundColor: colors.borderStrong,
  },
  dotActive: {
    backgroundColor: colors.accent,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: radii.xs,
    backgroundColor: colors.accent,
  },
  radioLabel: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.text,
  },
  radioValue: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    color: colors.textMuted,
    marginTop: 2,
  },
  skeletonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  legalText: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.textSubtle,
    marginTop: spacing.lg,
  },
  buttonWrapper: {
    marginTop: spacing.xxxl,
    marginBottom: spacing.xxl,
  },
  skeletonTitle: {
    marginBottom: spacing.sm,
  },
});
