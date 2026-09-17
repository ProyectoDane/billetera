import { StyleSheet } from 'react-native';
import { colors, shadows, spacing } from '../../../theme';


export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
  },
  emptyPhoto: {
    borderWidth: 1,
    borderColor: colors.textMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centered: {
    alignSelf: 'center',
    textAlign: 'center',
  },
  name: {
    padding: 5,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: 'solid',
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: colors.white,
    margin: 15,
    padding: 5,
    borderRadius: 5,
    ...shadows.sm

  }
});
