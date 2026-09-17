import { StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';


export const styles = StyleSheet.create({
  baseBtn: {
    flexDirection: 'row',
    width: 175,
    height: 40,
    borderRadius: 3,
    alignSelf: 'center',
    justifyContent: 'center',
    // marginTop: 20,
    // marginBottom: 20,
    backgroundColor: colors.primary,
  },

  deseoBtn: {
    flexDirection: 'row',
    width: 175,
    height: 40,
    borderRadius: 3,
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 20,
    backgroundColor: colors.warning,
  },
  icon: {
    marginLeft: 4,
    marginRight: 4,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'

  },
  text: {
    fontWeight: typography.weight.bold,
    fontSize: typography.size.md,
    color: colors.white,
    textAlign: 'center',
  },
});
