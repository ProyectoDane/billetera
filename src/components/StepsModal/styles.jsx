import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  overlayAbsolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    zIndex: 999,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 35,
    paddingBottom: 0,
    paddingHorizontal: 22,
    maxHeight: '80%',
  },
  modalContent: {
    gap: 17,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#0c0c0c',
    lineHeight: 24,
    textAlign: 'left',
  },
  stepsContainer: {
    gap: 13,
    marginBottom: 63,
  },
  stepItem: {
    backgroundColor: '#eff7ff',
    borderRadius: 8,
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  stepContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepIconText: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepTitle: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '500',
    color: '#1f4183',
    lineHeight: 24,
  },
});

export default styles;
