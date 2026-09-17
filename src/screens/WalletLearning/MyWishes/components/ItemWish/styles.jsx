import { StyleSheet } from 'react-native';
import { colors, shadows, typography } from '../../../../../theme';


export const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: '60%',
    backgroundColor: colors.primary,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    paddingVertical: 10,
    marginBottom: 10,
  },
  container: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    // width: '100%',
    padding: 10,
    color: colors.dangerStrong
  },
  itemTopSection: {
    flexDirection: 'row',
    flex: 1,
    width: '100%',
    paddingRight: 10,
    paddingVertical: 10,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 10
  },
  item: {
    flexDirection: 'column',
    width: '100%',
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 10,
    ...shadows.sm
  },
  iconItem: {
    //flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 50,
    height: 50,
    position: 'relative',
    width: '100%',
    maxWidth: 300,
    textAlign: 'center',
    overflow: 'hidden',
  },
  dataItem: {
    flex: 0.8,
    // alignItems: 'center',
  },
  chevron: {
    flex: 0.1,
    alignItems: 'center',
  },
  title: {
    flex: 0.7,
    textAlign: 'left',
    color: colors.white,
    fontWeight: typography.weight.bold,
    alignSelf: 'center',
  },
  itemTextRow: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: 5,

  },
  valueItem: {
    flex: 0.7,
    textAlign: 'right',
    fontWeight: '900',
    color: colors.textSecondary,
    fontVariant: ['tabular-nums']
  },
  valueItemSpecial: {
    color: colors.highlightSoft,
  },
  itemLabel: {
    flex: 1,
    fontWeight: typography.weight.bold,
    color: colors.textSecondary
  },
  actionsContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    color: colors.white,
  },
  actionBtn: {
    fontWeight: typography.weight.bold,
    flex: 1,
    // width: 80,
    color: colors.primary,
    textAlign: 'center',
    paddingTop: 6,
    fontSize: typography.size.md,
  },
  text: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingBottom: 6,
  },
  collapse: {
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    backgroundColor: colors.success,
    width: '80%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
});
