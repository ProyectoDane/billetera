import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import CheckmarkIcon from '../StepperLine/CheckmarkIcon';
import { colors } from '../../constants/colors';

/**
 * Círculo verde animado con un check, usado para confirmar visualmente que el
 * PIN/Patrón ingresado fue correcto.
 *
 * Props:
 * - size: diámetro del círculo (default 96)
 * - onDone: callback disparado ~450ms después de montarse, útil para revelar
 *   un botón "CONTINUAR" recién cuando la animación terminó.
 */
const CheckAnimation = ({ size = 96, onDone }) => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 8 });
    opacity.value = withTiming(1, { duration: 200 });

    if (onDone) {
      const timeout = setTimeout(onDone, 450);
      return () => clearTimeout(timeout);
    }
    return undefined;
  }, [onDone, opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={[
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors.misAhorros,
            alignItems: 'center',
            justifyContent: 'center',
          },
          animatedStyle,
        ]}
      >
        <CheckmarkIcon width={size * 0.4} height={size * 0.35} color={colors.white} />
      </Animated.View>
    </View>
  );
};

export default CheckAnimation;
