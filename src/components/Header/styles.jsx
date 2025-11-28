import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1f4183',
    paddingHorizontal: 22,
    paddingVertical: 20,
    paddingTop: 48,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 5,
    width: 40,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '300',
    lineHeight: 24,
    marginTop: -4,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '700',
    textAlign: 'left',
    flex: 1,
  },
  homeButton: {
    padding: 5,
    width: 40,
    alignItems: 'flex-end',
  },
});
