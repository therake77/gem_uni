// En GitHub Pages el sitio vive en /<repositorio>/: todo enlace interno pasa por aquí.
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function url(ruta = ''): string {
  return base + ruta.replace(/^\//, '');
}

export type Motivo = 'charla' | 'grupo' | 'proponer' | 'otro';

/** Enlace al formulario con el motivo (y el tema) ya elegidos. */
export function contacto(motivo: Motivo, tema?: string): string {
  const q = new URLSearchParams({ motivo });
  if (tema) q.set('tema', tema);
  return `${url('contacto/')}?${q}`;
}
