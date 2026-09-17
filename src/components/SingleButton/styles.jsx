import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../theme';


export const styles = StyleSheet.create({
  baseBtn: {
    flexDirection: 'row',
    width: 175,
    height: 40,
    borderRadius: 3,
    alignSelf: 'center',
    justifyContent: 'center',
    // marginTop: spacing.xl,
    // marginBottom: spacing.xl,
    backgroundColor: colors.primary,
  },

  deseoBtn: {
    flexDirection: 'row',
    width: 175,
    height: 40,
    borderRadius: 3,
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
    backgroundColor: colors.warning,
  },
  icon: {
    marginLeft: spacing.xs,
    marginRight: spacing.xs,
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
