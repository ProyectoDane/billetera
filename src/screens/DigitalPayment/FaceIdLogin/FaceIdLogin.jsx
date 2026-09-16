import React from 'react';
import BiometricLoginSimulation from '../../../components/BiometricLoginSimulation';
import FaceIcon from '../../../../assets/v2-raw/fi-rs-smile.svg';

const FaceIdLogin = ({ navigation }) => (
  <BiometricLoginSimulation
    navigation={navigation}
    icon={FaceIcon}
    method="face"
    promptMessage="Autenticá tu rostro"
    buttonText="INGRESAR CON FACE ID"
    failureMessage="No se pudo autenticar el rostro. Intentá otra vez."
    errorMessage="Ocurrió un error con el sensor de reconocimiento facial."
  />
);

export default FaceIdLogin;
