import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f5f9',
  },
  title: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#0c0c0c',
    lineHeight: 24,
    textAlign: 'left',
    marginTop: 25,
    marginBottom: 25,
    paddingHorizontal: 22,
  },
  methodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 22,
    gap: 16,
    justifyContent: 'center',
  },
  methodCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    width: 150,
    height: 169,
    justifyContent: 'center',
    alignItems: 'center',
  },
  methodContent: {
    alignItems: 'center',
    gap: 16,
  },
  iconContainer: {
    width: 57,
    height: 57,
    justifyContent: 'center',
    alignItems: 'center',
  },
  patternContainer: {
    gap: 12,
  },
  patternRow: {
    flexDirection: 'row',
    gap: 12,
  },
  patternDot: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#1f4183',
  },
  methodTitle: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '500',
    color: '#1f4183',
    lineHeight: 24,
  },
  helpSection: {
    paddingHorizontal: 22,
    marginTop: 25,
    marginBottom: 30,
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
