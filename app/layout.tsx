import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'W9 Chaser – Automatically Chase Missing Contractor W-9s',
  description: 'Automated email sequences to contractors who haven\'t submitted W-9 forms. Track completion and generate compliance reports.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e3599b2a-9e5d-4ce9-bc21-9830357c94a4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
