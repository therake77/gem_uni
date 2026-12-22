import { actividades, type Actividad } from '../data/actividades';
import { grupos } from '../data/grupos';
import { lineas, type Linea, type LineaId } from '../data/lineas';
import { recursos } from '../data/recursos';
import { diaSemana, hora } from './fechas';

export const fecha = (a: Actividad) => new Date(a.inicio);

/** Actividades que aún no pasan, en orden. Se calcula al construir el sitio. */
export function proximas(): Actividad[] {
  const ahora = Date.now();
  return actividades
    .filter((a) => fecha(a).getTime() >= ahora)
    .sort((a, b) => fecha(a).getTime() - fecha(b).getTime());
}

/** "Viernes, 17:30" o "Sábado, 10:00 a 12:00" */
export function cuando(a: Actividad): string {
  const f = fecha(a);
  return `${diaSemana(f)}, ${hora(f)}${a.fin ? ` a ${a.fin}` : ''}`;
}

export const gruposDe = (id: LineaId) => grupos.filter((g) => g.linea === id);
export const talleresDe = (id: LineaId) => proximas().filter((a) => a.tipo === 'taller' && a.linea === id);
export const recursosDe = (id: LineaId) => recursos.filter((r) => r.linea === id);

export function conteo(id: LineaId) {
  return { grupos: gruposDe(id).length, talleres: talleresDe(id).length, recursos: recursosDe(id).length };
}

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

/** "2 grupos, 1 taller, 2 recursos" o "Sin actividades por ahora" */
export function resumenLinea(id: LineaId): string {
  const c = conteo(id);
  const partes = [
    c.grupos && plural(c.grupos, 'grupo', 'grupos'),
    c.talleres && plural(c.talleres, 'taller', 'talleres'),
    c.recursos && plural(c.recursos, 'recurso', 'recursos'),
  ].filter(Boolean);
  return partes.length ? partes.join(', ') : 'Sin actividades por ahora';
}

/** Líneas sin grupos ni talleres */
export function lineasSinActividad(): Linea[] {
  return lineas.filter((l) => {
    const c = conteo(l.id);
    return c.grupos + c.talleres === 0;
  });
}

/** "A", "A o B", "A, B o C" */
export function unirCon(lista: string[], y: string): string {
  if (lista.length < 2) return lista.join('');
  return `${lista.slice(0, -1).join(', ')} ${y} ${lista.at(-1)}`;
}
