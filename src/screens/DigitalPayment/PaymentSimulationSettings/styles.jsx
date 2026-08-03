import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f5f9',
    paddingHorizontal: 22,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#666',
    marginTop: 24,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    fontFamily: 'Roboto',
    color: '#0c0c0c',
  },
  helperText: {
    fontSize: 11,
    fontFamily: 'Roboto',
    color: '#999',
    marginTop: 4,
  },
  inputError: {
    borderColor: '#d63031',
  },
  errorText: {
    fontSize: 11,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#d63031',
    marginTop: 4,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 8,
  },
  switchLabel: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
    flex: 1,
    marginRight: 12,
  },
  last3Wrapper: {
    marginTop: 8,
  },
  buttonWrapper: {
    marginTop: 32,
    marginBottom: 24,
  },
});
