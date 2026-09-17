import React, { useEffect, useState } from 'react';
import { Keyboard, ScrollView, View } from 'react-native';
import Text from '../../../../components/Text';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from 'expo-router/react-navigation';

import InputText from '../../../../components/InputText';
import Layout from '../../../../components/Layout';
import { BalanceSchema } from '../../../../validations/FormSchemas';
import SingleButton from '../../../../components/SingleButton';

import { styles } from './styles';
import { SCREEN_NAME } from '../../../../constants';
import { formatAmount, formatNum } from '../../../../utils/functions/formatNum';
import { alertNotification } from '../../../../utils/functions/alertNotification';
import pagarCon from '../../../../utils/functions/calculaComoPagar';
import ItemMoney from '../../AddRemove/components/ItemMoney';
import BottomActions from '../../../../components/BottomActions';
import { useUser, useMoneyActions } from '../../../../context/MoneyContext';

const BuyBaseScreen = ({
  setActualTotal,
  setInitialTotal,
  initialTotal,
  setInitialCoins,
  setInitialBills,
  initialCoins,
  initialBills,
  getDinero,
  applyChanges,
  handleManualPay,
}) => {
  const { setPurchase, currentUser } = useUser();
  const { forceRefresh } = useMoneyActions();
  const currentUserId = currentUser?.id;
  const [valueBuy, setValueBuy] = useState();
  const [optionBill, setOptionBill] = useState('');
  const [optPay, setOptPay] = useState();
  const [vuelto, setVuelto] = useState();
  const [cantidadPagar, setCantidadPagar] = useState();
  const [moneyDB, setMoneyDB] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const navigation = useNavigation();

  const schema = BalanceSchema(initialTotal);
  const methods = useForm({
    defaultValues: { amount: '' },
    resolver: yupResolver(schema),
  });

  const { handleSubmit, reset } = methods;

  const tomarDinero = async () => {
    const res = (await getDinero(currentUserId)) ?? [];
    if (res.length > 0) {
      let dineroBillDB = res
        .filter((item) => item.isCoins === 0)
        .sort(function (a, b) {
          return b.id - a.id;
        });
      let dineroCoinDB = res
        .filter((item) => item.isCoins === 1)
        .sort(function (a, b) {
          return b.amount - a.amount;
        });

      let dineroDB = [...dineroBillDB, ...dineroCoinDB];
      setMoneyDB(dineroDB);
    }
    return res;
  };

  useEffect(() => {
    // Obtiene y ordena el dinero de la billetera
    (async () => {
      await tomarDinero();
    })();
  }, [currentUserId]);

  let optionsBills = [];

  const onSubmit = (data) => {
    setOptionBill('');
    // data trae los datos del formulario
    let money = data.amount;

    let resultados = pagarCon(money, moneyDB);

    let resultado = resultados[0];
    let primeraOpcion = resultado.billetes;

    setOptPay(primeraOpcion);
    setVuelto(resultado.vuelto ? formatNum(resultado.vuelto) : null);
    setCantidadPagar(resultado.totales.amount);

    for (let e of primeraOpcion) {
      let especie = e.quantity === 1 ? 'BILLETE' : 'BILLETES';
      if (e.quantity > 0 && e.amount <= 10 && e.isCoins === 1) {
        especie = e.quantity === 1 ? 'MONEDA' : 'MONEDAS';
      }
      optionsBills.push(e.quantity + ' ' + especie + ' DE ' + formatAmount(e.amount));
    }
    setOptionBill(optionsBills);
    // setOptionCoin(optionsCoins);

    setValueBuy(data.amount);
    reset();
    Keyboard.dismiss();
  };

  const handleContinue = async () => {
    setValueBuy('');
    setOptionBill('');
    setIsLoading(true);
    try {
      let substract = 0;
      let newCoins = initialCoins.map((item) => ({ ...item }));
      let newBills = initialBills.map((item) => ({ ...item }));
      const removedByUser = new Map();

      for (let opt of optPay) {
        substract += opt.amount * opt.quantity;

        const removed = removedByUser.get(opt.userId) ?? [];
        removed.push({ money_id: opt.moneyId, quantity: opt.quantity });
        removedByUser.set(opt.userId, removed);

        if (opt.quantity > 0) {
          const moneyArray = opt.isCoins ? newCoins : newBills;
          moneyArray.forEach((item) => {
            if (item.id === opt.moneyId) {
              item.quantity -= opt.quantity;
            }
          });
        }
      }

      for (const [ownerId, removed] of removedByUser) {
        await applyChanges(ownerId, { removed });
      }

      setInitialBills(newBills);
      setInitialCoins(newCoins);
      setInitialTotal(initialTotal - substract);
      setActualTotal(initialTotal - substract);
      setPurchase(true);
      forceRefresh();
      navigation.navigate(SCREEN_NAME.HOME);

      if (vuelto) {
        alertNotification(`ACORDATE DE CARGAR TU VUELTO DE ${vuelto} EN LA BILLETERA !`, 'info');
      } else {
        alertNotification('LA COMPRA SE REALIZÓ CORRECTAMENTE!', 'success');
      }

      await tomarDinero();
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      await tomarDinero();
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <View style={styles.screen}>
        <FormProvider {...methods}>
          <View style={styles.balanceRow}>
            <Text style={styles.resultTextLabelBold}>TENES:</Text>
            <Text style={styles.resultTextAmount}>{initialTotal > 0 ? formatNum(initialTotal) : `$0`}</Text>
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
        {valueBuy ? (
          <View style={styles.result}>
            <View style={styles.optBuyContainer}>
              <View style={styles.resultRow}>
                <Text style={styles.resultTextLabel}>VALOR DE LA COMPRA:</Text>
                <Text style={styles.resultTextAmount}>{formatNum(valueBuy)}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultTextLabel}>FORMA DE PAGO SUGERIDA:</Text>
                <Text style={styles.resultTextAmount}>{formatNum(cantidadPagar)}</Text>
              </View>
              {optionBill ? (
                <ScrollView persistentScrollbar contentContainerStyle={styles.optionList}>
                  {optionBill.map((item, index) => (
                    <View key={index} style={styles.itemOptBuy}>
                      <Text style={styles.text}>{item}</Text>
                      <ItemMoney {...optPay[index]} style={styles.itemImage} />
                    </View>
                  ))}
                </ScrollView>
              ) : null}
              {vuelto ? (
                <View style={styles.resultRow}>
                  <Text style={styles.resultTextLabelBold}>TU VUELTO:</Text>
                  <Text style={styles.resultTextAmountVuelto}>{vuelto}</Text>
                </View>
              ) : null}
            </View>
            <BottomActions>
              <SingleButton label="USAR SUGERIDO" isLoading={isLoading} disabled={isLoading} onPress={handleContinue} fullWidth />
              <SingleButton variant="outline" label="ELEGIR YO" onPress={() => handleManualPay(valueBuy)} fullWidth />
            </BottomActions>
          </View>
        ) : null}
      </View>
    </Layout>
  );
};

export default BuyBaseScreen;
