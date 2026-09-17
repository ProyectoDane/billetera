import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

const styles = StyleSheet.create({
  indicatorContainer: {
    alignSelf: 'stretch',
    marginTop: spacing.lg,
    flexDirection: 'row',
    paddingHorizontal: spacing.xs ,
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
  slides: {
    flex: 1,
  },
  slidesContent: {
    alignItems: 'center',
  },
});

export default styles;
