import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
  },
  title: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.regular,
    color: colors.text,
    textAlign: 'left',
    marginTop: 25,
    marginBottom: 25,
    paddingHorizontal: 20,
  },
  optionsContainer: {
    paddingHorizontal: 22,
    paddingTop: 0,
    gap: 18,
  },
  optionCard: {
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 26,
    paddingHorizontal: 30,
    gap: 20,
  },
  iconContainer: {
    width: 99,
    height: 99,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionTitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    lineHeight: 16.40625,
    marginBottom: 8,
    width: '100%',
    textAlign: 'left',
  },
});

export default styles;
