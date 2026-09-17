import React, { useCallback, useState } from 'react';
import { ScrollView, View } from 'react-native';
import Text from '../../../../components/Text';
import { AddRemoveMoneyItem } from './AddRemoveMoneyItem';
import { colors, spacing } from '../../../../theme';

const AddRemoveMoney = ({ money, setActual, setTotal, isPayment = false, kind = 'bills' }) => {
  const moneyItems = isPayment ? money.filter((i) => i.quantity > 0) : money;
  const moneyDict = money.reduce((dict, { image, quantity }) => {
    dict[image] = isPayment ? 0 : quantity;
    return dict;
  }, {});

  const [moneyMap, setMoneyMap] = useState(moneyDict);
  const [prevMoney, setPrevMoney] = useState(money);

  if (money !== prevMoney) {
    setPrevMoney(money);
    setMoneyMap(moneyDict);
  }

  const handleAdd = useCallback(
    (key, amount) => {
      setMoneyMap((prevMoney) => ({ ...prevMoney, [key]: prevMoney[key] + 1 }));
      setActual((prevMoney) =>
        prevMoney.map((item) =>
          item.image === key ? { ...item, quantity: item.quantity + (isPayment ? -1 : 1) } : item,
        ),
      );
      setTotal((prevTotal) => prevTotal + (isPayment ? -amount : amount));
    },
    [setActual, setTotal],
  );

  const handleSub = useCallback(
    (key, amount) => {
      setMoneyMap((prevMoney) => ({ ...prevMoney, [key]: prevMoney[key] - 1 }));
      setActual((prevMoney) =>
        prevMoney.map((item) =>
          item.image === key ? { ...item, quantity: item.quantity + (isPayment ? 1 : -1) } : item,
        ),
      );
      setTotal((prevTotal) => prevTotal + (isPayment ? amount : -amount));
    },
    [setActual, setTotal],
  );

  const kindAsText = kind === 'bills' ? 'BILLETES' : 'MONEDAS';

  return (
    <View>
      <ScrollView contentContainerStyle={{ paddingVertical: 10, paddingHorizontal: 10 }}>
        {moneyItems.map((item) => {
          return (
            <AddRemoveMoneyItem
              key={`name: ${item.image} - amount: ${item.amount} - ${item.id}`}
              onAdd={handleAdd}
              onSub={handleSub}
              quantity={moneyMap[item.image]}
              image={item.image}
              amount={item.amount}
              isPayment={isPayment}
              remaining={item.quantity - moneyMap[item.image]}
            />
          );
        })}
        {moneyItems.length === 0 ? (
          <View style={{ marginTop: spacing.xl }}>
            <Text style={{ width: '100%', textAlign: 'center', color: colors.textSecondary }}>NO TENES {kindAsText}</Text>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
};

export default AddRemoveMoney;
