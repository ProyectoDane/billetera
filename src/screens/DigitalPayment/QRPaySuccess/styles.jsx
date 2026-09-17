import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    paddingHorizontal: 24,
    paddingTop: 40,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    color: colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  amount: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.h1,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    textAlign: 'center',
    marginBottom: 8,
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
    gap: 16,
  },
});

export default styles;
