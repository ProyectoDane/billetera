import React from 'react';
import { Image, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from 'expo-router/react-navigation';
import { FontAwesome5 } from '@expo/vector-icons';

import { colors, SCREEN_NAME } from '../../constants';
import { useUser } from '../../context/MoneyContext';

const ProfileButton = ({ sizeIcon = 24, colorIcon = 'white' }) => {
  const navigation = useNavigation();
  const route = useRoute();

  const { currentUser } = useUser();

  if (route.name === SCREEN_NAME.PROFILE) return null;

  return (
    <TouchableOpacity onPress={() => navigation.navigate(SCREEN_NAME.PROFILE)}>
      {currentUser.photo ? (
        <Image
          accessibilityRole="image"
          source={{ uri: currentUser.photo }}
          style={{
            width: sizeIcon * 2,
            height: sizeIcon * 2,
            borderRadius: 35,
            marginLeft: 5,
            borderColor: colors.menu2,
          }}
        />
      ) : (
        <FontAwesome5
          name="user-alt"
          size={sizeIcon}
          style={{ paddingLeft: 22, color: colorIcon }}
          accessibilityLabel="Boton de perfil"
        />
      )}
    </TouchableOpacity>
  );
};

export default ProfileButton;
