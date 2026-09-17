import { StyleSheet } from 'react-native';

import { colors, spacing } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: spacing.lg,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 40,
    borderRadius: 50,
    height: 80,
    width: 80,
    backgroundColor: colors.primarySoft,
  },
  button: {
    padding: spacing.lg,
  },
});
