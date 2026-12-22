import type { LineaId } from './lineas';

export type Dia = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado';

export interface Grupo {
  linea: LineaId;
  tema: string;
  descripcion: string;
  dia: Dia;
  hora: string;
  requisito: string;
  semanas: number;
}

export const grupos: Grupo[] = [
  {
    linea: 'algebra',
    tema: 'Teoría de números',
    descripcion: 'Divisibilidad, congruencias y el teorema chino del resto.',
    dia: 'Martes',
    hora: '18:00',
    requisito: 'Ninguno',
    semanas: 8,
  },
  {
    linea: 'analisis',
    tema: 'Análisis real',
    descripcion: 'Sucesiones, series y continuidad, demostrando cada paso.',
    dia: 'Miércoles',
    hora: '18:00',
    requisito: 'Cálculo 2',
    semanas: 10,
  },
  {
    linea: 'geometria',
    tema: 'Topología desde cero',
    descripcion: 'De los espacios métricos a la compacidad, con ejercicios cada semana.',
    dia: 'Jueves',
    hora: '17:00',
    requisito: 'Cálculo 1',
    semanas: 10,
  },
  {
    linea: 'geometria',
    tema: 'Curvas en el espacio',
    descripcion: 'Curvatura, torsión y las fórmulas de Frenet.',
    dia: 'Lunes',
    hora: '18:00',
    requisito: 'Cálculo 3',
    semanas: 6,
  },
];
