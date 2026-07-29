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
    marginBottom: 4,
  },
  rowValue: {
    fontSize: 16,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
  },
  amountValue: {
    fontSize: 32,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#1f4183',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginTop: 20,
  },
  buttonWrapper: {
    marginTop: 32,
    marginBottom: 24,
    gap: 12,
  },
});
