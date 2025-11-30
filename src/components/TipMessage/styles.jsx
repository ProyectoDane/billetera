import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  helpSection: {
    flex: 1,
  },
  helpTitle: {
    fontSize: 12,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#000000',
    lineHeight: 18,
    marginBottom: 8,
  },
  helpCard: {
    backgroundColor: '#d4f0e6',
    borderRadius: 16,
    padding: 15,
  },
  helpContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  tipIconContainer: {
    width: 37,
    height: 35,
  },
  helpText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#0c0c0c',
    lineHeight: 24,
  },
});

export default styles;

