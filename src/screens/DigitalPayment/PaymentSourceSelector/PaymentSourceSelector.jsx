import React, { useEffect, useMemo, useState } from 'react';
import { useWindowDimensions, View, ScrollView, FlatList, Pressable } from 'react-native';
import Text from '../../../components/Text';
import { LinearGradient } from 'expo-linear-gradient';
import ActionButton from '../../../components/ActionButton';
import Skeleton from '../../../components/Skeleton';
import { formatNum } from '../../../utils/functions/formatNum';
import { computeInstallmentPlan } from '../../../utils/functions/transferInstallments';
import { usePaymentSourceOptions } from './usePaymentSourceOptions';
import styles, { cardMetrics, CARD_SPACING } from './styles';
import { spacing, layout } from '../../../theme';

const INSTALLMENTS_LOADING_DELAY = 1000;

/**
 * Selector de medio de pago compartido por los flujos de Transferencia y
 * Pagar con QR: carrusel de tarjetas (Caja de Ahorro, Préstamo, VISA,
 * Mastercard, según lo habilitado en `PaymentSimulationSettings`) y, si el
 * medio elegido está financiado, la cantidad de cuotas. Es puramente
 * informativo: no descuenta dinero real de la billetera ni ahorros.
 *
 * Props:
 * - amount: monto a pagar/transferir.
 * - settings: configuración de simulación (`PaymentSimulationSettings`).
 * - accountBalance: saldo en cuenta configurado (independiente del dinero
 *   físico de "Mi Billetera"), para la tarjeta "Caja de ahorro". Si `amount`
 *   supera este valor, la card se muestra grisada, no seleccionable, con la
 *   leyenda "Saldo insuficiente", y el botón "SIGUIENTE" queda deshabilitado
 *   mientras esa sea la opción activa.
 * - amountLabel: título de la sección de monto (por defecto "MONTO A PAGAR").
 * - sectionTitle: título de la sección del carrusel (por defecto "CÓMO QUERÉS PAGAR").
 * - onContinue({ paymentMethod, installments, totalAmount, installmentAmount, tea, cftea }):
 *   callback al presionar "SIGUIENTE".
 */
const PaymentSourceSelector = ({
  amount,
  settings,
  accountBalance,
  amountLabel = 'MONTO A PAGAR',
  sectionTitle = 'CÓMO QUERÉS PAGAR',
  onContinue,
}) => {
  const { width } = useWindowDimensions();
  const card = useMemo(() => cardMetrics(width), [width]);
  const paymentOptions = usePaymentSourceOptions(settings, amount, accountBalance);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [installments, setInstallments] = useState(1);
  const [loadingInstallments, setLoadingInstallments] = useState(false);
  const [renderedOptionId, setRenderedOptionId] = useState(undefined);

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
    if (paymentOptions[index]?.insufficientFunds) return;
    setSelectedIndex(index);
    setInstallments(1);
  };

  const handleContinue = () => {
    if (selectedOption?.insufficientFunds) return;
    onContinue?.({
      paymentMethod: selectedOption,
      installments: isFinanced ? installments : 1,
      totalAmount: plan ? plan.totalAmount : amount,
      installmentAmount: plan ? plan.installmentAmount : amount,
      tea: plan?.tea ?? null,
      cftea: plan?.cftea ?? null,
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.amountSummary}>
        <Text style={styles.amountSummaryLabel}>{amountLabel}</Text>
        <Text style={styles.amountSummaryValue}>{formatNum(amount || 0)}</Text>
      </View>

      <Text style={styles.sectionTitle}>{sectionTitle}</Text>
      <View style={styles.carouselWrapper}>
        <FlatList
          data={paymentOptions}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={card.width + CARD_SPACING}
          decelerationRate="fast"
          onMomentumScrollEnd={(e) => {
            const index = Math.round(
              e.nativeEvent.contentOffset.x / (card.width + CARD_SPACING)
            );
            setSelectedIndex(Math.min(Math.max(index, 0), paymentOptions.length - 1));
            setInstallments(1);
          }}
          renderItem={({ item, index }) => (
            <Pressable onPress={() => handleSelectCard(index)}>
              <LinearGradient
                colors={item.colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                  styles.carouselCard,
                  card,
                  selectedIndex === index && styles.cardSelected,
                  item.insufficientFunds && styles.cardDisabled,
                ]}
              >
                <View style={styles.cardTopRow}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  {item.brand && <Text style={styles.cardBrand}>{item.brand}</Text>}
                </View>
                <View>
                  <Text style={styles.cardNumber}>
                    {item.id === 'account' ? formatNum(accountBalance || 0) : item.subtitle}
                  </Text>
                  {item.id === 'account' && (
                    <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                  )}
                  {item.insufficientFunds && (
                    <View style={styles.insufficientBadge}>
                      <Text style={styles.insufficientBadgeText}>Saldo insuficiente</Text>
                    </View>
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
                  <Skeleton width={20} height={20} borderRadius={10} style={{ marginRight: spacing.md }} />
                  <View style={layout.fill}>
                    <Skeleton width={'70%'} height={14} style={styles.skeletonTitle} />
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
                    <View style={layout.fill}>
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
          testID="payment-source-next-button"
          onPress={handleContinue}
          disabled={(isFinanced && loadingInstallments) || !!selectedOption?.insufficientFunds}
          fullWidth={true}
        />
      </View>
    </ScrollView>
  );
};

export default PaymentSourceSelector;
