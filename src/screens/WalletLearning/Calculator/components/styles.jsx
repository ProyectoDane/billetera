import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../../theme';

export const styles = StyleSheet.create({
  button: {
    borderColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    backgroundColor: colors.divider,
  },
  operationButton: {
    backgroundColor: colors.primarySoft,
  },
  textButton: {
    color: colors.textMuted,
    fontSize: typography.size.h1,
    fontWeight: typography.weight.bold,
  },
});
