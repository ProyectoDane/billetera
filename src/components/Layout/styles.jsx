import { StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';


export const styles = StyleSheet.create({
  container: {
    flex: 10,
  },
  text: {
    color: colors.white,
    fontSize: typography.size.lg,
    paddingBottom: 4,
    paddingRight: 8,
  },
  text2: {
    color: colors.white,
    fontSize: typography.size.sm,
    paddingBottom: 20,
    paddingRight: 6,
  },
});
