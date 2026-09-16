import { useContext, useState, useEffect } from 'react';
import { useIsFocused } from 'expo-router/react-navigation';

import { getAllWish } from '../../../../dataAccess/Wish';
import { AddRemoveContext } from '../../AddRemove/AddRemoveContext';

export const useGetWishes = (fulfilled = false) => {
  const isFocused = useIsFocused();
  const { currentUser } = useContext(AddRemoveContext);
  const userId = currentUser?.id;
  const [refresh, doRefresh] = useState(true);
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getWishes = async () => {
      try {
        const data = await getAllWish(fulfilled, userId);
        setLoading(false);
        setWishes(data);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };
    getWishes();
  }, [isFocused, refresh, userId, fulfilled]);

  return { wishes, loading, doRefresh };
};
