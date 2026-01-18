import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'VoltRide Electric Scooty | Smart & Eco Friendly',
  description:
    'VoltRide electric scooty with long range battery, fast charging, and modern design. Explore colors and features.',
  keywords: [
    'electric scooty',
    'electric scooter',
    'best electric scooter',
    'EV scooty India',
  ],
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
