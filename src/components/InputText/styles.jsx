import { StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';

export const styles = StyleSheet.create({
  label: {
    fontWeight: typography.weight.bold,
    fontSize: typography.size.xl,
    paddingVertical: 15,
  },
  mainView: {},
  input: {
    height: 50,
    borderRadius: 3,
    borderWidth: 1,
    paddingLeft: 10,
  },
  error: {
    color: colors.danger,
    fontSize: typography.size.sm,
    paddingTop: 5,
    paddingLeft: 5,
  },
});
