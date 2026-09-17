import { StyleSheet } from 'react-native';
import { spacing, typography } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    marginTop: spacing.xl,
  },
  title: {
    alignSelf: 'center',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: spacing.sm,
  },
  text: {
    textAlign: 'center',
    paddingVertical: spacing.sm,
    fontWeight: typography.weight.bold,
  },
});
