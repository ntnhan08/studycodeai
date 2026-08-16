import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'StudyCode AI - Learn to Code. Don\'t Learn to Copy.',
  description: 'AI tutor that teaches you how to think, debug and understand code.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
