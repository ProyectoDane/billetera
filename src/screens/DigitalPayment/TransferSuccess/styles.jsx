import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 40,
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#1f4183',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Roboto',
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },
  amount: {
    fontSize: 32,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
    marginTop: 16,
  },
  buttonWrapper: {
    marginTop: 40,
    width: '100%',
    gap: 12,
  },
});
