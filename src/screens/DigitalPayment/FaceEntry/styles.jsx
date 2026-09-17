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
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.brandSoft,
    marginBottom: spacing.xl,
  },
  cameraWrapper: {
    width: '92%',
    aspectRatio: 0.9,
    maxHeight: 360,
    borderRadius: radii.lg,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.brandSoft,
    marginBottom: spacing.xl,
    backgroundColor: colors.black,
  },
  camera: {
    width: '100%',
    height: '100%',
  },
  overlayCircle: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    bottom: 12,
    borderRadius: radii.md,
    borderWidth: 3,
  },
  overlayIcon: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    alignSelf: 'center',
    top: '45%',
    marginTop: -48,
  },
  overlayRed: {
    borderColor: colors.danger,
  },
  overlayYellow: {
    borderColor: colors.warning,
  },
  overlayGreen: {
    borderColor: colors.success,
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
    width: '100%',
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
  cameraFallback: {
    backgroundColor: colors.black,
  },
  unavailable: {
    alignItems: 'center',
  },
  unavailableText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.sm,
    color: colors.textMuted,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  unavailableActions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
});
