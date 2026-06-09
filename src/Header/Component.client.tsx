'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'

interface HeaderClientProps {
  data: Header
}

const defaultNavItems: NonNullable<Header['navItems']> = [
  { link: { type: 'custom', label: 'Projects', url: '/#projects' } },
  { link: { type: 'custom', label: 'About', url: '/#about' } },
  { link: { type: 'custom', label: 'Timeline', url: '/#timeline' } },
  { link: { type: 'custom', label: 'Blog', url: '/#blog' } },
  { link: { type: 'custom', label: 'Contact', url: '/#contact' } },
]

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()
  const navItems = data?.navItems?.length ? data.navItems : defaultNavItems

  useEffect(() => {
    setHeaderTheme(null)
    setMenuOpen(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 border-b border-brand-outline/25 bg-brand-surface/88 backdrop-blur-xl"
      {...(theme ? { 'data-theme': theme } : {})}
    >
      <div className="container-brand flex items-center justify-between py-4">
        <Link href="/">
          <Logo loading="eager" priority="high" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map(({ link }, index) => (
            <CMSLink className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-muted transition-colors hover:text-brand-primary" key={index} {...link} />
          ))}
          <Link className="brand-primary-button min-h-11 px-5 text-[0.76rem]" href="/#contact">
            Contact us
          </Link>
        </nav>

        <button
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-outline/35 text-brand-primary lg:hidden"
          onClick={() => setMenuOpen((current) => !current)}
          type="button"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          'container-brand overflow-hidden transition-[max-height,opacity] duration-200 lg:hidden',
          menuOpen ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <nav className="flex flex-col gap-4 rounded-[1.5rem] border border-brand-outline/30 bg-white p-5 shadow-[0_20px_70px_-54px_rgba(15,3,109,0.35)]">
          {navItems.map(({ link }, index) => (
            <CMSLink className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-primary" key={index} {...link} />
          ))}
          <Link className="brand-primary-button mt-2 justify-center" href="/#contact">
            Contact us
          </Link>
        </nav>
      </div>
    </header>
  )
}
