import { StyleSheet } from 'react-native';
import { colors, shadows } from '../../../../theme';

export const styles = StyleSheet.create({
  form: {
    alignContent: 'center',
    justifyContent: 'center',
    paddingHorizontal: '5%',
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
    paddingBottom: 30,
    paddingTop: 60,
  },
  amountAvaible: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.black,
    // paddingTop: 25,
  },
  resultTextLabel: {
    flex: 3,
    fontSize: 17,
    color: colors.textSecondary,
    textAlign: 'left',
  },
  resultTextAmount: {
    flex: 2,
    fontSize: 17,
    color: colors.textSecondary,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  resultTextAmountVuelto: {
    flex: 1,
    fontSize: 17,
    color: colors.highlightSoft,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  optBuyContainer: {
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    backgroundColor: colors.white,
    ...shadows.sm
  },
  optBuy: {
    fontSize: 17,
    textAlign: 'right',
    paddingBottom: 20,
  },
  itemOptBuy: {
    flex: 1,
    flexDirection: 'row',
    paddingBottom: 3,
    marginBottom: 10,
  },

  text: {
    fontSize: 17,
    alignSelf: 'center',
    color: colors.textSecondary
  },
  vuelto: {
    marginTop: 5,
    fontSize: 17,
    fontWeight: 'bold',
    paddingTop: 10,
    paddingBottom: 10,
    borderRadius: 3,
    // backgroundColor: colors.success,
    textAlign: 'right',
  },
  error: {
    fontSize: 17,
    fontWeight: 'bold',
    padding: 20,
    textAlign: 'center',
    color: colors.danger,
  },
  icon: {
    alignSelf: 'center',
    padding: 5,
  },
  buttonsContainer: {
    flex: 1,
    paddingTop: 20,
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
