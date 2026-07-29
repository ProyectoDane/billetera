import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f5f9',
    paddingHorizontal: 22,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginTop: 24,
    shadowColor: '#1f4183',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  rowLabel: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: '#666',
    marginTop: 16,
  },
  rowValue: {
    fontSize: 16,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
    marginTop: 4,
  },
  amountValue: {
    fontSize: 28,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#1f4183',
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 16,
  },
  buttonWrapper: {
    marginTop: 32,
    marginBottom: 24,
  },
});
