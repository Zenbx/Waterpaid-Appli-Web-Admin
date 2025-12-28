import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WaterPaid Admin - Dashboard',
  description: 'WaterPaid Administration Dashboard for Prepaid Water Meter Management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}