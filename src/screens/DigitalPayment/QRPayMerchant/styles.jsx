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
  merchantLabel: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: colors.textMuted,
    marginBottom: 4,
  },
  merchantName: {
    fontSize: 18,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: colors.brand,
  },
  amountLabel: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: colors.textMuted,
    marginTop: 20,
    marginBottom: 8,
  },
  amountFixed: {
    fontSize: 32,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: colors.text,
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
    fontSize: 28,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: colors.text,
  },
  amountInput: {
    flex: 1,
    fontSize: 28,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: colors.text,
    paddingVertical: 12,
    paddingLeft: 8,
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
});
