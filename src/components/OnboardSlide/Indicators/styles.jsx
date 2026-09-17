import { StyleSheet } from 'react-native';
import { colors, spacing, radii } from '../../../theme';

const styles = StyleSheet.create({
  indicator: {
    flex: 1,
    height: 10,
    backgroundColor: colors.accent,
    borderRadius: radii.xs,
    marginHorizontal: spacing.xs,
  },
  selected: {
    backgroundColor: colors.accent,
  },
  unSelected: {
    backgroundColor: colors.borderStrong,
  },
});

export default styles;
