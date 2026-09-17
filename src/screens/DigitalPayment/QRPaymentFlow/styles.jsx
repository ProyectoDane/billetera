import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 130, // Space for absolute positioned buttons
  },
  step: {
    backgroundColor: colors.successSoft,
    borderRadius: 16,
    paddingTop: 25,
    marginBottom: 15,
  },
  stepActions: {
    position: 'absolute',
    bottom: 15,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  instructionText: {
    fontSize: typography.size.md,
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  illustrationContainer: {
    alignSelf: 'center',
  },
});

export default styles;
