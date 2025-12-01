import { useState, useCallback, useMemo } from 'react';

/**
 * Custom hook to manage multi-step flow logic
 * @param {Object} config - Flow configuration
 * @param {Array} config.steps - Array of step definitions
 * @param {Function} config.onComplete - Callback when flow completes
 * @param {Function} config.onCancel - Callback when flow is cancelled
 * @returns {Object} Flow state and methods
 */
export const useStepper = ({ steps, onComplete, onCancel }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const totalSteps = steps.length;
  const currentStep = currentStepIndex + 1;
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === totalSteps - 1;

  const currentStepConfig = useMemo(
    () => steps[currentStepIndex],
    [steps, currentStepIndex]
  );

  const goToNextStep = useCallback(() => {
    if (isLastStep) {
      onComplete?.();
    } else {
      setCurrentStepIndex((prev) => Math.min(prev + 1, totalSteps - 1));
    }
  }, [isLastStep, onComplete, totalSteps]);

  const goToPreviousStep = useCallback(() => {
    if (isFirstStep) {
      onCancel?.();
    } else {
      setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
    }
  }, [isFirstStep, onCancel]);

  const goToStep = useCallback(
    (stepIndex) => {
      if (stepIndex >= 0 && stepIndex < totalSteps) {
        setCurrentStepIndex(stepIndex);
      }
    },
    [totalSteps]
  );

  const reset = useCallback(() => {
    setCurrentStepIndex(0);
  }, []);

  return {
    currentStep,
    currentStepIndex,
    currentStepConfig,
    totalSteps,
    isFirstStep,
    isLastStep,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    reset,
  };
};
