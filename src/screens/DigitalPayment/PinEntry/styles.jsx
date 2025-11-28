import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 30,
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8EEF2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontFamily: 'Roboto',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    color: '#0c0c0c',
    textAlign: 'center',
    marginBottom: 30,
  },
  pinIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
    marginBottom: 40,
  },
  pinDot: {
    width: 48,
    height: 48,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#1f4183',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pinAsterisk: {
    fontFamily: 'Roboto',
    fontSize: 32,
    fontWeight: '700',
    color: '#1f4183',
    lineHeight: 55,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  keyboard: {
    width: '100%',
    maxWidth: 300,
    alignSelf: 'center',
  },
  keyboardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  keyButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#D4E4F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyEmpty: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyText: {
    fontFamily: 'Roboto',
    fontSize: 24,
    fontWeight: '400',
    color: '#1f4183',
  },
  deleteText: {
    fontFamily: 'Roboto',
    fontSize: 28,
    fontWeight: '400',
    color: '#1f4183',
  },
  buttonWrapper: {
    marginTop: 30,
    paddingHorizontal: 0,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});

export default styles;

