import React from 'react';

import Layout from '../../../components/Layout';
import SingleButton from '../../../components/SingleButton';
import BottomActions from '../../../components/BottomActions';
import WishList from './components/WishList';

import { SCREEN_NAME } from '../../../constants';
import { styles } from './styles';
import { View } from 'react-native';
import Text from '../../../components/Text';

const MyWishes = ({ navigation }) => {
  const onPressHandle = () => {
    navigation.navigate(SCREEN_NAME.NEW_WISH);
  };

  return (
    <Layout>
      <View style={styles.myWishesContainer}>
        <View style={styles.wishTopTextLegend}>
          <Text style={styles.legend}>TUS AHORROS SIRVEN PARA PAGAR TUS DESEOS</Text>
        </View>
        <WishList />
        <BottomActions>
          <SingleButton testID="add-wish-button" label="AGREGAR DESEO" onPress={onPressHandle} fullWidth />
        </BottomActions>
      </View>
    </Layout>
  );
};

export default MyWishes;
