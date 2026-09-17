import { StyleSheet } from 'react-native';

import { colors, spacing } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingBottom: spacing.lg,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.lg,
    borderRadius: 50,
    height: 80,
    width: 80,
    backgroundColor: colors.primarySoft,
  },
  button: {
    padding: spacing.lg,
  },
});
