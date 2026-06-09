import { cn } from '@/utilities/ui'
import { getProjectStatusLabel } from '@/utilities/projectStatus'
import React from 'react'

type Props = {
  className?: string
  status?: 'available' | 'selling-fast' | 'reserved' | 'sold-out' | 'coming-soon' | null
}

const statusClasses: Record<NonNullable<Props['status']>, string> = {
  available: 'bg-emerald-100 text-emerald-900',
  'selling-fast': 'bg-amber-100 text-amber-950',
  reserved: 'bg-sky-100 text-sky-950',
  'sold-out': 'bg-rose-100 text-rose-950',
  'coming-soon': 'bg-brand-primary/12 text-brand-primary',
}

export const ProjectStatusBadge: React.FC<Props> = ({ className, status = 'available' }) => {
  const resolvedStatus = status ?? 'available'

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]',
        statusClasses[resolvedStatus],
        className,
      )}
    >
      {getProjectStatusLabel(resolvedStatus)}
    </span>
  )
}