import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles';

/**
 * Horizontal stepper component that displays step progress with circles and labels
 * 
 * Props:
 * - steps: Array of step objects with { label: string }
 * - currentStep: Current active step (1-indexed)
 */
const HorizontalStepper = ({ steps = [], currentStep = 1 }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SEGUÍ LOS SIGUIENTES PASOS:</Text>
      
      <View style={styles.stepperWrapper}>
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;
          const isLast = index === steps.length - 1;

          return (
            <React.Fragment key={index}>
              <View style={styles.stepContainer}>
                {/* Step circle */}
                <View style={[
                  styles.circle,
                  isCompleted && styles.circleCompleted,
                  isActive && styles.circleActive,
                ]}>
                  {isCompleted ? (
                    <View style={styles.checkmark} />
                  ) : null}
                </View>
                
                {/* Step label */}
                <Text style={[
                  styles.label,
                  (isActive || isCompleted) && styles.labelActive,
                ]}>
                  {step.label}
                </Text>
              </View>

              {/* Connector line */}
              {!isLast && (
                <View style={[
                  styles.connector,
                  stepNumber < currentStep && styles.connectorCompleted,
                ]} />
              )}
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
};

export default HorizontalStepper;

