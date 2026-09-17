import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  view: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: spacing.xl,
  },
  text: {
    flexShrink: 1,
    marginHorizontal: spacing.sm,
  },
});
