import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { colors } from '../../theme';

/**
 * Placeholder de carga con efecto de pulso (fade in/out), usado para simular
 * estados de "loading" en secciones que tardan un momento en calcularse
 * (ej: opciones de cuotas al cambiar de medio de pago).
 *
 * Props:
 * - width, height: dimensiones del bloque (default 100% x 16)
 * - borderRadius: radio de borde (default 8)
 * - style: estilos adicionales para el contenedor
 */
const Skeleton = ({ width = '100%', height = 16, borderRadius = 8, style }) => {
  const opacity = useSharedValue(0.35);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 500 }),
        withTiming(0.35, { duration: 500 })
      ),
      -1,
      true
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: colors.divider,
        },
        animatedStyle,
        style,
      ]}
    />
  );
};

export default Skeleton;
