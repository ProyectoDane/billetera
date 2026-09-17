import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

const styles = StyleSheet.create({
  indicator: {
    flex: 1,
    height: 10,
    backgroundColor: colors.accent,
    borderRadius: 3,
    marginHorizontal: 5,
  },
  selected: {
    backgroundColor: colors.accent,
  },
  unSelected: {
    backgroundColor: colors.borderStrong,
  },
});

export default styles;
