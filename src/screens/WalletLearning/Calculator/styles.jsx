import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../../theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  results: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
  },
  resultText: {
    color: colors.accent,
    marginVertical: spacing.lg,
    fontSize: 50,
  },
  historyText: {
    color: colors.textMuted,
    fontSize: typography.size.xxl,
    alignSelf: 'flex-end',
  },
  keypad: {
    flex: 2,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  equalsButton: {
    backgroundColor: colors.primary,
  },
  equalsText: {
    color: colors.white,
  },
});
