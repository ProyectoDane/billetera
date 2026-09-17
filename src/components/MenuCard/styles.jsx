import { StyleSheet } from 'react-native';
import { colors, radii, shadows, spacing } from '../../theme';

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    width: '100%',
    minHeight: 100,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  card: {
    flex: 1,
  },
  body: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    alignSelf: 'center',
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
    marginRight: spacing.xl,
    borderRadius: radii.pill,
  },
  label: {
    flex: 1,
  },
});
