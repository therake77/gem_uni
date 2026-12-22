import type { LineaId } from './lineas';

export interface Recurso {
  linea: LineaId;
  /** Nombre del PDF dentro de public/recursos/, sin extensión */
  archivo: string;
  titulo: string;
  descripcion: string;
  paginas: number;
}

export const recursos: Recurso[] = [
  {
    linea: 'algebra',
    archivo: 'cuaderno-teoria-de-numeros',
    titulo: 'Cuaderno de Teoría de números',
    descripcion: 'Apuntes y problemas de las primeras cuatro semanas.',
    paginas: 18,
  },
  {
    linea: 'analisis',
    archivo: 'ejercicios-calculo-1',
    titulo: 'Ejercicios de Cálculo 1',
    descripcion: 'Límites, continuidad y derivadas, por dificultad.',
    paginas: 24,
  },
  {
    linea: 'analisis',
    archivo: 'ejercicios-calculo-2',
    titulo: 'Ejercicios de Cálculo 2',
    descripcion: 'Técnicas de integración y aplicaciones.',
    paginas: 31,
  },
  {
    linea: 'geometria',
    archivo: 'topologia-espacios-metricos',
    titulo: 'Topología: espacios métricos',
    descripcion: 'Definiciones, ejemplos y ejercicios resueltos.',
    paginas: 22,
  },
  {
    linea: 'geometria',
    archivo: 'moldes-de-superficies',
    titulo: 'Moldes de superficies',
    descripcion: 'Para imprimir y armar en el taller.',
    paginas: 6,
  },
];
