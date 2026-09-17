import React from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import Text from '../../../../../components/Text';
import { colors } from '../../../../../theme';

import ItemWish from '../ItemWish';
import { styles } from './styles';
import { useGetWishes } from '../../hooks/useGetWishes';

const WishList = () => {
  const { wishes, loading, doRefresh } = useGetWishes();
  const handleChange = () => doRefresh(Date.now());

  return !loading ? (
    <View style={styles.list}>
      {wishes.length > 0 ? (
        <FlatList
          data={wishes}
          renderItem={({ item }) => (
            <ItemWish
              name={item.name}
              value={item.value}
              icon={item.icon}
              done={item.done}
              userId={item.userId}
              wishId={item.id}
              testID={`testId-itemWish-${item.id}`}
              onChange={handleChange}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
        />
      ) : (
        <View style={styles.withOutList}>
          <Text>¡NO TENES NINGUN DESEO, AGREGA UNO!</Text>
        </View>
      )}
    </View>
  ) : (
    <ActivityIndicator style={styles.spinner} size="large" color={colors.accent} />
  );
};

export default WishList;
