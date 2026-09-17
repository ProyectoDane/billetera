import { StyleSheet } from 'react-native';
import { colors, shadows, typography, spacing } from '../../../theme';


export const styles = StyleSheet.create({
  whiteContainer: {
    backgroundColor: colors.white,
  }, container: {
    flex: 1,
    marginHorizontal: 10,
    backgroundColor: colors.white,
    borderRadius: 15,
    paddingVertical: spacing.xl,
    marginBottom: spacing.xl,
    paddingHorizontal: 15,
    marginVertical: 10,
    ...shadows.sm,
  }, imageContainer: {
    marginVertical: 10, alignContent: 'center', justifyContent: 'center',
  }, title: {
    marginTop: 0, marginBottom: 10
  }, version: {
    marginTop: spacing.xl,
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: typography.size.sm,
  }
});
