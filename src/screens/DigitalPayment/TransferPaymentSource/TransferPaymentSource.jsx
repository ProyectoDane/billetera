import React, { useContext, useEffect, useMemo, useState } from 'react';
import { View, Text, ScrollView, StatusBar, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import Skeleton from '../../../components/Skeleton';
import { formatNum } from '../../../utils/functions/formatNum';
import { computeInstallmentPlan, getLoanDueDate } from '../../../utils/functions/transferInstallments';
import { AddRemoveContext } from '../../WalletLearning/AddRemove/AddRemoveContext';
import styles, { CARD_WIDTH, CARD_SPACING } from './styles';

const INSTALLMENTS_LOADING_DELAY = 1000;

/**
 * Paso 3.5 del flujo de transferencia: el usuario elige, mediante un
 * carrusel de tarjetas, desde qué cuenta salen los fondos (Caja de Ahorro,
 * Préstamo, VISA o Mastercard, estos últimos dos según lo habilitado en
 * TransferSimulationSettings) y, si corresponde, la cantidad de cuotas. Es
 * puramente informativo: no se descuenta dinero real de la billetera ni
 * ahorros. Al cambiar de medio de pago se muestra un skeleton de carga de
 * ~1 segundo antes de mostrar las opciones de cuotas actualizadas.
 *
 * route.params = { recipientCBU, recipientName, recipientCUIT,
 *                   originAccountNumber, settings, amount }
 */
const TransferPaymentSource = ({ navigation, route }) => {
  const { recipientCBU, recipientName, recipientCUIT, originAccountNumber, settings, amount } =
    route?.params || {};
  const { totalMoneyWallet } = useContext(AddRemoveContext);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [installments, setInstallments] = useState(1);
  const [loadingInstallments, setLoadingInstallments] = useState(false);
  const [renderedOptionId, setRenderedOptionId] = useState(undefined);

  const paymentOptions = useMemo(() => {
    const options = [
      {
        id: 'account',
        title: 'CAJA DE AHORRO',
        subtitle: 'Dinero en cuenta',
        colors: ['#1f93d1', '#12264a'],
        productType: null,
      },
    ];
    if (settings?.loanEnabled) {
      options.push({
        id: 'loan',
        title: 'PRÉSTAMO',
        subtitle: `Usá ahora y pagá el ${getLoanDueDate()}`,
        colors: ['#ffa600', '#ef933f'],
        productType: 'loan',
      });
    }
    if (settings?.visaEnabled) {
      options.push({
        id: 'visa',
        title: 'TARJETA DE CRÉDITO',
        brand: 'VISA',
        subtitle: `**** ${settings.visaLast3 || '000'}`,
        colors: ['#12264a', '#1f4183'],
        productType: 'card',
      });
    }
    if (settings?.masterEnabled) {
      options.push({
        id: 'master',
        title: 'TARJETA DE CRÉDITO',
        brand: 'MASTERCARD',
        subtitle: `**** ${settings.masterLast3 || '000'}`,
        colors: ['#b11c20', '#e03c37'],
        productType: 'card',
      });
    }
    return options;
  }, [settings]);

  const selectedOption = paymentOptions[selectedIndex] || paymentOptions[0];
  const isFinanced = !!selectedOption?.productType;

  // Ajusta el estado de carga durante el render (patrón recomendado por React
  // para "resetear" estado cuando cambia una prop/derivado), en vez de
  // hacerlo de forma síncrona dentro de un efecto.
  if (selectedOption?.id !== renderedOptionId) {
    setRenderedOptionId(selectedOption?.id);
    if (isFinanced) {
      setLoadingInstallments(true);
    }
  }

  // Apaga el skeleton ~1s después de haber empezado a cargar.
  useEffect(() => {
    if (!loadingInstallments) return undefined;
    const timeout = setTimeout(() => {
      setLoadingInstallments(false);
    }, INSTALLMENTS_LOADING_DELAY);
    return () => clearTimeout(timeout);
  }, [loadingInstallments, renderedOptionId]);

  const plan = useMemo(() => {
    if (!isFinanced) return null;
    return computeInstallmentPlan(amount, selectedOption.productType, installments);
  }, [amount, isFinanced, selectedOption, installments]);

  const handleSelectCard = (index) => {
    setSelectedIndex(index);
    setInstallments(1);
  };

  const handleContinue = () => {
    navigation.navigate('TransferConfirmation', {
      recipientCBU,
      recipientName,
      recipientCUIT,
      originAccountNumber,
      amount,
      paymentMethod: selectedOption,
      installments: isFinanced ? installments : 1,
      totalAmount: plan ? plan.totalAmount : amount,
      installmentAmount: plan ? plan.installmentAmount : amount,
      tea: plan?.tea ?? null,
      cftea: plan?.cftea ?? null,
    });
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="TRANSFERIR DINERO" showBackButton onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.amountSummary}>
          <Text style={styles.amountSummaryLabel}>MONTO A TRANSFERIR</Text>
          <Text style={styles.amountSummaryValue}>{formatNum(amount || 0)}</Text>
        </View>

        <Text style={styles.sectionTitle}>CUENTA DE ORIGEN</Text>
        <View style={styles.carouselWrapper}>
          <FlatList
            data={paymentOptions}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_WIDTH + CARD_SPACING}
            decelerationRate="fast"
            onMomentumScrollEnd={(e) => {
              const index = Math.round(
                e.nativeEvent.contentOffset.x / (CARD_WIDTH + CARD_SPACING)
              );
              handleSelectCard(Math.min(Math.max(index, 0), paymentOptions.length - 1));
            }}
            renderItem={({ item, index }) => (
              <Pressable onPress={() => handleSelectCard(index)}>
                <LinearGradient
                  colors={item.colors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.carouselCard, selectedIndex === index && styles.cardSelected]}
                >
                  <View style={styles.cardTopRow}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    {item.brand && <Text style={styles.cardBrand}>{item.brand}</Text>}
                  </View>
                  <View>
                    <Text style={styles.cardNumber}>
                      {item.id === 'account' ? formatNum(totalMoneyWallet || 0) : item.subtitle}
                    </Text>
                    {item.id === 'account' && (
                      <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                    )}
                  </View>
                </LinearGradient>
              </Pressable>
            )}
          />
          <View style={styles.dotsWrapper}>
            {paymentOptions.map((item, index) => (
              <View key={item.id} style={[styles.dot, selectedIndex === index && styles.dotActive]} />
            ))}
          </View>
        </View>

        {isFinanced && (
          <>
            <Text style={styles.sectionTitle}>CANTIDAD DE PAGOS</Text>
            {loadingInstallments ? (
              <>
                {[1, 2, 3].map((n) => (
                  <View key={n} style={styles.skeletonRow}>
                    <Skeleton width={20} height={20} borderRadius={10} style={{ marginRight: 12 }} />
                    <View style={{ flex: 1 }}>
                      <Skeleton width={'70%'} height={14} style={{ marginBottom: 6 }} />
                      <Skeleton width={'50%'} height={12} />
                    </View>
                  </View>
                ))}
              </>
            ) : (
              <>
                {[1, 2, 3].map((n) => {
                  const optionPlan = computeInstallmentPlan(amount, selectedOption.productType, n);
                  return (
                    <Pressable key={n} style={styles.radioRow} onPress={() => setInstallments(n)}>
                      <View style={styles.radioOuter}>
                        {installments === n && <View style={styles.radioInner} />}
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.radioLabel}>
                          {n} {n === 1 ? 'PAGO' : 'PAGOS'} DE {formatNum(optionPlan.installmentAmount)}
                        </Text>
                        <Text style={styles.radioValue}>
                          Total: {formatNum(optionPlan.totalAmount)}
                          {optionPlan.cftea
                            ? ` · CFTEA ${optionPlan.cftea}% · TEA ${optionPlan.tea}%`
                            : ' · Comisión IVA 6,99%'}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
                <Text style={styles.legalText}>
                  Los valores de CFTEA y TEA se muestran solo con fines informativos/didácticos.
                </Text>
              </>
            )}
          </>
        )}

        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="primaryFull"
            text="SIGUIENTE"
            onPress={handleContinue}
            disabled={isFinanced && loadingInstallments}
            fullWidth={true}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TransferPaymentSource;
