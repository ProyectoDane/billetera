import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../theme';

const styles = StyleSheet.create({
  card: {
    // flex: 1,
    width: '100%',
    flexDirection: 'column',
    flexWrap: 'nowrap',
    borderRadius: radii.md,
    padding: spacing.sm,
    elevation: 6,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
  },
  cardFixed: {
    flex: 0,
  },
  cardFill: {
    flex: 1,
  },
  cardBody: {
    flex: 1,
    paddingHorizontal: spacing.xs,
  },
  cardContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardContent: {
    flexDirection: 'column',
    justifyContent: 'space-around',
  },
  cardContentFlex: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-around',
    // height: 300,
  },
  cardSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // width: '100%',
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
  },
  cardCollapse: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: colors.success,
  },
  cardChevron2: {
    position: 'absolute',
    right: 10,
    width: '8%',
  },
  chevronIcon: {
    aspectRatio: 1,
  },
  cardChevron: {
    position: 'absolute',
    right: 10,
    width: '5%',
  },
  label: {
    color: colors.text,
    fontSize: typography.size.md,
    textTransform: 'uppercase',
  },
  amount: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    color: colors.highlight,
  },
  cardButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
});

export default styles;
