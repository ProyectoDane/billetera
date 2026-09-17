import { StyleSheet } from 'react-native';
import { colors, radii, spacing, typography } from '../../../theme';

const styles = StyleSheet.create({
  viewContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 48,
    borderRadius: radii.xs,
  },
  contained: {
    backgroundColor: colors.accent,
  },
  outlined: {
    backgroundColor: colors.white,
    borderColor: colors.accent,
    borderWidth: 2,
  },
  text: {
    paddingVertical: spacing.lg,
    fontWeight: typography.weight.bold,
    fontSize: typography.size.md,
    letterSpacing: 1,
  },
  icon: {
    paddingLeft: spacing.md,
    alignSelf: 'center',
    textAlign: 'center',
  },
});

export default styles;
