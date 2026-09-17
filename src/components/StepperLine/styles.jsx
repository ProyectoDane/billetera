import { StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  title: {
    fontSize: typography.size.md,
    color: colors.text,
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  labelsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  labelText: {
    fontSize: typography.size.md,
    color: colors.textSubtle,
  },
  labelTextActive: {
    color: colors.text,
    fontWeight: typography.weight.bold,
  },
  labelTextPastStep: {
    color: colors.text,
  },
  stepperWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepItem: {
    zIndex: 2,
  },
  lineContainer: {
    flex: 1,
    height: 2,
    position: 'relative',
    overflow: 'hidden',
  },
  lineBackground: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: colors.borderStrong,
  },
  lineProgress: {
    position: 'absolute',
    height: 2,
    backgroundColor: colors.success,
    zIndex: 1,
  },
  labelContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkContainer: {
    position: 'absolute',
    left: 3,
    bottom: 3,
    zIndex: 3,
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  circleActive: {
    borderColor: colors.success,
  },
  circleCompleted: {
    borderColor: colors.success,
    backgroundColor: colors.success,
  },
  innerDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.borderStrong,
  },
  innerDotActive: {
    backgroundColor: colors.success,
  },
  innerDotCompleted: {
    backgroundColor: colors.surface,
  },
});

export default styles;
