import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Sawi's Kitchen — Healthy Thai Recipes",
  description: 'Authentic Thai recipes for healthy living, meal planning, and eco-conscious cooking. Find ingredients in the UK, Singapore, and worldwide.',
  keywords: ['Thai recipes', 'healthy Thai food', 'meal planner', 'Thai cooking', 'weight loss recipes'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-thai-cream text-ink-dark">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
