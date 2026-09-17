import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

const styles = StyleSheet.create({
  slide: {
    marginTop: 10,
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    fontSize: 25,
    color: colors.textSecondary,
    lineHeight: 29,
  },
  subtitle1: {
    fontWeight: '800',
    fontSize: 28,
    color: colors.brand,
    lineHeight: 33,
  },
  subtitle2: {
    fontWeight: '400',
    fontSize: 18,
    color: colors.textSecondary,
    lineHeight: 21,
  },
  subtitle3: {
    fontWeight: '700',
    fontSize: 18,
    color: colors.textSecondary,
    lineHeight: 21,
  },
  viewText1: {
    alignItems: 'center',
    marginBottom: 20,
  },
  viewText2: {
    alignItems: 'center',
    marginTop: 20,
  },
});

export default styles;
