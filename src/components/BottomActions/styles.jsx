import { StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.md,
    borderTopStartRadius: radii.md,
    borderTopEndRadius: radii.md,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
});
