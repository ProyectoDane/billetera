import React from 'react';
import { ScrollView, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

import Layout from '../../../components/Layout';
import Text from '../../../components/Text';
import MenuCard from '../../../components/MenuCard';
import { NAVIGATION_TITLE } from '../../../constants';
import { colors } from '../../../theme';
import { styles } from './styles';

const WishesHome = ({ navigation }) => (
  <Layout>
    <ScrollView contentContainerStyle={styles.list}>
      <View style={styles.tip}>
        <FontAwesome5 name="info-circle" size={24} color={colors.primary} style={styles.tipIcon} />
        <Text style={styles.tipText}>TUS AHORROS SIRVEN PARA PAGAR TUS DESEOS</Text>
      </View>
      <MenuCard testID="wishes-home-my-wishes-card" icon="magic" label="MIS DESEOS" onPress={() => navigation.navigate(NAVIGATION_TITLE.WISHES)} />
      <MenuCard
        testID="wishes-home-fulfilled-card"
        icon="grin-stars"
        label="MIS DESEOS CUMPLIDOS"
        onPress={() => navigation.navigate(NAVIGATION_TITLE.WISHES_FULLFILLED)}
      />
    </ScrollView>
  </Layout>
);

export default WishesHome;
