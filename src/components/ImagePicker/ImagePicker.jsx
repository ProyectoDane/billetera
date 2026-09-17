import React from 'react';
import { View, Alert, useWindowDimensions } from 'react-native';
import Text from '../Text';
import * as ImagePickerExpo from 'expo-image-picker';

import IconButton from '../IconButton';

import { labels } from '../../constants';
import { colors } from '../../theme';
import { styles } from './styles';

const ImagePicker = ({ setImage }) => {
  const pickImage = async () => {
    const permission =
            await ImagePickerExpo.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(labels.attention, labels.permissions.gallery);
      return;
    }

    const result = await ImagePickerExpo.launchImageLibraryAsync({
      mediaTypes: ImagePickerExpo.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePickerExpo.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(labels.attention, labels.permissions.camera);
      return;
    }

    const result = await ImagePickerExpo.launchCameraAsync();

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const size = useWindowDimensions().width > 360 ? 32 : 24;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CAMBIAR LA IMAGEN</Text>
      <View style={styles.actions}>
        <View>
          <IconButton
            icon="image"
            color={colors.white}
            sizeIcon={size}
            onPress={pickImage}
            backgroundColor={colors.primary}
          />
          <Text style={styles.text}>GALERÍA</Text>
        </View>
        <View>
          <IconButton
            icon="camera"
            color={colors.white}
            sizeIcon={size}
            onPress={takePhoto}
            backgroundColor={colors.primary}
          />
          <Text style={styles.text}>CÁMARA</Text>
        </View>
      </View>
    </View>
  );
};

export default ImagePicker;
