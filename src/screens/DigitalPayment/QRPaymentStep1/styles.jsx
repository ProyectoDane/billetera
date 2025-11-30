import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 32,
  },
  instructionBox: {
    backgroundColor: '#d1fae5',
    borderRadius: 8,
    padding: 16,
    marginBottom: 32,
  },
  instructionTitle: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
    lineHeight: 20,
    marginBottom: 4,
  },
  illustrationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    paddingVertical: 40,
  },
  illustration: {
    width: '100%',
    height: 280,
  },
  helpBox: {
    flexDirection: 'row',
    backgroundColor: '#fff7ed',
    borderRadius: 8,
    padding: 16,
    gap: 12,
  },
  helpIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightbulb: {
    fontSize: 20,
  },
  helpText: {
    flex: 1,
    fontSize: 12,
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#0c0c0c',
    lineHeight: 18,
  },
  buttonWrapper: {
    paddingHorizontal: 22,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
});

export default styles;

