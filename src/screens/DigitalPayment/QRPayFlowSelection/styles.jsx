import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: 22,
  },
  title: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.text,
    marginVertical: 25,
    textAlign: 'left',
    letterSpacing: 0.5,
  },
  optionsContainer: {
    gap: 16,
    marginBottom: 25,
  },
  optionCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: colors.brand,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  optionCardPressed: {
    transform: [{ scale: 0.98 }],
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
    gap: 16,
  },
  optionTextWrapper: {
    flex: 1,
  },
  optionTitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    letterSpacing: 0.5,
  },
  optionSubtitle: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.textMuted,
    marginTop: 4,
  },
});

export default styles;
