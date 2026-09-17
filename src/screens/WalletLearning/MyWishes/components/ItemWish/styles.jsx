import { StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../../../../../theme';


export const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: '60%',
    backgroundColor: colors.primary,
    borderBottomRightRadius: radii.xl,
    borderBottomLeftRadius: radii.xl,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.sm,
  },
  itemTopSection: {
    flexDirection: 'row',
    width: '100%',
    paddingRight: spacing.sm,
    paddingVertical: spacing.sm,
    minHeight: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  iconColumn: {
    flex: 0.2,
  },
  item: {
    width: '100%',
    padding: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    ...shadows.sm
  },
  iconItem: {
    //flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 50,
    height: 50,
    position: 'relative',
    width: '100%',
    maxWidth: 300,
    textAlign: 'center',
    overflow: 'hidden',
  },
  dataItem: {
    flex: 1.2,
    paddingLeft: spacing.xxl,
  },
  chevron: {
    flex: 0.1,
    alignItems: 'center',
  },
  title: {
    flex: 0.7,
    textAlign: 'left',
    color: colors.white,
    fontWeight: typography.weight.bold,
    alignSelf: 'center',
  },
  itemTextRow: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: spacing.xs,

  },
  valueItem: {
    flex: 0.7,
    textAlign: 'right',
    fontWeight: '900',
    color: colors.textSecondary,
    fontVariant: ['tabular-nums']
  },
  valueItemSpecial: {
    color: colors.highlightSoft,
  },
  itemLabel: {
    flex: 1,
    fontWeight: typography.weight.bold,
    color: colors.textSecondary
  },
  actionsContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
  },
  action: {
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
  },
  actionBtn: {
    fontWeight: typography.weight.bold,
    color: colors.primary,
    textAlign: 'center',
    fontSize: typography.size.md,
  },
  text: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  collapse: {
    borderBottomLeftRadius: radii.lg,
    borderBottomRightRadius: radii.lg,
    backgroundColor: colors.success,
    width: '80%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xs,
  },
});
