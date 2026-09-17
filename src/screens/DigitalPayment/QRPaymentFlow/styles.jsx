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
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  step: {
    backgroundColor: colors.successSoft,
    borderRadius: radii.lg,
    paddingTop: spacing.xxl,
    marginBottom: spacing.lg,
  },
  stepActions: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  instructionText: {
    fontSize: typography.size.md,
    lineHeight: 24,
    paddingHorizontal: spacing.lg,
  },
  illustrationContainer: {
    alignSelf: 'center',
    width: '100%',
    marginTop: spacing.lg,
  },
});

export default styles;
