import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { Header as HeaderType } from '@/payload-types'
import React from 'react'

const fallbackHeader: HeaderType = {
  id: 0,
  navItems: [],
}

export async function Header() {
  const headerData = await getCachedGlobal('header', 1)().catch(() => fallbackHeader)

  return <HeaderClient data={headerData} />
}
