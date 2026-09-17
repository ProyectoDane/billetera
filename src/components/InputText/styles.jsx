import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  label: {
    fontWeight: 'bold',
    fontSize: 18,
    paddingVertical: 15,
  },
  mainView: {},
  input: {
    height: 50,
    borderRadius: 3,
    borderWidth: 1,
    paddingLeft: 10,
  },
  error: {
    color: colors.danger,
    fontSize: 12,
    paddingTop: 5,
    paddingLeft: 5,
  },
});
