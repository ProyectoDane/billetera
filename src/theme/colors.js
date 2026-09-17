import { palette } from './palette';

export const colors = {
  brand: palette.navy700,
  brandDark: palette.navy900,
  brandLight: palette.navy500,
  brandSoft: palette.navy100,
  brandTint: palette.navy700Alpha20,

  primary: palette.blue500,
  primarySoft: palette.blue100,
  info: palette.blue400,
  accent: palette.blue300,
  accentSoft: palette.cyan300,
  savings: palette.green400,
  highlight: palette.orange500,
  highlightSoft: palette.orange400,

  success: palette.green500,
  successSoft: palette.green100,
  danger: palette.red500,
  dangerStrong: palette.red400,
  dangerSoft: palette.red100,
  warning: palette.amber500,
  warningStrong: palette.orange500,

  text: palette.ink,
  textSecondary: palette.charcoal,
  textMuted: palette.gray700,
  textSubtle: palette.gray500,
  textOnBrand: palette.white,
  textOnBrandMuted: palette.whiteAlpha80,
  placeholder: palette.gray400,
  disabled: palette.gray500,

  surface: palette.white,
  surfaceMuted: palette.gray50,
  surfaceTranslucent: palette.whiteAlpha90,
  divider: palette.gray100,
  border: palette.gray200,
  borderStrong: palette.gray300,

  overlay: palette.blackAlpha50,
  overlaySoft: palette.blackAlpha20,

  white: palette.white,
  black: palette.black,
  transparent: palette.transparent,
};

export const gradients = {
  heroCard: [palette.brandAlpha20, palette.brandAlpha6],
  successCard: [palette.gray100, palette.green500],
  skyCard: [palette.sky100, palette.sky200],
  sourceWallet: [palette.blue300, palette.navy900],
  sourceCredit: [palette.amber500, palette.orange400],
  sourceDebit: [palette.navy900, palette.navy700],
  sourceCash: [palette.red700, palette.red400],
};
