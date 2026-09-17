import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xxl,
    paddingTop: 40,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: spacing.xxl,
  },
  title: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  amount: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.h1,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  paymentMethod: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: 40,
  },
  buttonWrapper: {
    width: '100%',
    gap: spacing.lg,
  },
});

export default styles;
