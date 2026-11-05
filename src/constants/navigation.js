import { DefaultTheme } from '@react-navigation/native';
import { colors, typography } from '../theme';

export const appNavigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.white,
    card: colors.white,
  },
};

export const appNavigationScreenOptions = {
  headerStyle: { backgroundColor: colors.white },
  headerShadowVisible: false,
  headerTintColor: colors.textSecondary,
  headerTitleStyle: { fontWeight: typography.weight.regular, fontSize: typography.size.md },
  headerTitleAlign: 'center',
  headerBackButtonDisplayMode: 'minimal'
};
