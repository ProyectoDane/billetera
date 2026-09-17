import React from 'react';
import { FlatList, View, ActivityIndicator } from 'react-native';
import Text from '../../../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../../theme';

import ItemWish from '../MyWishes/components/ItemWish';

import { useGetWishes } from '../MyWishes/hooks/useGetWishes';
import { styles } from './styles';
import { savings } from '../../../mockData/deseos';

const WishesFulfilled = () => {
  const { wishes: wishesFulfilled, loading, doRefresh } = useGetWishes(true);
  const handleChange = () => doRefresh(Date.now());

  return !loading ? (
    <SafeAreaView style={styles.list} edges={['bottom', 'left', 'right']}>
      {wishesFulfilled.length > 0 ? (
        <FlatList
          data={wishesFulfilled}
          renderItem={({ item }) => (
            <ItemWish
              name={item.name}
              value={item.value}
              icon={item.icon}
              done={item.done}
              wishId={item.id}
              userId={item.userId}
              savings={savings}
              testID={`testId-itemWish-${item.id}`}
              onChange={handleChange}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
        />
      ) : (
        <View style={styles.withOutList}>
          <Text>AUN NO TIENES DESEOS CUMPLIDOS!</Text>
        </View>
      )}
    </SafeAreaView>
  ) : (
    <ActivityIndicator style={styles.spinner} size="large" color={colors.accent} />
  );
};

export default WishesFulfilled;
