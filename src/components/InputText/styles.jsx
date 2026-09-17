import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../theme';

export const styles = StyleSheet.create({
  label: {
    fontWeight: typography.weight.bold,
    fontSize: typography.size.xl,
    paddingVertical: spacing.lg,
  },
  mainView: {},
  input: {
    height: 50,
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: radii.xs,
    borderWidth: 1,
    paddingLeft: spacing.md,
  },
  error: {
    color: colors.danger,
    fontSize: typography.size.sm,
    paddingTop: spacing.xs,
    paddingLeft: spacing.xs,
  },
});
