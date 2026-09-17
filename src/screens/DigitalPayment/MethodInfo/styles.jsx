import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  },
  filtersContainer: {
    backgroundColor: colors.brand,
    paddingVertical: 0,
    paddingBottom: 15,
  },
  filtersContent: {
    paddingHorizontal: spacing.xl,
    paddingVertical: 0,
    gap: 10,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 90,
    paddingVertical: 5,
    paddingHorizontal: 15,
    gap: 6,
    height: 28,
  },
  filterChipSelected: {
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.success,
  },
  filterIcon: {
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.sm,
    fontWeight: typography.weight.regular,
    color: colors.brand,
    lineHeight: 14.0625,
  },
  filterTextSelected: {
    fontWeight: typography.weight.bold,
  },
  textSection: {
    paddingHorizontal: 22,
    paddingTop: 25,
    gap: 0,
  },
  title: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    lineHeight: 24,
    color: colors.text,
  },
  description: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    lineHeight: 24,
    color: colors.text,
  },
  illustrationAndHelpWrapper: {
    marginHorizontal: 22,
    marginTop: 25,
    position: 'relative',
    alignItems: 'center',
  },
  greenBackground: {
    position: 'absolute',
    bottom: 0,
    width: 316,
    height: '80%',
    backgroundColor: colors.successSoft,
    zIndex: -1,
  },
  illustrationAndHelpContent: {
    width: 316,
  },
  illustrationSection: {
    width: '100%',
    maxWidth: 316,
    aspectRatio: 316 / 333,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
  },
  illustrationPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationPlaceholderText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    color: colors.brand,
    textAlign: 'center',
  },
  helpSection: {
    width: 316,
    paddingVertical: 15,
    paddingHorizontal: 15,
    paddingBottom: 35,
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.successSoft,
  },
  helpText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    lineHeight: 21,
    color: colors.brand,
    textAlign: 'center',
    maxWidth: '100%',
  },
  helpButton: {
    backgroundColor: colors.brand,
    borderRadius: 57.59,
    paddingVertical: 10,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 48,
    minWidth: 286,
    justifyContent: 'center',
  },
  helpButtonText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    lineHeight: 27.64,
    color: colors.textOnBrand,
  },
  buttonWrapper: {
    marginTop: 30,
    paddingHorizontal: 22,
    alignItems: 'center',
  },
});

export default styles;
