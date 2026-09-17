import React from 'react';
import { ScrollView, View } from 'react-native';
import { colors, spacing } from '../../../theme';
// import { useNavigation } from '@react-navigation/native';

import Layout from '../../../components/Layout';
import { styles } from './styles';
import SvgWallet from '../HomeScreen/SvgWallet';
import SvgBills from './SvgBills';
import CardSection from '../../../components/Card/CardSection';
import Card from '../../../components/Card/Card';
import Amount from '../../../components/Amount/Amount';
import CardText from '../../../components/Card/CardText';
import CardCollapse from '../../../components/Card/CardCollapse';
import WalletCarousel from './WalletCarousel';
import SvgCash from './SvgCash';
import { useWalletMoney } from '../../../context/MoneyContext';

const totalize = (list) =>
  list.reduce((prevTotal, item) => {
    return prevTotal + item.amount * item.quantity;
  }, 0);

const withQuantity = (list) => list.filter((item) => item.quantity > 0);

export default function MyWallet() {
  const { totalMoneyWallet, initialBillsMoneyWallet, initialCoinsMoneyWallet } = useWalletMoney();
  const bills = withQuantity(initialBillsMoneyWallet);
  const coins = withQuantity(initialCoinsMoneyWallet);
  const totalBills = totalize(bills);
  const totalCoins = totalize(coins);
  const flexrow = { flex: 1, flexDirection: 'row', alignItems: 'center' };
  const svgicon = { width: 58, aspectRatio: 1 / 1, marginRight: spacing.md };
  return (
    <Layout>
      <ScrollView contentContainerStyle={styles.cardGroup}>
        <View style={styles.container}>
          <Card containerStyle={{ flex: 1 }}>
            <CardSection>
              <View style={flexrow}>
                <SvgWallet style={svgicon} />
                <CardText>En billetera</CardText>
              </View>
              <Amount>{totalMoneyWallet}</Amount>
            </CardSection>
          </Card>
        </View>
        <View style={[styles.container, { marginTop: -5 }]}>
          <Card expandable>
            <CardSection>
              <View style={flexrow}>
                <SvgCash style={svgicon} />
                <CardText>Billetes</CardText>
              </View>
              <Amount>{totalBills}</Amount>
            </CardSection>
            <CardCollapse>
              <View style={{ backgroundColor: colors.surface }}>
                <WalletCarousel moneyType="billetes" dataCarousel={bills} />
              </View>
            </CardCollapse>
          </Card>
        </View>
        <View style={[styles.container, { marginTop: -5 }]}>
          <Card expandable>
            <CardSection>
              <View style={flexrow}>
                <SvgBills style={svgicon} />
                <CardText>Monedas</CardText>
              </View>
              <Amount>{totalCoins}</Amount>
            </CardSection>
            <CardCollapse>
              <View style={{ backgroundColor: colors.surface }}>
                <WalletCarousel moneyType="monedas" dataCarousel={coins} />
              </View>
            </CardCollapse>
          </Card>
        </View>
      </ScrollView>
    </Layout>
  );
}
