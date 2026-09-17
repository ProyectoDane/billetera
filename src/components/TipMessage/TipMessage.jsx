import React from 'react';
import { View } from 'react-native';
import Text from '../Text';
import QuickTipIcon from '../../../assets/v2-raw/quick-tip.svg';
import styles from './styles';

/**
 * Component that displays a tip message with an icon
 *
 * Props:
 * - title: Title text for the tip section
 * - message: The tip message to display
 */
const TipMessage = ({ title = '¿NECESITAS AYUDA?', message, containerStyle, textStyle, compact = false }) => {
  if (!message) return null;

  return (
    <View style={[styles.helpSection, compact && styles.helpSectionCompact, containerStyle]}>
      <Text style={styles.helpTitle}>{title}</Text>
      <View style={styles.helpCard}>
        <View style={styles.helpContent}>
          <View style={styles.tipIconContainer}>
            <QuickTipIcon width={37} height={35} />
          </View>
          <Text style={[styles.helpText, compact && styles.helpTextCompact, textStyle]}>{message}</Text>
        </View>
      </View>
    </View>
  );
};

export default TipMessage;

