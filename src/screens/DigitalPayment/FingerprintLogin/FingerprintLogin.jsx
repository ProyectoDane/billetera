import React from 'react';
import BiometricLoginSimulation from '../../../components/BiometricLoginSimulation';
import FingerprintIcon from '../../../../assets/v2-raw/huella-digital.svg';

const FingerprintLogin = ({ navigation }) => (
  <BiometricLoginSimulation
    navigation={navigation}
    icon={FingerprintIcon}
    method="fingerprint"
    promptMessage="Autenticá tu huella"
    buttonText="INGRESAR CON HUELLA"
    failureMessage="No se pudo autenticar la huella. Intentá otra vez."
    errorMessage="Ocurrió un error con el sensor de huellas."
  />
);

export default FingerprintLogin;
