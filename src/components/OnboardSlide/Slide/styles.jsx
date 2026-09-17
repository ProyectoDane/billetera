import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../theme';

const styles = StyleSheet.create({
  slide: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  title: {
    fontWeight: typography.weight.bold,
    fontSize: typography.size.h2,
    color: colors.textSecondary,
    lineHeight: 29,
  },
  subtitle1: {
    fontWeight: '800',
    fontSize: typography.size.h1,
    color: colors.brand,
    lineHeight: 33,
  },
  subtitle2: {
    fontWeight: typography.weight.regular,
    fontSize: typography.size.xl,
    color: colors.textSecondary,
    lineHeight: 21,
  },
  subtitle3: {
    fontWeight: typography.weight.bold,
    fontSize: typography.size.xl,
    color: colors.textSecondary,
    lineHeight: 21,
  },
  viewText1: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  viewText2: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
});

export default styles;
