'use client'

import { ReactNode } from 'react'
import SpaceBackground from '@/components/space-background'

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SpaceBackground />

      {children}
    </>
  )
}
