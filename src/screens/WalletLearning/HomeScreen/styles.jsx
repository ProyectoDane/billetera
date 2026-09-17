import { StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../../../theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  greeting: {
    textTransform: 'uppercase',
  },
  greetingName: {
    fontWeight: typography.weight.bold,
  },
  headerContainer: {
    backgroundColor: colors.white,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  hero: {
    width: '100%',
    borderBottomLeftRadius: radii.lg,
    borderBottomRightRadius: radii.lg,
    minHeight: 140,
    flexDirection: 'row',
    overflow: 'hidden',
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
    flexDirection: 'row',
    marginTop: 'auto',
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
    flex: 2,
    minHeight: 44,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.savings,
  },
  modifyBtn: {
    marginRight: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.xs,
    flex: 3,
    minHeight: 44,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.info,
  },
  btnText: {
    fontWeight: typography.weight.bold,
    color: colors.textOnBrand,
  },
});
