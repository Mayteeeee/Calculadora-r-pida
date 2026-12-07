import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  const servicio = new CalculadoraService();

  it('calcula las cuatro operaciones básicas', () => {
    expect(servicio.calcular(8, 3, '+')).toEqual({ ok: true, valor: 11 });
    expect(servicio.calcular(8, 3, '-')).toEqual({ ok: true, valor: 5 });
    expect(servicio.calcular(8, 3, '×')).toEqual({ ok: true, valor: 24 });
    expect(servicio.calcular(8, 2, '÷')).toEqual({ ok: true, valor: 4 });
  });

  it('devuelve un error explícito al dividir entre cero', () => {
    expect(servicio.calcular(8, 0, '÷')).toEqual({
      ok: false,
      error: 'division-entre-cero',
    });
  });
});
