import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 40,
  },
  iconContainer: {
    marginBottom: spacing.xxl,
  },
  title: {
    fontSize: typography.size.h2,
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
  amount: {
    fontSize: typography.size.display,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.text,
    marginTop: spacing.lg,
  },
  buttonWrapper: {
    marginTop: 40,
    width: '100%',
    gap: spacing.md,
  },
});
