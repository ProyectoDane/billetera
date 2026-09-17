import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  spinnerWrapper: {
    marginBottom: spacing.xxl,
  },
  title: {
    fontSize: typography.size.xl,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
