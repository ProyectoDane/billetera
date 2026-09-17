import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 40,
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: colors.brand,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Roboto',
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },
  amount: {
    fontSize: 32,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: colors.text,
    marginTop: 16,
  },
  buttonWrapper: {
    marginTop: 40,
    width: '100%',
    gap: 12,
  },
});
