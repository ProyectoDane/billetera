import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../../theme';


export const styles = StyleSheet.create({
  button: {
    color: colors.dangerStrong,
    borderColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '55%',
    borderWidth: 1,
    backgroundColor: colors.divider,
  },
  operationButton: {
    color: colors.white,
    backgroundColor: colors.primarySoft,
  },
  textButton: {
    color: colors.textMuted,
    fontSize: typography.size.h1,
    fontWeight: typography.weight.bold
  },
});
