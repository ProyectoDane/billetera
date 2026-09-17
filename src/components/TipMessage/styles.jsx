import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../theme';

const styles = StyleSheet.create({
  helpSection: {
    flex: 1,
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
    padding: 15,
  },
  helpContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  tipIconContainer: {
    width: 37,
    height: 35,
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

