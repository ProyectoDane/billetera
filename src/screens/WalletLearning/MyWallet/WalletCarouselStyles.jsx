import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  wrapperQuestion: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  question: {
    fontWeight: typography.weight.bold,
    marginBottom: spacing.xl,
    fontSize: typography.size.xl,
  },
  carrouselItem: {
    paddingVertical: spacing.xl,
  },
  viewWithoutMoney: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  textWithoutMoney: {
    flexShrink: 1,
    marginLeft: spacing.md,
    color: colors.info,
    fontWeight: typography.weight.bold,
  },
});
