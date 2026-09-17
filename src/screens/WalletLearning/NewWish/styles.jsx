import { StyleSheet } from 'react-native';
import { colors, shadows, typography } from '../../../theme';
import { bottomButtonContainer } from '../../../constants/styles';

export const styles = StyleSheet.create({
  newWishContainer: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    justifyContent: 'flex-start'
  },
  card: {
    paddingTop: 20,
    paddingBottom: 20,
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
    paddingBottom: 20,

  },
  bottomButtonContainer: {
    ...bottomButtonContainer
  },
});
