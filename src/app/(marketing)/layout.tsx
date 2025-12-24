'use client'

import { LandingHeader } from '@/components/landing/header'
import { LandingFooter } from '@/components/landing/footer'
import { GSAPLoader } from '@/components/ui/GSAPLoader'

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <GSAPLoader minimumLoadTime={2500}>
      <div className="min-h-screen flex flex-col">
        <LandingHeader />
        <main className="flex-1">{children}</main>
        <LandingFooter />
      </div>
    </GSAPLoader>
  )
}
