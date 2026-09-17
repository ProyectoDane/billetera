import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

export const styles = StyleSheet.create({
  wrapperQuestion: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  question: {
    fontWeight: typography.weight.bold,
    marginBottom: 20,
    fontSize: typography.size.xl,
  },
  carrouselItem: {
    paddingVertical: 20,
  },
  viewWithoutMoney: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    color: colors.info,
  },
  textWithoutMoney: {
    marginLeft: 10,
    color: colors.info,
    fontWeight: typography.weight.bold,
  },
});
