import React from 'react';
import { View } from 'react-native';
import Text from '../../../components/Text';

import Layout from '../../../components/Layout';
import { SCREEN_NAME } from '../../../constants';
import { colors, layout } from '../../../theme';

import { styles } from './styles';
import Card from '../../../components/Card/Card';
import CardSection from '../../../components/Card/CardSection';
import { FontAwesome5 } from '@expo/vector-icons';
import CardText from '../../../components/Card/CardText';
import { styles as WalletStyles } from '../MyWallet/styles';
import { styles as wishesStyles } from '../WishesHome/styles';
const pkg = require('../../../../app.json');

const flexrow = { flex: 1, flexDirection: 'row', alignItems: 'center' };
const Information = ({ navigation }) => {
  return (
    <Layout>
      <View style={styles.container}>
        <View style={WalletStyles.container}>
          <Card containerStyle={layout.fill}>
            <CardSection
              onPress={() => navigation.navigate(SCREEN_NAME.ABOUT)}>
              <View style={flexrow}>
                <View style={wishesStyles.icon}>
                  <FontAwesome5
                    name={'info-circle'}
                    size={24}
                    color={colors.primary}
                  />
                </View>
                <CardText>SOBRE NOSOTROS</CardText>
              </View>
            </CardSection>
          </Card>
        </View>
        <View style={WalletStyles.container}>
          <Card containerStyle={layout.fill}>
            <CardSection
              onPress={() => navigation.navigate(SCREEN_NAME.SURVEY)}>
              <View style={flexrow}>
                <View style={wishesStyles.icon}>
                  <FontAwesome5
                    name={'edit'}
                    size={24}
                    color={colors.primary}
                  />
                </View>
                <CardText>ENCUESTA</CardText>
              </View>
            </CardSection>
          </Card>
        </View>
        <View style={WalletStyles.container}>
          <Card containerStyle={layout.fill}>
            <CardSection
              onPress={() => navigation.navigate(SCREEN_NAME.ONBOARDING_NAV)}>
              <View style={flexrow}>
                <View style={wishesStyles.icon}>
                  <FontAwesome5
                    name={'magic'}
                    size={24}
                    color={colors.primary}
                  />
                </View>
                <CardText>TOUR</CardText>
              </View>
            </CardSection>
          </Card>
        </View>
        <View style={{ ...styles.container, paddingHorizontal: 15 }}>
          <Text>Versión de la app: {pkg.expo.version}</Text>
        </View>
      </View>
    </Layout>
  );
};

export default Information;
