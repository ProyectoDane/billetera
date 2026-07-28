import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#1f4183',
  },
  patternGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 180,
    alignSelf: 'center',
    marginBottom: 32,
  },
  // Note: lines and dots are now rendered with Svg, so these styles are no longer used here.
  buttonWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  errorText: {
    fontFamily: 'Roboto',
    fontSize: 14,
    fontWeight: '400',
    color: '#e03c37',
    textAlign: 'center',
    marginBottom: 8,
  },
  checkContainer: {
    marginBottom: 20,
  },
});
