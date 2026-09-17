import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

export const styles = StyleSheet.create({
  scene: {
    flex: 1,
  },
  tabLabel: {
    // backgroundColor: colors.danger
    color: colors.textSecondary,
  },
  tabStyle: {
    flex: 1,
    flexDirection: 'row',
  },
  indicatorStyle: {
    backgroundColor: colors.highlightSoft,
    height: 3,
  }
});
