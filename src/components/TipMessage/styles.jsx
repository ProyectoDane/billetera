import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

const styles = StyleSheet.create({
  helpSection: {
    flex: 1,
  },
  helpTitle: {
    fontSize: 12,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: colors.black,
    lineHeight: 18,
    marginBottom: 8,
  },
  helpCard: {
    backgroundColor: colors.successSoft,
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
    color: colors.text,
    lineHeight: 24,
  },
});

export default styles;

