import { colors as legacyColors } from '../constants/colors';

export const colors = {
  ...legacyColors,
  primaryBrand: legacyColors.menu2,
  textOnPrimary: legacyColors.white,
  textSecondary: legacyColors.darkGray,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
};

export const radii = {
  sm: 8,
  md: 16,
  pill: 50,
};

export const typography = {
  fontFamily: 'Roboto',
  fontFamilyMedium: 'Roboto-Medium',
  size: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 18,
  },
};
