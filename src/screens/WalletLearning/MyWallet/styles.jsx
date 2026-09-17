import { StyleSheet } from 'react-native';
import { colors, shadows, typography } from '../../../theme';

const shadow2 = {
  shadowColor: colors.overlay,
  shadowOpacity: 0.5,
  elevation: 3,
  shadowRadius: 3,
  shadowOffset: { width: 4, height: 4 },
};

export const styles = StyleSheet.create({
  cardGroup: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  container: {
    marginBottom: 10,
    flexDirection: 'row',
    width: '100%',
    minHeight: 100,
    ...shadows.sm
  },

  btnText: {
    fontWeight: typography.weight.bold,
    color: colors.textOnBrand,
  },
  shadow2: { ...shadow2 },
});
