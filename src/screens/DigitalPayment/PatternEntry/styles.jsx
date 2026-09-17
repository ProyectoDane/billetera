import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.xxl,
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    textAlign: 'center',
    marginBottom: spacing.xxl,
    color: colors.brand,
  },
  patternGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 180,
    alignSelf: 'center',
    marginBottom: spacing.xxxl,
  },
  // Note: lines and dots are now rendered with Svg, so these styles are no longer used here.
  buttonWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.lg,
  },
  errorText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    color: colors.dangerStrong,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  checkContainer: {
    marginBottom: spacing.xl,
  },
  grid: {
    alignSelf: 'center',
    marginBottom: spacing.xxxl,
  },
});
