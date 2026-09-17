import { StyleSheet } from 'react-native';
import { typography, spacing } from '../../../theme';

const styles = StyleSheet.create({
  viewContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderRadius: 5
  },
  text: {
    paddingVertical: spacing.xl,
    fontWeight: typography.weight.bold,
    fontSize: typography.size.md,
    lineHeight: 15,
    letterSpacing: 1
  },
  icon: {
    paddingLeft: 13,
    alignSelf: 'center',
    textAlign: 'center',
  },
});

export default styles;
