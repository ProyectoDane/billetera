import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    fontFamily: 'Roboto',
    fontSize: 18,
    fontWeight: '700',
    color: '#1f4183',
    marginTop: 12,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Roboto',
    fontSize: 14,
    color: '#666',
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
    backgroundColor: '#f5f7fb',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e6edf8',
    marginBottom: 18,
  },
  pressableSensor: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  successBorder: {
    borderColor: '#23C66C',
  },
  progressArea: {
    width: '70%',
    alignItems: 'center',
  },
  progressBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: '#e9edf7',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#1f4183',
  },
  progressText: {
    fontFamily: 'Roboto',
    fontSize: 12,
    color: '#666',
  },
  errorText: {
    fontFamily: 'Roboto',
    fontSize: 12,
    color: '#C62828',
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
