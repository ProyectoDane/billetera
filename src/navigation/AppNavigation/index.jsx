import React from 'react';
import { createStackNavigator } from 'expo-router/build/react-navigation/stack';
import { NavigationContainer } from 'expo-router/react-navigation';

import Home from '../../screens/Home';
import ModeSelection from '../../screens/DigitalPayment/ModeSelection';
import MethodSelection from '../../screens/DigitalPayment/MethodSelection';
import MethodInfo from '../../screens/DigitalPayment/MethodInfo';
import PinEntry from '../../screens/DigitalPayment/PinEntry';
import PatternEntry from '../../screens/DigitalPayment/PatternEntry';
import FingerprintEntry from '../../screens/DigitalPayment/FingerprintEntry';
import FaceEntry from '../../screens/DigitalPayment/FaceEntry';
import PaymentMethodSelection from '../../screens/DigitalPayment/PaymentMethodSelection';
import PracticeNavigation from '../../screens/DigitalPayment/Practice';
import QRPaymentFlow from '../../screens/DigitalPayment/QRPaymentFlow';
import TransferPaymentFlow from '../../screens/DigitalPayment/TransferPaymentFlow';
import QRPayFlowSelection from '../../screens/DigitalPayment/QRPayFlowSelection';
import QRPayScan from '../../screens/DigitalPayment/QRPayScan';
import QRPayMerchant from '../../screens/DigitalPayment/QRPayMerchant';
import QRPayPaymentSource from '../../screens/DigitalPayment/QRPayPaymentSource';
import QRPayProcessing from '../../screens/DigitalPayment/QRPayProcessing';
import QRPayConfirmation from '../../screens/DigitalPayment/QRPayConfirmation';
import QRPaySuccess from '../../screens/DigitalPayment/QRPaySuccess';
import TransferAliasEntry from '../../screens/DigitalPayment/TransferAliasEntry';
import TransferRecipient from '../../screens/DigitalPayment/TransferRecipient';
import TransferAmount from '../../screens/DigitalPayment/TransferAmount';
import TransferPaymentSource from '../../screens/DigitalPayment/TransferPaymentSource';
import TransferConfirmation from '../../screens/DigitalPayment/TransferConfirmation';
import TransferProcessing from '../../screens/DigitalPayment/TransferProcessing';
import TransferSuccess from '../../screens/DigitalPayment/TransferSuccess';
import PaymentSimulationSettings from '../../screens/DigitalPayment/PaymentSimulationSettings';
import HomeScreen from '../../screens/WalletLearning/HomeScreen';
import Calculator from '../../screens/WalletLearning/Calculator';
import MyWallet from '../../screens/WalletLearning/MyWallet';
import MyWishes from '../../screens/WalletLearning/MyWishes';
import MySavings from '../../screens/WalletLearning/MySavings';
import Profile from '../../screens/WalletLearning/Profile';
import SwitchUser from "../../screens/WalletLearning/SwitchUser";
import NewWish from '../../screens/WalletLearning/NewWish';
import WishesHome from '../../screens/WalletLearning/WishesHome';
import ProfileButton from '../../components/ProfileButton';
import Survey from '../../screens/WalletLearning/Survey/Survey';
import About from '../../screens/WalletLearning/About/About';
import Information from '../../screens/WalletLearning/Information';
import HowToUseApp from '../../screens/WalletLearning/HowToUseApp';
import SignLanguage from '../../screens/WalletLearning/SignLanguage';
import WishesFulfilled from '../../screens/WalletLearning/WishesFulfilled';
import NavTitle from '../../components/NavTitle';
import WalletBuy from '../../screens/WalletLearning/Buy/WalletBuy';
import SavingsBuy from '../../screens/WalletLearning/Buy/SavingsBuy';
import SavingsManualPayment from '../../screens/WalletLearning/AddRemove/SavingsManualPayment';
import { AddRemoveWallet, AddRemoveSavings } from '../../screens/WalletLearning/AddRemove/AddRemoveMoneyV2';
import WalletManualPayment from '../../screens/WalletLearning/AddRemove/WalletManualPayment/WalletManualPayment'
import Onboarding from '../../screens/WalletLearning/Onboarding'
import LoadingScreen from '../../screens/WalletLearning/HomeScreen/LoadingScreen';

import SvgChevron from '../../components/CustomButton/SvgChevron';
import { colors, NAVIGATION_TITLE, SCREEN_NAME } from '../../constants';
import { TouchableOpacity } from 'react-native-gesture-handler';
import {appNavigationScreenOptions} from "../../constants/navigation";

const HomeStack = createStackNavigator();
const MyWishesStack = createStackNavigator();
const InformationStack = createStackNavigator();

const HomeNavigation = () => {
  const forFade = ({ current }) => ({
    cardStyle: {
      opacity: current.progress,
    },
  });
  return (
    <HomeStack.Navigator
      initialRouteName={SCREEN_NAME.HOME}
      detachInactiveScreens={false}
      screenOptions={({ route }) => ({
          ...appNavigationScreenOptions,
        headerLeft: ({ canGoBack, onPress }) => {
          if (route.name === SCREEN_NAME.HOME) return <ProfileButton sizeIcon={18} colorIcon={colors.newBlack} />;
          else if (canGoBack) {
            return (
              <TouchableOpacity onPress={onPress} style={{ padding: 15 }}>
                <SvgChevron style={{ width: 16, height: 16, transform: [{ rotate: '180deg' }], marginLeft: 0 }} />
              </TouchableOpacity>
            );
          }
        },
      })}>
      <HomeStack.Screen
        name={SCREEN_NAME.HOME}
        component={Home}
        options={{
            headerShown: false,
            cardStyleInterpolator: forFade,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.DIGITAL_PAYMENT}
        component={ModeSelection}
        options={{
            headerShown: false,
            cardStyleInterpolator: forFade,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.METHOD_SELECTION}
        component={MethodSelection}
        options={{
            headerShown: false,
            cardStyleInterpolator: forFade,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.METHOD_INFO}
        component={MethodInfo}
        options={{
            headerShown: false,
            cardStyleInterpolator: forFade,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.PIN_ENTRY}
        component={PinEntry}
        options={{
            headerShown: false,
            cardStyleInterpolator: forFade,
        }}
      />
        <HomeStack.Screen
          name={SCREEN_NAME.PATTERN_ENTRY}
          component={PatternEntry}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.FINGERPRINT_ENTRY}
          component={FingerprintEntry}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.FACE_ENTRY}
          component={FaceEntry}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.PAYMENT_METHOD_SELECTION}
          component={PaymentMethodSelection}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.PRACTICE_NAVIGATION}
          component={PracticeNavigation}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.QR_PAYMENT_FLOW}
          component={QRPaymentFlow}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.TRANSFER_PAYMENT_FLOW}
          component={TransferPaymentFlow}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.QR_PAY_FLOW_SELECTION}
          component={QRPayFlowSelection}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.QR_PAY_SCAN}
          component={QRPayScan}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.QR_PAY_MERCHANT}
          component={QRPayMerchant}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.QR_PAY_PAYMENT_SOURCE}
          component={QRPayPaymentSource}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.QR_PAY_PROCESSING}
          component={QRPayProcessing}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.QR_PAY_CONFIRMATION}
          component={QRPayConfirmation}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.QR_PAY_SUCCESS}
          component={QRPaySuccess}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.TRANSFER_ALIAS_ENTRY}
          component={TransferAliasEntry}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.TRANSFER_RECIPIENT}
          component={TransferRecipient}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.TRANSFER_AMOUNT}
          component={TransferAmount}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.TRANSFER_PAYMENT_SOURCE}
          component={TransferPaymentSource}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.TRANSFER_CONFIRMATION}
          component={TransferConfirmation}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.TRANSFER_PROCESSING}
          component={TransferProcessing}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.TRANSFER_SUCCESS}
          component={TransferSuccess}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
        <HomeStack.Screen
          name={SCREEN_NAME.PAYMENT_SIMULATION_SETTINGS}
          component={PaymentSimulationSettings}
          options={{
              headerShown: false,
              cardStyleInterpolator: forFade,
          }}
        />
      <HomeStack.Screen
        name={SCREEN_NAME.WALLET_LEARNING_HOME}
        component={HomeScreen}
        options={{
            headerTitle: 'APRENDÉ A USAR TU DINERO',
            cardStyleInterpolator: forFade,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.MY_WALLET}
        component={MyWallet}
        options={{
          headerTitle: NAVIGATION_TITLE.MY_WALLET,
        }}
      />
        <HomeStack.Screen
        name={SCREEN_NAME.LOADING}
        component={LoadingScreen}
        options={{
          headerTitle: '',
            headerLeft: ()=> null,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.MY_SAVINGS}
        component={MySavings}
        options={{
          title: NAVIGATION_TITLE.MY_SAVINGS,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.WALLET_BUY}
        component={WalletBuy}
        options={{
          headerTitle: () => <NavTitle title={NAVIGATION_TITLE.WALLET_BUY} iconName={'wallet'} />,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.SAVINGS_BUY}
        component={SavingsBuy}
        options={{
          headerTitle: () => <NavTitle title={NAVIGATION_TITLE.SAVINGS_BUY} iconName={'piggy-bank'} />,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.ADD_REMOVE}
        component={MoneyTab}
        options={{
          headerTitle: () => <NavTitle title={NAVIGATION_TITLE.ADD_REMOVE_WALLET} iconName={'wallet'} />,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.ADD_REMOVE_SAVINGS}
        component={MoneyTabSavings}
        options={{
          headerTitle: () => <NavTitle title={NAVIGATION_TITLE.ADD_REMOVE_SAVINGS} iconName={'piggy-bank'} />,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.WALLET_MANUAL_PAYMENT}
        component={ManualMoneyTab}
        options={{
          headerTitle: () => <NavTitle title={NAVIGATION_TITLE.WALLET_MANUAL_PAYMENT} iconName={'wallet'} />,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.SAVINGS_MANUAL_PAYMENT}
        component={ManualMoneyTabSavings}
        options={{
          headerTitle: () => <NavTitle title={NAVIGATION_TITLE.SAVINGS_MANUAL_PAYMENT}  iconName={'piggy-bank'} />,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.PROFILE}
        component={Profile}
        options={{
          title: NAVIGATION_TITLE.PROFILE,
        }}
      />
        <HomeStack.Screen
        name={SCREEN_NAME.SWITCH_USER}
        component={SwitchUser}
        options={{
          title: NAVIGATION_TITLE.SWITCH_USER,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.CALCULATOR_NAV}
        component={Calculator}
        options={{
          // headerShown: false,
          title: NAVIGATION_TITLE.CALCULATOR,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.WISHES_NAV}
        component={MyWishesNavigation}
        options={{
          headerShown: false,
          title: NAVIGATION_TITLE.WISHES,
        }}
      />
      <HomeStack.Screen
        name={SCREEN_NAME.INFORMATION_NAV}
        component={InformationNavigation}
        options={{
          headerShown: false,
          title: NAVIGATION_TITLE.INFO,
        }}
      />
    </HomeStack.Navigator>
  );
};

const MyWishesNavigation = () => (
  <MyWishesStack.Navigator
    initialRouteName={SCREEN_NAME.MY_WISHES_HOME}
    screenOptions={{...appNavigationScreenOptions}}>
      <MyWishesStack.Screen
          name={SCREEN_NAME.MY_WISHES_HOME}
          component={WishesHome}
          options={{
              title: NAVIGATION_TITLE.MY_WISHES,
          }}
      />
      <MyWishesStack.Screen
          name={NAVIGATION_TITLE.WISHES}
          component={MyWishes}
          options={{
              title: NAVIGATION_TITLE.MY_WISHES,
          }}
      />
      <MyWishesStack.Screen name={NAVIGATION_TITLE.WISHES_FULLFILLED}
                            component={WishesFulfilled}
                            options={{
                                title: NAVIGATION_TITLE.WISHES_FULLFILLED,
                            }}/>
    <MyWishesStack.Screen
      name={SCREEN_NAME.NEW_WISH}
      component={NewWish}
      options={({ route }) => ({
        title: route.params ? NAVIGATION_TITLE.EDIT_WISH : NAVIGATION_TITLE.NEW_WISH,
      })}
    />
    <MyWishesStack.Screen
      name={SCREEN_NAME.WISHES_FULLFILLED}
      component={WishesFulfilled}
      options={{
        title: NAVIGATION_TITLE.WISHES_FULLFILLED,
      }}
    />
  </MyWishesStack.Navigator>
);

const ManualMoneyTab = ({ navigation }) => <WalletManualPayment navigation={navigation} />;

const ManualMoneyTabSavings = ({ navigation }) => <SavingsManualPayment navigation={navigation} />;

const MoneyTab = ({ navigation }) => <AddRemoveWallet navigation={navigation} />;

const MoneyTabSavings = ({ navigation }) => <AddRemoveSavings navigation={navigation} />;

const InformationNavigation = () => (
  <InformationStack.Navigator
    initialRouteName={SCREEN_NAME.INFORMATION}
    screenOptions={{...appNavigationScreenOptions}}>
    <InformationStack.Screen
      name={SCREEN_NAME.INFORMATION}
      component={Information}
      options={{
        title: NAVIGATION_TITLE.INFO,
      }}
    />
    <InformationStack.Screen
      name={SCREEN_NAME.ONBOARDING_NAV}
      component={Onboarding}
      options={{
        headerShown: false
      }}
    />
    <InformationStack.Screen
      name={SCREEN_NAME.PROFILE}
      component={Profile}
      options={{
        title: NAVIGATION_TITLE.PROFILE,
      }}
    />
    <InformationStack.Screen
      name={SCREEN_NAME.SIGN_LANGUAGE}
      component={SignLanguage}
      options={{
        title: NAVIGATION_TITLE.SIGN_LANGUAGE,
      }}
    />
    <InformationStack.Screen
      name={SCREEN_NAME.ABOUT}
      component={About}
      options={{
        title: NAVIGATION_TITLE.ABOUT,
      }}
    />
    <InformationStack.Screen
      name={SCREEN_NAME.HOW_TO_USE_APP}
      component={HowToUseApp}
      options={{
        title: NAVIGATION_TITLE.HOW_TO_USE_APP,
      }}
    />
    <InformationStack.Screen
      name={SCREEN_NAME.SURVEY}
      component={Survey}
      options={{
        title: NAVIGATION_TITLE.SURVEY,
      }}
    />
  </InformationStack.Navigator>
);

const AppNavigation = () => {
  return (
    <NavigationContainer>
      <HomeNavigation />
    </NavigationContainer>
  );
};

export default AppNavigation;
