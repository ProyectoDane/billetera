import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../theme';


export const styles = StyleSheet.create({
  container: {
    flex: 10,
  },
  text: {
    color: colors.white,
    fontSize: typography.size.lg,
    paddingBottom: spacing.xs,
    paddingRight: spacing.sm,
  },
  text2: {
    color: colors.white,
    fontSize: typography.size.sm,
    paddingBottom: spacing.xl,
    paddingRight: spacing.sm,
  },
});
