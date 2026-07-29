/**
 * Validación simple de CBU (22 dígitos numéricos) o ALIAS de cuenta bancaria
 * argentina (6 a 20 caracteres alfanuméricos, puede incluir '.' y '-', sin
 * empezar/terminar con esos separadores).
 */
export const isValidCBU = (value) => /^\d{22}$/.test((value || '').trim());

export const isValidAlias = (value) => {
  const v = (value || '').trim();
  if (v.length < 6 || v.length > 20) return false;
  if (!/^[A-Za-z0-9][A-Za-z0-9.-]*[A-Za-z0-9]$/.test(v)) return false;
  return true;
};

export const isValidCbuOrAlias = (value) => isValidCBU(value) || isValidAlias(value);

/** true si el valor ingresado parece ser un CBU (todo numérico de 22 dígitos). */
export const isCBU = (value) => isValidCBU(value);
