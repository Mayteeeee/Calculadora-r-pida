import { Injectable } from '@angular/core';

export type CalculadoraOperacion = '+' | '-' | '×' | '÷';

export type ResultadoCalculo =
  | { readonly ok: true; readonly valor: number }
  | {
      readonly ok: false;
      readonly error: 'division-entre-cero' | 'resultado-no-finito';
    };

@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  calcular(
    primero: number,
    segundo: number,
    operacion: CalculadoraOperacion,
  ): ResultadoCalculo {
    if (!Number.isFinite(primero) || !Number.isFinite(segundo)) {
      return { ok: false, error: 'resultado-no-finito' };
    }

    if (operacion === '÷' && segundo === 0) {
      return { ok: false, error: 'division-entre-cero' };
    }

    let valor: number;
    switch (operacion) {
      case '+':
        valor = primero + segundo;
        break;
      case '-':
        valor = primero - segundo;
        break;
      case '×':
        valor = primero * segundo;
        break;
      case '÷':
        valor = primero / segundo;
        break;
    }

    if (!Number.isFinite(valor)) {
      return { ok: false, error: 'resultado-no-finito' };
    }

    return { ok: true, valor };
  }
}
