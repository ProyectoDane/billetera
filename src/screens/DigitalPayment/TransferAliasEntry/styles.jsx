import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.xxl,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.xl,
    marginTop: spacing.xxl,
    marginBottom: spacing.xxl,
    shadowColor: colors.brand,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  label: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  input: {
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily,
    color: colors.text,
  },
  inputError: {
    borderColor: colors.danger,
  },
  errorText: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.danger,
    marginTop: spacing.sm,
  },
  buttonWrapper: {
    marginTop: 'auto',
    paddingTop: spacing.xxl,
    marginBottom: spacing.xxl,
  },
  content: {
    flexGrow: 1,
  },
  spinnerWrapper: {
    marginTop: 40,
    alignItems: 'center',
  },
  processingText: {
    marginTop: spacing.lg,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
