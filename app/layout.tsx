import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Md As Sami Rahman // Developer Portfolio',
  description: 'Web Developer • Cybersecurity Enthusiast. Portfolio showcasing skills, projects, and learning journey.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Outfit:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#0B0F19] text-[#E5E7EB] font-sans antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  )
}
