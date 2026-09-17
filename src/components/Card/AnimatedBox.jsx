import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { layout } from '../../theme';

const AnimatedBox = ({ open = false, children }) => {
  const [layoutHeight, setLayoutHeight] = useState(0);
  const height = useSharedValue(0);

  useEffect(() => {
    height.value = withTiming(open ? layoutHeight : 0, {
      duration: 250,
      easing: Easing.inOut(Easing.ease),
    });
  }, [open, layoutHeight]);

  const animatedStyle = useAnimatedStyle(() => ({ height: height.value }));

  const onLayout = useCallback((event) => setLayoutHeight(event.nativeEvent.layout.height),[]);

  return (
    <Animated.View style={[styles.clip, animatedStyle]}>
      <View
        onLayout={onLayout}
        style={layout.absoluteTop}
      >
        {children}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  clip: {
    overflow: 'hidden',
  },
});

export default AnimatedBox;
