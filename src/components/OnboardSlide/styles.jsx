import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

const styles = StyleSheet.create({
  indicatorContainer: {
    alignSelf: 'stretch',
    marginTop: 15,
    flexDirection: 'row',
    paddingHorizontal: 5 ,
    flexBasis: 20,
    flexGrow: 0,
    flexShrink: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  actions: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  gap: {
    marginTop: spacing.md,
  },
});

export default styles;
