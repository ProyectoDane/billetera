import { StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';

export const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primaryBrand,
    paddingHorizontal: 22,
    paddingVertical: 20,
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
  menuButton: {
    padding: 5,
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: '700',
    textAlign: 'left',
    flex: 1,
    flexShrink: 1,
  },
  homeButton: {
    padding: 5,
    width: 40,
    alignItems: 'flex-end',
  },
});
