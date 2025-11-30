import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 12,
    fontFamily: 'Roboto',
    fontWeight: '500',
    color: '#0c0c0c',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  stepperWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  stepContainer: {
    alignItems: 'center',
    flex: 1,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  circleActive: {
    borderColor: '#22c55e',
    backgroundColor: '#22c55e',
  },
  circleCompleted: {
    borderColor: '#22c55e',
    backgroundColor: '#22c55e',
  },
  checkmark: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  label: {
    fontSize: 10,
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 14,
  },
  labelActive: {
    color: '#0c0c0c',
    fontWeight: '500',
  },
  connector: {
    height: 2,
    backgroundColor: '#d1d5db',
    marginTop: 11,
    flex: 0.5,
  },
  connectorCompleted: {
    backgroundColor: '#22c55e',
  },
});

export default styles;

