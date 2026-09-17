import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../../theme';

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: 130, // Space for absolute positioned buttons
  },
  step: {
    backgroundColor: colors.successSoft,
    borderRadius: radii.lg,
    paddingTop: spacing.xxl,
    marginBottom: spacing.lg,
  },
  stepActions: {
    position: 'absolute',
    bottom: 15,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  instructionText: {
    fontSize: typography.size.md,
    lineHeight: 24,
    paddingHorizontal: spacing.lg,
  },
  illustrationContainer: {
    alignSelf: 'center',
  },
  illustrationFirst: {
    marginTop: 40,
  },
});

export default styles;
