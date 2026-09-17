import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Text from '../../../../../components/Text';
import IconContainer from './IconContainer';
import { colors, shadows, typography, radii } from '../../../../../theme';

import { formatNum } from '../../../../../utils/functions/formatNum';

const ItemWishDone = ({ name, value, icon, onDelete, testID }) => {
  return (
    <View testID={testID} style={styles.container}>
      <View style={styles.iconAndProductContainer}>
        <IconContainer iconName={icon} />
        <Text style={styles.productText}>{name}</Text>
      </View>
      <View style={styles.moneyAndButtonContainer}>
        <Text style={styles.moneyText}>{formatNum(value)}</Text>

        <TouchableOpacity onPress={onDelete}>
          <Text style={styles.deleteButton}>ELIMINAR</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    marginHorizontal: 11,
    marginVertical: 17,
    borderRadius: radii.md,
    ...shadows.sm,
  },
  iconAndProductContainer: {
    paddingHorizontal: 11,
    paddingVertical: 19,
    flexDirection: 'row',
  },
  productText: {
    width: 100,
    flexWrap: 'wrap',
    marginLeft: 17,
    marginTop: 18,
    fontWeight: typography.weight.medium,
    fontSize: typography.size.sm,
    lineHeight: 14,
    letterSpacing: 0.7,
  },
  moneyAndButtonContainer: {
    paddingHorizontal: 28,
    paddingVertical: 19,
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  moneyText: {
    marginVertical: 18,
    fontWeight: typography.weight.bold,
    fontSize: typography.size.md,
    lineHeight: 16,
    letterSpacing: 0.7,
    color: colors.highlight,
  },
  deleteButton: {
    fontSize: typography.size.md,
    paddingBottom: 15,
    fontWeight: typography.weight.bold,
    color: colors.primary,
  },
});

export default ItemWishDone;
