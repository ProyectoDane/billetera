import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  spinnerWrapper: {
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: colors.brand,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    fontFamily: 'Roboto',
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },
});
