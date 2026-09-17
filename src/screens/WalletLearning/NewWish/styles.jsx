import { StyleSheet } from 'react-native';
import { colors, shadows, typography, spacing, radii } from '../../../theme';

export const styles = StyleSheet.create({
  newWishContainer: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    justifyContent: 'flex-start'
  },
  card: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
    paddingHorizontal: '5%',
    backgroundColor: colors.white,
    margin: spacing.md,
    borderRadius: radii.md,
    ...shadows.sm
  },
  form: {
    alignContent: 'center',
    justifyContent: 'center',

  },
  title: {
    textAlign: 'left',
    fontWeight: typography.weight.bold,
    fontSize: typography.size.xl,
    paddingBottom: spacing.xl,

  },
  body: {
    flex: 1,
  },
  keyboardPadding: {
    paddingBottom: 100,
  },
});
