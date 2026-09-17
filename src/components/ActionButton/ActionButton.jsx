import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '../Text';
import { styles } from './styles';

/**
 * Botón reutilizable para acciones en toda la aplicación
 *
 * Variantes disponibles:
 * - 'primary': Fondo blanco, texto azul (COMENZAR con chevron)
 * - 'success': Fondo verde, texto blanco (COMENZAR con chevron)
 * - 'primary-full': Fondo azul, texto blanco (ENTENDIDO)
 * - 'help': Fondo azul, texto blanco (AYUDA con ícono check)
 * - 'outline': Borde azul, fondo blanco, texto azul (VOLVER AL PASO ANTERIOR)
 * - 'continue': Fondo azul, texto blanco (CONTINUAR con chevron)
 * - 'tertiary': Fondo gris claro, texto azul (nueva variante)
 *
 * Props:
 * - variant: Variante del botón
 * - text: Texto del botón
 * - onPress: Función a ejecutar al presionar
 * - disabled: Estado deshabilitado
 * - iconLeft: Componente de ícono a la izquierda del texto
 * - iconRight: Componente de ícono a la derecha del texto
 * - fullWidth: Si true, ocupa todo el ancho disponible; si false, ancho mínimo de 169px
 * - style: Estilos personalizados para el botón
 * - textStyle: Estilos personalizados para el texto
 */
const ActionButton = ({
  variant = 'primary',
  text = 'COMENZAR',
  onPress,
  disabled = false,
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  grow = false,
  style,
  textStyle,
  testID,
}) => {
  const buttonStyle = [
    styles.button,
    styles[`button_${variant}`],
    fullWidth ? styles.buttonFullWidth : styles.buttonMinWidth,
    grow && styles.buttonGrow,
    disabled && styles.buttonDisabled,
    style,  // Custom styles last to override
  ];

  const textStyles = [
    styles.text,
    styles[`text_${variant}`],
    disabled && styles.textDisabled,
    textStyle,  // Custom text styles last to override
  ];

  return (
    <TouchableOpacity
      testID={testID}
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      {iconLeft && <View style={styles.iconLeft}>{iconLeft}</View>}
      <Text
        style={textStyles}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.5}
      >
        {text}
      </Text>
      {iconRight && <View style={styles.iconRight}>{iconRight}</View>}
    </TouchableOpacity>
  );
};

export default ActionButton;
