import { StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';


export const styles = StyleSheet.create({
  text: {
    flex: 1,
    fontSize: typography.size.display,
    fontWeight: typography.weight.bold,
    color: colors.accent,
    marginVertical: 35,
    textAlign: 'center',
  },
});
