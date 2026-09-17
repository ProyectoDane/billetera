import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

const Spinner = ({ size, color }) => (
  <View style={styles.container}>
    <ActivityIndicator style={styles.indicator} accessibilityHint="loading" size={size} color={color} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: 40,
    alignItems: 'center',
  },
  indicator: {
    flex: 1,
  },
});

export default Spinner;
