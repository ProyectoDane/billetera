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
  merchantLabel: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: '#666',
    marginBottom: 4,
  },
  merchantName: {
    fontSize: 18,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#1f4183',
  },
  amountLabel: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: '#666',
    marginTop: 20,
    marginBottom: 8,
  },
  amountFixed: {
    fontSize: 32,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
  },
  amountInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  amountPrefix: {
    fontSize: 28,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
  },
  amountInput: {
    flex: 1,
    fontSize: 28,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
    paddingVertical: 12,
    paddingLeft: 8,
  },
  errorText: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: '#C62828',
    marginTop: 8,
  },
  buttonWrapper: {
    marginTop: 32,
    marginBottom: 24,
  },
});
