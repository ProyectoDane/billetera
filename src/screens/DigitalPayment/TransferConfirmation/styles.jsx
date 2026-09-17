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
  rowLabel: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: colors.textMuted,
    marginTop: 16,
  },
  rowValue: {
    fontSize: 16,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: colors.text,
    marginTop: 4,
  },
  amountValue: {
    fontSize: 28,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: colors.brand,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: 16,
  },
  buttonWrapper: {
    marginTop: 32,
    marginBottom: 24,
  },
});
