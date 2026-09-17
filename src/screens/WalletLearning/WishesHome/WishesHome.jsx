import React from 'react';
import { ScrollView, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

import Layout from '../../../components/Layout';
import Text from '../../../components/Text';
import Card from '../../../components/Card/Card';
import CardSection from '../../../components/Card/CardSection';
import CardText from '../../../components/Card/CardText';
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
      <View style={styles.cardRow}>
        <Card containerStyle={styles.cardContainer}>
          <CardSection testID="wishes-home-my-wishes-card" onPress={() => navigation.navigate(NAVIGATION_TITLE.WISHES)}>
            <View style={styles.cardBody}>
              <View style={styles.icon}>
                <FontAwesome5 name="magic" size={24} color={colors.primary} />
              </View>
              <CardText style={styles.cardLabel}>MIS DESEOS</CardText>
            </View>
          </CardSection>
        </Card>
      </View>
      <View style={styles.cardRow}>
        <Card containerStyle={styles.cardContainer}>
          <CardSection testID="wishes-home-fulfilled-card" onPress={() => navigation.navigate(NAVIGATION_TITLE.WISHES_FULLFILLED)}>
            <View style={styles.cardBody}>
              <View style={styles.icon}>
                <FontAwesome5 name="grin-stars" size={24} color={colors.primary} />
              </View>
              <CardText style={styles.cardLabel}>MIS DESEOS CUMPLIDOS</CardText>
            </View>
          </CardSection>
        </Card>
      </View>
    </ScrollView>
  </Layout>
);

export default WishesHome;
