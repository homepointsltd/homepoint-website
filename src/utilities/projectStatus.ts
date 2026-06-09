type ProjectStatus = 'available' | 'selling-fast' | 'reserved' | 'sold-out' | 'coming-soon' | null

const statusMap: Record<Exclude<ProjectStatus, null>, string> = {
  available: 'Available',
  'selling-fast': 'Selling Fast',
  reserved: 'Reserved',
  'sold-out': 'Sold Out',
  'coming-soon': 'Coming Soon',
}

export const getProjectStatusLabel = (status: ProjectStatus) => {
  if (!status) return 'Available'

  return statusMap[status]
}