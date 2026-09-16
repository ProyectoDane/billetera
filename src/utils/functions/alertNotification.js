import { Alert } from 'react-native';

// Blocking native alerts, on purpose: floating toasts were not being noticed by
// the users this app targets. See c8b690f, which moved bottom/3.5s toasts to
// center, then to autoHide:false, and finally to Alert.

const TITLES = {
  success: 'EXITO',
  warning: 'ADVERTENCIA',
  danger: 'PELIGRO',
  info: null,
};

export const alertNotification = (message, type) => {
  Alert.alert(TITLES[type] ?? null, message, [{ text: 'OK' }]);
};
