import React, { useEffect } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import { gradients } from '../../../theme';


import { SCREEN_NAME } from '../../../constants';
import { styles } from './styles';
import { getUserProgress } from '../../../dataAccess/User';
import { LinearGradient } from 'expo-linear-gradient';
import SvgCalculator from './SvgCalculator';
import SvgWishes from './SvgWishes';
import SvgInformation from './SvgInformation';
import SvgHome from './SvgHome';
import SvgHome2 from './SvgHome2';
import SvgWallet from './SvgWallet';
import SvgPiggyBank from './SvgPiggyBank';

import Card from '../../../components/Card/Card';
import CardSection from '../../../components/Card/CardSection';
import CardText from '../../../components/Card/CardText';
import Amount from '../../../components/Amount/Amount';
import CardActions from '../../../components/Card/CardActions';
import { appNavigationScreenOptions } from '../../../constants/navigation';
import { useWalletMoney, useSavingsMoney, useUser } from '../../../context/MoneyContext';

const HomeScreen = ({ navigation }) => {
  const { totalMoneyWallet } = useWalletMoney();
  const { totalMoneySavings } = useSavingsMoney();
  const { currentUser, hasPurchase } = useUser();

  useEffect(() => {
    const isDone = async () => {
      const { surveyDone: isSurveyDone, tourDone: isTourDone } = await getUserProgress(currentUser.id);

      if (!isTourDone) {
        navigation.navigate(SCREEN_NAME.INFORMATION_NAV, { screen: SCREEN_NAME.ONBOARDING_NAV });
      } else if (!isSurveyDone) {
        navigation.navigate(SCREEN_NAME.INFORMATION_NAV, {
          screen: SCREEN_NAME.SURVEY,
          params: { firstTime: true },
        });
      }
    };

    isDone();
  }, [currentUser.id]);

  useEffect(() => {
    const name = currentUser.name;
    if (name)
      navigation.setOptions({
        headerTitle: () => (
          <Text style={styles.greeting}>
            HOLA, <Text style={styles.greetingName}>{name}</Text>
          </Text>
        ),
      });
    else navigation.setOptions({ ...appNavigationScreenOptions, headerTitle: 'INICIO' });
  }, [currentUser]);

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerContainer}>
          <LinearGradient style={styles.hero} colors={gradients.heroCard}>
            <View style={styles.heroText}>
              <Text style={styles.headerTitle}>COMO PAGO</Text>
              <Text style={[styles.headerSubtitle, hasPurchase && styles.headerSubtitleHappy]}>APRENDE A USAR TU DINERO</Text>
            </View>
            {hasPurchase ? <HomeHappyImg /> : <HomeInitImg />}
          </LinearGradient>
        </View>
        <View style={styles.cardGroup}>
          <Card style={styles.cardPadding}>
            <CardSection testID="home-wallet-card" onPress={() => navigation.navigate(SCREEN_NAME.MY_WALLET)} style={styles.cardSection}>
              <View style={styles.flexRow}>
                <SvgWallet style={styles.cardIcon} />
                <CardText>Mi Billetera</CardText>
              </View>
              <Amount testID="home-wallet-amount">{totalMoneyWallet}</Amount>
            </CardSection>
            <CardActions>
              <TouchableOpacity
                testID="home-wallet-add-remove-button"
                style={styles.modifyBtn}
                onPress={() => navigation.navigate(SCREEN_NAME.ADD_REMOVE, { from: 'wallet' })}>
                <Text style={styles.btnText}>AGREGAR / QUITAR</Text>
              </TouchableOpacity>
              <TouchableOpacity
                testID="home-wallet-buy-button"
                style={styles.buyBtn}
                onPress={() => navigation.navigate(SCREEN_NAME.WALLET_BUY, { isWallet: true })}>
                <Text style={styles.btnText}>COMPRAR</Text>
              </TouchableOpacity>
            </CardActions>
          </Card>
          <Card style={styles.cardPadding}>
            <CardSection testID="home-savings-card" onPress={() => navigation.navigate(SCREEN_NAME.MY_SAVINGS)} style={styles.cardSection}>
              <View style={styles.flexRow}>
                <SvgPiggyBank style={styles.cardIcon} />
                <CardText>Mis Ahorros</CardText>
              </View>
              <Amount testID="home-savings-amount">{totalMoneySavings}</Amount>
            </CardSection>
            <CardActions>
              <TouchableOpacity
                testID="home-savings-add-remove-button"
                style={styles.modifyBtn}
                onPress={() => navigation.navigate(SCREEN_NAME.ADD_REMOVE_SAVINGS, { from: 'savings' })}>
                <Text style={styles.btnText}>AGREGAR / QUITAR</Text>
              </TouchableOpacity>
              <TouchableOpacity
                testID="home-savings-buy-button"
                style={styles.buyBtn}
                onPress={() => navigation.navigate(SCREEN_NAME.SAVINGS_BUY, { isWallet: false })}>
                <Text style={styles.btnText}>COMPRAR</Text>
              </TouchableOpacity>
            </CardActions>
          </Card>
        </View>
        <View style={styles.cardRow}>
          <Card>
            <CardSection testID="home-wishes-card" onPress={() => navigation.navigate(SCREEN_NAME.WISHES_NAV)} hideChevron>
              <View style={styles.flexCol}>
                <SvgWishes style={styles.bottomIcon} />
                <CardText style={styles.cardText} numberOfLines={1} adjustsFontSizeToFit>DESEOS</CardText>
              </View>
            </CardSection>
          </Card>
          <Card>
            <CardSection testID="home-calculator-card" onPress={() => navigation.navigate(SCREEN_NAME.CALCULATOR_NAV)} hideChevron>
              <View style={styles.flexCol}>
                <SvgCalculator style={styles.bottomIcon} />
                <CardText style={styles.cardText} numberOfLines={1} adjustsFontSizeToFit>CALCULADORA</CardText>
              </View>
            </CardSection>
          </Card>
          <Card>
            <CardSection testID="home-information-card" onPress={() => navigation.navigate(SCREEN_NAME.INFORMATION_NAV)} hideChevron>
              <View style={[styles.flexCol, styles.infoPadding]}>
                <SvgInformation style={styles.bottomIcon} />
                <CardText style={styles.cardText} numberOfLines={1} adjustsFontSizeToFit>INFORMACION</CardText>
              </View>
            </CardSection>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

export const HomeHappyImg = () => (
  <View style={styles.heroImage}>
    <SvgHome2 height={120} width={120} />
  </View>
);

export const HomeInitImg = () => (
  <View style={[styles.heroImage, styles.heroImageInit]}>
    <SvgHome width="200%" style={styles.square} />
  </View>
);
