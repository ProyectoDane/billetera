import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: 22,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 20,
    marginTop: 24,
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
    marginBottom: 8,
  },
  amountInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  amountPrefix: {
    fontSize: typography.size.h1,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.text,
  },
  amountInput: {
    flex: 1,
    fontSize: typography.size.h1,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.text,
    paddingVertical: 12,
    paddingLeft: 8,
  },
  errorText: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.danger,
    marginTop: 8,
  },
  buttonWrapper: {
    marginTop: 32,
    marginBottom: 24,
  },
});
