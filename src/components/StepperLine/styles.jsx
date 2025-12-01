import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  title: {
    fontSize: 14,
    color: '#0c0c0c',
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  labelsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  labelText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  labelTextActive: {
    color: '#0c0c0c',
    fontWeight: '700',
  },
  labelTextPastStep: {
    color: '#0c0c0c',
  },
  stepperWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepItem: {
    zIndex: 2,
  },
  lineContainer: {
    flex: 1,
    height: 2,
    position: 'relative',
    overflow: 'hidden',
  },
  lineBackground: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: '#CED4DA',
  },
  lineProgress: {
    position: 'absolute',
    height: 2,
    backgroundColor: '#10b981',
    zIndex: 1,
  },
  labelContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkContainer: {
    position: 'absolute',
    left: 3,
    bottom: 3,
    zIndex: 3,
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#CED4DA',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  circleActive: {
    borderColor: '#10b981',
  },
  circleCompleted: {
    borderColor: '#10b981',
    backgroundColor: '#10b981',
  },
  innerDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#CED4DA',
  },
  innerDotActive: {
    backgroundColor: '#10b981',
  },
  innerDotCompleted: {
    backgroundColor: '#ffffff',
  },
});

export default styles;
