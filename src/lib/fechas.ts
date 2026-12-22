// Fechas en español y hora de Lima, sin importar dónde se construya el sitio.
const zona = { timeZone: 'America/Lima' } as const;
const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('es-PE', { ...zona, ...o });

const fDia = fmt({ day: 'numeric' });
const fMes = fmt({ month: 'long' });
const fMesCorto = fmt({ month: 'short' });
const fSemana = fmt({ weekday: 'long' });
const fHora = fmt({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const dia = (f: Date) => fDia.format(f);
// es-PE escribe "Marzo"; en el sitio los meses van en minúscula.
export const mes = (f: Date) => fMes.format(f).toLocaleLowerCase('es');
export const mesCorto = (f: Date) => fMesCorto.format(f).replace(/\.$/, '').toLocaleLowerCase('es');
export const hora = (f: Date) => fHora.format(f);
export const diaSemana = (f: Date) => mayuscula(fSemana.format(f));

/** "viernes 12 de marzo, 17:30" */
export const fechaLarga = (f: Date) => `${fSemana.format(f)} ${dia(f)} de ${mes(f)}, ${hora(f)}`;
