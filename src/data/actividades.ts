import type { LineaId } from './lineas';

export interface Figura {
  /** Ruta dentro de public/, sin barra inicial */
  src: string;
  ancho: number;
  alto: number;
  alt: string;
}

export interface Actividad {
  /** Ancla en la página de actividades (#id) */
  id: string;
  tipo: 'charla' | 'taller';
  titulo: string;
  /** Fecha y hora de inicio, con zona horaria de Lima */
  inicio: `${string}T${string}-05:00`;
  /** Hora de fin, si se anuncia ("12:00") */
  fin?: string;
  lugar: string;
  /** Qué traer u otra indicación corta */
  nota?: string;
  /** Línea que lo organiza. Sin línea = actividad de todo el GEM */
  linea?: LineaId;
  /** Una frase para la página de la línea */
  descripcion?: string;
  figura: Figura;
}

export const actividades: Actividad[] = [
  {
    id: 'fibonacci',
    tipo: 'charla',
    titulo: 'Fibonacci y la espiral de nuestro logo',
    inicio: '2027-03-12T17:30-05:00',
    lugar: 'Auditorio',
    figura: { src: 'assets/figuras/fibonacci.svg', ancho: 404, alto: 260, alt: 'Cuadrados de lados 1, 1, 2, 3 y 5 en un rectángulo de 8 por 5' },
  },
  {
    id: 'latex',
    tipo: 'taller',
    titulo: 'Tu primera demostración en LaTeX',
    inicio: '2027-03-19T17:30-05:00',
    lugar: 'Laboratorio de cómputo',
    nota: 'Trae laptop.',
    linea: 'aplicada',
    descripcion: 'Trae laptop. Sales con un documento compilado.',
    figura: { src: 'assets/figuras/tales.svg', ancho: 420, alto: 220, alt: 'Triángulo inscrito en una semicircunferencia, con el ángulo recto marcado' },
  },
  {
    id: 'palomar',
    tipo: 'charla',
    titulo: 'El principio del palomar',
    inicio: '2027-03-26T17:30-05:00',
    lugar: 'Aula por confirmar',
    figura: { src: 'assets/figuras/palomar.svg', ancho: 398, alto: 398, alt: 'Diez discos en nueve casillas: una casilla tiene dos' },
  },
  {
    id: 'superficies',
    tipo: 'taller',
    titulo: 'Superficies de papel',
    inicio: '2027-04-10T10:00-05:00',
    fin: '12:00',
    lugar: 'Aula por confirmar',
    linea: 'geometria',
    descripcion: 'Banda de Möbius, toro y botella de Klein, a partir de un cuadrado y sus lados.',
    figura: { src: 'assets/lineas/geometria.svg', ancho: 400, alto: 400, alt: 'Anillos de Borromeo: tres anillos enlazados aunque ningún par lo está' },
  },
];
