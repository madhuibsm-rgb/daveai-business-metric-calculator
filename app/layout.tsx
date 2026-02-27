import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dave.AI Metrics Dashboard - Complete',
  description: 'OEM & Dealer Analytics - India & USA Markets - All 15 Sections',
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
