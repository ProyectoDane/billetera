import { StyleSheet } from 'react-native';
import { colors, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  list: {
    alignItems: 'center',
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    padding: spacing.sm,
    marginVertical: spacing.sm,
  },
  tipIcon: {
    marginRight: spacing.sm,
  },
  tipText: {
    flex: 1,
    color: colors.primary,
  },
});
