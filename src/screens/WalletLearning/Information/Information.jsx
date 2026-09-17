import React from 'react';
import { View } from 'react-native';

import Layout from '../../../components/Layout';
import Text from '../../../components/Text';
import MenuCard from '../../../components/MenuCard';
import { SCREEN_NAME } from '../../../constants';
import { styles } from './styles';

const pkg = require('../../../../app.json');

const Information = ({ navigation }) => (
  <Layout>
    <View style={styles.container}>
      <MenuCard icon="info-circle" label="SOBRE NOSOTROS" onPress={() => navigation.navigate(SCREEN_NAME.ABOUT)} />
      <MenuCard icon="edit" label="ENCUESTA" onPress={() => navigation.navigate(SCREEN_NAME.SURVEY)} />
      <MenuCard icon="magic" label="TOUR" onPress={() => navigation.navigate(SCREEN_NAME.ONBOARDING_NAV)} />
      <Text style={styles.version}>Versión de la app: {pkg.expo.version}</Text>
    </View>
  </Layout>
);

export default Information;
