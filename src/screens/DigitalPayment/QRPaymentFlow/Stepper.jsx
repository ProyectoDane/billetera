import React from 'react';
import { View, ScrollView } from 'react-native';
import StepperLine from '../../../components/StepperLine';
import StepActions from './StepActions';
import { useStepper } from './useStepper';
import styles from './styles';

/**
 * Generic Stepper Component
 * Provides structure for multi-step flows with customizable content
 * 
 * @param {Object} props
 * @param {Array} props.steps - Array of step configurations with { label, component }
 * @param {Function} props.onComplete - Callback when flow completes
 * @param {Function} props.onCancel - Callback when flow is cancelled
 * @param {Object} props.customStyles - Optional custom styles
 */
const Stepper = ({
  steps,
  onComplete,
  onCancel,
  customStyles = {},
}) => {
  const {
    currentStep,
    currentStepConfig,
    isFirstStep,
    isLastStep,
    goToNextStep,
    goToPreviousStep,
  } = useStepper({steps, onComplete, onCancel});
  const stepLabels = steps.map(step => ({ label: step.label }));
  const StepComponent = currentStepConfig?.component;

  return (
    <View style={[styles.container, customStyles.container]}>
      <ScrollView 
        contentContainerStyle={[styles.scrollContent, customStyles.scrollContent]} 
        showsVerticalScrollIndicator={false}
      >
        <StepperLine steps={stepLabels} currentStep={currentStep} />
        {StepComponent && <StepComponent />}
      </ScrollView>
      <StepActions
        isFirstStep={isFirstStep}
        isLastStep={isLastStep}
        onContinue={goToNextStep}
        onBack={goToPreviousStep}
      />
    </View>
  );
};

export default Stepper;
