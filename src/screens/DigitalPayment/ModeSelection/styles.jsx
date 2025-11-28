import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f5f9',
  },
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
  },
  backIcon: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '300',
    lineHeight: 32,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '700',
    textAlign: 'center',
    flex: 1,
  },
  homeButton: {
    padding: 5,
    width: 40,
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#0c0c0c',
    textAlign: 'left',
    marginTop: 25,
    marginBottom: 25,
    paddingHorizontal: 20,
  },
  optionsContainer: {
    paddingHorizontal: 22,
    paddingTop: 0,
    gap: 18,
  },
  optionCard: {
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 26,
    paddingHorizontal: 30,
    gap: 20,
  },
  iconContainer: {
    width: 99,
    height: 99,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionTitle: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#1f4183',
    lineHeight: 16.40625,
    marginBottom: 8,
    width: '100%',
    textAlign: 'left',
  },
  optionButton: {
    backgroundColor: '#ffffff',
    borderRadius: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 5,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
    alignSelf: 'flex-start',
  },
  buttonText: {
    fontSize: 12,
    fontFamily: 'Roboto',
    fontWeight: '500',
    color: '#1f4183',
    textAlign: 'center',
    lineHeight: 24,
  },
  chevron: {
    color: '#1f4183',
  },
});

export default styles;
