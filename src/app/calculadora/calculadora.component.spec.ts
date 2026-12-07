import { TestBed } from '@angular/core/testing';
import { CalculadoraComponent } from './calculadora.component';

describe('CalculadoraComponent', () => {
  function clickKey(root: HTMLElement, label: string): void {
    const button = Array.from(
      root.querySelectorAll<HTMLButtonElement>('.tecla'),
    ).find((candidate) => candidate.textContent?.trim() === label);
    button?.click();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculadoraComponent],
    }).compileComponents();
  });

  it('muestra el resultado de una operación', () => {
    const fixture = TestBed.createComponent(CalculadoraComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    clickKey(root, '2');
    root.querySelector<HTMLButtonElement>('button[aria-label="Sumar"]')?.click();
    clickKey(root, '3');
    clickKey(root, '=');
    fixture.detectChanges();

    expect(root.querySelector('output')?.textContent?.trim()).toBe('5');
  });

  it('muestra un mensaje claro al dividir entre cero y permite borrar', () => {
    const fixture = TestBed.createComponent(CalculadoraComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    clickKey(root, '8');
    root.querySelector<HTMLButtonElement>('button[aria-label="Dividir"]')?.click();
    clickKey(root, '0');
    clickKey(root, '=');
    fixture.detectChanges();

    expect(root.querySelector('[role="alert"]')?.textContent).toContain(
      'No se puede dividir entre cero.',
    );

    clickKey(root, 'C');
    fixture.detectChanges();
    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(root.querySelector('output')?.textContent?.trim()).toBe('0');
  });
});
