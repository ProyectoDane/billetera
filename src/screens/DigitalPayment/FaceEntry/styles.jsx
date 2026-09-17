import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    marginTop: 12,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    color: colors.textMuted,
    marginBottom: 28,
    textAlign: 'center',
  },
  sensorContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 28,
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
    marginBottom: 18,
  },
  cameraWrapper: {
    width: '92%',
    height: 360,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.brandSoft,
    marginBottom: 18,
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
    borderRadius: 12,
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
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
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
    marginTop: 8,
  },
  buttonWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingTop: 12,
  },
  centeredButtonWrapper: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 12,
  },
});
