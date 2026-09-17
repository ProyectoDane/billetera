import { StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  list: {
    alignItems: 'center',
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    padding: spacing.sm,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  tipIcon: {
    marginRight: spacing.sm,
  },
  tipText: {
    flex: 1,
    color: colors.primary,
  },
  cardRow: {
    flexDirection: 'row',
    width: '100%',
    minHeight: 100,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  cardContainer: {
    flex: 1,
  },
  cardBody: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardLabel: {
    flex: 1,
  },
  icon: {
    alignSelf: 'center',
    padding: spacing.lg,
    backgroundColor: colors.primarySoft,
    marginRight: spacing.xl,
    borderRadius: radii.pill,
    aspectRatio: 1,
  },
});
