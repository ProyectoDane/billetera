import React, { createContext, useState } from 'react';

/**
 * Contexto efímero para el flujo "Quiero practicar" (Ingresar a la app).
 *
 * Guarda en memoria el PIN/Patrón que el usuario define durante la práctica.
 * Se monta junto con `PracticeNavigation` y se desmonta al salir del flujo
 * completo, por lo que el estado NO persiste entre sesiones de práctica.
 */
export const PracticeContext = createContext({
  pin: null,
  setPin: () => {},
  pattern: null,
  setPattern: () => {},
});

export const PracticeProvider = ({ children }) => {
  const [pin, setPin] = useState(null);
  const [pattern, setPattern] = useState(null);

  return (
    <PracticeContext.Provider value={{ pin, setPin, pattern, setPattern }}>
      {children}
    </PracticeContext.Provider>
  );
};
