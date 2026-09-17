import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    fontFamily: 'Roboto',
    fontSize: 18,
    fontWeight: '700',
    color: colors.brand,
    marginTop: 12,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Roboto',
    fontSize: 14,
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
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.brandSoft,
    marginBottom: 18,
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
    fontFamily: 'Roboto',
    fontSize: 12,
    color: colors.textMuted,
  },
  errorText: {
    fontFamily: 'Roboto',
    fontSize: 12,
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
