import React from 'react';
import { ScrollView, View } from 'react-native';

import Layout from '../../../components/Layout';
import Card from '../../../components/Card/Card';
import CardSection from '../../../components/Card/CardSection';
import CardText from '../../../components/Card/CardText';
import CardCollapse from '../../../components/Card/CardCollapse';
import Amount from '../../../components/Amount/Amount';
import WalletCarousel from './WalletCarousel';
import SvgBills from './SvgBills';
import SvgCash from './SvgCash';
import { styles } from './styles';

const totalize = (list) => list.reduce((total, item) => total + item.amount * item.quantity, 0);
const withQuantity = (list) => list.filter((item) => item.quantity > 0);

const HoldingsScreen = ({ total, allBills, allCoins, Icon, label }) => {
  const bills = withQuantity(allBills);
  const coins = withQuantity(allCoins);
  return (
    <Layout>
      <ScrollView contentContainerStyle={styles.cardGroup}>
        <View style={styles.container}>
          <Card containerStyle={styles.cardContainer}>
            <CardSection>
              <View style={styles.row}>
                <Icon style={styles.icon} />
                <CardText>{label}</CardText>
              </View>
              <Amount>{total}</Amount>
            </CardSection>
          </Card>
        </View>
        <View style={[styles.container, styles.containerTight]}>
          <Card expandable>
            <CardSection>
              <View style={styles.row}>
                <SvgCash style={styles.icon} />
                <CardText>Billetes</CardText>
              </View>
              <Amount>{totalize(bills)}</Amount>
            </CardSection>
            <CardCollapse>
              <View style={styles.collapse}>
                <WalletCarousel moneyType="billetes" dataCarousel={bills} />
              </View>
            </CardCollapse>
          </Card>
        </View>
        <View style={[styles.container, styles.containerTight]}>
          <Card expandable>
            <CardSection>
              <View style={styles.row}>
                <SvgBills style={styles.icon} />
                <CardText>Monedas</CardText>
              </View>
              <Amount>{totalize(coins)}</Amount>
            </CardSection>
            <CardCollapse>
              <View style={styles.collapse}>
                <WalletCarousel moneyType="monedas" dataCarousel={coins} />
              </View>
            </CardCollapse>
          </Card>
        </View>
      </ScrollView>
    </Layout>
  );
};

export default HoldingsScreen;
