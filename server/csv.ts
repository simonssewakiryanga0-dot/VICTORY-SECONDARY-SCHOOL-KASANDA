function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '')
  const safe = /^[=@\t\r]/.test(str) ? `'${str}` : str
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`
  }
  return safe
}

export function buildCsv<T extends Record<string, unknown>>(
  rows: T[],
  columns: { key: keyof T; header: string }[]
): string {
  const headerLine = columns.map(c => escapeCsvCell(c.header)).join(',')
  const bodyLines = rows.map(row => columns.map(c => escapeCsvCell(row[c.key])).join(','))
  return '\uFEFF' + [headerLine, ...bodyLines].join('\r\n')
}
