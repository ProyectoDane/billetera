import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Text from '../Text';
import { useNavigation } from 'expo-router/react-navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeIcon from '../../../assets/v2-raw/home-icon.svg';
import { styles } from './styles';

/**
 * Header reutilizable para pantallas de módulos de aprendizaje
 *
 * Props:
 * - title: Título del header (ej: "PAGO DIGITAL", "MI BILLETERA")
 * - showBackButton: Muestra el botón de volver (default: true)
 * - showHomeButton: Muestra el botón de home (default: true)
 * - onBackPress: Callback personalizado para el botón volver (default: navigation.goBack())
 * - onHomePress: Callback personalizado para el botón home (default: navigation.navigate('Home'))
 * - onMenuPress: Si se provee, muestra un botón "⋯" (opciones) a la derecha, antes del botón home
 */
const Header = ({
  title = 'TÍTULO',
  showBackButton = true,
  showHomeButton = true,
  onBackPress,
  onHomePress,
  onMenuPress
}) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  const handleHomePress = () => {
    if (onHomePress) {
      onHomePress();
    } else {
      navigation.navigate('Home');
    }
  };

  return (
    <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
      <View style={styles.headerContent}>
        {showBackButton && (
          <TouchableOpacity
            onPress={handleBackPress}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
        )}

        <Text
          style={styles.headerTitle}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.85}
        >
          {title}
        </Text>

        {onMenuPress && (
          <TouchableOpacity
            onPress={onMenuPress}
            style={styles.menuButton}
            activeOpacity={0.7}
            accessibilityLabel="Opciones de la simulación"
          >
            <Text style={styles.menuIcon}>⋯</Text>
          </TouchableOpacity>
        )}

        {showHomeButton && (
          <TouchableOpacity
            onPress={handleHomePress}
            style={styles.homeButton}
            activeOpacity={0.7}
          >
            <HomeIcon width={18} height={18} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Header;
