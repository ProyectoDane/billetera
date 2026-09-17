import React, { useEffect, useState } from 'react';
import { View, Animated } from 'react-native';
import Text from '../Text';
import styles from './styles';
import CheckmarkIcon from './CheckmarkIcon';
import { colors } from '../../theme';

/**
 * Stepper line component with smooth animations
 */
const StepperLine = ({ steps = [], currentStep = 1 }) => {
  // Animation values for each line
  const [lineAnimations] = useState(() => steps.map(() => new Animated.Value(0)));

  // Animation values for circles
  const [circleScales] = useState(() => steps.map(() => new Animated.Value(1)));

  useEffect(() => {
    // Animate lines
    steps.forEach((_, index) => {
      const stepNumber = index + 1;
      const isPastStep = stepNumber < currentStep;

      Animated.timing(lineAnimations[index], {
        toValue: isPastStep ? 1 : 0,
        duration: 130,
        useNativeDriver: false,
      }).start();
    });

    // Animate circles with subtle scale
    steps.forEach((_, index) => {
      const stepNumber = index + 1;
      const isActive = stepNumber === currentStep;

      Animated.spring(circleScales[index], {
        toValue: isActive ? 1.1 : 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }).start();
    });
  }, [currentStep]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SEGUÍ LOS SIGUIENTES PASOS:</Text>
      <View style={styles.labelsContainer}>
        {steps.map((step, index) => {
          const isActive = index + 1 === currentStep;
          const isPastStep = index + 1 < currentStep;
          return (
            <Text
              key={`label-text-${index}`}
              style={[
                styles.labelText,
                isActive && styles.labelTextActive,
                isPastStep && styles.labelTextPastStep
              ]}
            >
              {step.label}
            </Text>
          );
        })}
      </View>
      <View style={styles.stepperWrapper}>
        {steps.map((_, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isPastStep = stepNumber < currentStep;
          const isLast = index === steps.length - 1;

          return (
            <React.Fragment key={index}>
              <View style={styles.stepItem}>
                {/* Circle with scale animation */}
                <Animated.View style={[
                  styles.circle,
                  isActive && styles.circleActive,
                  isPastStep && styles.circleCompleted,
                  { transform: [{ scale: circleScales[index] }] }
                ]}>
                  {/* Inner dot */}
                  <View style={[
                    styles.innerDot,
                    isActive && styles.innerDotActive,
                    isPastStep && styles.innerDotCompleted,
                  ]}>
                    {isLast && (
                      <View style={styles.checkmarkContainer}>
                        <CheckmarkIcon width={15} height={12} color={colors.textOnBrand} />
                      </View>
                    )}
                  </View>
                </Animated.View>
              </View>
              {/* Connector line with progress animation */}
              {!isLast && (
                <View style={styles.lineContainer}>
                  <View style={styles.lineBackground} />
                  <Animated.View
                    style={[
                      styles.lineProgress,
                      {
                        width: lineAnimations[index].interpolate({
                          inputRange: [0, 1],
                          outputRange: ['0%', '100%']
                        })
                      }
                    ]}
                  />
                </View>
              )}
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
};

export default StepperLine;
