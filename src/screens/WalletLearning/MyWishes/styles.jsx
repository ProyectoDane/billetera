import { StyleSheet } from 'react-native';
import { spacing } from '../../../theme';

export const styles = StyleSheet.create({
  myWishesContainer: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    justifyContent: 'flex-start'
  },
  wishTopTextLegend: {
    padding: spacing.md,
  },
  legend: {
    textAlign: 'center',
  },
});
