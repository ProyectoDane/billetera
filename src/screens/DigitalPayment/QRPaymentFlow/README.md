# Multi-Step Flow Architecture

## Overview

Ultra-simple architecture for multi-step flows in React Native. Minimal boilerplate, maximum clarity.

## Core Components

- **`useStepper`**: Hook for navigation
- **`Stepper`**: Flow container
- **`StepActions`**: Navigation buttons

## Usage

### Complete Flow

```jsx
import React from 'react';
import { View, Text, StatusBar } from 'react-native';
import Header from '../../../components/Header';
import Stepper from './Stepper';
import Step1SVG from '../../../../assets/step1.svg';
import Step2SVG from '../../../../assets/step2.svg';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';

// Define step components
const Step1 = () => (
  <View style={styles.content}>
    <Text>Step 1 content</Text>
    <Step1SVG />
  </View>
);

const Step2 = () => (
  <View style={styles.content}>
    <Text>Step 2 content</Text>
    <Step2SVG />
  </View>
);

// Define flow
const MyFlow = ({ navigation }) => {
  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="MY FLOW" showBackButton onBackPress={() => navigation.goBack()} />
      
      <Stepper
        steps={[
          { label: 'Paso 1', component: Step1 },
          { label: 'Paso 2', component: Step2 },
        ]}
        onComplete={() => navigation.navigate(SCREEN_NAME.HOME)}
        onCancel={() => navigation.goBack()}
      />
    </View>
  );
};

export default MyFlow;
```

That's it! 

## Step Configuration

Each step is an object with:
- `label`: Label for the visual stepper
- `component`: React component to render

```jsx
steps={[
  { label: 'Paso 1', component: Step1 },
  { label: 'Paso 2', component: Step2 },
  { label: 'Paso 3', component: Step3 },
]}
```

Simple! No IDs needed.

## Real Example: QR Payment

```jsx
import React from 'react';
import { View, Text, StatusBar } from 'react-native';
import Header from '../../../components/Header';
import Stepper from './Stepper';
import QRStep1SVG from '../../../../assets/v2-raw/qr-step1.svg';
import QRStep2SVG from '../../../../assets/v2-raw/qr-step2.svg';
import QRStep3SVG from '../../../../assets/v2-raw/qr-step3.svg';
import styles from './styles';
import { SCREEN_NAME } from '../../../constants';

const QRStep1 = () => (
  <View style={styles.content}>
    <Text style={styles.instructionText}>
      TOCÁ BOTÓN QR.{'\n'}APUNTÁ TU CELULAR AL QR.
    </Text>
    <View style={styles.illustrationContainer}>
      <QRStep1SVG />
    </View>
  </View>
);

const QRStep2 = () => (
  <View style={styles.content}>
    <View style={styles.instructionBox}>
      <Text style={styles.instructionTitle}>REVISÁ O ESCRIBÍ EL PRECIO.</Text>
    </View>
    <View style={styles.illustrationContainer}>
      <QRStep2SVG width={320} height={320} />
    </View>
  </View>
);

const QRStep3 = () => (
  <View style={styles.content}>
    <View style={styles.instructionBox}>
      <Text style={styles.instructionTitle}>ELEGÍ CÓMO PAGAR</Text>
      <Text style={styles.instructionSubtitle}>APRETÁ EL BOTÓN CONFIRMAR.</Text>
    </View>
    <View style={styles.illustrationContainer}>
      <QRStep3SVG width={320} height={320} />
    </View>
  </View>
);

const QRPaymentFlow = ({ navigation }) => {
  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="PAGAR CON QR" showBackButton onBackPress={() => navigation.goBack()} />
      
      <Stepper
        steps={[
          { label: 'Paso 1', component: QRStep1 },
          { label: 'Paso 2', component: QRStep2 },
          { label: 'Paso 3', component: QRStep3 },
        ]}
        onComplete={() => navigation.navigate(SCREEN_NAME.DIGITAL_PAYMENT)}
        onCancel={() => navigation.goBack()}
      />
    </View>
  );
};

export default QRPaymentFlow;
```

## With Form Data

Manage state in your flow component:

```jsx
const MyFlow = ({ navigation }) => {
  const [amount, setAmount] = useState('');
  const [email, setEmail] = useState('');

  // Steps can access state via closure
  const Step1 = () => (
    <View>
      <TextInput
        value={amount}
        onChangeText={setAmount}
        placeholder="Amount"
      />
    </View>
  );

  const Step2 = () => (
    <View>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
      />
    </View>
  );

  const handleComplete = () => {
    console.log({ amount, email });
    navigation.navigate(SCREEN_NAME.HOME);
  };

  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="MY FLOW" showBackButton onBackPress={() => navigation.goBack()} />
      
      <Stepper
        steps={[
          { label: 'Amount', component: Step1 },
          { label: 'Email', component: Step2 },
        ]}
        onComplete={handleComplete}
        onCancel={() => navigation.goBack()}
      />
    </View>
  );
};
```

## Stepper API

```jsx
<Stepper
  steps={[                      // Array of { label, component }
    { label: 'Step 1', component: Step1 },
    { label: 'Step 2', component: Step2 },
  ]}
  onComplete={() => {}}         // Called on last step continue
  onCancel={() => {}}           // Called on first step back
  customStyles={{}}             // Custom styles (optional)
/>
```

## Benefits

### ✅ Minimal Boilerplate
- No IDs
- No separate config
- Inline everything

### ✅ Everything Visible
```jsx
<Stepper
  steps={[
    { label: 'Paso 1', component: Step1 },
    { label: 'Paso 2', component: Step2 },
  ]}
  onComplete={...}
  onCancel={...}
/>
```
You see the whole flow at a glance!

### ✅ Simple & Clear
- Define steps inline
- No extra variables
- No indirection

### ✅ State Management
- Use `useState` in flow component
- Steps access via closure
- Simple and React-native

## Structure

```
QRPaymentFlow/
├── useStepper.js       # ⚙️  Hook
├── Stepper.jsx         # 🏗️  Container
├── StepActions.jsx     # 🔘 Buttons
├── QRPaymentFlow.jsx   # 🎯 Complete flow
├── styles.jsx          # 🎨 Styles
└── index.jsx           # 📦 Exports

TransferPaymentFlow/
└── TransferPaymentFlow.jsx  # 🎯 Another complete flow
```

## Advanced: Using Hook Directly

Don't like the `Stepper` component? Use the hook directly:

```jsx
const CustomFlow = ({ navigation }) => {
  const { 
    currentStep, 
    currentStepConfig, 
    isFirstStep, 
    isLastStep,
    goToNextStep, 
    goToPreviousStep 
  } = useStepper({
    steps: [
      { label: 'Step 1', component: Step1 },
      { label: 'Step 2', component: Step2 },
    ],
    onComplete: () => navigation.navigate(SCREEN_NAME.HOME),
    onCancel: () => navigation.goBack()
  });

  const StepComponent = currentStepConfig.component;

  return (
    <View>
      <Text>Step {currentStep}</Text>
      <StepComponent />
      {!isFirstStep && <Button title="Back" onPress={goToPreviousStep} />}
      <Button title="Next" onPress={goToNextStep} />
    </View>
  );
};
```

## Summary

1. Define step components at the top
2. Pass inline array to `<Stepper />` with `{ label, component }`
3. Done!

Clean, simple, everything visible. 🚀
