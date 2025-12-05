import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GhostGPT - Your Haunted AI Assistant',
  description: 'AI-powered ghost assistant for the Kiroween Hackathon',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-ghost-dark text-white">{children}</body>
    </html>
  )
}
