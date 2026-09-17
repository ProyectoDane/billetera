import React, { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View, TouchableWithoutFeedback } from 'react-native';
import AnimatedBox from './AnimatedBox';
import styles from './styles';
import { colors, spacing } from '../../theme';

export const ToggleContext = React.createContext({ expanded: null, expandable: null });

const Card = ({ expandable = false, children, containerStyle, style }) => {
  const [expanded, setExpanded] = useState(false);
  const [content, setExpandable] = useState(false);

  const toggle = useCallback(() => {
    setExpanded((open) => !open);
  }, []);

  const value = useMemo(
    () => ({ expanded, toggle, setExpandable, content, expandable: Boolean(content) }),
    [expanded, content],
  );

  const cardWrapper = StyleSheet.flatten([
    { padding: spacing.md },
    expandable ? { flex: 1 } : { flex: 0.42 },
    containerStyle,
  ]);
  const styles2 = StyleSheet.flatten([expandable ? styles.cardContent : styles.cardContentFlex, style]);
  const divider = {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    margin: spacing.lg,
    marginBottom: spacing.md,
  };
  return (
    <ToggleContext.Provider value={value}>
      <View style={cardWrapper}>
        <View style={[styles.card, expandable ? styles.cardFixed : styles.cardFill]}>
          <TouchableWithoutFeedback onPress={expandable ? toggle : null}>
            <View style={styles2}>{children}</View>
          </TouchableWithoutFeedback>
          { expandable ? (
            <AnimatedBox open={expanded}>
              <View>
                <View style={divider} />
                {content}
              </View>
            </AnimatedBox>
          ) : null }
        </View>
      </View>
    </ToggleContext.Provider>
  );
};

export default Card;
