import { StyleSheet } from 'react-native';
import { typography, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  wrapperMoney: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 10,
  },
  horizontalReverse: {
    transform: [{ scaleX: -1 }],
  },
  wrapperValues: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    marginTop: spacing.xl,
    marginLeft: '5%',
  },
  columnText: {
    flexDirection: 'column',
  },
  value: {
    fontSize: typography.size.md,
  },
});
