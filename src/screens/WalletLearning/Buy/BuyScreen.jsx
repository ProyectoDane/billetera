import React, { useEffect, useState } from 'react';
import { Keyboard, ScrollView, View } from 'react-native';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import Text from '../../../components/Text';
import InputText from '../../../components/InputText';
import Layout from '../../../components/Layout';
import SingleButton from '../../../components/SingleButton';
import BottomActions from '../../../components/BottomActions';
import ItemMoney from '../AddRemove/components/ItemMoney';

import { BalanceSchema } from '../../../validations/FormSchemas';
import { SCREEN_NAME } from '../../../constants';
import { formatAmount, formatNum } from '../../../utils/functions/formatNum';
import { alertNotification } from '../../../utils/functions/alertNotification';
import pagarCon from '../../../utils/functions/calculaComoPagar';
import { HOLDINGS, holdingsAccess } from '../../../dataAccess/holdings';
import { useHoldings, useMoneyActions, useUser } from '../../../context/MoneyContext';
import { styles } from './styles';

const MANUAL_PAYMENT_SCREEN = {
  [HOLDINGS.WALLET]: SCREEN_NAME.WALLET_MANUAL_PAYMENT,
  [HOLDINGS.SAVINGS]: SCREEN_NAME.SAVINGS_MANUAL_PAYMENT,
};

const byIdDesc = (a, b) => b.id - a.id;
const byAmountDesc = (a, b) => b.amount - a.amount;

const sortForPayment = (rows) => [
  ...rows.filter((item) => item.isCoins === 0).sort(byIdDesc),
  ...rows.filter((item) => item.isCoins === 1).sort(byAmountDesc),
];

const describeOption = ({ quantity, amount, isCoins }) => {
  const isCoin = quantity > 0 && amount <= 10 && isCoins === 1;
  const unit = isCoin ? (quantity === 1 ? 'MONEDA' : 'MONEDAS') : quantity === 1 ? 'BILLETE' : 'BILLETES';
  return `${quantity} ${unit} DE ${formatAmount(amount)}`;
};

const BuyScreen = ({ navigation, route }) => {
  const kind = route.params?.kind ?? HOLDINGS.WALLET;
  const { total } = useHoldings(kind);
  const { setPurchase, currentUser } = useUser();
  const { waitRefresh } = useMoneyActions();
  const currentUserId = currentUser?.id;

  const [rows, setRows] = useState([]);
  const [suggestion, setSuggestion] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const methods = useForm({
    defaultValues: { amount: '' },
    resolver: yupResolver(BalanceSchema(total)),
  });
  const { handleSubmit, reset } = methods;

  useEffect(() => {
    let cancelled = false;
    holdingsAccess[kind].getDinero(currentUserId).then((result) => {
      if (!cancelled) setRows(sortForPayment(result ?? []));
    });
    return () => {
      cancelled = true;
    };
  }, [kind, currentUserId, total]);

  const onSubmit = ({ amount }) => {
    const [best] = pagarCon(amount, rows);
    setSuggestion({
      amount,
      options: best.billetes,
      change: best.vuelto ? formatNum(best.vuelto) : null,
      paying: best.totales.amount,
    });
    reset();
    Keyboard.dismiss();
  };

  const handleContinue = async () => {
    setIsLoading(true);
    const removed = suggestion.options
      .filter((option) => option.quantity > 0)
      .map((option) => ({ money_id: option.moneyId, quantity: option.quantity }));
    try {
      await holdingsAccess[kind].applyChanges(currentUserId, { removed });
      setPurchase(true);
      await waitRefresh();
      navigation.popTo(SCREEN_NAME.WALLET_LEARNING_HOME);
      if (suggestion.change) {
        alertNotification(`ACORDATE DE CARGAR TU VUELTO DE ${suggestion.change} EN LA BILLETERA !`, 'info');
      } else {
        alertNotification('LA COMPRA SE REALIZÓ CORRECTAMENTE!', 'success');
      }
    } catch (error) {
      console.log(error);
    } finally {
      setSuggestion(null);
      setIsLoading(false);
    }
  };

  const handleManualPay = () => navigation.navigate(MANUAL_PAYMENT_SCREEN[kind], { kind, amount: suggestion.amount });

  return (
    <Layout>
      <View style={styles.screen}>
        <FormProvider {...methods}>
          <View style={styles.balanceRow}>
            <Text style={styles.resultTextLabelBold}>TENES:</Text>
            <Text style={styles.resultTextAmount}>{total > 0 ? formatNum(total) : '$0'}</Text>
          </View>
          <View style={styles.form}>
            <View style={styles.inputColumn}>
              <InputText
                name="amount"
                placeholder="¿CUÁNTO CUESTA? "
                keyboardType="numeric"
                required
                inputStyle={styles.buyInputText}
                onSubmitEditing={handleSubmit(onSubmit)}
              />
            </View>
            <SingleButton icon="calculator" sizeIcon={22} style={styles.calcButton} onPress={handleSubmit(onSubmit)} />
          </View>
        </FormProvider>
        {suggestion ? (
          <View style={styles.result}>
            <View style={styles.optBuyContainer}>
              <View style={styles.resultRow}>
                <Text style={styles.resultTextLabel}>VALOR DE LA COMPRA:</Text>
                <Text style={styles.resultTextAmount}>{formatNum(suggestion.amount)}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultTextLabel}>FORMA DE PAGO SUGERIDA:</Text>
                <Text style={styles.resultTextAmount}>{formatNum(suggestion.paying)}</Text>
              </View>
              <ScrollView persistentScrollbar contentContainerStyle={styles.optionList}>
                {suggestion.options.map((option, index) => (
                  <View key={index} style={styles.itemOptBuy}>
                    <Text style={styles.text}>{describeOption(option)}</Text>
                    <ItemMoney {...option} style={styles.itemImage} />
                  </View>
                ))}
              </ScrollView>
              {suggestion.change ? (
                <View style={styles.resultRow}>
                  <Text style={styles.resultTextLabelBold}>TU VUELTO:</Text>
                  <Text style={styles.resultTextAmountVuelto}>{suggestion.change}</Text>
                </View>
              ) : null}
            </View>
            <BottomActions>
              <SingleButton label="USAR SUGERIDO" isLoading={isLoading} disabled={isLoading} onPress={handleContinue} fullWidth />
              <SingleButton variant="outline" label="ELEGIR YO" onPress={handleManualPay} fullWidth />
            </BottomActions>
          </View>
        ) : null}
      </View>
    </Layout>
  );
};

export default BuyScreen;
