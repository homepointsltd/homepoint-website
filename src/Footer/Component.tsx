import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import type { Footer as FooterType } from '@/payload-types'

const defaultNavItems: NonNullable<FooterType['navItems']> = [
  { link: { type: 'custom', label: 'Projects', url: '/#projects' } },
  { link: { type: 'custom', label: 'About us', url: '/#about' } },
  { link: { type: 'custom', label: 'Contact', url: '/#contact' } },
]

export async function Footer() {
  const footerData = await getCachedGlobal('footer', 1)().catch(() => ({ navItems: [] }))

  const navItems = footerData?.navItems?.length ? footerData.navItems : defaultNavItems

  return (
    <footer className="mt-auto border-t border-brand-outline/35 bg-brand-navy text-white">
      <div className="container-brand grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <Link className="flex items-start" href="/">
          <Logo />
        </Link>

        <div>
          <p className="brand-kicker text-white/60">About Home Point</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/74">
            A modern land investment website powered by Payload CMS so your team can keep projects,
            content, and navigation updated without returning to WordPress.
          </p>
        </div>

        <div>
          <p className="brand-kicker text-white/60">Quick links</p>
          <nav className="mt-4 flex flex-col gap-3">
            {navItems.map(({ link }, i) => {
              return <CMSLink className="text-sm text-white/78 transition-colors hover:text-white" key={i} {...link} />
            })}
          </nav>
        </div>

        <div>
          <p className="brand-kicker text-white/60">Start here</p>
          <div className="mt-4 flex flex-col gap-3">
            <Link className="brand-primary-button justify-center" href="/projects">
              View projects
            </Link>
            <Link className="brand-outline-button justify-center border-white/20 bg-transparent text-white hover:bg-white hover:text-brand-primary" href="/#contact">
              Talk to an advisor
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-brand flex flex-col gap-3 py-5 text-sm text-white/58 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Home Point Investments. All rights reserved.</p>
          <p>Payload CMS · Next.js · Vercel-ready deployment</p>
        </div>
      </div>
    </footer>
  )
}
