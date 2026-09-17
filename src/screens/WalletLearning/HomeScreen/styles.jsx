import { StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../../../theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  greeting: {
    textTransform: 'uppercase',
  },
  greetingName: {
    fontWeight: typography.weight.bold,
  },
  headerContainer: {
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: radii.md,
    borderBottomRightRadius: radii.md,
    marginBottom: spacing.sm,
    paddingBottom: spacing.sm,
    overflow: 'hidden',
    ...shadows.sm,
  },
  hero: {
    width: '96%',
    borderRadius: radii.md,
    minHeight: 140,
    flexDirection: 'row',
  },
  heroText: {
    flex: 0.6,
    marginRight: spacing.sm,
  },
  heroImage: {
    flex: 0.3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroImageInit: {
    marginLeft: spacing.sm,
    paddingRight: spacing.sm,
    marginTop: -spacing.xl,
  },
  square: {
    aspectRatio: 1,
  },
  headerTitle: {
    paddingLeft: spacing.xl,
    color: colors.brand,
    fontSize: typography.size.h2,
    fontWeight: typography.weight.bold,
    marginTop: spacing.xl,
  },
  headerSubtitle: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xs,
    marginTop: spacing.xs,
    color: colors.highlight,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
  headerSubtitleHappy: {
    marginTop: spacing.sm,
  },
  cardGroup: {
    flex: 1,
    ...shadows.sm,
  },
  cardRow: {
    flex: 1,
    flexDirection: 'row',
    ...shadows.sm,
  },
  cardPadding: {
    paddingVertical: spacing.xs,
  },
  cardSection: {
    marginBottom: spacing.xs,
  },
  cardIcon: {
    height: 58,
    aspectRatio: 1,
    marginRight: spacing.md,
  },
  flexRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexCol: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
  },
  infoPadding: {
    paddingVertical: spacing.lg,
  },
  bottomIcon: {
    marginBottom: spacing.lg,
  },
  cardText: {
    fontSize: typography.size.xs,
  },
  buyBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.xs,
    flex: 1,
    minHeight: 44,
    backgroundColor: colors.savings,
  },
  modifyBtn: {
    marginRight: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.xs,
    flex: 1,
    minHeight: 44,
    backgroundColor: colors.info,
  },
  btnText: {
    fontWeight: typography.weight.bold,
    color: colors.textOnBrand,
  },
});
