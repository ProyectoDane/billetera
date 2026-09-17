import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../theme';

export const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xl,
    minHeight: 48,
  },

  // Ancho del botón
  buttonMinWidth: {
    minWidth: 120,
    flexShrink: 1,
    alignSelf: 'center',
  },
  buttonGrow: {
    flex: 1,
  },
  buttonFullWidth: {
    width: '100%',
  },

  // Variante 'primary' - fondo blanco, texto azul
  button_primary: {
    backgroundColor: colors.surface,
  },
  text_primary: {
    color: colors.brand,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    letterSpacing: 0,
  },

  // Variante 'success' - fondo verde, texto blanco
  button_success: {
    backgroundColor: colors.success,
  },
  text_success: {
    color: colors.textOnBrand,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    letterSpacing: 0,
  },

  // Variante 'primary-full' - fondo azul, texto blanco (ENTENDIDO)
  button_primaryFull: {
    backgroundColor: colors.brand,
  },
  text_primaryFull: {
    color: colors.textOnBrand,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    letterSpacing: 0,
  },

  // Variante 'help' - fondo azul, texto blanco (AYUDA)
  button_help: {
    backgroundColor: colors.brand,
  },
  text_help: {
    color: colors.textOnBrand,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    letterSpacing: 0,
  },

  // Variante 'outline' - borde azul, fondo blanco, texto azul
  button_outline: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.brand,
  },
  text_outline: {
    color: colors.brand,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    letterSpacing: 0,
  },

  // Variante 'tertiary' - fondo gris claro, texto azul
  button_tertiary: {
    backgroundColor: colors.brandSoft,
  },
  text_tertiary: {
    color: colors.brand,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    letterSpacing: 0,
  },

  // Variante 'continue' - fondo azul, texto blanco (CONTINUAR)
  button_continue: {
    backgroundColor: colors.brand,
  },
  text_continue: {
    color: colors.textOnBrand,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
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
    marginRight: spacing.sm,
    flexShrink: 0,
  },
  iconRight: {
    marginLeft: spacing.sm,
    flexShrink: 0,
  },

  text: {
    textAlign: 'center',
    flexShrink: 1,
  },
});
