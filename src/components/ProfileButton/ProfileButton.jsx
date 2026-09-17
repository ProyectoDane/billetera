import React from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from 'expo-router/react-navigation';
import { FontAwesome5 } from '@expo/vector-icons';

import { colors, radii, spacing } from '../../theme';
import { SCREEN_NAME } from '../../constants';
import { useUser } from '../../context/MoneyContext';

const ProfileButton = ({ sizeIcon = 24, colorIcon = colors.white }) => {
  const navigation = useNavigation();
  const route = useRoute();

  const { currentUser } = useUser();

  if (route.name === SCREEN_NAME.PROFILE) return null;

  return (
    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate(SCREEN_NAME.PROFILE)}>
      {currentUser.photo ? (
        <Image
          accessibilityRole="image"
          source={{ uri: currentUser.photo }}
          style={[styles.photo, { width: sizeIcon * 2, height: sizeIcon * 2 }]}
        />
      ) : (
        <FontAwesome5 name="user-alt" size={sizeIcon} color={colorIcon} accessibilityLabel="Boton de perfil" />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    minWidth: 44,
    minHeight: 44,
    paddingLeft: spacing.lg,
    justifyContent: 'center',
  },
  photo: {
    borderRadius: radii.pill,
    borderColor: colors.brand,
  },
});

export default ProfileButton;
