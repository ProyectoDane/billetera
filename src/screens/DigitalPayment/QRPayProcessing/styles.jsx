import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  title: {
    fontFamily: 'Roboto',
    fontSize: 18,
    fontWeight: '700',
    color: '#1f4183',
    textAlign: 'center',
    marginTop: 24,
  },
  subtitle: {
    fontFamily: 'Roboto',
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },
  spinnerWrapper: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
