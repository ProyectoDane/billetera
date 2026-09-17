import React from 'react';
import { View } from 'react-native';
import ActionButton from '../../../components/ActionButton';
import ChevronRight from '../../../../assets/v2-raw/chevron-right.svg';
import ChevronLeft from '../../../../assets/v2-raw/back-arrow.svg';
import styles from './styles';
import { typography, spacing } from '../../../theme';

/**
 * Presentational component for step action buttons
 * @param {Object} props
 * @param {boolean} props.isFirstStep - Whether it's the first step
 * @param {boolean} props.isLastStep - Whether it's the last step
 * @param {Function} props.onContinue - Continue button handler
 * @param {Function} props.onBack - Back button handler
 * @param {boolean} props.continueDisabled - Whether continue is disabled
 */
const StepActions = ({
  isFirstStep,
  isLastStep,
  onContinue,
  onBack,
  continueDisabled = false
}) => {
  const largeButtonStyle = { paddingVertical: spacing.md, minHeight: 48 };
  const largeButtonTextStyle = { fontSize: typography.size.md, fontWeight: typography.weight.regular };

  if (isFirstStep) {
    return (
      <View style={styles.stepActions}>
        <ActionButton
          variant="continue"
          text="CONTINUAR"
          onPress={onContinue}
          iconRight={<ChevronRight width={20} height={20} />}
          fullWidth={true}
          style={largeButtonStyle}
          textStyle={largeButtonTextStyle}
          disabled={continueDisabled}
        />
      </View>
    );
  }

  return (
    <View style={styles.stepActions}>
      <ActionButton
        variant="continue"
        text={isLastStep ? 'FINALIZAR' : 'CONTINUAR'}
        onPress={onContinue}
        iconRight={!isLastStep ? <ChevronRight width={20} height={20} /> : null}
        fullWidth={true}
        style={largeButtonStyle}
        disabled={continueDisabled}
      />
      <ActionButton
        variant="outline"
        text="VOLVER AL PASO ANTERIOR"
        onPress={onBack}
        iconLeft={<ChevronLeft width={20} height={20} />}
        fullWidth={true}
        style={largeButtonStyle}
      />
    </View>
  );
};

export default StepActions;
