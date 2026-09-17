import { StyleSheet } from 'react-native';
import { colors, shadows, typography, spacing } from '../../../../theme';

export const styles = StyleSheet.create({
  form: {
    alignContent: 'center',
    justifyContent: 'center',
    paddingHorizontal: '5%',
  },
  title: {
    textAlign: 'center',
    fontWeight: typography.weight.bold,
    fontSize: typography.size.xl,
    paddingBottom: 30,
    paddingTop: 60,
  },
  amountAvaible: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    textAlign: 'center',
    color: colors.black,
    // paddingTop: 25,
  },
  resultTextLabel: {
    flex: 3,
    fontSize: typography.size.lg,
    color: colors.textSecondary,
    textAlign: 'left',
  },
  resultTextAmount: {
    flex: 2,
    fontSize: typography.size.lg,
    color: colors.textSecondary,
    fontWeight: typography.weight.bold,
    textAlign: 'right',
  },
  resultTextAmountVuelto: {
    flex: 1,
    fontSize: typography.size.lg,
    color: colors.highlightSoft,
    fontWeight: typography.weight.bold,
    textAlign: 'right',
  },
  optBuyContainer: {
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    backgroundColor: colors.white,
    ...shadows.sm
  },
  optBuy: {
    fontSize: typography.size.lg,
    textAlign: 'right',
    paddingBottom: spacing.xl,
  },
  itemOptBuy: {
    flex: 1,
    flexDirection: 'row',
    paddingBottom: 3,
    marginBottom: 10,
  },

  text: {
    fontSize: typography.size.lg,
    alignSelf: 'center',
    color: colors.textSecondary
  },
  vuelto: {
    marginTop: 5,
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    paddingTop: 10,
    paddingBottom: 10,
    borderRadius: 3,
    textAlign: 'right',
  },
  error: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    padding: spacing.xl,
    textAlign: 'center',
    color: colors.danger,
  },
  icon: {
    alignSelf: 'center',
    padding: 5,
  },
  buttonsContainer: {
    flex: 1,
    paddingTop: spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  buyInputText: {
    borderRadius: 10,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    borderColor: colors.primary
  },
});
