/** Fecha ISO `YYYY-MM-DD` (UTC). */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

const shortFmt = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC'
})

/** Fecha corta, p. ej. "30 jul". */
export function shortDate(date: Date): string {
  return shortFmt.format(date).replace(/\./g, '')
}
