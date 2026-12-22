export const LINEA_IDS = ['algebra', 'analisis', 'discreta', 'geometria', 'probabilidad', 'aplicada'] as const;
export type LineaId = (typeof LINEA_IDS)[number];

export interface Linea {
  id: LineaId;
  nombre: string;
  /** Nombre corto para frases como "¿Tienes un tema para Discreta?" */
  corto: string;
  resumen: string;
  /** Texto alternativo de la figura de la línea (assets/lineas/<id>.svg) */
  figuraAlt: string;
}

export const lineas: Linea[] = [
  {
    id: 'algebra',
    nombre: 'Álgebra, Teoría de Números y Lógica',
    corto: 'Álgebra',
    resumen: 'Estructuras, números y demostraciones.',
    figuraAlt: 'Triángulo equilátero cortado por sus tres ejes de simetría en seis partes iguales',
  },
  {
    id: 'analisis',
    nombre: 'Análisis y Ecuaciones Diferenciales',
    corto: 'Análisis',
    resumen: 'Límites, integrales y ecuaciones que describen cambios.',
    figuraAlt: 'Suma inferior: rectángulos bajo la gráfica de una función creciente',
  },
  {
    id: 'discreta',
    nombre: 'Matemática Discreta y Combinatoria',
    corto: 'Discreta',
    resumen: 'Grafos, conteo y configuraciones finitas.',
    figuraAlt: 'Grafo del octaedro con tres colores: ningún par de vértices unidos comparte color',
  },
  {
    id: 'geometria',
    nombre: 'Geometría y Topología',
    corto: 'Geometría',
    resumen: 'Formas, espacios y lo que se conserva al deformarlos.',
    figuraAlt: 'Anillos de Borromeo: tres anillos enlazados aunque ningún par lo está',
  },
  {
    id: 'probabilidad',
    nombre: 'Probabilidad, Estadística y Procesos Estocásticos',
    corto: 'Probabilidad',
    resumen: 'Azar, datos y procesos en el tiempo.',
    figuraAlt: 'Dieciséis resultados de lanzar cuatro monedas, por número de caras: 1, 4, 6, 4 y 1',
  },
  {
    id: 'aplicada',
    nombre: 'Matemática Aplicada y Computacional',
    corto: 'Aplicada',
    resumen: 'Modelos, métodos numéricos y simulación.',
    figuraAlt: 'Malla que se hace más fina donde pasa la frontera de un cuarto de círculo',
  },
];

export function linea(id: LineaId): Linea {
  const l = lineas.find((x) => x.id === id);
  if (!l) throw new Error(`Línea desconocida: ${id}`);
  return l;
}
