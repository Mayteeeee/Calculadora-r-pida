import { Component, inject, signal } from '@angular/core';
import {
  CalculadoraOperacion,
  CalculadoraService,
} from '../calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  readonly pantalla = signal('0');
  readonly mensajeError = signal('');

  private readonly servicio = inject(CalculadoraService);
  private readonly valorGuardado = signal<number | null>(null);
  private readonly operacionPendiente = signal<CalculadoraOperacion | null>(
    null,
  );
  private readonly iniciarNuevaEntrada = signal(false);

  agregarDigito(digito: string): void {
    if (this.mensajeError()) {
      this.limpiarEstado();
      this.pantalla.set(digito);
      return;
    }

    if (this.iniciarNuevaEntrada()) {
      this.pantalla.set(digito);
      this.iniciarNuevaEntrada.set(false);
      return;
    }

    const actual = this.pantalla();
    this.pantalla.set(actual === '0' ? digito : actual + digito);
  }

  agregarDecimal(): void {
    if (this.mensajeError()) {
      this.limpiarEstado();
      this.pantalla.set('0.');
      return;
    }

    if (this.iniciarNuevaEntrada()) {
      this.pantalla.set('0.');
      this.iniciarNuevaEntrada.set(false);
      return;
    }

    if (!this.pantalla().includes('.')) {
      this.pantalla.update((valor) => valor + '.');
    }
  }

  seleccionarOperacion(operacion: CalculadoraOperacion): void {
    if (this.mensajeError()) {
      return;
    }

    let valorActual = Number(this.pantalla());
    const guardado = this.valorGuardado();
    const operacionAnterior = this.operacionPendiente();

    if (
      guardado !== null &&
      operacionAnterior !== null &&
      !this.iniciarNuevaEntrada()
    ) {
      const resultado = this.servicio.calcular(
        guardado,
        valorActual,
        operacionAnterior,
      );
      if (!resultado.ok) {
        this.mostrarError(resultado.error);
        return;
      }

      valorActual = resultado.valor;
      this.pantalla.set(this.formatear(valorActual));
    }

    this.valorGuardado.set(valorActual);
    this.operacionPendiente.set(operacion);
    this.iniciarNuevaEntrada.set(true);
  }

  calcularResultado(): void {
    const primero = this.valorGuardado();
    const operacion = this.operacionPendiente();
    if (primero === null || operacion === null || this.mensajeError()) {
      return;
    }

    const resultado = this.servicio.calcular(
      primero,
      Number(this.pantalla()),
      operacion,
    );
    if (!resultado.ok) {
      this.mostrarError(resultado.error);
      return;
    }

    this.pantalla.set(this.formatear(resultado.valor));
    this.valorGuardado.set(null);
    this.operacionPendiente.set(null);
    this.iniciarNuevaEntrada.set(true);
  }

  borrar(): void {
    this.limpiarEstado();
    this.pantalla.set('0');
  }

  private mostrarError(error: 'division-entre-cero' | 'resultado-no-finito'): void {
    this.pantalla.set('0');
    this.mensajeError.set(
      error === 'division-entre-cero'
        ? 'No se puede dividir entre cero.'
        : 'El resultado no es un número finito.',
    );
    this.valorGuardado.set(null);
    this.operacionPendiente.set(null);
    this.iniciarNuevaEntrada.set(true);
  }

  private limpiarEstado(): void {
    this.mensajeError.set('');
    this.valorGuardado.set(null);
    this.operacionPendiente.set(null);
    this.iniciarNuevaEntrada.set(false);
  }

  private formatear(valor: number): string {
    return Number(valor.toPrecision(12)).toString();
  }
}
