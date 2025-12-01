import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles';
import CheckmarkIcon from './CheckmarkIcon';

/**
 * Stepper line component
 */
const StepperLine = ({ steps = [], currentStep = 1 }) => {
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
            <>
              <View key={index} style={styles.stepItem}>
                {/* Circle */}
                <View style={[
                  styles.circle,
                  isActive && styles.circleActive,
                  isPastStep && styles.circleCompleted,
                ]}>
                  {/* Inner dot - only for active and future */}
                  <View style={[
                    styles.innerDot,
                    isActive && styles.innerDotActive,
                    isPastStep && styles.innerDotCompleted,
                  ]}>
                    {isLast && (
                      <View style={styles.checkmarkContainer}>
                        <CheckmarkIcon width={15} height={12} color="#ffffff" />
                      </View>
                    )}
                  </View>
                </View>
              </View>
              {/* Connector line - after item */}
              {!isLast && (
                <View key={`line-${index}`} style={[
                  styles.line,
                  isPastStep && styles.lineCompleted,
                ]} />
              )}
            </>
          );
        })}
      </View>
    </View>
  );
};

export default StepperLine;
