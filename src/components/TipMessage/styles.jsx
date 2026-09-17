import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../theme';

const styles = StyleSheet.create({
  helpSection: {
    flex: 1,
  },
  helpSectionCompact: {
    marginBottom: spacing.xxl,
  },
  helpTitle: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.black,
    lineHeight: 18,
    marginBottom: spacing.sm,
  },
  helpCard: {
    backgroundColor: colors.successSoft,
    borderRadius: radii.lg,
    padding: spacing.lg,
  },
  helpContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  tipIconContainer: {
    width: 37,
    height: 35,
  },
  helpTextCompact: {
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  helpText: {
    flex: 1,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.regular,
    color: colors.text,
    lineHeight: 24,
  },
});

export default styles;

