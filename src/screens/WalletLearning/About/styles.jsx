import { StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../../../theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    flex: 1,
    margin: spacing.sm,
    marginBottom: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    ...shadows.sm,
  },
  imageContainer: {
    marginVertical: spacing.sm,
    justifyContent: 'center',
  },
  title: {
    marginBottom: spacing.sm,
  },
  description: {
    marginTop: spacing.sm,
  },
  hr: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.lg,
  },
  person: {
    flexShrink: 1,
    marginVertical: spacing.xs,
  },
  link: {
    textTransform: 'lowercase',
  },
  version: {
    marginTop: spacing.xl,
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
});
