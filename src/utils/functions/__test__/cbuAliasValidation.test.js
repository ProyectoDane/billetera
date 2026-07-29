import { isValidCBU, isValidAlias, isValidCbuOrAlias } from '../cbuAliasValidation';

describe('cbuAliasValidation', () => {
  describe('isValidCBU', () => {
    it('acepta un CBU de 22 dígitos', () => {
      expect(isValidCBU('2850590940090418135201')).toBe(true);
    });

    it('rechaza un CBU con menos de 22 dígitos', () => {
      expect(isValidCBU('123456789012345678901')).toBe(false);
    });

    it('rechaza un CBU con caracteres no numéricos', () => {
      expect(isValidCBU('285059094009041813520A')).toBe(false);
    });

    it('rechaza valores vacíos', () => {
      expect(isValidCBU('')).toBe(false);
      expect(isValidCBU(undefined)).toBe(false);
    });
  });

  describe('isValidAlias', () => {
    it('acepta un alias alfanumérico simple', () => {
      expect(isValidAlias('mi.alias-1')).toBe(true);
    });

    it('rechaza alias demasiado corto', () => {
      expect(isValidAlias('abc')).toBe(false);
    });

    it('rechaza alias demasiado largo', () => {
      expect(isValidAlias('a'.repeat(21))).toBe(false);
    });

    it('rechaza alias que empieza o termina con separador', () => {
      expect(isValidAlias('.mialias')).toBe(false);
      expect(isValidAlias('mialias.')).toBe(false);
    });
  });

  describe('isValidCbuOrAlias', () => {
    it('acepta CBU válido', () => {
      expect(isValidCbuOrAlias('2850590940090418135201')).toBe(true);
    });

    it('acepta alias válido', () => {
      expect(isValidCbuOrAlias('supermercado.ramon')).toBe(true);
    });

    it('rechaza valores inválidos', () => {
      expect(isValidCbuOrAlias('123')).toBe(false);
    });
  });
});
