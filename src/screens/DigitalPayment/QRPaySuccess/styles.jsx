import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingTop: 40,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontFamily: 'Roboto',
    fontSize: 20,
    fontWeight: '700',
    color: '#1f4183',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: 'Roboto',
    fontSize: 14,
    fontWeight: '400',
    color: '#0c0c0c',
    textAlign: 'center',
    marginBottom: 8,
  },
  amount: {
    fontFamily: 'Roboto',
    fontSize: 28,
    fontWeight: '700',
    color: '#1f4183',
    textAlign: 'center',
    marginBottom: 8,
  },
  paymentMethod: {
    fontFamily: 'Roboto',
    fontSize: 13,
    fontWeight: '400',
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
  },
  buttonWrapper: {
    width: '100%',
    gap: 16,
  },
});

export default styles;
