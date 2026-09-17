import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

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
    paddingHorizontal: 22,
  },
  amountSummary: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 20,
    marginTop: 24,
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
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.textMuted,
    marginTop: 24,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  carouselWrapper: {
    marginTop: 8,
  },
  carouselCard: {
    borderRadius: 16,
    padding: 20,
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
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 6,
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
    marginTop: 12,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.borderStrong,
  },
  dotActive: {
    backgroundColor: colors.accent,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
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
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  legalText: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.textSubtle,
    marginTop: 16,
  },
  buttonWrapper: {
    marginTop: 32,
    marginBottom: 24,
  },
});
