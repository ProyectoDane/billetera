import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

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
    fontSize: 12,
    fontFamily: 'Roboto',
    color: colors.textMuted,
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontFamily: 'Roboto',
    color: colors.text,
  },
  inputError: {
    borderColor: colors.danger,
  },
  errorText: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: colors.danger,
    marginTop: 8,
  },
  buttonWrapper: {
    marginTop: 32,
    marginBottom: 24,
  },
  spinnerWrapper: {
    marginTop: 40,
    alignItems: 'center',
  },
  processingText: {
    marginTop: 16,
    fontSize: 14,
    fontFamily: 'Roboto',
    color: colors.textMuted,
    textAlign: 'center',
  },
});
