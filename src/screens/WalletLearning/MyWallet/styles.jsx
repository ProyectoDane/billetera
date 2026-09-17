import { StyleSheet } from 'react-native';
import { colors, shadows, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  cardGroup: {
    alignItems: 'center',
  },
  container: {
    marginBottom: spacing.sm,
    flexDirection: 'row',
    width: '100%',
    minHeight: 100,
    ...shadows.sm,
  },
  containerTight: {
    marginTop: -spacing.xs,
  },
  cardContainer: {
    flex: 1,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 58,
    aspectRatio: 1,
    marginRight: spacing.md,
  },
  collapse: {
    backgroundColor: colors.surface,
  },
});
