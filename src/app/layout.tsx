import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Fundación CITEDCO',
  description:
    'Sitio web oficial de la Fundación CITEDCO (FUNCITEDCO). Investigación, desarrollo e innovación tecnológica (I+D+i) en TIC, e información institucional y estados financieros.',
  keywords: [
    'Fundación CITEDCO',
    'FUNCITEDCO',
    'I+D+i',
    'innovación tecnológica',
    'TIC',
    'transformación digital',
    'ESAL',
    'estados financieros',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
