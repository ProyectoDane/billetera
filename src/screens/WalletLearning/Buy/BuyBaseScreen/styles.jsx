import { StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../../../../theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  balanceRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.xl,
    marginVertical: spacing.sm,
  },
  form: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  inputColumn: {
    flex: 1,
  },
  calcButton: {
    minWidth: 0,
    width: 72,
    height: 50,
    borderRadius: radii.md,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  result: {
    flex: 1,
  },
  optBuyContainer: {
    flex: 1,
    margin: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  resultRow: {
    flexDirection: 'row',
    marginVertical: spacing.xs,
  },
  resultTextLabel: {
    flex: 3,
    fontSize: typography.size.lg,
    color: colors.textSecondary,
    textAlign: 'left',
  },
  resultTextLabelBold: {
    flex: 3,
    fontSize: typography.size.lg,
    color: colors.textSecondary,
    textAlign: 'left',
    fontWeight: typography.weight.bold,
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
  optionList: {
    paddingRight: spacing.sm,
  },
  itemOptBuy: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: spacing.xs,
    marginBottom: spacing.sm,
  },
  text: {
    flex: 5,
    fontSize: typography.size.lg,
    color: colors.textSecondary,
  },
  itemImage: {
    flex: 3,
    width: null,
    height: 60,
    resizeMode: 'contain',
  },
  buyInputText: {
    borderRadius: radii.md,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    borderColor: colors.primary,
  },
});
