import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: 'Anuj Chandrakar | Machine Learning Engineer & Full-Stack Developer',
  description: 'Machine Learning Engineer and Full-Stack Developer specializing in AI/ML, Deep Learning, and scalable backend systems. Building intelligent solutions that make an impact.',
  keywords: ['Machine Learning', 'Full-Stack Developer', 'AI Engineer', 'Deep Learning', 'Python', 'Next.js', 'React'],
  authors: [{ name: 'Anuj Chandrakar' }],
  creator: 'Anuj Chandrakar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Anuj Chandrakar | ML Engineer & Full-Stack Developer',
    description: 'Building intelligent solutions at the intersection of AI and full-stack development.',
    siteName: 'Anuj Chandrakar Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anuj Chandrakar | ML Engineer & Full-Stack Developer',
    description: 'Building intelligent solutions at the intersection of AI and full-stack development.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <div className="relative min-h-screen overflow-hidden">
          {/* Background effects */}
          <div className="fixed inset-0 grid-pattern pointer-events-none" />
          <div className="gradient-orb gradient-orb-1" />
          <div className="gradient-orb gradient-orb-2" />
          <div className="noise-overlay" />
          
          {/* Main content */}
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
