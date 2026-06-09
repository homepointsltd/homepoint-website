import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo = (props: Props) => {
  const { className } = props

  return (
    <div className={className}>
      <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-brand-accent">
        Home Point
      </span>
      <span className="block font-display text-[1.4rem] leading-none text-brand-primary">
        Investments
      </span>
    </div>
  )
}
