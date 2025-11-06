import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Victoria Sterling | Attorney at Law',
  description: 'Experienced attorney specializing in corporate law, intellectual property, and litigation',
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
