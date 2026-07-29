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
  label: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: '#666',
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontFamily: 'Roboto',
    color: '#0c0c0c',
  },
  inputError: {
    borderColor: '#C62828',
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
  spinnerWrapper: {
    marginTop: 40,
    alignItems: 'center',
  },
  processingText: {
    marginTop: 16,
    fontSize: 14,
    fontFamily: 'Roboto',
    color: '#666',
    textAlign: 'center',
  },
});
