import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

export const styles = StyleSheet.create({
  results: {
    backgroundColor: colors.surfaceMuted,
    maxWidth: '100%',
    minHeight: '34%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  resultText: {
    maxHeight: 60,
    color: colors.accent,
    margin: 15,
    fontSize: 50,
    // alignSelf: "center"

  },
  historyText: {
    color: colors.textMuted,
    fontSize: 20,
    marginRight: 10,
    alignSelf: 'flex-end',
  },
  buttons: {
    width: '100%',
    height: '35%',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});
