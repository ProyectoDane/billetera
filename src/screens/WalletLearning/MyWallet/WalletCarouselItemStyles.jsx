import { StyleSheet } from 'react-native';
import { spacing, typography } from '../../../theme';

export const styles = StyleSheet.create({
  wrapperMoney: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  arrow: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  money: {
    width: 200,
    maxWidth: '60%',
    aspectRatio: 2.4,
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
    paddingHorizontal: spacing.lg,
  },
  columnText: {
    flex: 1,
  },
  columnWide: {
    flex: 2,
  },
  value: {
    fontSize: typography.size.md,
  },
  figure: {
    lineHeight: 24,
    fontWeight: typography.weight.bold,
  },
});
