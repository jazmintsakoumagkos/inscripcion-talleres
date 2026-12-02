import { describe, expect, it } from 'vitest';
import { formatISODateForDisplay, parseDateDisplayToISO } from './date';

describe('formato de fechas', () => {
  it('convierte fechas visibles a ISO para la API y valida el calendario', () => {
    expect(parseDateDisplayToISO('10/03/2027')).toBe('2027-03-10');
    expect(parseDateDisplayToISO('31/02/2027')).toBeNull();
    expect(parseDateDisplayToISO('2027-03-10')).toBeNull();
  });

  it('muestra fechas ISO simples y con hora como DD/MM/AAAA', () => {
    expect(formatISODateForDisplay('2027-03-10')).toBe('10/03/2027');
    expect(formatISODateForDisplay('2027-03-10T00:00:00.000Z')).toBe('10/03/2027');
  });
});
