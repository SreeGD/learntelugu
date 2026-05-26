import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LearnTelugu — తెలుగు నేర్చుకో',
  description: 'Learn Telugu through fun dialogue-based lessons. Built for Advaith.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="te" className="h-full">
      <body className="min-h-full bg-[#FFFBEB]">{children}</body>
    </html>
  )
}
