import { DefaultTheme } from 'expo-router/react-navigation';
import { colors } from '../theme';

export const appNavigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.white,
    card: colors.white,
  },
};

export const appNavigationScreenOptions = {
  headerStyle: { backgroundColor: colors.white,
    elevation: 0,
    borderWidth: 0,
    shadowOpacity: 0,
    borderBottomColor: colors.white },
  headerTintColor: colors.textSecondary,
  headerTitleStyle: { fontWeight: 'normal', fontSize: 14 },
  headerTitleAlign: 'center',
  headerBackTitle: ' '
};
