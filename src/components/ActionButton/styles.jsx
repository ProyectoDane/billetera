import { StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';

export const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    paddingVertical: 5,
    paddingHorizontal: 20,
    minHeight: 34,
  },

  // Ancho del botón
  buttonMinWidth: {
    minWidth: 169,
    alignSelf: 'center',
  },
  buttonFullWidth: {
    width: '100%',
  },

  // Variante 'primary' - fondo blanco, texto azul
  button_primary: {
    backgroundColor: '#ffffff',
  },
  text_primary: {
    color: colors.primaryBrand,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.sm,
    fontWeight: '500',
    letterSpacing: 0,
  },

  // Variante 'success' - fondo verde, texto blanco
  button_success: {
    backgroundColor: '#26d496',
  },
  text_success: {
    color: '#ffffff',
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: '500',
    letterSpacing: 0,
  },

  // Variante 'primary-full' - fondo azul, texto blanco (ENTENDIDO)
  button_primaryFull: {
    backgroundColor: colors.primaryBrand,
  },
  text_primaryFull: {
    color: '#ffffff',
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: '500',
    letterSpacing: 0,
  },

  // Variante 'help' - fondo azul, texto blanco (AYUDA)
  button_help: {
    backgroundColor: colors.primaryBrand,
  },
  text_help: {
    color: '#ffffff',
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: '500',
    letterSpacing: 0,
  },

  // Variante 'outline' - borde azul, fondo blanco, texto azul
  button_outline: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: colors.primaryBrand,
  },
  text_outline: {
    color: colors.primaryBrand,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: '500',
    letterSpacing: 0,
  },

  // Variante 'tertiary' - fondo gris claro, texto azul
  button_tertiary: {
    backgroundColor: '#E8EEF2',
  },
  text_tertiary: {
    color: colors.primaryBrand,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: '500',
    letterSpacing: 0,
  },

  // Variante 'continue' - fondo azul, texto blanco (CONTINUAR)
  button_continue: {
    backgroundColor: colors.primaryBrand,
  },
  text_continue: {
    color: '#ffffff',
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: '500',
    letterSpacing: 0,
  },

  // Estados
  buttonDisabled: {
    opacity: 0.5,
  },
  textDisabled: {
    opacity: 0.5,
  },

  // Iconos
  iconLeft: {
    marginRight: 8,
    flexShrink: 0,
  },
  iconRight: {
    marginLeft: 8,
    flexShrink: 0,
  },

  text: {
    textAlign: 'center',
    flexShrink: 1,
  },
});
