import { StyleSheet } from 'react-native';
import { colors, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  icon: {
    alignSelf: 'center',
    padding: 15,
    backgroundColor: colors.primarySoft,
    marginRight: spacing.xl,
    borderRadius: 50,
    aspectRatio: 1,
    overflow: 'visible'

  },
  container: {
    marginBottom: 10,
    flexDirection: 'row',
    width: '100%',
    padding: 10,
    // minHeight: 100,
  },
});
