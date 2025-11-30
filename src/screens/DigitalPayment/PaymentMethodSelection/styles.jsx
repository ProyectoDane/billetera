import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f5f9',
    paddingHorizontal: 22,
  },
  title: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
    marginVertical: 25,
    textAlign: 'left',
    letterSpacing: 0.5,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    gap: 16,
  },
  optionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 0,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
    shadowColor: '#1f4183',
    shadowOffset: { 
      width: 0, 
      height: 4 
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  optionCardPressed: {
    transform: [{ scale: 0.97 }],
  },
  option: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 36,
    minWidth: 150,
    height: 165,
    gap: 16, 
  },
  optionTitle: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#1f4183',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  helpBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D4F0E6',
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 32,
  },
  helpIcon: {
    fontSize: 24,
  },
  helpText: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '600',
    color: '#1f4183',
    letterSpacing: 0.5,
  },
});

export default styles;

