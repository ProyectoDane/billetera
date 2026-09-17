import { StyleSheet } from 'react-native';
import { typography } from '../../../theme';

const styles = StyleSheet.create({
  viewContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderRadius: 5
  },
  text: {
    paddingVertical: 20,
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
