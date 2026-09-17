import { StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../../../theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scene: {
    flex: 1,
  },
  headerCard: {
    flex: 0,
    minHeight: 100,
  },
  headerRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    width: 58,
    aspectRatio: 1,
    marginRight: spacing.md,
  },
  summaryCard: {
    margin: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    marginBottom: spacing.xs,
  },
  summaryLabel: {
    flex: 1,
    fontWeight: typography.weight.bold,
    color: colors.textSecondary,
  },
  summaryValue: {
    flex: 0.7,
    textAlign: 'right',
    fontWeight: typography.weight.bold,
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  summaryValueSpecial: {
    color: colors.highlightSoft,
  },
  tabsCard: {
    flex: 1,
    margin: spacing.sm,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  tabBar: {
    backgroundColor: colors.surface,
    minHeight: 55,
  },
  tabIcon: {
    width: 30,
    aspectRatio: 1,
  },
  tabLabel: {
    color: colors.textSecondary,
  },
  tabStyle: {
    flex: 1,
    flexDirection: 'row',
  },
  indicatorStyle: {
    backgroundColor: colors.highlightSoft,
    height: 3,
  },
});
