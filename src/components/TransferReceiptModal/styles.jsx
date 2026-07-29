import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  receiptCard: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    overflow: 'hidden',
  },
  logo: {
    width: 120,
    height: 40,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#1f4183',
    textAlign: 'center',
    marginBottom: 16,
  },
  row: {
    marginBottom: 10,
  },
  rowLabel: {
    fontSize: 11,
    fontFamily: 'Roboto',
    color: '#666',
  },
  rowValue: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 12,
  },
  watermarkWrapper: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  watermarkText: {
    fontSize: 11,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#C62828',
    textAlign: 'center',
    lineHeight: 16,
  },
  closeButtonWrapper: {
    marginTop: 20,
  },
});
