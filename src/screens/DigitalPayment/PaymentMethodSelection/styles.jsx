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
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    gap: 16,
  },
  optionCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 0,
    borderColor: colors.border,
    overflow: 'hidden',
    shadowColor: colors.brand,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  optionCardPressed: {
    transform: [{ scale: 0.97 }],
  },
  option: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 36,
    minWidth: 150,
    height: 165,
    gap: 16,
  },
  optionTitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  helpBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.successSoft,
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 32,
  },
  helpIcon: {
    fontSize: typography.size.h2,
  },
  helpText: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.semibold,
    color: colors.brand,
    letterSpacing: 0.5,
  },
});

export default styles;

