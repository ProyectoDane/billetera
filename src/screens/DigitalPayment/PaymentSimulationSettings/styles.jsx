import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: 22,
  },
  sectionTitle: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.textMuted,
    marginTop: 24,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    color: colors.text,
  },
  helperText: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.textSubtle,
    marginTop: 4,
  },
  inputError: {
    borderColor: colors.danger,
  },
  errorText: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.danger,
    marginTop: 4,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 8,
  },
  switchLabel: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.text,
    flex: 1,
    marginRight: 12,
  },
  last3Wrapper: {
    marginTop: 8,
  },
  buttonWrapper: {
    marginTop: 32,
    marginBottom: 24,
  },
});
