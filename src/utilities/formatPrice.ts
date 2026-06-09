export const formatKES = (value?: number | null) => {
  if (typeof value !== 'number') return null

  return `KSh ${new Intl.NumberFormat('en-KE', {
    maximumFractionDigits: 0,
  }).format(value)}`
}