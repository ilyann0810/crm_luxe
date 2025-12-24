import type { Metadata } from 'next'
import { Providers } from '@/components/providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'LuxeCRM - Hotel Guest Relationship Management',
  description: 'Know your guests before they arrive. Automated upselling, guest 360 view, and revenue analytics for modern hotels.',
  keywords: ['hotel crm', 'guest management', 'upselling', 'hospitality', 'hotel software'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen font-sans">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
