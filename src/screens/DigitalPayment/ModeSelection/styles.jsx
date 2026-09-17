import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
  },
  title: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.regular,
    color: colors.text,
    textAlign: 'left',
    marginTop: spacing.xxl,
    marginBottom: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  optionsContainer: {
    paddingHorizontal: spacing.xxl,
    paddingTop: 0,
    gap: spacing.xl,
  },
  optionCard: {
    borderRadius: radii.lg,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 26,
    paddingHorizontal: spacing.xxxl,
    gap: spacing.xl,
  },
  iconContainer: {
    width: 99,
    height: 99,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionTitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    lineHeight: 16.40625,
    marginBottom: spacing.sm,
    width: '100%',
    textAlign: 'left',
  },
});

export default styles;
