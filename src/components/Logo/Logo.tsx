import { cn } from '@/utilities/ui'
import Image from 'next/image'
import React from 'react'
import homePointLogo from '../../../public/homepointlogo.png'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo = (props: Props) => {
  const { className, loading = 'lazy', priority } = props
  const isPriority = priority === 'high'

  return (
    <div className={cn('relative h-12 w-[10.5rem] sm:h-14 sm:w-[12rem]', className)}>
      <Image
        alt="Home Point Investments"
        className="object-contain object-left"
        fill
        loading={!isPriority ? loading : undefined}
        priority={isPriority}
        sizes="(min-width: 640px) 192px, 168px"
        src={homePointLogo}
      />
    </div>
  )
}
