import { StyleSheet } from 'react-native';
import { colors, shadows, typography, spacing } from '../../../theme';
import { bottomButtonContainer } from '../../../constants/styles';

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
    margin: 10,
    borderRadius: 10,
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
  bottomButtonContainer: {
    ...bottomButtonContainer
  },
});
