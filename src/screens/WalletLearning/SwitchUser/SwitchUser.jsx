import Layout from '../../../components/Layout';
import { Image, ScrollView, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import { SCREEN_NAME } from '../../../constants';
import { getAllUsers } from '../../../dataAccess/User';
import MenuCard from '../../../components/MenuCard';
import { FontAwesome5 } from '@expo/vector-icons';
import { useUser } from '../../../context/MoneyContext';
import { colors, radii } from '../../../theme';

const SwitchUser = ({ navigation }) => {

  const [users, setUsers] = useState([]);

  const context = useUser();

  useEffect(() => {
    let cancel = false;
    async function doEffect() {
      const allUsers = await getAllUsers();
      if (!cancel)
        setUsers(allUsers);
    }

    doEffect();
    return () => { cancel = true;};

  }, []);

  async function handleClick(userId) {

    const selectedUser = users.find(u => u.id === userId);
    context.setCurrentUser(selectedUser);
    console.log(`Switched user name: ${selectedUser.name}`);
    if (!selectedUser.name) {
      navigation.navigate(SCREEN_NAME.PROFILE);
    } else {
      navigation.navigate(SCREEN_NAME.HOME);
    }
  }

  return (
    <Layout>
      <ScrollView contentContainerStyle={styles.list}>
        {users.map((elem) => (
          <MenuCard key={`entry_for_user_${elem.id}`} label={elem.name || `USUARIO ${elem.id}`} onPress={() => handleClick(elem.id)}>
            {elem.photo ? (
              <Image accessibilityRole="image" source={{ uri: elem.photo }} style={styles.photo} />
            ) : (
              <FontAwesome5 name="user-circle" size={34} color={colors.primary} />
            )}
          </MenuCard>
        ))}
      </ScrollView>
    </Layout>
  );
};

const styles = StyleSheet.create({
  list: {
    alignItems: 'center',
  },
  photo: {
    width: 44,
    height: 44,
    borderRadius: radii.pill,
  },
});

export default SwitchUser;
