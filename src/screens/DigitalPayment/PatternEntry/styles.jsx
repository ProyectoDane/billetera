import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: 24,
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    textAlign: 'center',
    marginBottom: 24,
    color: colors.brand,
  },
  patternGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 180,
    alignSelf: 'center',
    marginBottom: 32,
  },
  // Note: lines and dots are now rendered with Svg, so these styles are no longer used here.
  buttonWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  errorText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    color: colors.dangerStrong,
    textAlign: 'center',
    marginBottom: 8,
  },
  checkContainer: {
    marginBottom: 20,
  },
});
