import { StyleSheet } from 'react-native';
import { colors, shadows, spacing, radii } from '../../../theme';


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
    padding: spacing.xs,
    borderRadius: radii.xs,
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: 'solid',
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: colors.white,
    margin: spacing.lg,
    padding: spacing.xs,
    borderRadius: radii.xs,
    ...shadows.sm

  }
});
