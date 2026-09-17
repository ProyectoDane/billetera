import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xxl,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    color: colors.textMuted,
    marginBottom: spacing.xxxl,
    textAlign: 'center',
  },
  sensorContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: spacing.xxxl,
  },
  fingerprintCircle: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.brandSoft,
    marginBottom: spacing.xl,
  },
  pressableSensor: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  successBorder: {
    borderColor: colors.success,
  },
  progressArea: {
    width: '70%',
    alignItems: 'center',
  },
  progressBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: colors.brandSoft,
    borderRadius: radii.sm,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.brand,
  },
  progressText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  errorText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.sm,
    color: colors.danger,
    marginTop: spacing.sm,
  },
  buttonWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingTop: spacing.md,
  },
  centeredButtonWrapper: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: spacing.md,
  },
});
