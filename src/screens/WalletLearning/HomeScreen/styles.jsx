import { StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../theme';


const shadow2 = {
  shadowColor: colors.black,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.5,
  shadowRadius: 2,
  elevation: 2,
};

export const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    marginBottom: 10,
    paddingBottom: 10,
    ...shadow2
  },
  headerTitle: {
    paddingLeft: spacing.xl,
    color: colors.brand,
    fontSize: typography.size.h2,
    fontWeight: typography.weight.bold,
    marginTop: '13%',
  },
  headerSubtitle: {
    paddingLeft: spacing.xl,
    paddingRight: spacing.xl,
    height: 80,
    paddingTop: 5,
    marginBottom: -18,
    color: colors.highlight,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
  cardGroup: {
    flex: 1,
    flexDirection: 'column',
    // flexWrap: 'wrap',
    justifyContent: 'flex-start',
    ...shadow2
  },
  cardContainer: {
    // flex: 0.42,
    // padding: spacing.md,
    // width: '100%',
  },
  buyBtn: {
    // ...shadow2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    flex: 1,
    minHeight: 40,
    backgroundColor: colors.savings,
  },
  modifyBtn: {
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    flex: 1,
    minHeight: 40,
    backgroundColor: colors.info,
    // ...shadow2,
  },
  btnText: {
    fontWeight: typography.weight.bold,
    color: colors.textOnBrand,
  },
  shadow2: { ...shadow2 },
});
