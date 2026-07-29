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
    gap: 16,
    marginBottom: 25,
  },
  optionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#1f4183',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  optionCardPressed: {
    transform: [{ scale: 0.98 }],
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
    gap: 16,
  },
  optionTextWrapper: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#1f4183',
    letterSpacing: 0.5,
  },
  optionSubtitle: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: '#666',
    marginTop: 4,
  },
});

export default styles;
